const R = require(require("path").join(__dirname, "../src/") + "sources/zrefresh.js");
let ok = 0, bad = 0; const t = (c, m) => { if (c) ok++; else { bad++; console.log("✗", m); } };
const fm = { id: "marin_sharing_2021", title: "Sharing (Mis) Information on Social Networks", author: [{ family: "Marin", given: "Lavinia" }], issued: { "date-parts": [[2021]] }, DOI: "10.1/ABC", "container-title": "AI & Society", page: "1-10", year: "2021" };
// identic (alt format): nimic
t(!R.diff(fm, { title: "Sharing  (Mis) Information on Social Networks", author: [{ family: "Marin", given: "Lavinia" }], issued: { "date-parts": [["2021"]] }, DOI: "https://doi.org/10.1/abc", "container-title": "AI & Society", page: "1-10" }).length, "identic: fără schimbări");
// an schimbat, pagini noi, volum doar în Zotero
const d = R.diff(fm, { title: fm.title, author: fm.author, issued: { "date-parts": [[2022, 3]] }, page: "11-20", volume: "37" });
t(d.map(x => x.f).join(",") === "issued,volume,page", "schimbări: " + d.map(x => x.f));
// Zotero n-are câmpul: nu ștergem
t(!R.diff(fm, { title: fm.title }).length, "câmp lipsă în Zotero: păstrat");
// Zotero cu diacritice pierdute: nu stricăm
t(!R.diff({ ...fm, author: [{ family: "Vică", given: "C." }] }, { author: [{ family: "Vic?", given: "C." }] }).length, "MOJI: nu aduce");
// autor corectat
t(R.diff(fm, { author: [{ family: "Marin", given: "Lavinia M." }] }).length === 1, "autor corectat");
console.log(`${ok} passed, ${bad} failed`);
