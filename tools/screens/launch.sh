#!/bin/bash
# usage: launch.sh <test vault> <dir with squashfs-root>
V="$1"; D="${2:-.}"; ID=vault0000000001; CFG=$(dirname "$0")/cfg
pgrep -f "Xvfb :99" >/dev/null || (Xvfb :99 -screen 0 1400x900x24 >/dev/null 2>&1 &); sleep 1
mkdir -p $CFG/obsidian; printf '{"vaults":{"%s":{"path":"%s","ts":1,"open":true}},"frame":"native","updateDisabled":true}' "$ID" "$V" > $CFG/obsidian/obsidian.json
pkill -x obsidian; sleep 1
DISPLAY=:99 XDG_CONFIG_HOME=$CFG nohup $D/squashfs-root/obsidian --no-sandbox --remote-debugging-port=9222 --disable-gpu --force-device-scale-factor=1 --password-store=basic --disable-dev-shm-usage >/dev/null 2>&1 &
