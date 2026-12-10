# Screenshots of the real app

Runs Obsidian headless (Xvfb) on a test vault with the current build of Texere, then takes screenshots over the DevTools protocol.

1. Get the Obsidian AppImage and unpack it once: `./Obsidian.AppImage --appimage-extract` (gives `squashfs-root/`).
2. Make a test vault: a copy of the `texere` vault repo, without `.git`.
3. `bash tools/screens/launch.sh <test vault> <folder of squashfs-root>` starts Obsidian with remote debugging on port 9222. The first time, click “Trust author and enable plugins” (`node tools/screens/trust.js`).
4. `npm run build`, then `TX_VAULT=<test vault> node tools/screens/shot.js home` copies the plugin into the vault, reloads it, opens the home page and writes `tools/screens/shots/home.png`. A third argument is JavaScript run in the app before the screenshot (e.g. to open Insights).
