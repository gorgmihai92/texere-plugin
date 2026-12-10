const L = require("./cdp.js");
(async () => { const c = await L.open();
  await c.ev(() => { const b = [...document.querySelectorAll(".modal button")].find(x => /trust/i.test(x.textContent)); b?.click(); return b?.textContent; }).then(console.log);
  await c.wait(8000);
  // close any further modals (e.g. wizard) only report
  const r = await c.ev(() => ({ loaded: Object.keys(app.plugins.plugins), modal: [...document.querySelectorAll(".modal-title, .modal h2")].map(x => x.textContent).slice(0,3), view: app.workspace.activeLeaf?.view?.getViewType() }));
  console.log(JSON.stringify(r)); await c.shot("after-trust"); c.done(); })();
