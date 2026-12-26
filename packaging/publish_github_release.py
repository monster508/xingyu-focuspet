#!/usr/bin/env python3
"""Publish FocusPet local-bundle installers to a PUBLIC download-only GitHub repo.

Design rules:
- Source repo stays private; target repo is verified public (private=False).
- Token lives in memory only: never written to disk, argv, URLs, git config, or logs.
- Uploads raw .exe / .dmg files (no zip), SHA256SUMS.txt, and pre-verified screenshots.
- All browser_download_url values and repo html_url values come from GitHub API responses.
- All user-visible Chinese copy is asserted free of forbidden filler characters.
"""
import argparse
import base64
import getpass
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import signal
import ssl
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request

FORBIDDEN_CHARS = ('啦', '喵', '哦', '～')
SAFE_ASSET_NAME = re.compile(r'^[A-Za-z0-9][A-Za-z0-9._-]*$')
_SECRETS = set()


def redact(text):
    s = str(text)
    for tok in _SECRETS:
        if tok and len(tok) >= 8:
            s = s.replace(tok, '***REDACTED***')
    return s


def assert_clean_copy(text, label='copy'):
    for ch in FORBIDDEN_CHARS:
        assert ch not in text, 'Forbidden character %r found in %s' % (ch, label)


def log(msg):
    print(redact(msg), flush=True)


def find_ssl_ca():
    for p in ('/etc/ssl/cert.pem', '/etc/ssl/certs/ca-certificates.crt'):
        if os.path.isfile(p):
            return p
    try:
        import certifi
        return certifi.where()
    except Exception:
        return None


SSL_CTX = ssl.create_default_context(cafile=find_ssl_ca())


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def make_opener(proxy=None):
    handler = urllib.request.ProxyHandler({'http': proxy, 'https': proxy} if proxy else {})
    return urllib.request.build_opener(handler, NoRedirect(), urllib.request.HTTPSHandler(context=SSL_CTX))


class GitHubClient:
    def __init__(self, token, fallback_proxy='http://127.0.0.1:7897', upload_proxy=None):
        self.token = token
        if token:
            _SECRETS.add(token)
        self.fallback_proxy = fallback_proxy or None
        self.upload_proxy = upload_proxy or None
        self.direct_opener = make_opener(None)
        self.fallback_opener = make_opener(self.fallback_proxy) if self.fallback_proxy else None
        self.upload_opener = make_opener(self.upload_proxy) if self.upload_proxy else self.direct_opener

    def _raw_request(self, url, method='GET', data=None, headers=None, timeout=60, auth=True, proxy_mode='direct', redirect_depth=0):
        if redirect_depth > 5:
            raise RuntimeError('Too many redirects for ' + url)
        hdrs = {
            'Accept': 'application/vnd.github+json',
            'User-Agent': 'xingyu-release-publisher',
            'X-GitHub-Api-Version': '2022-11-28',
        }
        if headers:
            hdrs.update(headers)
        parsed = urllib.parse.urlparse(url)
        is_github_api_host = parsed.hostname in ('api.github.com', 'uploads.github.com')
        if auth and self.token and is_github_api_host:
            hdrs['Authorization'] = 'Bearer ' + self.token
        elif not is_github_api_host:
            hdrs.pop('Authorization', None)
            hdrs.pop('Cookie', None)

        if proxy_mode == 'direct':
            opener = self.upload_opener if (self.upload_proxy and parsed.hostname == 'uploads.github.com') else self.direct_opener
        else:
            opener = self.fallback_opener
        req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
        try:
            resp = opener.open(req, timeout=timeout)
        except urllib.error.HTTPError as e:
            if e.code in (301, 302, 303, 307, 308):
                loc = e.headers.get('Location')
                e.close()
                if not loc:
                    raise RuntimeError('Redirect without Location header')
                next_url = urllib.parse.urljoin(url, loc)
                nxt = urllib.parse.urlparse(next_url)
                if nxt.scheme != 'https':
                    raise RuntimeError('Refusing non-https redirect: ' + next_url)
                next_headers = dict(headers or {})
                next_auth = nxt.hostname in ('api.github.com', 'uploads.github.com')
                next_method, next_data = method, data
                if not next_auth:
                    next_headers.pop('Authorization', None)
                    next_headers.pop('Cookie', None)
                    if method not in ('GET', 'HEAD') and e.code not in (307, 308):
                        next_method, next_data = 'GET', None
                return self._raw_request(next_url, method=next_method, data=next_data,
                                         headers=next_headers, timeout=timeout, auth=next_auth and auth,
                                         proxy_mode=proxy_mode, redirect_depth=redirect_depth + 1)
            body = b''
            try:
                body = e.read()
            except Exception:
                pass
            finally:
                e.close()
            raise HttpError(e.code, redact(body.decode('utf-8', 'replace')[:2000]), url) from None
        return resp

    def request(self, url, method='GET', json_body=None, raw_body=None, content_type=None, timeout=60, auth=True, allow_proxy_fallback=True):
        data = raw_body
        headers = {}
        if json_body is not None:
            data = json.dumps(json_body, ensure_ascii=False).encode('utf-8')
            headers['Content-Type'] = 'application/json; charset=utf-8'
        elif content_type:
            headers['Content-Type'] = content_type
        try:
            with self._raw_request(url, method=method, data=data, headers=headers, timeout=timeout, auth=auth, proxy_mode='direct') as r:
                raw = r.read()
                ct = r.headers.get('Content-Type', '')
                obj = json.loads(raw.decode('utf-8')) if raw and 'json' in ct else raw
                return r.status, obj, dict(r.headers.items()), raw
        except HttpError:
            raise
        except Exception as e:
            if not allow_proxy_fallback or not self.fallback_opener:
                raise RuntimeError('Network request failed (%s): %s' % (type(e).__name__, redact(e))) from None
            host = urllib.parse.urlparse(url).hostname
            log('  [route] direct connection to %s failed (%s); retrying via fallback proxy' % (host, type(e).__name__))
            with self._raw_request(url, method=method, data=data, headers=headers, timeout=timeout, auth=auth, proxy_mode='fallback') as r:
                raw = r.read()
                ct = r.headers.get('Content-Type', '')
                obj = json.loads(raw.decode('utf-8')) if raw and 'json' in ct else raw
                return r.status, obj, dict(r.headers.items()), raw

    def api(self, method, path, body=None, ok=(200, 201), raw_body=None, content_type=None, timeout=60, base='https://api.github.com', auth=True):
        url = path if path.startswith('https://') else base + path
        try:
            st, obj, hdrs, raw = self.request(url, method=method, json_body=body if raw_body is None else None,
                                              raw_body=raw_body, content_type=content_type, timeout=timeout, auth=auth)
        except HttpError as e:
            raise HttpError(e.code, e.body, path) from None
        if st not in ok:
            snippet = json.dumps(obj, ensure_ascii=False)[:500] if isinstance(obj, (dict, list)) else str(obj)[:300]
            raise RuntimeError('GitHub API %s %s returned %s (expected %s): %s' % (method, path, st, ok, redact(snippet)))
        return st, obj


