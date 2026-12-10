// CDP direct: ev(fnString or fn, arg) → value; shot(name, clip); mouse(type,x,y); key
const fs = require("fs");
module.exports.open = async () => {
  const list = await (await fetch("http://127.0.0.1:9222/json/list")).json();
  const t = list.find(x => x.type === "page" && /obsidian\.md/.test(x.url));
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (fn, arg) => { const expr = typeof fn === "function" ? `(${fn})(${JSON.stringify(arg)})` : fn;
    const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails).slice(0, 500)); return r.result?.result?.value; };
  const shot = async (n, clip) => { const r = await send("Page.captureScreenshot", clip ? { format: "png", clip: { ...clip, scale: 1 } } : { format: "png" }); fs.writeFileSync(__dirname + "/shots/" + n + ".png", Buffer.from(r.result.data, "base64")); };
  const mouse = (type, x, y, extra = {}) => send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1, ...extra });
  const click = async (x, y) => { await mouse("mouseMoved", x, y); await mouse("mousePressed", x, y); await mouse("mouseReleased", x, y); };
  const drag = async (x0, y0, x1, y1, steps = 12) => { await mouse("mouseMoved", x0, y0); await mouse("mousePressed", x0, y0); for (let i = 1; i <= steps; i++) await mouse("mouseMoved", x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps, { buttons: 1 }); await mouse("mouseReleased", x1, y1); };
  const key = async (key, code, mods = 0) => { await send("Input.dispatchKeyEvent", { type: "keyDown", key, code, modifiers: mods }); await send("Input.dispatchKeyEvent", { type: "keyUp", key, code, modifiers: mods }); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  return { ev, shot, mouse, click, drag, key, wait, send, done: () => ws.close() };
};
