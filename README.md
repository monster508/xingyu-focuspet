# 星屿伴读（FocusPet）

一个像素风的「学习专注 + 养宠换装 + 农场种菜」网页软件。源码全部公开（MIT 协议），可以免费拿走自己部署。

## 先看懂这 5 句话（写给第一次来的朋友）

1. **这是网页软件，不是手机 App**：手机上下载代码也跑不起来。正确玩法是：由一台电脑或服务器把程序跑起来，其他人用手机或电脑的**浏览器打开一个网址**就能玩，不分 Windows、Mac 还是手机。
2. **作者不提供成品安装包下载**：如果你想直接玩别人搭好的版本，找搭好的人要一个网址就行；如果你想自己跑一套，看下面「在自己电脑上跑起来（3 步）」。
3. **别人进来的都是普通用户**：访客点「先试玩一下」或者自己注册账号，拿到的都只是普通账号，看不到管理后台。超级管理者全站只有你自己认领的那 1 个账号；如果你不设认领密码，超管认领功能直接关闭，谁都领不了。
4. **不花 AI 的钱也能玩**：服务器不配模型 API Key 时，AI 聊天功能会提示「尚未配置大模型 API Key」，但专注计时、养宠、换装、房间布置、农场、好友互访等其它功能照常能玩，**不会产生任何 AI 接口扣费**。
5. **数据存在你自己的机器上**：谁把程序跑起来，账号和存档就存在谁的电脑上（`data/` 文件夹里的 SQLite 数据库），作者收不到你的数据。

## 界面预览

![专注主页](docs/images/screenshot-focus-home.png)
![房间与农场](docs/images/screenshot-room-farm.png)
![AI 对话设置](docs/images/screenshot-ai-settings.png)

---

## 在自己电脑上跑起来（3 步，不用装任何 Python 库）

只需要电脑装了 **Python 3.10 或更新版本**（后端只用 Python 自带的标准库，`requirements.txt` 里没有要安装的第三方包）。

1. **下载代码**：不会用 Git 的话，直接点本页右上角绿色 `Code` 按钮，选 `Download ZIP`，下载后解压。
2. **打开终端进入解压后的文件夹**（Mac 叫「终端 Terminal」，Windows 叫「PowerShell」，进入后确认里面有 `server.py`）。
3. **运行这一行命令**：
   - macOS / Linux：
     ```bash
     python3 server.py --host 0.0.0.0 --port 8765
     ```
   - Windows（如果上面提示找不到 `python3`，就换成下面这条）：
     ```bash
     py -3 server.py --host 0.0.0.0 --port 8765
     ```
   - 嫌敲命令麻烦，也可以在文件夹里直接双击 `启动软件-macOS.command`（Mac）或 `启动软件-Windows.bat`（Windows）。

**跑起来之后怎么打开**：
- 自己在本机玩：浏览器打开 `http://127.0.0.1:8765`（或点终端里提示的地址）。
- 同一 Wi-Fi 下的手机 / 别的电脑玩：浏览器打开 `http://你这台电脑的局域网IP:8765`（例如 `http://192.168.1.20:8765`）。校园网或公司网络如果开了「设备隔离」，手机可能连不上局域网地址，这时需要用下面的公网服务器方案。
- 关掉软件：回到终端按 `Ctrl + C`。

---

## 进阶内容（普通玩家不用看，点开才展开）

<details>
<summary><b>点这里展开：部署到公网服务器 / Docker、认领超管、AI 与微信配置、桌面安装包自行打包</b></summary>

### 1. 想让别人随时随地用手机打开你的网址（公网部署）

纯前端托管（如 GitHub Pages）**跑不了**这个项目，因为后端是 Python 程序 `server.py`。要让外网随时访问，需要一台一直开机的电脑/云服务器，或者支持 Docker 的托管平台（Render、Railway、Fly.io、Hugging Face Spaces 等）。

仓库根目录自带 `Dockerfile`、`.dockerignore` 和 `requirements.txt`。默认监听容器内端口 `8765`，同时兼容平台自动注入的 `PORT` 环境变量。