class HttpError(Exception):
    def __init__(self, code, body, url):
        self.code = code
        self.body = body
        self.url = url
        super().__init__('HTTP %s for %s: %s' % (code, redact(url), redact(body[:400])))


def keychain_token():
    """Read github.com HTTPS credential directly from git-credential-osxkeychain binary (in-memory, no prompts)."""
    exe = None
    try:
        out = subprocess.run(['git', '--exec-path'], capture_output=True, text=True, timeout=5)
        if out.returncode == 0:
            cand = Path(out.stdout.strip()) / 'git-credential-osxkeychain'
            if cand.is_file() and os.access(str(cand), os.X_OK):
                exe = str(cand)
    except Exception:
        pass
    if not exe:
        exe = shutil.which('git-credential-osxkeychain')
    if not exe:
        raise RuntimeError('git-credential-osxkeychain not found; use --prompt to paste a token interactively')

    proc = subprocess.Popen(
        [exe, 'get'],
        stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
        start_new_session=True,
    )
    try:
        out, _ = proc.communicate(input=b'protocol=https\nhost=github.com\n\n', timeout=8)
    except subprocess.TimeoutExpired:
        try:
            if os.name == 'posix':
                os.killpg(proc.pid, signal.SIGKILL)
            else:
                proc.kill()
        except Exception:
            pass
        proc.wait(timeout=5)
        raise RuntimeError('Keychain credential lookup timed out; use --prompt instead') from None
    if proc.returncode != 0:
        raise RuntimeError('Keychain returned non-zero status; use --prompt to paste a token')
    fields = {}
    for line in out.decode('utf-8', 'replace').splitlines():
        if '=' in line:
            k, v = line.split('=', 1)
            fields[k] = v
    tok = fields.get('password') or ''
    if not tok:
        raise RuntimeError('Keychain has no github.com HTTPS token; use --prompt to paste one')
    return tok


def resolve_token(args):
    if args.prompt:
        tok = getpass.getpass('GitHub Token (输入不回显，仅保存在内存): ').strip()
        if not tok:
            raise SystemExit('Empty token')
        return tok
    for env_name in ([args.token_env] if args.token_env else []) + ['GH_TOKEN', 'GITHUB_TOKEN']:
        if not env_name:
            continue
        val = os.environ.get(env_name, '').strip()
        if val:
            log('Using token from environment variable %s (in-memory only)' % env_name)
            return val
    log('Reading GitHub token from macOS keychain helper into memory (no prompt expected)...')
    return keychain_token()


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        while True:
            chunk = f.read(1024 * 1024)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def fmt_mib(nbytes):
    return '%.1f MB' % (nbytes / (1024.0 * 1024.0))


def build_sha256sums(files):
    lines = ['%s  %s' % (sha256_file(p), Path(p).name) for p in files]
    return ('\n'.join(lines) + '\n').encode('utf-8')


def build_release_notes(tag, dl_rows, sha_url, repo_issues_url):
    lines = [
        '星屿伴读 %s 单机本地版安装包。无需安装 Python，无需自备服务器，下载安装后在本机直接运行。' % tag,
        '',
        '## 直接下载（原文件，非压缩包）',
        '',
        '| 适用系统 | 安装包 | 大小 |',
        '| --- | --- | --- |',
    ]
    for label, name, url, size in dl_rows:
        lines.append('| %s | [%s](%s) | %s |' % (label, name, url, fmt_mib(size)))
    lines += [
        '',
        '- SHA256 校验文件：[SHA256SUMS.txt](%s)' % sha_url,
        '- 安装后打开提示与使用说明：见仓库首页 README',
        '- 问题反馈与建议（无需提供 API Key）：%s' % repo_issues_url,
        '',
        '> 提示：macOS 未做 Apple 公证，首次请右键应用图标选「打开」；Windows 如出现 SmartScreen 提示，请点「更多信息」→「仍要运行」。',
        '> 数据保存在每台电脑自己的本地数据库中，不同电脑之间账号与进度不互通。',
    ]
    text = '\n'.join(lines) + '\n'
    assert_clean_copy(text, 'release notes')
    return text


