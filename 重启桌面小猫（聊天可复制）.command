#!/bin/zsh
DIR="$(cd "$(dirname "$0")" && pwd)"
BIN="$DIR/desktop-pet/FocusPetCat.app/Contents/MacOS/FocusPetCat"
ST="${FOCUSPET_STATE_FILE:-$DIR/data/desktop-pet-live.json}"

if [ ! -x "$BIN" ]; then
  echo "未找到桌面小猫程序：$BIN"
  read -r "?按回车关闭窗口…"
  exit 1
fi

python3 - "$BIN" <<'PY'
import os, signal, subprocess, sys, time
bin_path = sys.argv[1]
def pids():
    out = subprocess.run(['ps', '-axo', 'pid=,args='], capture_output=True, text=True).stdout
    res = []
    for line in out.splitlines():
        parts = line.strip().split(None, 1)
        if len(parts) == 2 and parts[1].strip() == bin_path:
            try: res.append(int(parts[0]))
            except ValueError: pass
    return res

for pid in pids():
    try: os.kill(pid, signal.SIGTERM)
    except ProcessLookupError: pass
for _ in range(50):
    if not pids(): break
    time.sleep(0.1)
for pid in pids():
    try: os.kill(pid, signal.SIGKILL)
    except ProcessLookupError: pass
PY

FOCUSPET_STATE_FILE="$ST" python3 - "$BIN" <<'PY'
import os, subprocess, sys
subprocess.Popen([sys.argv[1]], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True, env=dict(os.environ))
PY

echo "桌面小猫已重新启动，聊天窗口内的文字现在可以拖选、⌘C 或点击「复制」啦。"
echo "本窗口可直接关闭。"