```bash
docker build -t xingyu-web .
docker run -d --name xingyu-web -p 8765:8765 \
  -v xingyu-data:/app/data \
  -e FOCUSPET_MANAGER_CLAIM_CODE="换成你自己的认领密码" \
  xingyu-web
```

- **数据库持久化**：主库和反馈库默认都放在 `/app/data` 下，上面的 `-v xingyu-data:/app/data` 保证容器重建后账号、宠物和农场存档不丢。千万不要省略数据卷，否则平台重启容器后数据会被清空。
- **HTTP 与 HTTPS 的 Cookie 开关**：直接通过 `http://服务器IP:8765` 访问时保持默认（不要设 `FOCUSPET_SECURE_COOKIE`）；通过 `https://` 域名（包括平台送的 HTTPS 子域名或隧道网址）访问时，设 `-e FOCUSPET_SECURE_COOKIE=1` 更稳妥，否则部分浏览器可能不回传登录 Cookie，表现为登录后掉线。
  - 注：如果是「同一个后端同时用 http 局域网 IP 和 https 隧道网址」一起访问，保持 `FOCUSPET_SECURE_COOKIE` 不设（为 `0`）两边都能登录。
- **健康检查**：平台健康检查填 `GET /`（返回 200，无需登录；`/api/ping` 未登录会返回 401，不适合当公开健康检查）。
- **免费平台休眠**：免费档常见限制是「一段时间无请求后休眠，下一个访客首次打开要等几十秒唤醒」，务必配置持久卷并看清平台当前免费政策。
- 作者未在本机启动 Docker 守护进程实测镜像构建，但 `Dockerfile` 内的启动命令已在干净检出的代码目录（无 `config.json`）用纯 Python 实测通过。

### 2. 首次设置超级管理者（认领，只能成功一次）

全新数据库首次启动时，系统会自动建一个 `role='admin'` 的后台账号 `admin`：如果你在环境变量里设了 `FOCUSPET_ADMIN_PASSWORD`（至少 8 位）就用它作为初始密码，否则随机生成密码并只在终端日志里打印一次。这个账号可登录 `/admin` 数据巡检页。

新版网页里的「超级管理者」（可任免管理员、看意见反馈信箱）需要单独认领一次：

1. 服务器启动时设置环境变量 `FOCUSPET_MANAGER_CLAIM_CODE`（认领密码）。不设则认领接口关闭。
2. 你自己先通过网页或接口注册一个普通账号（用户名 2–24 字、不含冒号；密码至少 6 位且同时含字母和数字），拿到登录 Cookie 后调用认领接口：

```bash
curl -c fp_cookies.txt -H "Content-Type: application/json" -d "{\"name\":\"我的账号\",\"password\":\"Passw0rd123\"}" http://127.0.0.1:8765/api/register

curl -b fp_cookies.txt -H "Content-Type: application/json" -d "{\"code\":\"MyClaimCode\"}" http://127.0.0.1:8765/api/manager/claim
```

把端口和 `code` 换成你的实际值。第二条返回 `"isSuperManager": true` 后，刷新网页重新进入，你的账号就拥有最高管理权限，可在网页内的管理者入口查看意见反馈、任免普通管理员。认领完成后 `fp_cookies.txt` 可以删除。

### 3. 环境变量与 `config.json` 配置说明

后端不读 `config.json` 也能跑（`WXOK` 为 false 时自动使用账号密码登录）。也可以复制 `config.example.json` 为 `config.json` 后修改，或直接设环境变量：

