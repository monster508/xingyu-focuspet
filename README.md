# 星屿伴读（FocusPet）

一个像素风的「学习专注 + 养宠换装 + 农场种菜」软件。代码全部公开（MIT 协议）。

**现在只保留一种用法：把代码拉取（或下载 ZIP）到你自己的电脑上，在本机运行。**

## 先看懂这 5 句话

1. **在自己电脑本地跑，不开公网服务**：不提供安装包下载，也不提供现成的公网网址。每个人把代码拿到自己电脑上启动，用浏览器打开本机地址就能玩。
2. **登录方式只留一种**：登录页只有「用户名 + 密码」登录/注册，以及「先试玩一下」按钮。**微信扫码登录已经删掉**（登录页按钮、弹窗和后端登录接口都已关闭）。
3. **超级管理者只有作者本人有**：任何新拉代码运行起来的实例里，注册账号和「先试玩一下」账号一律是普通用户（`isManager=false`）。网页认领入口和认领接口已永久关闭，也没有「第一个注册的人自动成为超管」的规则；超级管理者只由作者本人在自己的数据库中直接指定。
4. **不配 AI Key 不花一分钱**：不配模型 API Key 时，AI 聊天会提示未配置，但专注计时、养宠、换装、房间布置、农场、好友互访等其它功能全部能正常玩。
5. **数据只存在你自己的电脑上**：账号和存档保存在本机 `data/` 目录的 SQLite 数据库文件里，不会发给作者或任何第三方。

## 界面预览

![专注主页](docs/images/screenshot-focus-home.png)
![房间与农场](docs/images/screenshot-room-farm.png)
![AI 对话设置](docs/images/screenshot-ai-settings.png)

---

## 在自己电脑上跑起来（3 步）

只需要电脑装了 **Python 3.10 或更新版本**（去 python.org 下载安装即可）。后端只用 Python 自带的标准库，**不需要运行 `pip install` 安装任何东西**。

### 第 1 步：把代码下载到自己电脑

- 会用 Git 的，在终端执行：
  ```bash
  git clone https://github.com/monster508/xingyu-focuspet.git
  cd xingyu-focuspet
  ```
- 不会 Git 的：点 GitHub 页面右上角绿色 `Code` 按钮，选 `Download ZIP`，下载后解压，再打开终端进入解压出来的文件夹（确认里面有 `server.py`）。

### 第 2 步：启动程序（二选一）

- **方式 A：直接双击启动脚本**
  - macOS：双击 `启动软件-macOS.command`（首次若被系统拦截，右键它 →「打开」）。
  - Windows：双击 `启动软件-Windows.bat`。
- **方式 B：在终端敲一行命令**
  - macOS / Linux：`python3 server.py`
  - Windows（若提示找不到 `python3`）：`py -3 server.py`

### 第 3 步：浏览器打开本机地址

启动后浏览器通常会自动弹出页面；没自动弹就手动在浏览器地址栏输入：

```
http://127.0.0.1:8765
```

进去之后自己注册一个账号（或点「先试玩一下」）就能开始玩了。

- **端口被占用时换端口**：`python3 server.py --port 8766`，浏览器对应打开 `http://127.0.0.1:8766`。
- **不想自动弹浏览器**：加 `--no-browser`，例如 `python3 server.py --no-browser`。
- **停止软件**：回到终端按 `Ctrl + C`，或直接关掉启动脚本那个黑色终端窗口。
- **存档在哪**：就在文件夹里的 `data/` 目录。下次再运行同一个文件夹，账号和存档还在；删掉 `data/` 再启动则会重新建一个空数据库。

## 可选：自己想用 AI 对话怎么办

AI 不是必须的，不配 Key 照样玩所有非 AI 功能。如果你自己有 DeepSeek（或其他 OpenAI 兼容模型）的 API Key，可以在 `server.py` 同级目录新建一个名为 `config.json` 的纯文本文件，写入：

```json
{
  "llm": {
    "provider": "deepseek",
    "api_key": "在这里填你自己的Key"
  }
}
```

保存后重启 `server.py` 生效。`.gitignore` 已经默认忽略 `config.json` 和 `data/`，**不要**把自己的 `config.json` 或 `data/` 文件夹上传到公开仓库或发给别人，否则 Key 和存档会泄露。

## 仓库里这些文件都是干嘛的（大白话版）

- `server.py`、`user_store.py`、`feedback_hub.py`：后端主程序（登录、存档、农场、反馈、可选 AI 转发），本地运行的核心。
- `public/`：浏览器里看到的网页界面、脚本与像素图片素材。
- `启动软件-macOS.command`、`启动软件-Windows.bat`：本机一键启动脚本，双击即可。
- `docs/images/`：README 里展示的三张界面预览截图。
- `desktop-pet/`、`packaging/win_pet.py`：系统桌面上的悬浮小猫的本地源码（macOS 原生与 Windows 脚本）。网页版本身不依赖它，想弄桌面悬浮宠的人可以自己看，不需要就忽略。
- `LICENSE`：MIT 开源许可证。

## 开源说明

- 代码采用 [MIT 协议](LICENSE)，可自由下载到自己电脑使用与修改，需保留版权与许可声明。
- 本仓库只提供本机运行方式；作者不提供成品安装包、不维护公网演示站，也不提供容器或云平台部署模板。
