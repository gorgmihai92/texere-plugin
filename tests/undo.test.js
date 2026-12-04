const { Undo } = require(require("path").join(__dirname, "../src/") + "core/undo.js");
global.window = {}; let ok = 0, n = 0; const t = (c, m) => { n++; if (c) ok++; else console.log("FAIL", m); };

(async () => {
  const files = new Map([["A/n.md", Buffer.from("note")], ["A/img.png", Buffer.from([1,2,3])]]);
  const mk = p => files.has(p) ? { path: p, name: p.split("/").pop(), stat: { size: files.get(p).length } } : null;
  const folder = { path: "A", name: "A", children: [mk("A/n.md"), mk("A/img.png")] };
  const V = { trash: async f => { for (const k of [...files.keys()]) if (k === f.path || k.startsWith(f.path + "/")) files.delete(k); },
    readBinary: async f => files.get(f.path), getAbstractFileByPath: p => files.has(p) ? mk(p) : null, createFolder: async () => {}, createBinary: async (p, d) => files.set(p, d) };
  const P = { app: { vault: V }, settings: {}, T: (a, b) => b, registerDomEvent() {}, register() {} };
  const U = new Undo(P); let added = null; U.add = s => { added = s; };
  U.lastInput = Date.now(); await V.trash(folder, true);
  t(files.size === 0 && added?.files.length === 2 && added.folders[0] === "A", "snapshot");
  await U.restore([added]); t(files.size === 2 && files.get("A/n.md").toString() === "note", "restore");
  U.lastInput = 0; added = null; files.set("x.md", Buffer.from("x")); await V.trash(mk("x.md")); t(added === null, "no snapshot without user input"); console.log(ok + "/" + n);
})();
