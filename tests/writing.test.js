// Insights · scrisul: perioadele 1D…All, categoriile (scris, lipit, din evidențieri, generat, șters) și mutarea vechilor „lipite”
const { WritingMixin } = require("../src/insights/writing.js");
const { dayKey } = require("../src/insights/text.js");
let ok = 0, n = 0; const t = (c, m) => { n++; if (c) ok++; else console.log("FAIL", m); };
const P = Object.assign(Object.create(null), WritingMixin);
const day = off => { const d = new Date(); d.setDate(d.getDate() - off); return dayKey(d); };
const lit = "1. References/Reading Notes/Hobbes.md", mine = "Essays/Eseu.md";
P.isLit = p => p.startsWith("1. References/");
P.mine = { days: {
  [day(0)]: { t: 100, p: 50, x: 10, d: 5, r: 0, h: { 9: 100 }, f: {}, n: { [mine]: { t: 100, p: 0, x: 10, d: 5, r: 0 }, [lit]: { t: 0, p: 50, x: 0, d: 0, r: 0 } } },
  [day(20)]: { t: 300, p: 0, x: 0, d: 0, r: 0, h: {}, f: {}, n: { [mine]: { t: 300, p: 0, x: 0, d: 0, r: 0 } } },
  [day(200)]: { t: 1000, p: 9000, x: 0, d: 0, r: 0, h: {}, f: {}, n: { [mine]: { t: 1000, p: 9000, x: 0, d: 0, r: 0 } } },
} };
P._logs = [P.mine];
P.splitHighlights();
const d0 = P.mine.days[day(0)];
t(d0.p === 0 && d0.e === 50 && d0.n[lit].e === 50 && d0.n[lit].p === 0, "pasted in reading notes → from highlights");
t(P.mine.days[day(200)].p === 9000, "pasted elsewhere stays pasted");
t(d0.h[9] === 100, "the hours map is untouched");
t(P.totals("1d").t === 100 && P.totals("1w").t === 100 && P.totals("1m").t === 400 && P.totals("6m").t === 400 && P.totals("1y").t === 1400 && P.totals("all").t === 1400, "periods");
const s = P.totals("1y"); t(s.e === 50 && s.p === 9000 && s.x === 10 && s.added === 1400 + 9000 + 50 + 10, "categories");
t(P.series(365).reduce((a, d) => a + d.t, 0) === 1400, "year: only typed");
t(P.topOf("1y", "n", 3)[0].path === mine && P.topOf("1y", "n", 3).every(r => r.t || r.d), "top notes by typed");
// a highlight pasted by PDF++ counts as „from highlights”, a normal paste as pasted
P.addCount = (f, k, w) => { P.last = k; };
(async () => {
  await P.countPaste({ path: lit, extension: "md" }, "#claim text [@x, p. 1] [[a.pdf#page=1&annotation=5R|PDF]]", async () => true); t(P.last === "e", "PDF++ highlight → e");
  await P.countPaste({ path: mine, extension: "md" }, "plain pasted text", async () => true); t(P.last === "p", "paste → p");
  console.log(ok + "/" + n);
})();
