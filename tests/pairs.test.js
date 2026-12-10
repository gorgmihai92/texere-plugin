// Evidențierea și nota ta: ce rânduri sunt nota (aceeași regulă în paranteză, hărți și Distilează):
// ce e lipit de evidențiere; dacă nu e nimic lipit, paragraful de după un singur rând gol; două rânduri goale: text liber
const { pairs } = require("../src/insights/pairs.js");
const { parseHighlights } = require("../src/insights/research.js");
let ok = 0, n = 0; const t = (c, m) => { n++; if (c) ok++; else console.log("FAIL", m); };
const tags = new Set(["claim", "disagree", "question"]);
const txt = [
  "---", "citation-key: x", "---",                 // 0-2
  "# Notes",                                        // 3
  "#claim Happiness is activity [@x, p. 3]",        // 4  notă lipită
  "I think this is too strong, see [[Virtue]].",    // 5
  "",                                               // 6
  "Free text after a blank line.",                  // 7  nu mai e nota (are deja una lipită)
  "",                                               // 8
  "#disagree Pleasure is the good [@x, p. 5]",      // 9  fără notă: două rânduri goale
  "",                                               // 10
  "",                                               // 11
  "Not a note, two blank lines above.",             // 12
  "",                                               // 13
  "#question What is a function?",                  // 14 citarea pe rândul următor, apoi nota după un rând gol
  "[@x, p. 7]",                                     // 15
  "",                                               // 16
  "My answer comes later.",                         // 17
  "Still my answer.",                               // 18
  "",                                               // 19
  "Then free text.",                                // 20
  "## Next",                                        // 21
  "Loose line after a heading.",                    // 22
].join("\n");
const P = pairs(txt, tags);
t(P.length === 3, "trei evidențieri");
t(P[0].h1 === 4 && P[0].n1 === 5 && P[0].n2 === 5, "nota lipită, fără paragraful de după: " + JSON.stringify(P[0]));
t(P[1].h1 === 9 && P[1].n1 === -1, "două rânduri goale: fără notă");
t(P[2].h1 === 14 && P[2].h2 === 15 && P[2].n1 === 17 && P[2].n2 === 18, "după un rând gol, un paragraf: " + JSON.stringify(P[2]));
const H = parseHighlights(txt, tags);
t(H.hls.length === 3, "hărțile: trei evidențieri");
t(H.hls[0].notes.length === 1 && /too strong/.test(H.hls[0].notes[0]), "hărțile: doar nota lipită");
t(H.hls[1].notes.length === 0, "hărțile: două rânduri goale, fără notă");
t(H.hls[2].notes.length === 2, "hărțile: paragraful de după un rând gol");
t(H.loose.some(x => /Free text/.test(x.t)) && H.loose.some(x => /Not a note/.test(x.t)) && H.loose.some(x => /Then free/.test(x.t)), "restul e text liber");
const T2 = ["#claim X [@x, p. 1]", "", "My note.", "So what #claim", "#test", "", "free"].join("\n");
const Q = pairs(T2, tags), H2 = parseHighlights(T2, tags);
t(Q.length === 1 && Q[0].n1 === 2 && Q[0].n2 === 4, "un rând doar cu etichete, lipit, e al notei: " + JSON.stringify(Q));
t(H2.hls[0].notes.length === 3 && H2.hls[0].notes[2] === "#test", "hărțile: la fel");
console.log(`${ok}/${n}`); if (ok !== n) process.exit(1);
