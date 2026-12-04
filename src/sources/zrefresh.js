// „Actualizează din Zotero”: ca butonul Refresh al pluginului Zotero din Word. Corectezi o sursă în Zotero (autorul, anul, titlul,
// revista, paginile) și aduci corectura în seif. Datele unei referințe stau în proprietățile notei ei de lectură (de acolo se face
// bibliografia, deci și citările și exportul); Texere le compară cu Zotero și îți arată ce s-a schimbat, câmp cu câmp. Nimic nu se
// scrie până nu apeși „Actualizează”. Cheia de citare, numele fișierului, etichetele, notițele și evidențierile nu se ating.
"use strict";

const { Modal, Notice, TFile } = require("obsidian");

// câmpurile bibliografice (CSL) aduse din Zotero; restul proprietăților notei sunt ale tale
const FIELDS = ["title", "author", "editor", "translator", "issued", "original-date", "original-title", "container-title", "collection-title",
  "publisher", "publisher-place", "volume", "issue", "page", "edition", "DOI", "ISBN", "ISSN", "URL"];
const LABEL = {
  title: ["Titlul", "Title"], author: ["Autorii", "Authors"], editor: ["Editorii", "Editors"], translator: ["Traducătorii", "Translators"],
  issued: ["Anul", "Year"], "original-date": ["Anul ediției originale", "Original year"], "original-title": ["Titlul original", "Original title"],
  "container-title": ["Revista sau volumul", "Journal or book"], "collection-title": ["Colecția", "Series"], publisher: ["Editura", "Publisher"],
  "publisher-place": ["Locul", "Place"], volume: ["Volumul", "Volume"], issue: ["Numărul", "Issue"], page: ["Paginile", "Pages"],
  edition: ["Ediția", "Edition"], DOI: ["DOI", "DOI"], ISBN: ["ISBN", "ISBN"], ISSN: ["ISSN", "ISSN"], URL: ["Adresa", "URL"],
};
const MOJI = /\p{L}\?(\p{L}|"|$)|(^|\s)\?\p{L}/u;   // diacritice pierdute în Zotero („Vic?” în loc de „Vică”): nu le aducem peste cele bune

const str = v => String(v ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
const names = v => (Array.isArray(v) ? v : []).map(p => [p?.family, p?.given, p?.literal].map(str).join("|")).join("; ");
const dateOf = v => { const dp = v?.["date-parts"]?.[0]; if (Array.isArray(dp) && dp.length && dp[0] != null) return dp.filter(x => x != null && x !== "").join("-"); return str(v?.raw || v?.literal || (typeof v === "string" || typeof v === "number" ? v : "")); };
function norm(f, v) {
  if (v == null || v === "") return "";
  if (["author", "editor", "translator"].includes(f)) return names(v);
  if (f === "issued" || f === "original-date") return dateOf(v);
  if (f === "DOI") return str(v).toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "");
  if (f === "ISBN" || f === "ISSN") return [...new Set(str(Array.isArray(v) ? v.join(" ") : v).split(/[\s,;]+/).map(x => x.replace(/[^0-9Xx]/g, "").toUpperCase()).filter(Boolean))].sort().join(" ");
  if (f === "URL") return str(v).replace(/\/+$/, "");
  return str(Array.isArray(v) ? v.join(", ") : v);
}
// cum arată o valoare în listă
function show(f, v, en) {
  if (v == null || v === "") return en ? "(empty)" : "(gol)";
  if (["author", "editor", "translator"].includes(f)) return (Array.isArray(v) ? v : []).map(p => p.literal || [p.given, p.family].filter(Boolean).join(" ")).join(", ");
  if (f === "issued" || f === "original-date") return dateOf(v);
  return str(Array.isArray(v) ? v.join(", ") : v);
}
const brokenIn = v => MOJI.test(typeof v === "string" ? v : JSON.stringify(v || ""));

// ce s-a schimbat în Zotero față de notă: doar câmpurile pe care Zotero le are (nu ștergem ce ai completat doar în seif)
function diff(fm, csl) {
  const out = [];
  for (const f of FIELDS) {
    const z = csl[f]; if (z == null || z === "" || (Array.isArray(z) && !z.length)) continue;
    if (brokenIn(z) && !brokenIn(fm[f])) continue;
    if (norm(f, z) !== norm(f, fm[f])) out.push({ f, old: fm[f], now: z });
  }
  return out;
}

// referința din seif ↔ sursa din Zotero: cheia Zotero ținută minte la import, apoi DOI, ISBN, titlul
function matcher(S, I) {
  const H = require("./sources").helpers, byDoi = new Map(), byIsbn = new Map(), byTitle = new Map(), keys = S.conf().zoteroKeys || {};
  for (const x of I.items.values()) {
    const c = x.zotero?.csl || {}, d = H.cleanDoi(c.DOI || x.doi); if (d) byDoi.set(d.toLowerCase(), x);
    for (const i of String(c.ISBN || x.isbn || "").split(/[\s,;]+/)) { const n = H.isbn13(i); if (n) byIsbn.set(n, x); }
    const t = H.normTitle(c.title || x.title); if (t && !byTitle.has(t)) byTitle.set(t, x);
  }
  return fm => {
    const k = keys[fm.id]; if (k && I.items.get(k)) return I.items.get(k);
    const d = H.cleanDoi(fm.DOI); if (d && byDoi.get(d.toLowerCase())) return byDoi.get(d.toLowerCase());
    for (const i of String(fm.ISBN || "").split(/[\s,;]+/)) { const n = H.isbn13(i); if (n && byIsbn.get(n)) return byIsbn.get(n); }
    return byTitle.get(H.normTitle(fm.title)) || null;
  };
}

// toate notele de lectură (sau doar cele date): ce s-a schimbat în Zotero. { changes: [{ file, fm, x, d }], checked, found }
async function scan(S, files, onStep) {
  const Z = S.zotero, mode = await Z.mode(); if (!mode) return { off: true };
  let I = await Z.fresh(3000); if (!I) I = await Z.indexReady(60000); if (!I) return { off: true };
  const match = matcher(S, I), mc = S.app.metadataCache, out = { changes: [], checked: 0, found: 0 };
  const list = (files || S.app.vault.getMarkdownFiles().filter(f => f.path.startsWith(S.litDir()))).filter(f => f instanceof TFile && f.extension === "md");
  for (const file of list) {
    const fm = mc.getFileCache(file)?.frontmatter; if (!fm?.id) continue;
    out.checked++; onStep?.(out.checked, list.length);
    const x = match(fm); if (!x) continue; out.found++;
    const full = await Promise.race([Z.withCsl(x), new Promise(r => setTimeout(() => r(null), 4000))]);   // CSL-ul făcut de Zotero, ca la import
    const csl = JSON.parse(JSON.stringify(full?.zotero?.csl || x.zotero?.csl || {}));
    try { await Z.repairCsl(csl, async () => [], { noGuess: true }); } catch (e) {}   // aceleași reparații ca la import (accente LaTeX), fără internet
    const d = diff(fm, csl); if (d.length) out.changes.push({ file, fm, x, d });
    try { const c = S.conf(); if (x.zotero?.key && (c.zoteroKeys || {})[fm.id] !== x.zotero.key) (c.zoteroKeys = c.zoteroKeys || {})[fm.id] = x.zotero.key; } catch (e) {}
  }
  try { await S.save(); } catch (e) {}
  return out;
}

// scrie schimbările alese în proprietățile notelor (bibliografia se reface singură din ele)
async function apply(S, items) {
  let n = 0;
  for (const it of items) {
    try {
      await S.app.fileManager.processFrontMatter(it.file, fm => {
        for (const c of it.d) if (c.on !== false) fm[c.f] = c.now;
        const y = it.d.find(c => c.f === "issued" && c.on !== false); if (y && fm.year != null) { const yr = dateOf(y.now).slice(0, 4); if (/^\d{4}$/.test(yr)) fm.year = yr; }
      });
      n++;
    } catch (e) { console.error("Texere: actualizarea din Zotero", it.file.path, e); }
  }
  return n;
}

class RefreshModal extends Modal {
  constructor(S, res) { super(S.app); this.S = S; this.res = res; }
  onOpen() {
    const S = this.S, T = (a, b) => S.T(a, b), en = !!S.T("", "x"), el = this.contentEl, { changes, checked, found } = this.res;
    this.titleEl.setText(T("Actualizează din Zotero", "Update from Zotero"));
    el.addClass("tx-zr");
    el.createEl("p", { cls: "tx-zr-sum", text: T(`${checked} referințe verificate, ${found} găsite în Zotero. ${changes.length} au date schimbate în Zotero. Debifează ce nu vrei să aduci.`,
      `${checked} references checked, ${found} found in Zotero. ${changes.length} have data changed in Zotero. Untick what you don't want to bring over.`) });
    const list = el.createDiv("tx-zr-list");
    for (const it of changes) {
      const box = list.createDiv("tx-zr-item"), head = box.createEl("label", { cls: "tx-zr-head" }), all = head.createEl("input", { type: "checkbox" }); all.checked = true;
      head.createSpan({ cls: "tx-zr-key", text: "@" + it.fm.id }); head.createSpan({ cls: "tx-zr-title", text: " " + str(it.fm.title).slice(0, 90) });
      const rows = it.d.map(c => {
        const r = box.createEl("label", { cls: "tx-zr-row" }), cb = r.createEl("input", { type: "checkbox" }); cb.checked = true;
        r.createSpan({ cls: "tx-zr-f", text: T(...LABEL[c.f]) + ": " }); r.createSpan({ cls: "tx-zr-old", text: show(c.f, c.old, en) }); r.createSpan({ cls: "tx-zr-arrow", text: " → " }); r.createSpan({ cls: "tx-zr-new", text: show(c.f, c.now, en) });
        cb.addEventListener("change", () => { c.on = cb.checked; all.checked = it.d.some(x => x.on !== false); });
        return cb;
      });
      all.addEventListener("change", () => { for (const [i, cb] of rows.entries()) { cb.checked = all.checked; it.d[i].on = all.checked; } });
    }
    const foot = el.createDiv("modal-button-container");
    foot.createEl("button", { text: T("Renunță", "Cancel") }).addEventListener("click", () => this.close());
    const go = foot.createEl("button", { cls: "mod-cta", text: T("Actualizează", "Update") });
    go.addEventListener("click", async () => {
      const pick = changes.filter(it => it.d.some(c => c.on !== false)); go.disabled = true;
      const n = await apply(S, pick); this.close();
      new Notice(T(`Am actualizat ${n} referințe din Zotero. Citările și bibliografia se refac singure.`, `Updated ${n} references from Zotero. Citations and the bibliography update by themselves.`), 7000);
    });
  }
  onClose() { this.contentEl.empty(); }
}

// pornit din comandă (toate referințele) sau din bara de jos a unei note de lectură (doar ea)
async function run(S, file) {
  const T = (a, b) => S.T(a, b);
  const wait = require("../shared/wait").waitNotice(T("Compar referințele cu Zotero…", "Comparing your references with Zotero…"));
  let res; try { res = await scan(S, file ? [file] : null, (i, n) => { if (n > 1) wait.setMessage(n > 20 ? T(`Compar referințele cu Zotero… ${i}/${n}`, `Comparing your references with Zotero… ${i}/${n}`) : null, i, n); }); }
  catch (e) { wait.hide(); console.error("Texere: actualizarea din Zotero", e); new Notice(T("Nu am putut citi Zotero: ", "Couldn't read Zotero: ") + (e?.message || e), 8000); return; }
  wait.hide();
  if (res.off) { new Notice(T("Zotero nu răspunde. Deschide Zotero (sau adaugă cheia Zotero în Settings → Texere → Referințe → Zotero) și încearcă din nou.", "Zotero isn't answering. Open Zotero (or add your Zotero key in Settings → Texere → References → Zotero) and try again."), 9000); return; }
  if (!res.changes.length) {
    new Notice(file ? (res.found ? T("Referința e la zi cu Zotero.", "This reference is up to date with Zotero.") : T("Nu am găsit referința în Zotero (după DOI, ISBN sau titlu).", "Couldn't find this reference in Zotero (by DOI, ISBN or title)."))
      : T(`Referințele tale sunt la zi cu Zotero (${res.found} din ${res.checked} găsite în Zotero).`, `Your references are up to date with Zotero (${res.found} of ${res.checked} found in Zotero).`), 7000);
    return;
  }
  new RefreshModal(S, res).open();
}

module.exports = { run, scan, apply, diff, norm, FIELDS };
