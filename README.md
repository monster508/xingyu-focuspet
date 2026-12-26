# 星屿伴读（FocusPet）

像素风学习专注 + 养宠换装 + 农场种菜的软件。源码开源（MIT），**拉到自己电脑本地运行就能用**。

![界面预览](docs/images/screenshot-focus-home.png)

## 怎么用（只要 3 步）

只需要电脑装有 **Python 3.10 或更新版本**（python.org 可下载）。不用 `pip install` 任何包，也不用配服务器。

**1. 把代码下载到自己电脑**

```bash
git clone https://github.com/monster508/xingyu-focuspet.git
cd xingyu-focuspet
```

不会用 Git 就点 GitHub 右上角绿色 `Code` → `Download ZIP`，解压后进入文件夹。

**2. 启动**

- Mac / Linux 终端运行：`python3 server.py`
- Windows 终端运行：`py -3 server.py`（或直接双击 `启动软件-Windows.bat`）
- Mac 也可以直接双击 `启动软件-macOS.command`

**3. 打开浏览器玩**

地址栏输入 `http://127.0.0.1:8765`（启动时一般会自动弹出）。在页面里注册账号或点「先试玩一下」就能用。停止的话回终端按 `Ctrl + C`。

## 几句实话

- **登录只有账号密码**：微信登录已删掉，登录页只有账号密码登录/注册和「先试玩一下」。
- **都是普通用户**：拉代码运行后，注册和试玩进去的全是普通用户。超级管理者只有作者本人，代码里不开放网页认领，也没有谁第一个注册就自动当超管的规则。
- **不花 AI 的钱**：默认没配 AI Key，AI 对话会提示未配置，专注、养宠、农场、好友互访等其他功能随便玩，不扣一分钱。想开 AI 对话就自己建一个本地 `config.json` 填 `llm.api_key`（别上传这个文件）。
- **数据在你自己电脑**：存档都在本机 `data/` 文件夹里，下次启动自动接着玩。

## 开源协议

[MIT](LICENSE)：可自由下载到自己电脑使用和修改，请保留版权与许可声明。
