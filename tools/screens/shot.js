// copiază pluginul în seiful de test, îl repornește și face capturi: node reload.js [nume] [js de rulat înainte]
const L = require("./cdp.js"), fs = require("fs");
(async () => { const c = await L.open(), name = process.argv[2] || "home", pre = process.argv[3];
  for (const f of ["main.js", "styles.css", "manifest.json"]) fs.copyFileSync(require("path").join(__dirname, "../../", f), process.env.TX_VAULT + "/.obsidian/plugins/texere/" + f);
  await c.send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 900, deviceScaleFactor: 1, mobile: false });
  await c.ev(async () => { await app.plugins.disablePlugin("texere"); await app.plugins.enablePlugin("texere"); return 1; });
  await c.wait(3000);
  await c.ev(async () => { document.querySelectorAll(".modal-close-button").forEach(b => b.click()); const cmd = Object.keys(app.commands.commands).find(k => /^texere:(.*home|open)$/i.test(k)); if (cmd) app.commands.executeCommandById(cmd); return cmd; });
  await c.wait(2500);
  if (pre) { console.log(await c.ev(pre)); await c.wait(2500); }
  await c.shot(name); c.done(); })();