def build_readme(tag, repo_html_url, issues_url, release_html_url, dl_rows, sha_url, shot_urls):
    win_row = next(r for r in dl_rows if r[0].startswith('Windows'))
    arm_row = next(r for r in dl_rows if 'Apple' in r[0])
    intel_row = next(r for r in dl_rows if 'Intel' in r[0])

    shot_md = []
    captions = {
        'screenshot-focus-home.png': '学习主页与像素学习伙伴（顶栏「管理者」徽章表示首注册账号的本机超级管理者身份）',
        'screenshot-room-farm.png': '萌宠小屋与农场全景',
        'screenshot-ai-settings.png': '设置页「AI 对话设置」弹窗（白卡冰蓝界面，Key 只存在本机）',
    }
    for name, url in shot_urls.items():
        cap = captions.get(name, '星屿伴读界面预览')
        shot_md.append('![%s](%s)\n\n*%s*' % (cap, url, cap))
    shots_section = '\n\n'.join(shot_md) if shot_md else '（截图文件随本次 Release 一同提供。）'

    readme = f'''# 星屿伴读 · 安装包下载

**星屿伴读**是一款像素风的学习陪伴桌面软件：把专注计时、像素养宠、萌宠小屋、农场种植、伙伴图鉴、每日一诗与桌面悬浮伙伴放在一起，帮你把每一段自习时间变得看得见、留得下。

本仓库只发布**安装包、使用说明与问题反馈入口**。当前提供的是**单机本地版**：软件内已打包本机后端，下载安装后直接运行，**不需要安装 Python，不需要填写服务器地址，也不需要租用云服务器或域名**。

- 当前版本：`{tag}`
- 本版本 Release 页面：{release_html_url}
- 反馈问题、提建议：[GitHub Issues]({issues_url})（国内访问如遇到网络波动，可稍后重试）

---

## 1. 下载安装包（免登录直接下载）

请只下载与你电脑匹配的那一个原文件（`.exe` 或 `.dmg`，**无需解压安装包本身**）：

| 你的电脑 | 下载文件（点击直接下载） | 文件大小 |
| --- | --- | --- |
| Windows 10 / 11（64 位，x64） | [{win_row[1]}]({win_row[2]}) | {fmt_mib(win_row[3])} |
| Mac（Apple 芯片，M1 / M2 / M3 / M4 等，arm64） | [{arm_row[1]}]({arm_row[2]}) | {fmt_mib(arm_row[3])} |
| Mac（Intel 芯片，x86_64） | [{intel_row[1]}]({intel_row[2]}) | {fmt_mib(intel_row[3])} |

- 不确定 Mac 是哪种芯片：点屏幕左上角苹果菜单 →「关于本机」，「芯片」一栏写 Apple M 系列就选 **Apple 芯片**版，写 Intel 就选 **Intel 芯片**版。
- 校验文件：[SHA256SUMS.txt]({sha_url})（用于核对下载文件是否完整，见第 6 节）。
- 如果直链下载很慢，也可以先打开 [Release 页面]({release_html_url}) 在页面底部 Assets 列表里下载。

---

## 2. 界面预览

{shots_section}

---

## 3. 安装与首次打开提示（重要）

本阶段安装包**未购买商业代码签名证书 / 未做 Apple 公证**，因此第一次打开时系统会给出安全提醒，按下面步骤操作即可：

### macOS（.dmg）

1. 双击下载好的 `.dmg`，在弹出的窗口里把 **星屿伴读** 拖进「应用程序」文件夹。
2. 在「应用程序」里找到 **星屿伴读**，**按住 Control 点按（或右键点击）图标 → 打开**，再在弹窗里点「打开」。不要只双击，首次右键打开才会出现「打开」按钮。
3. 如果系统提示「已损坏，无法打开」或「无法验证开发者」，而右键打开没有「打开」选项：
   - 先确认应用已经拖进「应用程序」文件夹；
   - 打开 macOS 自带的「终端」App，执行下面这行命令清除下载隔离标记（路径以你实际安装位置为准）：
     ```bash
     xattr -cr "/Applications/星屿伴读.app"
     ```
   - 然后再次右键「打开」，或到「系统设置 → 隐私与安全性」里找到星屿伴读的提示并点「仍要打开」。

### Windows（.exe）

1. 双击运行下载好的 `.exe`（NSIS 安装程序），按安装向导完成安装。
2. 如果蓝色 SmartScreen 窗口提示「Windows 已保护你的电脑」：点击 **「更多信息」**，再点击 **「仍要运行」**。

---

## 4. 第一次使用：注册账号与本机超级管理者

打开软件后，它会自动在本机 `127.0.0.1` 的随机端口启动内置后端并直接进入星屿伴读界面，**不会弹出填写服务器地址的页面**。

1. 在登录页点 **「立即注册」**，填写用户名、密码与确认密码，再点 **「注册并进入」**：
   - 用户名：2 至 24 个字符，不能包含冒号 `:`；
   - 密码：6 至 128 位，必须同时包含字母和数字。
2. **这台电脑上第一个用「用户名 + 密码」注册的普通账号，会自动成为这台电脑的超级管理者**：顶栏显示「管理者」徽章，左侧边栏出现「管理中心」，可以使用管理功能。
3. 「先试玩一下」创建的体验账号、以及本地微信身份账号（`wx:` 前缀）都**不会占用超管名额**。第二个及以后注册的普通账号也是普通权限，不会抢走首账号的超管身份。
4. 如果你之前在电脑上打开过别人分享的早期测试版并已经注册过账号，超管名额按本机数据库里第一个普通注册账号计算。

---

## 5. 数据保存位置与跨设备说明（请认真阅读）

- **数据存在哪里**：你的账号、密码哈希、专注记录、宠物、农场、背包、设置等全部保存在**你自己电脑的用户数据目录**里（Electron `userData` 下的 `data` 文件夹；通常为 macOS 的 `~/Library/Application Support/星屿伴读/data`、Windows 的 `%APPDATA%\\星屿伴读\\data`，具体以本机实际目录为准）。
- **更新 / 覆盖安装不丢档**：安装新版本时正常覆盖安装即可，数据目录不会被安装包覆盖。但不要手动删除上述应用数据目录，也不要在卸载软件时勾选或手动清除「用户数据 / 应用数据」（如系统或清理工具询问）。重要数据建议定期用软件「设置」页「数据导出」卡片里的「导出个人数据」按钮导出留存。
- **不跨电脑互通（单机版限制）**：每台电脑都有自己独立的数据库。你在 A 电脑注册的账号和养大的宠物，**不会自动出现在 B 电脑上**；同一台电脑上第二个注册的账号也看不到第一个账号的宠物与记录（各自独立存档）。局域网其他设备也不能直接连你的本机服务（后端只监听本机 `127.0.0.1`）。
- **桌面悬浮伙伴**：登录账号后，软件会同步像素伙伴帧动画并启动桌面悬浮伙伴（macOS 为 `FocusPetCat`，Windows 为 `FocusPetCat.exe`），退出主程序时会一并清理它自己拉起的进程。

---

## 6. AI 对话设置（可选，Key 自备，不填也能正常玩）

专注、养宠、家园、农场、商城、签到、图鉴、计划、每日心得等功能**都不需要 API Key**，不填 Key 完全照常使用。只有「伙伴聊天 / AI 对话」功能需要模型接口。

### 如何填写

1. 登录后点左侧 **「设置」**，在最上方找到 **「AI 对话设置」** 卡片，点 **「填写 API Key」**。
2. 选择模型服务商（会自动填入默认接口地址和模型名称，也可手动改成你自己的兼容接口）：
   - **DeepSeek**（默认 `https://api.deepseek.com/v1`，模型 `deepseek-chat`）
   - **通义千问**（阿里云百炼兼容接口）
   - **智谱 GLM**
   - **Kimi**（月之暗面）
   - **OpenAI 兼容接口**（任何提供 OpenAI 兼容 `/chat/completions` 的服务，填它的 Base URL、模型名和 Key）
   - **本机 Ollama（免 Key）**：选择「本机 Ollama（免 Key）」后会自动填入 `http://127.0.0.1:11434/v1`、默认模型 `qwen2.5:3b` 并提示免 Key。需要你先在电脑上安装并启动 Ollama，并用 `ollama pull` 拉取好对应模型（默认模型对应命令 `ollama pull qwen2.5:3b`）。
3. 粘贴你自己的 API Key，点 **「保存设置」**。保存成功后卡片状态变为「已配置」。需要换 Key 时直接重新填写保存；不需要时点「清除已保存的 Key」即可从本机文件中移除。

### Key 的安全与费用说明

- Key **只保存在你自己电脑的用户数据目录**下的 `local-ai.json` 文件中（通常为 macOS 的 `~/Library/Application Support/星屿伴读/local-ai.json`、Windows 的 `%APPDATA%\\星屿伴读\\local-ai.json`；macOS 下文件权限设为 `0600` 仅本人可读），**不会打进安装包**，也不会出现在页面里（界面不回显完整 Key）。
- 聊天请求由你电脑上的本机后端直接发往你选择的模型服务商接口，**不会经过作者的服务器，也不会上传到任何中转平台**。
- 调用云端模型会产生该服务商向你收取的 API 费用，具体费率与免费额度以对应平台官网说明为准；选本机 Ollama 则不产生云端 API 费用（只消耗你自己电脑的算力）。
- 修改 Key 或切换服务商后**立即生效，不用重启软件**，重启电脑后也会保留。

---

## 7. 文件完整性校验（SHA256，可选但推荐）

把安装包和 [SHA256SUMS.txt]({sha_url}) 下载到**同一个文件夹**里，然后：

- **macOS**：打开「终端」，进入你下载文件的目录（例如 `cd ~/Downloads`），运行下面的命令（把文件名换成你实际下载的文件名）：
  ```bash
  shasum -a 256 你下载的文件名.dmg
  ```
  再用文本编辑器打开 `SHA256SUMS.txt`，对比对应文件名那一行开头的一长串字符：两者完全相同就说明下载完整。
- **Windows（PowerShell）**：在下载文件夹空白处右键选择「在终端中打开」，运行（把文件名换成你实际下载的文件名）：
  ```powershell
  Get-FileHash ".\\你下载的文件名.exe" -Algorithm SHA256
  ```
  把输出的 `Hash` 值与 `SHA256SUMS.txt` 里对应文件名那一行开头的哈希对比，两者完全一致即可（不区分大小写）。

---

## 8. 常见问题（FAQ）

**Q：为什么不同电脑上的账号不能互相登录？**
A：这是单机本地版，后端跑在每台电脑自己的机器里，数据库也在各自电脑上，所以账号与存档天然互相独立。同一段对话或同一只宠物想跨电脑同步，需要未来的云端版支持。

**Q：以后作者买了服务器出云端版，我现在玩的数据怎么办？**
A：本地版与云端版的界面和核心玩法保持一致，软件里预留了「连接云端服务器…」入口（系统托盘菜单）。未来如推出云端版，可在不删除本地数据目录的前提下连接云端；本地存档与云端存档的迁移方案会在届时说明。

**Q：换主题颜色后界面颜色变了，正常吗？**
A：正常。设置页支持自定义主题色，会同步染到卡片外框、按钮、徽章等外框区域；卡片内部保持白色，方便阅读。新装的 AI 对话卡片与弹窗也遵循同一规则。

**Q：我要卸载软件，怎么卸干净？**
A：正常退出软件（包括托盘图标右键退出）后，删除「应用程序」里的星屿伴读（或 Windows 的已安装程序）即可。如果你确认以后都不再需要本机存档，再手动删除第 5 节提到的 `data` 所在应用数据目录；删除后存档无法找回，操作前请三思。

**Q：Windows 桌面悬浮猫一定好用吗？**
A：Windows 安装包由 GitHub 的 Windows runner 原生构建，内置后端在 Windows runner 上已通过自动化冒烟测试（含注册、超管、AI Key 存取清除、宠物状态同步接口）。但受测试条件限制，**Windows 实机安装后的完整界面与桌面悬浮窗尚未在真实用户电脑上人工实测**，如遇到悬浮窗不显示、被杀毒软件拦截或界面异常，请到 Issues 反馈。

**Q：Intel 芯片的 Mac 测过了吗？**
A：Intel 版 `.dmg` 在 GitHub 的 Intel macOS runner（`macos-15-intel`）上原生构建，内置后端也在该 Intel runner 上跑过同一套自动化冒烟测试；但尚未在实体 Intel Mac 上做人工试用。如有问题请提 Issue 并注明是 Intel 机型。

---

## 9. 如何反馈问题与想法（欢迎来聊）

你的反馈会直接决定这个项目接下来怎么做（包括是否值得搭服务器做云端联机版）：

- 反馈入口：[GitHub Issues]({issues_url})（点绿色 `New issue` 按钮即可发布，需要免费 GitHub 账号）。
- 反馈问题时建议带上：
  1. 电脑系统与版本（如 Windows 11 23H2、macOS 15）与芯片（Intel 或 Apple M 系列）；
  2. 你下载的安装包文件名与版本号 `{tag}`；
  3. 你做了什么操作、期望发生什么、实际发生了什么；
  4. 报错截图（截图前请遮掉个人隐私信息）。
- **安全提醒：发 Issue 时绝对不要粘贴你的 API Key、登录密码或 Cookie。** 如果怀疑 Key 已泄露，请立刻去对应模型平台后台重置 Key。

如果国内访问 GitHub 不方便、需要问卷或网盘下载入口，后续会根据反馈情况在 README 顶部补充正式入口。
'''
    assert_clean_copy(readme, 'README.md')
    return readme


