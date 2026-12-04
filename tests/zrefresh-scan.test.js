const ob = require("obsidian"); class TFile { constructor(p) { this.path = p; this.extension = "md"; } } ob.TFile = TFile;
const R = require(require("path").join(__dirname, "../src/") + "sources/zrefresh.js");
let ok = 0, bad = 0; const t = (c, m) => { if (c) ok++; else { bad++; console.log("✗", m); } };
(async () => {
  const files = [new TFile("1. References/Reading Notes/A.md"), new TFile("1. References/Reading Notes/B.md"), new TFile("1. References/Reading Notes/C.md")];
  const fms = { "1. References/Reading Notes/A.md": { id: "a_x_2021", title: "Old title", issued: { "date-parts": [[2021]] }, year: "2021", DOI: "10.1234/abc" },
    "1. References/Reading Notes/B.md": { id: "b_y_2020", title: "Same", issued: { "date-parts": [[2020]] } },
    "1. References/Reading Notes/C.md": { id: "c_z_2019", title: "Not in Zotero" } };
  const items = new Map([["ZA", { title: "New title", doi: "10.1234/abc", zotero: { key: "ZA", csl: { title: "New title", DOI: "10.1234/abc", issued: { "date-parts": [[2022]] } } } }],
                         ["ZB", { title: "Same", zotero: { key: "ZB", csl: { title: "Same", issued: { "date-parts": [[2020]] } } } }]]);
  const conf = {}; const S = { T: (a, b) => b, conf: () => conf, save: async () => {}, litDir: () => "1. References/",
    zotero: { mode: async () => "local", fresh: async () => ({ items }), indexReady: async () => ({ items }), withCsl: async x => x, repairCsl: async () => ({}) },
    app: { metadataCache: { getFileCache: f => ({ frontmatter: fms[f.path] }) }, vault: { getMarkdownFiles: () => files },
      fileManager: { processFrontMatter: async (f, fn) => fn(fms[f.path]) } } };
  const r = await R.scan(S);
  t(r.checked === 3 && r.found === 2 && r.changes.length === 1, `verificate/găsite/schimbate: ${r.checked}/${r.found}/${r.changes.length}`);
  t(r.changes[0].d.map(x => x.f).join(",") === "title,issued", "câmpuri: " + r.changes[0].d.map(x => x.f));
  t(conf.zoteroKeys?.a_x_2021 === "ZA", "cheia Zotero ținută minte");
  r.changes[0].d[0].on = false;   // titlul debifat
  await R.apply(S, r.changes);
  const a = fms["1. References/Reading Notes/A.md"];
  t(a.title === "Old title" && a.issued["date-parts"][0][0] === 2022 && a.year === "2022" && a.id === "a_x_2021", "aplicat: " + JSON.stringify(a));
  console.log(`${ok} passed, ${bad} failed`);
})();