| 环境变量 / `config.json` 字段 | 作用 | 默认值 |
| --- | --- | --- |
| `FOCUSPET_DB` | 主 SQLite 数据库路径 | `data/focuspet.sqlite3` |
| `FOCUSPET_FEEDBACK_DB` | 意见反馈数据库路径 | `data/focuspet-feedback.sqlite3` |
| `FOCUSPET_MANAGER_CLAIM_CODE` / `manager_claim_code` | 超级管理者认领密码（不设则关闭认领接口） | 空（关闭认领） |
| `FOCUSPET_SUPER_UID` / `super_manager_uid` | 直接指定某个用户 ID 为超管（高级用法） | 未认领时为内置初始值 |
| `FOCUSPET_ADMIN_PASSWORD` | 首次建库时 `admin` 账号初始密码（至少 8 位） | 随机生成并打印一次日志 |
| `FOCUSPET_SECURE_COOKIE` | HTTPS 部署时设为 `1` 开启 Secure Cookie | `0`（`WXOK` 为真时也会开） |
| `llm.provider` / `FOCUSPET_LLM_PROVIDER` | 模型供应商：`deepseek`、`qwen`、`zhipu`（或 `glm`）、`moonshot`（或 `kimi`）、`openai`、`ollama` | `deepseek` |
| `llm.api_key` / `FOCUSPET_LLM_API_KEY` | 模型 API Key（DeepSeek 也兼容读 `DEEPSEEK_API_KEY`） | 空（关闭 AI） |
| `llm.base_url` / `FOCUSPET_LLM_BASE_URL` | 自定义 OpenAI 兼容接口地址 | 按供应商自动填 |
| `llm.model` / `FOCUSPET_LLM_MODEL` | 自定义模型名 | 按供应商自动填 |
| `WECHAT_APPID` / `WECHAT_SECRET` / `WECHAT_REDIRECT_URI`（或 `config.json` 的 `wechat`） | 可选微信扫码登录；回调地址必须是 `https://` 且已按微信要求配置授权域名 | 空（默认账号密码注册登录） |

> 提醒：千万不要把你私有的 `config.json`、`data/` 目录或 `*.sqlite3` 文件提交或上传到公开仓库。`.gitignore` 和 `.dockerignore` 已默认排除它们。

### 4. 桌面悬浮小猫与桌面安装包构建（仅供 Fork 者自行打包）

网页版在浏览器里运行，包含网页内全部养宠与农场功能；系统桌面上的悬浮小猫是独立的原生程序（macOS 为 `desktop-pet/DesktopCat.swift`，Windows 为 `packaging/win_pet.py`），需要额外编译并与后端配对连接。

作者不发布成品桌面安装包。如果你想在桌面客户端里运行，仓库保留了 `.github/workflows/build-desktop.yml`：可在你的 Fork 仓库 `Actions` 页手动触发，自行构建 Windows `.exe` 与 macOS `.dmg`（公开 Fork 仓库使用 GitHub 托管 Runner 不扣费）。

</details>

## 仓库里这些文件都是干嘛的（大白话版）

- `server.py`、`user_store.py`、`feedback_hub.py`：真正的后端程序（管登录、存档、农场、意见反馈和 AI 转发）。**核心就是它们。**
- `public/`：网页前端文件（你打开的网页界面、按钮、像素图片素材都在这里）。`public/models/` 里的 `.glb` 是历史 3D 预览模型，只供 `models-demo.html` 预览，再分发或商用前请自行核对原始授权条款。
- `README.md`、`LICENSE`：就是你现在看的说明书，以及 MIT 开源许可证。
- `Dockerfile`、`.dockerignore`、`requirements.txt`、`config.example.json`：给 Docker / 云托管平台看的配置文件，自己本机直接跑 Python 时完全不用碰它们。
- `desktop-pet/`、`packaging/`、`.github/`：给想自己打包电脑桌面客户端的人用的源码和自动打包脚本，只玩网页版不用管。

## 开源说明

- 代码采用 [MIT 协议](LICENSE)，可自由使用、修改与再部署，需保留版权与许可声明；AI API、服务器、域名等运行成本由部署者自行承担。
- 仓库内的像素图标与界面素材为项目配套素材。
- 微信扫码登录需要自己申请微信开放平台网站应用并配置回调域名，未配置时不影响账号密码注册登录与「先试玩一下」。
- 欢迎通过 Issues 提问题或建议，也欢迎提交 Pull Request。