def ensure_public_repo(gh, owner, repo):
    path = '/repos/%s/%s' % (owner, repo)
    desc = '星屿伴读（像素风学习养宠桌面软件）安装包下载与使用说明。反馈问题与建议请提 Issues。'
    assert_clean_copy(desc, 'repo description')
    try:
        st, info = gh.api('GET', path)
    except HttpError as e:
        if e.code != 404:
            raise
        log('Public repo %s/%s does not exist yet; creating it (public, Issues enabled)...' % (owner, repo))
        st, info = gh.api('POST', '/user/repos', body={
            'name': repo,
            'description': desc,
            'private': False,
            'auto_init': True,
            'has_issues': True,
            'has_wiki': False,
            'has_projects': False,
        }, ok=(201,), timeout=60)
        assert info.get('private') is False, 'Newly created repo must be public!'
    assert info.get('private') is False, 'Refusing to use repo %s/%s because private is not False!' % (owner, repo)
    gh.api('PATCH', path, body={
        'description': desc,
        'has_issues': True,
        'private': False,
    })
    topics = ['study-companion', 'pixel-art', 'desktop-pet', 'electron', 'education', 'productivity']
    gh.api('PUT', path + '/topics', body={'names': topics})
    st, info = gh.api('GET', path)
    assert info.get('private') is False and info.get('has_issues') is True, 'Public repo state check failed'
    assert str(info.get('html_url', '')).startswith('https://github.com/'), 'Unexpected repo html_url'
    log('Public repo verified: %s (private=%s, has_issues=%s, default_branch=%s)' % (
        info['html_url'], info['private'], info['has_issues'], info.get('default_branch')))
    return info


