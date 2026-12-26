# 星屿伴读（FocusPet）

像素风学习养宠与专注陪伴软件。支持专注计时、像素宠物养成与换装、房间布置、农场种植与好友互访、每日签到与图鉴、天气氛围、管理员后台与意见反馈，以及可选的 AI 对话陪伴。

- **纯 Python 标准库 + SQLite 后端**：运行不需要 `pip install` 任何第三方包，Python 3.10+ 即可启动。
- **两种用法**：下载打包好的桌面安装包（普通用户最省事），或自己部署 Python 网页版（让任何人点开一个网址直接玩，不分 Windows / macOS / 手机）。

## 界面预览

![专注主页](https://github.com/monster508/xingyu-downloads/releases/download/v0.15.0/screenshot-focus-home.png)
![房间与农场](https://github.com/monster508/xingyu-downloads/releases/download/v0.15.0/screenshot-room-farm.png)
![AI 对话设置](https://github.com/monster508/xingyu-downloads/releases/download/v0.15.0/screenshot-ai-settings.png)

## 不想自己部署？直接下载安装包

普通用户可以直接下载作者构建好的单机本地安装包（数据存在各自电脑本地，不用服务器）：

- 图文下载页（自动识别系统）：https://monster508.github.io/xingyu-downloads/
- GitHub Releases：https://github.com/monster508/xingyu-downloads/releases

单机本地版支持用户各自填写自己的 AI API Key（或选本机 Ollama），适合个人独立使用。如果你希望朋友点开网址就直接玩、不装软件，请按下面任一方式自行部署网页版。

---

## 部署前必读：数据与费用边界

1. **多人共用一套数据库**：网页版里所有访客连的是同一个后端、同一个 SQLite 数据库。访客可以点「先试玩一下」直接进，也可以各自注册账号。所有数据都保存在部署者的机器上，作者收不到你部署实例里的数据。
2. **访客拿到的都是普通用户权限**：通过网页注册账号和点「先试玩一下」进入的访客一律是普通用户（`isManager=false`）。超级管理者只有你自己用认领密码认领的那 1 个账号，且全站只能认领成功一次；若服务器不设置 `FOCUSPET_MANAGER_CLAIM_CODE`，认领接口直接关闭，任何人都无法通过接口获得超管权限。
3. **AI 费用由部署者承担**：在服务端 `config.json` 或环境变量里配了模型 API Key 后，全站用户发 AI 消息消耗的都是**这个 Key 的额度与余额**。不配 Key 时，专注、养宠、农场等非 AI 功能照常可用，用户点 AI 只会收到「尚未配置大模型 API Key」提示，不会报错崩溃。
4. **网页版与桌面悬浮猫的区别**：纯网页版在浏览器里运行，包含网页内全部养宠与农场功能；系统桌面上的悬浮小猫是独立的原生程序（macOS 为 `desktop-pet/DesktopCat.swift`，Windows 为 `packaging/win_pet.py`），需要额外编译并与后端配对连接，普通自部署可以先不用它。

---

## 方式一：本机直接跑网页版（3 分钟，零依赖）

前置要求：安装 **Python 3.10 或更高版本**（仅标准库）。

```bash
git clone https://github.com/monster508/xingyu-focuspet.git
cd xingyu-focuspet
python3 server.py --host 127.0.0.1 --port 8765
```

Windows 可把最后一行换成 `py -3 server.py`，或直接双击仓库自带的 `启动软件-Windows.bat`；macOS 也可双击 `启动软件-macOS.command`。

启动后浏览器会自动打开 `http://127.0.0.1:8765`（不想自动开浏览器可加 `--no-browser`）。数据库默认建在仓库目录的 `data/` 下，**不会**覆盖你已有的同名配置；仓库里也没有打包任何真实数据库或私有 `config.json`。

---

## 方式二：Docker 部署成公网网页版（朋友点开网址直接玩）

仓库根目录自带 `Dockerfile`、`.dockerignore` 和 `requirements.txt`。默认监听容器内端口 `8765`，同时兼容平台自动注入的 `PORT` 环境变量。

```bash
docker build -t xingyu-web .
docker run -d --name xingyu-web -p 8765:8765 \
  -v xingyu-data:/app/data \
  -e FOCUSPET_MANAGER_CLAIM_CODE="换成你自己的认领密码" \
  xingyu-web
```

- **数据库持久化**：主库和反馈库默认都放在 `/app/data` 下，上面的 `-v xingyu-data:/app/data` 保证容器重建后账号、宠物和农场存档不丢。千万不要省略数据卷，否则平台重启容器后数据会被清空。
- **HTTP 与 HTTPS 的 Cookie 开关**：如果直接通过 `http://服务器IP:8765` 访问，保持默认（不要设 `FOCUSPET_SECURE_COOKIE`）；如果通过 `https://` 域名（包括 Render、Railway 等平台自带的 HTTPS 子域名）访问，必须加上 `-e FOCUSPET_SECURE_COOKIE=1`，否则浏览器不会回传带 Secure 标记的登录 Cookie，表现为登录后立刻掉线。
- **健康检查**：平台健康检查填 `GET /`（返回 200，无需登录）。

### 部署到免费 / 托管平台怎么选

- **Render、Railway、Fly.io 等**：选择从仓库的 `Dockerfile` 部署。免费档常见限制是「15 分钟无请求后休眠，下一个访客首次打开要等几十秒唤醒」以及「免费实例文件系统不持久」，务必配置持久卷，并看清各平台当前免费政策。
- **Hugging Face Spaces（Docker SDK）**：也可以直接跑这个 `Dockerfile`。免费 Space 一段时间无访问会休眠，且国内访问 `hf.space` 域名有时较慢或不稳定。
- **GitHub Pages 不能跑本项目后端**：GitHub Pages 只托管静态 HTML/CSS/JS，运行不了 `server.py` 这个 Python 进程。别人 fork 你的仓库后，GitHub 不会自动帮他生成一个可用的网页版网址，他必须按上面方式把后端跑起来。
- 作者未在本机启动 Docker 守护进程实测镜像构建，但 `Dockerfile` 内的启动命令已在干净检出的代码目录（无 `config.json`）用纯 Python 实测通过。

---

## 首次设置超级管理者（认领）

全新数据库首次启动时，系统会自动建一个 `role='admin'` 的后台账号 `admin`：如果你在环境变量里设了 `FOCUSPET_ADMIN_PASSWORD`（至少 8 位）就用它作为初始密码，否则会随机生成一个 16 位密码并**只在终端日志里打印一次**（形如 `首次管理员账号：admin 密码：...`）。这个账号可登录 `/admin` 数据巡检页。

新版网页里的「超级管理者」（可任免管理员、看意见反馈信箱）需要单独认领一次，且**只能认领一次**：

1. 服务器启动时已设置环境变量 `FOCUSPET_MANAGER_CLAIM_CODE`（认领密码）。
2. 你自己先注册一个普通账号（用户名 2–24 字、不能含冒号；密码至少 6 位且同时含字母和数字），拿到登录 Cookie 后调用认领接口。下面两条命令已实测可用（macOS / Linux / Windows 装有 `curl` 的终端均可，注意把端口和认领密码改成你的值）：

```bash
curl -c fp_cookies.txt -H "Content-Type: application/json" -d "{\"name\":\"我的账号\",\"password\":\"Passw0rd123\"}" http://127.0.0.1:8765/api/register

curl -b fp_cookies.txt -H "Content-Type: application/json" -d "{\"code\":\"MyClaimCode\"}" http://127.0.0.1:8765/api/manager/claim
```

第二条返回 `"isSuperManager": true` 后，刷新网页重新进入，你的账号就拥有最高管理权限，可在网页内的管理者入口查看意见反馈、任免普通管理员（添加管理员时在「管理员团队」按对方 8 位专属 ID、昵称或登录名查找）。认领完成后 `fp_cookies.txt` 可以删除。

## 环境变量与 `config.json` 配置说明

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

> 提醒：千万不要把你私有的 `config.json`、`data/` 目录或 `.sqlite3` 文件提交或上传到公开仓库。`.gitignore` 和 `.dockerignore` 已默认排除它们。

## 自己用 GitHub Actions 构建桌面安装包

仓库 `.github/workflows/build-desktop.yml` 可构建 Windows NSIS 安装包（`.exe`）以及 macOS Apple 芯片（arm64）与 Intel（x64）DMG 安装包，并内置桌面猫与本地后端自检。Fork 本仓库后，在自己的 GitHub 仓库 `Actions` 页手动触发该工作流即可免费构建（公开仓库使用 GitHub 托管 Runner 不扣费）。构建产物可在 Release 工作流中打包发布。

## 目录结构

- `server.py`：主后端 HTTP 服务、API、SQLite 初始化、静态页面托管与 LLM 对话转发。
- `user_store.py`：用户数据与账号存储辅助。
- `feedback_hub.py`：站内意见反馈与相关接口支持。
- `public/`：浏览器前端页面（`index.html`、`app.js`）、像素素材、图标与历史 3D 预览模型（`models/*.glb`，供 `models-demo.html` 预览）。
- `desktop-pet/`：macOS 原生像素桌面猫源码（Swift）。
- `packaging/`：Electron 桌面壳、Windows 桌面宠物（Python）、PyInstaller 后端打包、NSIS/DMG 安装脚本与发布脚本。
- `.github/workflows/`：GitHub Actions 双平台安装包构建与冒烟自检。

## 开源协议与说明

- 代码采用 [MIT 协议](LICENSE)，可自由使用、修改与再部署，但需保留版权与许可声明；AI API、服务器、域名等运行成本由部署者自行承担。
- 仓库内的像素图标与界面素材为项目配套素材；`public/models/` 中的历史 3D `.glb` 模型若来源于第三方模型站点，再分发或商用前请自行核对其原始授权条款。
- 微信扫码登录需要你自己在微信开放平台申请网站应用并配置回调域名，未配置时不影响账号密码登录与试玩。
- 欢迎通过 Issues 提问题或建议，也欢迎提交 Pull Request。
