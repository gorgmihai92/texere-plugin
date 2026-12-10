// Evidențierea și nota ta, în nota de lectură:
// A. o paranteză fină în stânga cuprinde evidențierea și nota ta (aceeași regulă ca hărțile și Distilează): ce e lipit de
//    evidențiere; dacă nu e nimic lipit, paragraful de după un singur rând gol. Două rânduri goale: nu mai e notă.
//    Se vede doar când treci cu mouse-ul peste pasaj sau ai cursorul în el; altfel nota arată ca înainte.
// C. tot atunci, la capătul fragmentului, un (+) mic: o căsuță în care cauți sau scrii o pagină ori un #tag; ce e nou
//    are în dreapta „Pagină nouă” / „Etichetă nouă”. Legătura ajunge la finalul notei tale (sau al evidențierii), deci harta o preia.
const { plain } = require("./research.js");
const X = require("./text.js");
const SKIP = new Set(["word", "words", "vocab", "vocabulary", "cuvant", "cuvinte"]);

// perechile din text: { h1, h2 } rândurile evidențierii (0-based), { n1, n2 } ale notei tale (-1 dacă n-ai scris nimic)
function pairs(text, tags) {
  const L = String(text || "").split("\n"); let i0 = 0;
  if (L[0] === "---") { const e = L.indexOf("---", 1); if (e > 0) i0 = e + 1; }
  const out = []; let cur = null, blanks = 0, fence = false;
  const tagOf = l => { const m = /^#([\p{L}\p{N}_\-]+)(?:\s+(.*))?$/u.exec(l); return m && tags.has(m[1].toLowerCase()) ? { tag: m[1].toLowerCase(), rest: m[2] || "" } : null; };
  const onlyCite = s => /^\s*(\[@[^\]]*\])?\s*·?\s*(!?\[\[[^\]]*\.pdf[^\]]*\]\])?\s*$/i.test(s) && /\[@|\.pdf/i.test(s);
  for (let i = i0; i < L.length; i++) {
    const l = L[i];
    if (/^\s*(```|~~~)/.test(l)) { fence = !fence; cur = null; continue; }
    if (fence) continue;
    if (/^#{1,6}\s/.test(l)) { cur = null; continue; }
    if (!l.trim()) { if (cur) blanks++; continue; }
    const tg = tagOf(l.trim());
    if (tg) {
      if (cur && cur.tag === tg.tag && !blanks && cur.n1 < 0 && onlyCite(tg.rest)) { cur.h2 = i; continue; }   // aceeași evidențiere, rândul cu citarea
      cur = { tag: tg.tag, h1: i, h2: i, n1: -1, n2: -1 }; blanks = 0; out.push(cur); continue;
    }
    if (!cur) continue;
    const bare = l.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^\s*#[\p{L}\p{N}_\-]+\s+/u, "");
    const tagOnly = /^\s*(#[\p{L}\p{N}_\-/]+\s*)+$/u.test(l);   // un rând doar cu etichete (#test): e tot al notei tale
    if (!tagOnly && (!plain(bare) || /^\[@[^\]]*\]$/.test(bare.trim()))) { if (!blanks && cur.n1 < 0) cur.h2 = i; continue; }   // doar citarea, lipită: tot evidențierea
    // nota ta: ce e lipit de evidențiere; dacă nu e nimic lipit, paragraful de după un singur rând gol; altfel, text liber
    if (!blanks) { if (cur.n1 < 0) cur.n1 = i; cur.n2 = i; }
    else if (blanks === 1 && cur.n1 < 0) { cur.n1 = cur.n2 = i; blanks = 0; }
    else cur = null;
  }
  return out;
}

// ce poți lega: paginile (conceptele hărților întâi, cu felul lor), etichetele, și ce scrii tu, dacă e nou
function options(P, q) {
  const app = P.app, raw = q.trim(), isTag = raw.startsWith("#"), k = X.fold(raw.replace(/^#/, "")), out = [];
  const tags = Object.entries(app.metadataCache.getTags?.() || {}).map(([t, n]) => ({ tag: t.replace(/^#/, ""), n })).sort((a, b) => b.n - a.n);
  const tagHits = tags.filter(x => !k || X.fold(x.tag).includes(k));
  if (!isTag) {
    const { kindOf } = require("./research.js"), by = P.researchIndex?.().by || new Map();
    const terms = (P.termEntries?.() || []).map(e => ({ path: e.path, name: P.termOf(e.path), n: (by.get(e.path)?.hls.length || 0) + (by.get(e.path)?.notes.length || 0) }));
    const seen = new Set(terms.map(t => t.path)), starts = n => X.fold(n).startsWith(k) ? 0 : 1;
    const cs = (k ? terms.filter(t => X.fold(t.name).includes(k)).sort((a, b) => starts(a.name) - starts(b.name) || a.name.length - b.name.length) : terms.filter(t => t.n).sort((a, b) => b.n - a.n)).slice(0, 6);
    cs.forEach(t => out.push({ path: t.path, name: t.name, right: kindOf?.(P, t.path) || "" }));
    if (k) app.vault.getMarkdownFiles().filter(f => !seen.has(f.path) && X.fold(f.basename).includes(k)).sort((a, b) => starts(a.basename) - starts(b.basename)).slice(0, 6 - Math.min(cs.length, 4)).forEach(f => out.push({ path: f.path, name: f.basename, right: "" }));   // doar numele, fără folder
  }
  tagHits.slice(0, isTag ? 8 : k ? 3 : 2).forEach(x => out.push({ tag: x.tag, name: "#" + x.tag, right: String(x.n) }));
  // ce scrii, dacă nu există: o pagină nouă și (sau doar, cu #) o etichetă nouă
  const name = raw.replace(/^#/, "").replace(/[\[\]|#^:\\/]/g, " ").replace(/\s+/g, " ").trim(), slug = name.replace(/\s+/g, "-").replace(/[^\p{L}\p{N}_\-/]/gu, "");
  if (name && !isTag && !out.some(x => !x.tag && X.fold(x.name) === X.fold(name))) out.push({ fresh: name, name, isNew: P.T("Pagină nouă", "New page") });
  if (slug && !tags.some(x => X.fold(x.tag) === X.fold(slug))) out.push({ tag: slug, name: "#" + slug, isNew: P.T("Etichetă nouă", "New tag") });
  return out;
}
// căsuța: scrii, alegi cu săgețile sau mouse-ul, Enter leagă, Esc închide
function inlineBox(P, anchor, onPick) {
  const doc = anchor.ownerDocument, box = doc.createElement("div"); box.className = "txp-box";
  const inp = doc.createElement("input"); inp.type = "text"; inp.placeholder = P.T("Caută sau scrie o pagină, un #tag…", "Search or type a page, a #tag…"); box.appendChild(inp);
  const ul = doc.createElement("div"); ul.className = "txp-list"; box.appendChild(ul);
  let items = [], sel = 0;
  const pick = it => { close(); onPick(it); };
  const draw = () => {
    items = options(P, inp.value); sel = Math.min(sel, Math.max(0, items.length - 1)); ul.textContent = "";
    items.forEach((it, i) => {
      const r = doc.createElement("div"); r.className = "txp-opt" + (i === sel ? " is-sel" : "");
      const n = doc.createElement("span"); n.className = "txp-opt-n"; n.textContent = it.name; r.appendChild(n);
      const m = doc.createElement("span"); m.className = it.isNew ? "txp-new" : "txp-opt-m"; m.textContent = it.isNew || it.right || ""; r.appendChild(m);
      r.addEventListener("mousedown", e => { e.preventDefault(); pick(it); });
      r.addEventListener("mousemove", () => { if (sel !== i) { sel = i; draw(); } });
      ul.appendChild(r);
    });
  };
  const close = () => { box.remove(); doc.removeEventListener("mousedown", out, true); };
  const out = e => { if (!box.contains(e.target)) close(); };
  inp.addEventListener("input", () => { sel = 0; draw(); });
  inp.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); draw(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
    else if (e.key === "Enter") { e.preventDefault(); if (items[sel]) pick(items[sel]); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    e.stopPropagation();
  });
  doc.body.appendChild(box);
  const r = anchor.getBoundingClientRect(), W = 300, win = doc.defaultView;
  box.style.left = Math.max(8, Math.min(win.innerWidth - W - 8, r.left - 8)) + "px";
  box.style.top = (r.bottom + 6 + 260 > win.innerHeight ? Math.max(8, r.top - 6 - 260) : r.bottom + 6) + "px";
  doc.addEventListener("mousedown", out, true);
  draw(); setTimeout(() => inp.focus(), 0);
}

function pairsInit(P) {
  let VP, Decoration, WidgetType, StateEffect, EditorView;
  try { ({ ViewPlugin: VP, Decoration, WidgetType, EditorView } = require("@codemirror/view")); ({ StateEffect } = require("@codemirror/state")); } catch (e) { return; }
  const T = (a, b) => P.T(a, b), refresh = P._pairFx = StateEffect.define();
  // scrie legătura la capătul fragmentului
  // unde e (+): la capătul acelui rând (pe un rând gol, legătura începe rândul; altfel, după un spațiu)
  const insert = (view, at, text) => {
    const doc = view.state.doc, ln = doc.lineAt(Math.min(at, doc.length)), empty = !ln.text.trim(), sp = empty || /\s$/.test(ln.text) ? "" : " ";
    // pe un rând gol lipit de pasajul următor: păstrăm un rând gol între ele
    const tail = empty && ln.number < doc.lines && doc.line(ln.number + 1).text.trim() ? "\n" : "";
    view.dispatch({ changes: { from: ln.to, insert: sp + text + tail }, selection: { anchor: ln.to + sp.length + text.length }, userEvent: "input" });
    view.focus();
  };
  const link = (view, f) => { const src = (() => { try { return view.state.field(require("obsidian").editorInfoField)?.file?.path || ""; } catch (e) { return ""; } })(); return `[[${P.app.metadataCache.fileToLinktext(f, src, true)}]]`; };
  class Acts extends WidgetType {
    constructor(pr, key) { super(); this.pr = pr; this.key = key; }
    eq(o) { return o.key === this.key; }
    toDOM(view) {
      const w = document.createElement("span"); w.className = "txp-acts"; w.setAttribute("contenteditable", "false");
      const pr = this.pr, b = document.createElement("span"); b.className = "txp-plus"; b.textContent = "+";
      b.title = T("Leagă pasajul de o pagină sau un #tag (nou sau existent)", "Link this passage to a page or a #tag (new or existing)");
      b.addEventListener("mousedown", e => { e.preventDefault(); e.stopPropagation(); let at = 0; try { at = view.posAtDOM(w); } catch (err) {} inlineBox(P, b, it => {
        if (it.tag) return insert(view, at, "#" + it.tag);
        if (it.fresh) return insert(view, at, `[[${it.fresh}]]`);
        const f = P.app.vault.getAbstractFileByPath(it.path); if (f) insert(view, at, link(view, f));
      }); });
      w.appendChild(b);
      return w;
    }
    ignoreEvent() { return true; }
  }
  // perechile notei (doar într-o notă de lectură); null altfel
  const listOf = view => {
    if (P.settings.pairsInEditor === false) return null;
    let file = null; try { file = view.state.field(require("obsidian").editorInfoField)?.file; } catch (e) {}
    if (!file || !P.isLit?.(file.path)) return null;
    const tags = new Set([...(P.hlTags?.() || []), ...(X.HL_TAGS || [])]);
    return pairs(view.state.doc.toString(), tags).filter(pr => !SKIP.has(X.fold(pr.tag)));   // cuvintele de reținut (#word) n-au nevoie de notă
  };
  // fragmentul în care e cursorul: se vede fără hover
  // fragmentul în care e cursorul: se vede fără hover. Rămâne activ și pe rândurile goale de sub el unde nota ta ar continua
  // (cel de imediat sub el; și cel de după un rând gol, dacă n-ai scris încă nimic) și se prelungește până la cursor; mai jos dispare.
  // Întoarce „k:rând” (fragmentul și ultimul lui rând de desenat), sau "" când cursorul nu e în niciunul
  const curOf = (view, list) => {
    if (!list) return ""; const doc = view.state.doc, ln = doc.lineAt(view.state.selection.main.head).number - 1;
    const blank = i => i < doc.lines && !doc.line(i + 1).text.trim();
    for (let k = 0; k < list.length; k++) {
      const pr = list[k], end = pr.n2 >= 0 ? pr.n2 : pr.h2;
      if (ln >= pr.h1 && ln <= end) return `${k}:${end}`;
      if (ln === end + 1 && blank(ln)) return `${k}:${ln}`;
      if (ln === end + 2 && pr.n1 < 0 && blank(end + 1) && blank(ln)) return `${k}:${ln}`;
    }
    return "";
  };
  const build = (view, list, cur) => {
    if (!list) return Decoration.none;
    const doc = view.state.doc, deco = [];
    list.forEach((pr, k) => {
      const [ck, ce] = cur ? cur.split(":").map(Number) : [-1, -1], end = k === ck ? Math.max(ce, pr.n2 >= 0 ? pr.n2 : pr.h2) : pr.n2 >= 0 ? pr.n2 : pr.h2, own = pr.n2 >= 0;
      for (let i = pr.h1; i <= end && i < doc.lines; i++) {
        const cls = ["txp-l", own ? "" : "txp-alone", i <= pr.h2 ? "txp-h" : "txp-n", i === pr.h1 ? "txp-top" : "", i === end ? "txp-bot" : "", k === ck ? "txp-cur" : ""].filter(Boolean).join(" ");
        deco.push(Decoration.line({ class: cls, attributes: { "data-txp": String(k) } }).range(doc.line(i + 1).from));
      }
      // (+) stă în margine, la capătul de jos al parantezei: nu se mută cu textul când scrii
      if (end < doc.lines) deco.push(Decoration.widget({ widget: new Acts(pr, `${pr.h1}:${pr.h2}:${pr.n2}:${end}`), side: -1 }).range(doc.line(end + 1).from));
    });
    return Decoration.set(deco, true);
  };
  const safe = (view, list, cur) => { try { return build(view, list, cur); } catch (e) { console.error("Texere · Insights: evidențierea și nota ta", e); return Decoration.none; } };
  // hover pe oricare rând al fragmentului: toată paranteza se aprinde și apar butoanele
  const hover = (view, k) => {
    const root = view.contentDOM; if (view._txpK === k) return; view._txpK = k;
    root.querySelectorAll(".txp-on").forEach(n => n.classList.remove("txp-on"));
    if (k != null) root.querySelectorAll(`.cm-line[data-txp="${k}"]`).forEach(n => n.classList.add("txp-on"));
  };
  P.registerEditorExtension([
    VP.fromClass(class {
      constructor(view) { this.load(view); }
      load(view) { try { this.list = listOf(view); } catch (e) { this.list = null; } this.cur = curOf(view, this.list); this.decorations = safe(view, this.list, this.cur); }
      update(u) {
        if (u.docChanged || u.transactions.some(t => t.effects.some(e => e.is(refresh)))) { this.load(u.view); u.view._txpK = undefined; return; }
        if (u.selectionSet) { const c = curOf(u.view, this.list); if (c !== this.cur) { this.cur = c; this.decorations = safe(u.view, this.list, c); } }
      }
    }, { decorations: v => v.decorations }),
    EditorView.domEventHandlers({
      // ieși din pasaj (spre (+) din margine, de exemplu): paranteza mai stă o clipă, ca să ajungi la (+)
      mouseover(e, view) { const k = e.target?.closest?.(".cm-line")?.getAttribute("data-txp") ?? null; clearTimeout(view._txpT); if (k != null) hover(view, k); else view._txpT = setTimeout(() => hover(view, null), 500); },
      mouseleave(e, view) { clearTimeout(view._txpT); view._txpT = setTimeout(() => hover(view, null), 500); },
    }),
  ]);
}
function pairsRefresh(P) { P.app.workspace.iterateAllLeaves(l => { try { l.view?.editor?.cm?.dispatch({ effects: P._pairFx.of(null) }); } catch (e) {} }); }

module.exports = { pairs, pairsInit, pairsRefresh };