def verify_private_source_repo(gh, owner, name):
    st, info = gh.api('GET', '/repos/%s/%s' % (owner, name))
    assert info.get('private') is True, 'CRITICAL: private source repo %s/%s is NOT private!' % (owner, name)
    log('Private source repo still private: %s (private=%s)' % (info.get('html_url'), info.get('private')))
    return info


def upload_asset(gh, upload_base, release_id, repo_path, local_path, asset_name=None, content_type=None):
    asset_name = asset_name or Path(local_path).name
    assert SAFE_ASSET_NAME.match(asset_name), 'Unsafe asset file name: %r' % asset_name
    local_size = os.path.getsize(local_path)

    st, rel = gh.api('GET', '%s/releases/%s' % (repo_path, release_id))
    for a in rel.get('assets') or []:
        if a.get('name') == asset_name:
            log('  deleting old asset %s (id=%s) for clean re-upload' % (asset_name, a.get('id')))
            gh.api('DELETE', '%s/releases/assets/%s' % (repo_path, a['id']), ok=(204,), timeout=60)

    if not content_type:
        if asset_name.endswith('.png'):
            content_type = 'image/png'
        elif asset_name.endswith('.txt'):
            content_type = 'text/plain; charset=utf-8'
        else:
            content_type = 'application/octet-stream'

    q = urllib.parse.urlencode({'name': asset_name})
    assert repo_path.startswith('/repos/'), 'repo_path must be /repos/<owner>/<repo>: %r' % repo_path
    url = '%s%s/releases/%s/assets?%s' % (upload_base, repo_path, release_id, q)
    assert urllib.parse.urlparse(url).path.startswith('/repos/'), 'Asset upload URL missing /repos path: %s' % url
    data = Path(local_path).read_bytes()
    log('  uploading %s (%s)...' % (asset_name, fmt_mib(local_size)))
    try:
        st, obj = gh.api('POST', url, raw_body=data, content_type=content_type, ok=(201,), timeout=900,
                         base='', auth=True)
    except HttpError as e:
        if e.code == 422 and 'already_exists' in e.body:
            log('  got already_exists race for %s; refreshing asset list and retrying once' % asset_name)
            st, rel2 = gh.api('GET', '%s/releases/%s' % (repo_path, release_id))
            for a in rel2.get('assets') or []:
                if a.get('name') == asset_name:
                    gh.api('DELETE', '%s/releases/assets/%s' % (repo_path, a['id']), ok=(204,), timeout=60)
            st, obj = gh.api('POST', url, raw_body=data, content_type=content_type, ok=(201,), timeout=900, base='')
        elif e.code == 400 and 'Multipart form data required' in e.body:
            log('  endpoint asked for multipart form data; retrying %s with multipart/form-data' % asset_name)
            boundary = 'xingyu' + hashlib.sha256(('%s:%s:%d' % (asset_name, release_id, local_size)).encode()).hexdigest()[:24]
            b = boundary.encode('ascii')
            head = (b'--' + b + b'\r\nContent-Disposition: form-data; name="file"; filename="'
                    + asset_name.encode('ascii') + b'"\r\nContent-Type: ' + content_type.encode('ascii') + b'\r\n\r\n')
            mp_body = head + data + b'\r\n--' + b + b'--\r\n'
            st, obj = gh.api('POST', url, raw_body=mp_body, content_type='multipart/form-data; boundary=' + boundary,
                             ok=(201,), timeout=900, base='')
        else:
            raise
    assert isinstance(obj, dict), 'Upload response was not JSON object'
    got_size = obj.get('size')
    assert got_size == local_size, 'Uploaded size mismatch for %s: remote=%s local=%s' % (asset_name, got_size, local_size)
    dl_url = obj.get('browser_download_url') or ''
    assert dl_url.startswith('https://github.com/'), 'Unexpected browser_download_url from API: %r' % dl_url
    log('  uploaded OK: %s (%s bytes, state=%s)' % (asset_name, got_size, obj.get('state')))
    return {'name': asset_name, 'size': got_size, 'url': dl_url, 'id': obj.get('id')}


