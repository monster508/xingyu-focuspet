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

如果提示 `8765` 端口被占用，运行下面这条命令换用 `8766`，再打开 `http://127.0.0.1:8766`（注意只复制框里的命令）：

```bash
python3 server.py --port 8766
```

**3. 打开浏览器玩**

地址栏输入 `http://127.0.0.1:8765`（启动时一般会自动弹出）。在页面里注册账号或点「先试玩一下」就能用。停止的话回终端按 `Ctrl + C`。

想用 AI 伙伴聊天的话（可选，不配也能正常玩其它全部功能）：登录后进「设置」→「AI 对话设置」，点「填写我的 API Key」把你自己的模型 Key 粘进去保存就行，支持 DeepSeek、通义千问、智谱 GLM、Kimi 等，或本机 Ollama 免 Key。Key 只保存在你自己电脑的 `data/` 目录里（已被 Git 忽略），不会提交到仓库，不同账号各用各的。

## 作者的心里话

中国科学技术大学大二的一名联培生，用科大的免费额度做的第一款软件。希望大家可以喜欢，若有不足请及时指出；如果效果好希望大家多多支持，也希望得到大家的意见。现在可能你和好朋友之间没办法互动，现在也是在适应阶段，后面如果反响好可能会出软件，敬请期待……
- 这个软件是是就是融合了作者的很多的小的**idea**，所以功能比较多，也是第一次的尝试嘿嘿
- 由于现在数据没有同步，所以有什么想法或者反馈欢迎大家联系（邮箱：bukao660bugaiming@qq.com）

## 开源协议

[MIT](LICENSE)：可自由下载到自己电脑使用和修改，请保留版权与许可声明。
