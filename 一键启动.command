#!/bin/bash
set -e
cd "$(dirname "$0")"
PORT=8765
while lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; do PORT=$((PORT + 1)); done
URL="http://127.0.0.1:${PORT}/"
echo "嘎抛饭喂奶蛙 已启动: ${URL}（关闭窗口或按 Ctrl+C 停止）"
(sleep 0.5 && open "$URL") &
exec python3 -m http.server "$PORT" --bind 127.0.0.1 --directory dist