def _anon_download_once(opener, url, expected_size, expect_mz, expect_png, allow_http=False):
    cur = url
    for _ in range(8):
        req = urllib.request.Request(cur, method='GET', headers={'User-Agent': 'xingyu-public-download-check'})
        try:
            resp = opener.open(req, timeout=60)
        except urllib.error.HTTPError as e:
            if e.code in (301, 302, 303, 307, 308) and e.headers.get('Location'):
                nxt = urllib.parse.urljoin(cur, e.headers['Location'])
                e.close()
                assert urllib.parse.urlparse(nxt).scheme in (('https', 'http') if allow_http else ('https',))
                cur = nxt
                continue
            code = e.code
            e.close()
            raise RuntimeError('Anonymous download HTTP %s for %s' % (code, url)) from None
        with resp:
            assert resp.status == 200, 'Expected status 200, got %s for %s' % (resp.status, url)
            cl = resp.headers.get('Content-Length')
            if cl is not None:
                assert int(cl) == expected_size, 'Content-Length mismatch (%s vs %s) for %s' % (cl, expected_size, url)
            head = resp.read(64)
            assert head, 'Empty download body start'
            if expect_mz:
                assert head[:2] == b'MZ', 'Downloaded .exe lacks MZ header'
            if expect_png:
                assert head[:8] == b'\x89PNG\r\n\x1a\n', 'Downloaded .png lacks PNG magic'
        return
    raise RuntimeError('Too many redirects on anonymous download for %s' % url)


