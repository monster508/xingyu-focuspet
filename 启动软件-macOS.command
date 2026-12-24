#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! python3 -c 'import sys;sys.exit(sys.version_info<(3,10))' 2>/dev/null; then
  echo "请先从 https://www.python.org/downloads/macos/ 安装 Python 3.10 或更高版本。"
  read -r -p "按回车退出"
  exit 1
fi
python3 server.py "$@" || read -r -p "请查看上面的提示。按回车退出"
