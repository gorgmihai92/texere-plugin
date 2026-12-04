const path = require("path"); const R = require("path").join(__dirname, "../src/") + "/";
const Texere = require(R + "main.js");
// fake vault
function mkApp() {
  const files = new Map(), fm = new Map(), graph = { s: "{}" };
  const file = p => ({ path: p, name: p.split("/").pop(), basename: p.split("/").pop().replace(/\.md$/, "") });
  const parseFm = t => { const m = /^---\n([\s\S]*?)\n---/.exec(t); if (!m) return {}; const o = {}; let k = null; for (const l of m[1].split("\n")) { const a = /^(\S[^:]*):\s*(.*)$/.exec(l); if (a) { k = a[1]; o[k] = a[2] ? a[2] : []; } else { const b = /^\s+-\s+"?(.*?)"?$/.exec(l); if (b && k) o[k].push(b[1]); } } return o; };
  const app = { files, vault: { configDir: ".obsidian",
      getMarkdownFiles: () => [...files.keys()].filter(p => p.endsWith(".md")).map(file),
      getAbstractFileByPath: p => files.has(p) ? file(p) : ([...files.keys()].some(k => k.startsWith(p + "/")) ? { path: p, children: [] } : null),
      createFolder: async () => {}, create: async (p, t) => { if (files.has(p)) throw new Error("exists"); files.set(p, t); fm.set(p, parseFm(t)); },
      adapter: { read: async () => graph.s, write: async (f, t) => { graph.s = t; } } },
    metadataCache: { getFileCache: f => ({ frontmatter: fm.get(f.path) }) },
    fileManager: { processFrontMatter: async (f, fn) => { const o = fm.get(f.path); fn(o); } },
    workspace: { getLeavesOfType: () => [] }, graph, fm };
  return app;
}
(async () => {
  let ok = 0, n = 0; const t = (c, m) => { n++; if (c) ok++; else console.log("FAIL", m); };
  const mk = (settings) => { const P = Object.create(Texere.prototype); P.app = mkApp(); P.settings = settings; P.save = async () => {}; P.T = (a, b) => b; P.mod = () => null; P.sourcesApi = () => null; return P; };
  const [phil, theo] = Texere.prototype.maps();
  // 1. vechi: doar Filosofia, neîntrebat
  let P = mk({ onboarded: true });
  t(P.mapWanted(phil) && !P.mapWanted(theo), "legacy wanted");
  let n1 = await P.createMap(phil); t(n1 === 435, "phil created " + n1);
  let st = await P.mapStatus(theo); t(st.have === 0, "theology not present though shared notes exist: " + st.have);
  t(st.folder === "Disciplines/Theology", "theology next to philosophy: " + st.folder);
  const VU = require(R + "core/vaultupdates.js"); const steps = new VU.VaultUpdates(P).steps; const off = steps.find(s => s.id === "map-theology-1");
  t(await off.ready(P) && await off.need(P), "offer ready+need");
  // accept
  const msg = await off.run(P); console.log(msg);
  t(P.settings.fields.chosen.includes("philosophy") && P.settings.fields.chosen.includes("theology"), "seeded chosen: " + P.settings.fields.chosen);
  st = await P.mapStatus(theo); t(st.have === st.total, "theology complete " + st.have + "/" + st.total);
  t(!(await off.need(P)), "no more offer");
  t(!P.app.files.has("Disciplines/Theology/Authors/Thomas Aquinas.md"), "no duplicate Aquinas");
  t(P.app.fm.get("Disciplines/Philosophy/Authors/Thomas Aquinas.md").discipline.includes("[[Theology]]"), "Aquinas joined theology");
  t((await P.mapStatus(phil)).have === 435, "phil still full");
  const g = JSON.parse(P.app.graph.s).colorGroups; t(g.length === 14 && g.some(x => x.query.includes("Disciplines/Theology/Concepts")), "graph groups " + g.length);
  // 2. nou: alege doar Teologia
  P = mk({ onboarded: false });
  t(!(await off.ready(P)), "not ready before setup");
  await P.chooseField("theology"); await P.chooseField("philosophy", false); await P.createMap(theo);
  t(!P.mapWanted(phil) && P.mapWanted(theo), "only theology wanted");
  st = await P.mapStatus(theo); t(st.have === st.total && st.folder === "Disciplines/Theology", "theology alone " + st.have + " " + st.folder);
  t(P.app.files.has("Disciplines/Theology/Authors/Thomas Aquinas.md"), "Aquinas in theology");
  t((await P.mapStatus(phil)).have === 0, "philosophy absent");
  t(!(await off.need(P)), "chosen: no offer");
  // later philosophy
  await P.createMap(phil); t(P.app.fm.get("Disciplines/Theology/Authors/Thomas Aquinas.md").discipline.includes("[[Philosophy]]"), "reverse join");
  // 3. declined
  P = mk({ onboarded: true, fields: { asked: true, chosen: ["philosophy"], declined: ["theology"] } });
  t(!(await off.need(P)), "declined: no offer");
  // 4. none chosen
  P = mk({ onboarded: true, fields: { asked: true, chosen: [], declined: ["philosophy", "theology"] } });
  t(!P.mapWanted(phil) && !P.mapWanted(theo), "none");
  // 5. all four, offers for art and anthropology
  P = mk({ onboarded: true, fields: { asked: true, chosen: ["philosophy"] } });
  const [, , art, anth] = Texere.prototype.maps(); await P.createMap(phil);
  const st2 = new VU.VaultUpdates(P).steps;
  for (const id of ["map-art-1", "map-anthropology-1"]) { const o = st2.find(s => s.id === id); t(o && await o.ready(P) && await o.need(P), id); t(/^New map: /.test(o.text(P).en), "text " + id); await o.run(P); t(!(await o.need(P)), "after " + id); }
  for (const m of [art, anth]) { const x = await P.mapStatus(m); t(x.have === x.total, m.id + " complete " + x.have + "/" + x.total); }
  t((await P.mapStatus(phil)).have === 435, "phil intact");
  t(P.app.fm.get("Disciplines/Philosophy/Branches/Aesthetics.md").discipline.includes("[[Art]]"), "Aesthetics joined art");
  t(JSON.parse(P.app.graph.s).colorGroups.length === 21, "graph 3 maps " + JSON.parse(P.app.graph.s).colorGroups.length);
  // 6. false positive: own notes with map names, art wrongly chosen by 0.5.12
  P = mk({ onboarded: true, fields: { asked: true, chosen: ["philosophy", "art"] } });
  await P.createMap(phil); for (const x of ["Notes/Leonardo da Vinci.md", "Notes/Painting.md", "Notes/Fresco.md"]) await P.app.vault.create(x, "x");
  t((await P.mapStatus(art)).have === 0, "art not present from stray notes");
  const vu = new VU.VaultUpdates(P); vu.st.done.push("map-art-1"); await vu.fixMaps();
  t(!P.settings.fields.chosen.includes("art") && P.settings.fields.chosen.includes("philosophy"), "art unchosen " + P.settings.fields.chosen);
  t(!vu.st.done.includes("map-art-1"), "art offer back");
  console.log(ok + "/" + n);
})().catch(e => console.error(e));