def verify_anonymous_download(url, expected_size, expect_mz=False, expect_png=False, fallback_proxy='http://127.0.0.1:7897', _opener_factory=None):
    """Check anonymous download with explicit redirect hops and zero auth headers; retry via fallback proxy on network errors."""
    factory = _opener_factory or make_opener
    direct_opener = factory(None)
    try:
        _anon_download_once(direct_opener, url, expected_size, expect_mz, expect_png)
        return 'direct'
    except RuntimeError:
        raise
    except AssertionError:
        raise
    except Exception as e:
        if not fallback_proxy:
            raise
        log('  [route] anonymous download direct check hit %s; retrying via fallback proxy (still no auth headers)' % type(e).__name__)
    proxy_opener = factory(fallback_proxy)
    _anon_download_once(proxy_opener, url, expected_size, expect_mz, expect_png)
    return 'proxy'


def parse_screenshot_arg(s):
    if '=' in s:
        p, name = s.rsplit('=', 1)
        p = p.strip()
        name = name.strip()
    else:
        p = s.strip()
        name = Path(p).name
    assert Path(p).is_file(), 'Screenshot file not found: %s' % p
    assert name.endswith('.png') and SAFE_ASSET_NAME.match(name), 'Screenshot asset name must be safe .png name: %s' % name
    with open(p, 'rb') as f:
        assert f.read(8) == b'\x89PNG\r\n\x1a\n', 'Not a valid PNG file: %s' % p
    return (p, name)


