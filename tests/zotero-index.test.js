const Zmod = require(require("path").join(__dirname, "../src/") + "sources/zotero.js"); const Z = Zmod.Zotero;
let ok = 0, bad = 0; const t = (c, m) => { if (c) ok++; else { bad++; console.log("✗", m); } };
(async () => {
  const z = Object.create(Z.prototype); z.S = { conf: () => ({}) }; z.T = (a, b) => b; z.state = {};
  let lib = new Map(), clock = 0, calls = [];
  const add = (key, title, fam, v) => lib.set(key, { key, data: { key, version: v, dateModified: ++clock, itemType: "journalArticle", title, creators: [{ creatorType: "author", lastName: fam }], date: "2025" } });
  for (let i = 0; i < 250; i++) add("K" + i, i === 7 ? "Hic sunt leones" : "Title " + i, i === 7 ? "Vic\\ua" : "Author" + i, 5);
  z.mode = async () => "local";
  z.get = async (p) => { calls.push(p); const u = new URLSearchParams(p.split("?")[1]), start = +u.get("start"), lim = +u.get("limit");
    let all = [...lib.values()]; if (u.get("sort") === "dateModified") all.sort((a, b) => b.data.dateModified - a.data.dateModified); return { json: all.slice(start, start + lim) }; };
  t(z.index() === null, "prima dată: null, pornește citirea");
  const I = await z.indexReady(5000); t(I && I.items.size === 250 && calls.length === 3, "250 de surse în 3 cereri: " + I?.items.size + "/" + calls.length);
  t(I.items.get("K7").authors[0].family === "Vică", "LaTeX: " + I.items.get("K7").authors[0].family);
  calls = []; z._zi.at = 0; await z.fresh(); t(calls.length === 1 && z._zi.rev === I.rev, "fără schimbări: o cerere, nimic nou: " + calls.length);
  add("NEW", "Sharing information", "Marin", 9);
  calls = []; const I2 = await z.fresh(); t(z._zi.items.has("NEW") === false && calls.length === 0, "indexul are sub 5 s: nu cere");
  z._zi.at = 0; calls = []; const I3 = await z.fresh(); t(I3.items.has("NEW") && I3.rev === I.rev + 1 && calls.length === 1, "sursa nouă: o cerere, apare acum: " + calls.length);
  lib.get("K3").data.title = "Changed title"; lib.get("K3").data.version = 10; lib.get("K3").data.dateModified = ++clock;
  for (let i = 0; i < 30; i++) { add("B" + i, "Batch " + i, "Imp", 11); }   // un import de 30 + o modificare
  z._zi.at = 0; calls = []; const I4 = await z.fresh(2000); t(I4.items.get("K3").title === "Changed title" && I4.items.has("B29") && calls.length === 2, "import de 30 + o modificare: " + calls.length + " cereri");
  console.log(`${ok} passed, ${bad} failed`);
})();
