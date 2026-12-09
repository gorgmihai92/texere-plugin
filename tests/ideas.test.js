// Insights · ideile: conceptele ordonate după material, „gata de scris”, rândul de prezentare
const { ResearchMixin } = require("../src/insights/research.js");
let ok = 0, n = 0; const t = (c, m) => { n++; if (c) ok++; else console.log("FAIL", m); };
const P = Object.assign(Object.create(null), ResearchMixin);
P.T = (a, b) => b; P.en = true; P.scanCache = { at: 1 };
P.plural = (k, a, b, c, d) => `${k} ${k === 1 ? c : d}`;
P.termOf = p => p.split("/").pop().replace(/\.md$/, "");
P.app = { vault: { getAbstractFileByPath: p => ({ path: p }) } };
const it = (path, tag, notes) => ({ path, h: { ln: Math.random(), tag, n: notes ? ["mine"] : [] }, stance: tag, info: { label: path } });
const DATA = {
  "C/Happiness.md": [it("a", "disagree", 1), it("b", "claim", 1), it("c", "question"), it("a", "claim")],
  "C/Virtue.md": [it("a", "claim")],
  "C/Being.md": [it("a", "claim"), it("b", "claim"), it("c", "claim")],   // ambiguu: nu intră
};
P.researchIndex = () => ({ by: new Map(Object.keys(DATA).map(k => [k, { hls: DATA[k], heads: [], own: k === "C/Virtue.md" ? [{ path: "x" }] : [] }])) });
P.mapData = p => DATA[p]; P.citedWhere = () => null;
const l = P.ideas(5);
t(l.length === 2 && l[0].name === "Happiness" && l[1].name === "Virtue", "order and ambiguous words skipped: " + l.map(x => x.name));
t(P.ideaTags(l[0]).map(g => g.k).join() === "unwritten,questions" && l[0].openQ === 1, "tags: " + P.ideaTags(l[0]).map(g => g.t));
t(P.ideaTags(l[1]).map(g => g.k).join() === "one", "one source: " + P.ideaTags(l[1]).map(g => g.k));
t(l[0].src === 3 && l[0].n === 4 && l[0].disagree === 1 && l[0].question === 1 && l[0].notes === 2, "counts");
t(P.ideaMeta(l[0]) === "3 references · 4 annotations · 1 disagreement · 1 question", "meta: " + P.ideaMeta(l[0]));
t(l[1].own === 1, "own notes");
console.log(ok + "/" + n);