def main():
    ap = argparse.ArgumentParser(description='Publish XingYu local-bundle installers to public GitHub Release')
    ap.add_argument('--owner', default='monster508')
    ap.add_argument('--repo', default='xingyu-downloads')
    ap.add_argument('--private-source-repo', default='xingyu-focuspet')
    ap.add_argument('--tag', default='v0.15.0')
    ap.add_argument('--release-title', default='星屿伴读 v0.15.0 · 单机本地版安装包')
    ap.add_argument('--exe', required=True, help='Windows x64 NSIS .exe installer path')
    ap.add_argument('--dmg-arm64', required=True, help='macOS Apple Silicon .dmg path')
    ap.add_argument('--dmg-x64', required=True, help='macOS Intel .dmg path')
    ap.add_argument('--screenshot', action='append', default=[],
                    help='Path to verified PNG, optionally local.png=remote-name.png (repeatable)')
    ap.add_argument('--prompt', action='store_true', help='Prompt for token with hidden input instead of keychain/env')
    ap.add_argument('--token-env', default='', help='Specific environment variable name holding the token')
    ap.add_argument('--fallback-proxy', default='http://127.0.0.1:7897',
                    help='Proxy used only if direct connection fails (set "" to disable)')
    ap.add_argument('--upload-proxy', default='', help='Proxy used specifically for uploads.github.com asset uploads')
    ap.add_argument('--dry-run', action='store_true',
                    help='Validate files, checksums, and README copy locally without network or token')
    args = ap.parse_args()

    assert args.owner and args.repo and args.owner != args.repo
    assert re.fullmatch(r'[A-Za-z0-9._-]+', args.tag), 'Unsafe tag name'
    assert_clean_copy(args.release_title, 'release title')

    files = [
        ('Windows 10 / 11（64 位，x64）', args.exe, '.exe'),
        ('macOS（Apple 芯片，arm64）', args.dmg_arm64, '.dmg'),
        ('macOS（Intel 芯片，x86_64）', args.dmg_x64, '.dmg'),
    ]
    for label, p, ext in files:
        assert Path(p).is_file(), 'Installer file not found: %s' % p
        assert Path(p).name.endswith(ext), 'Expected %s file, got %s' % (ext, p)
        assert SAFE_ASSET_NAME.match(Path(p).name), 'Installer file name must be ASCII safe name (no spaces/CJK for reliable links): %s' % Path(p).name
        size = os.path.getsize(p)
        assert size > 20 * 1024 * 1024, 'Installer file suspiciously small (%s bytes): %s' % (size, p)
    with open(args.exe, 'rb') as f:
        assert f.read(2) == b'MZ', 'exe file does not start with MZ: %s' % args.exe

    shots = [parse_screenshot_arg(s) for s in args.screenshot]

    tmp_dir = tempfile.mkdtemp(prefix='fp_release_manifest_')
    sha_local = Path(tmp_dir) / 'SHA256SUMS.txt'
    sha_local.write_bytes(build_sha256sums([x[1] for x in files]))
    sha_text = sha_local.read_text(encoding='utf-8')
    log('SHA256SUMS.txt prepared:\n' + sha_text.rstrip())

    if args.dry_run:
        gh = None
        owner, repo, tag = args.owner, args.repo, args.tag
        repo_html = 'https://github.com/%s/%s' % (owner, repo)
        issues_url = repo_html + '/issues'
        release_html = repo_html + '/releases/tag/' + tag
        placeholder_base = '%s/releases/download/%s/' % (repo_html, tag)
        dl_rows = []
        for label, p, _ in files:
            nm = Path(p).name
            dl_rows.append((label, nm, placeholder_base + nm, os.path.getsize(p)))
        notes = build_release_notes(tag, dl_rows, placeholder_base + 'SHA256SUMS.txt', issues_url)
        shot_urls = {nm: placeholder_base + nm for _, nm in shots}
        readme = build_readme(tag, repo_html, issues_url, release_html, dl_rows, placeholder_base + 'SHA256SUMS.txt', shot_urls)
        log('DRY_RUN_OK readme_chars=%d notes_chars=%d (placeholders used only for dry-run check, never published)' % (len(readme), len(notes)))
        shutil.rmtree(tmp_dir, ignore_errors=True)
        return

    token = resolve_token(args)
    gh = GitHubClient(token, fallback_proxy=args.fallback_proxy, upload_proxy=args.upload_proxy or None)
    try:
        verify_private_source_repo(gh, args.owner, args.private_source_repo)
        repo_info = ensure_public_repo(gh, args.owner, args.repo)
        repo_path = '/repos/%s/%s' % (args.owner, args.repo)
        default_branch = repo_info.get('default_branch') or 'main'
        repo_html_url = repo_info['html_url']
        issues_url = repo_html_url + '/issues'

        st, rel = None, None
        try:
            st, rel = gh.api('GET', '%s/releases/tags/%s' % (repo_path, args.tag))
        except HttpError as e:
            if e.code != 404:
                raise
            log('Creating new release for tag %s on branch %s...' % (args.tag, default_branch))
            _, rel = gh.api('POST', repo_path + '/releases', body={
                'tag_name': args.tag,
                'target_commitish': default_branch,
                'name': args.release_title,
                'body': 'Initial release notes (updating after asset upload).',
                'draft': False,
                'prerelease': False,
                'generate_release_notes': False,
            }, ok=(201,), timeout=90)
        release_id = rel['id']
        release_html_url = rel.get('html_url') or (repo_html_url + '/releases')

        uploaded = {}
        dl_rows = []
        for label, p, _ in files:
            info = upload_asset(gh, 'https://uploads.github.com', release_id, repo_path, p)
            uploaded[info['name']] = info
            dl_rows.append((label, info['name'], info['url'], info['size']))

        sha_info = upload_asset(gh, 'https://uploads.github.com', release_id, repo_path, str(sha_local), content_type='text/plain; charset=utf-8')
        uploaded[sha_info['name']] = sha_info

        shot_urls = {}
        for p, name in shots:
            info = upload_asset(gh, 'https://uploads.github.com', release_id, repo_path, p, asset_name=name, content_type='image/png')
            uploaded[info['name']] = info
            shot_urls[name] = info['url']

        notes = build_release_notes(args.tag, dl_rows, sha_info['url'], issues_url)
        gh.api('PATCH', '%s/releases/%s' % (repo_path, release_id), body={
            'tag_name': args.tag,
            'name': args.release_title,
            'body': notes,
            'draft': False,
            'prerelease': False,
        })

        readme_text = build_readme(args.tag, repo_html_url, issues_url, release_html_url, dl_rows, sha_info['url'], shot_urls)
        sha_readme = None
        try:
            _, rfile = gh.api('GET', '%s/contents/README.md?ref=%s' % (repo_path, urllib.parse.quote(default_branch)))
            sha_readme = rfile.get('sha') if isinstance(rfile, dict) else None
        except HttpError as e:
            if e.code != 404:
                raise
        payload = {
            'message': 'docs: update %s local installer download README and links' % args.tag,
            'content': base64.b64encode(readme_text.encode('utf-8')).decode('ascii'),
            'branch': default_branch,
        }
        if sha_readme:
            payload['sha'] = sha_readme
        gh.api('PUT', '%s/contents/README.md' % repo_path, body=payload, ok=(200, 201), timeout=60)

        # Final verification (no auth needed for public checks, but use auth only for private-source check)
        verify_private_source_repo(gh, args.owner, args.private_source_repo)
        _, pub_check = gh.api('GET', repo_path)
        assert pub_check.get('private') is False and pub_check.get('has_issues') is True

        log('Verifying login-free anonymous download (no Authorization header sent, first 64 bytes only)...')
        for label, p, _ in files:
            nm = Path(p).name
            verify_anonymous_download(uploaded[nm]['url'], uploaded[nm]['size'], expect_mz=nm.endswith('.exe'), fallback_proxy=args.fallback_proxy)
            log('  anonymous download OK: %s' % nm)
        verify_anonymous_download(sha_info['url'], sha_info['size'], fallback_proxy=args.fallback_proxy)
        log('  anonymous download OK: SHA256SUMS.txt')
        for _, name in shots:
            verify_anonymous_download(shot_urls[name], uploaded[name]['size'], expect_png=True, fallback_proxy=args.fallback_proxy)
            log('  anonymous download OK: %s' % name)

        log('ALL_PUBLISH_CHECKS_OK')
        log('Repo page: %s' % repo_html_url)
        log('Issues page: %s' % issues_url)
        log('Release page: %s' % release_html_url)
        for label, name, url, size in dl_rows:
            log('Download [%s]: %s (%s bytes)' % (label, url, size))
        log('SHA256SUMS: %s' % sha_info['url'])
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


if __name__ == '__main__':
    main()
