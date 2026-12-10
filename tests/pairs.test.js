// Insights · evidențierea și nota ta: ce rânduri cuprinde paranteza (aceeași regulă ca hărțile)
const { pairs } = require("../src/insights/pairs.js");
let ok = 0, n = 0; const t = (c, m) => { n++; if (c) ok++; else console.log("FAIL", m); };
const tags = new Set(["claim", "disagree", "question"]);
const txt = [
  "---", "citation-key: x", "---",                 // 0-2
  "# Notes",                                        // 3
  "#claim Happiness is activity [@x, p. 3]",        // 4  evidențiere, cu notă pe rândul următor
  "I think this is too strong, see [[Virtue]].",    // 5
  "",                                               // 6
  "#disagree Pleasure is the good [@x, p. 5]",      // 7  fără notă
  "",                                               // 8
  "#question What is a function?",                  // 9  citarea pe rândul următor, apoi o notă după un rând gol
  "[@x, p. 7]",                                     // 10
  "",                                               // 11
  "My answer comes later.",                         // 12
  "## Next",                                        // 13
  "Loose line after a heading.",                    // 14
].join("\n");
const P = pairs(txt, tags);
t(P.length === 3, "trei evidențieri");
t(P[0].h1 === 4 && P[0].h2 === 4 && P[0].n1 === 5 && P[0].n2 === 5, "nota de pe rândul următor");
t(P[1].h1 === 7 && P[1].n1 === -1, "fără notă");
t(P[2].h1 === 9 && P[2].h2 === 9 && P[2].n1 === 12 && P[2].n2 === 12, "citare-doar nu e notă; notă după rând gol");
t(!P.some(p => p.n2 === 14), "după un titlu, rândul nu mai e al evidențierii");
console.log(`${ok}/${n}`); if (ok !== n) process.exit(1);
