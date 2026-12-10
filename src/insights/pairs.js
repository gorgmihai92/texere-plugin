// Evidențierea și nota ta, în nota de lectură:
// A. o paranteză fină în stânga cuprinde evidențierea și rândurile socotite nota ta (aceeași regulă ca hărțile:
//    rândurile de după evidențiere, până la următoarea evidențiere sau la un titlu). Fără notă, paranteza e punctată.
// C. la hover, la capătul fragmentului: „+ concept · + etichetă · + pagină”. Scriu [[Concept]], #etichetă sau [[Pagină]]
//    la finalul notei tale (sau al evidențierii, dacă n-ai scris încă nimic), deci harta le preia imediat.
const { FuzzySuggestModal, SuggestModal } = require("obsidian");
const { plain } = require("./research.js");
const X = require("./text.js");
const SKIP = new Set(["word", "words", "vocab", "vocabulary", "cuvant", "cuvinte"]);

// perechile din text: { h1, h2 } rândurile evidențierii (0-based), { n1, n2 } ale notei tale (-1 dacă n-ai scris nimic)
function pairs(text, tags) {
  const L = String(text || "").split("\n"); let i0 = 0;
  if (L[0] === "---") { const e = L.indexOf("---", 1); if (e > 0) i0 = e + 1; }
  const out = []; let cur = null, last = null, fence = false;
  const tagOf = l => { const m = /^#([\p{L}\p{N}_\-]+)(?:\s+(.*))?$/u.exec(l); return m && tags.has(m[1].toLowerCase()) ? { tag: m[1].toLowerCase(), rest: m[2] || "" } : null; };
  const onlyCite = s => /^\s*(\[@[^\]]*\])?\s*·?\s*(!?\[\[[^\]]*\.pdf[^\]]*\]\])?\s*$/i.test(s) && /\[@|\.pdf/i.test(s);
  for (let i = i0; i < L.length; i++) {
    const l = L[i];
    if (/^\s*(```|~~~)/.test(l)) { fence = !fence; cur = null; continue; }
    if (fence) continue;
    if (/^#{1,6}\s/.test(l)) { cur = null; last = null; continue; }
    if (!l.trim()) { cur = null; continue; }
    const tg = tagOf(l.trim());
    if (tg) {
      if (cur && cur.tag === tg.tag && cur.n1 < 0 && onlyCite(tg.rest)) { cur.h2 = i; continue; }   // aceeași evidențiere, rândul cu citarea
      cur = last = { tag: tg.tag, h1: i, h2: i, n1: -1, n2: -1 }; out.push(cur); continue;
    }
    const bare = l.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^\s*#[\p{L}\p{N}_\-]+\s+/u, "");
    if (!plain(bare) || /^\[@[^\]]*\]$/.test(bare.trim())) continue;
    const t = cur || last; if (!t) continue;
    if (t.n1 < 0) t.n1 = i; t.n2 = i;
  }
  return out;
}

// etichetele din seif, plus cea pe care o scrii (dacă e nouă)
class TagPicker extends SuggestModal {
  constructor(P, onPick) { super(P.app); this.P = P; this.onPick = onPick; this.setPlaceholder(P.T("O etichetă (scrie una nouă sau alege)", "A tag (type a new one or pick)")); }
  getSuggestions(q) {
    const all = Object.entries(this.app.metadataCache.getTags?.() || {}).map(([t, n]) => ({ t: t.replace(/^#/, ""), n })).sort((a, b) => b.n - a.n);
    const k = X.fold(q.trim().replace(/^#/, "")), hit = all.filter(x => X.fold(x.t).includes(k)).slice(0, 30);
    const typed = q.trim().replace(/^#/, "").replace(/\s+/g, "-").replace(/[^\p{L}\p{N}_\-/]/gu, "");
    return typed && !hit.some(x => x.t === typed) ? [{ t: typed, n: 0, isNew: true }, ...hit] : hit;
  }
  renderSuggestion(x, el) { el.setText("#" + x.t + (x.isNew ? this.P.T("  · nouă", "  · new") : x.n ? `  (${x.n})` : "")); }
  onChooseSuggestion(x) { this.onPick(x.t); }
}
// orice notă din seif (nu PDF-uri)
class PagePicker extends FuzzySuggestModal {
  constructor(P, onPick) { super(P.app); this.P = P; this.onPick = onPick; this.setPlaceholder(P.T("O pagină din seif", "A page in your vault")); }
  getItems() { return this.app.vault.getMarkdownFiles().sort((a, b) => (b.stat?.mtime || 0) - (a.stat?.mtime || 0)); }
  getItemText(f) { return f.path.replace(/\.md$/, ""); }
  onChooseItem(f) { this.onPick(f); }
}

function pairsInit(P) {
  let VP, Decoration, WidgetType, StateEffect, EditorView;
  try { ({ ViewPlugin: VP, Decoration, WidgetType, EditorView } = require("@codemirror/view")); ({ StateEffect } = require("@codemirror/state")); } catch (e) { return; }
  const T = (a, b) => P.T(a, b), refresh = P._pairFx = StateEffect.define();
  // scrie legătura la capătul fragmentului
  const insert = (view, pr, text) => {
    const doc = view.state.doc;
    // la capătul notei tale; fără notă, la capătul evidențierii (nu un rând nou: n-ar fi „nota ta”, iar un #tag la început de rând ar arăta ca o evidențiere)
    const ln = doc.line((pr.n2 >= 0 ? pr.n2 : pr.h2) + 1), sp = /\s$/.test(ln.text) ? "" : " ";
    view.dispatch({ changes: { from: ln.to, insert: sp + text }, selection: { anchor: ln.to + sp.length + text.length }, userEvent: "input" });
    view.focus();
  };
  const link = (view, f) => { const src = (() => { try { return view.state.field(require("obsidian").editorInfoField)?.file?.path || ""; } catch (e) { return ""; } })(); return `[[${P.app.metadataCache.fileToLinktext(f, src, true)}]]`; };
  class Acts extends WidgetType {
    constructor(pr, key) { super(); this.pr = pr; this.key = key; }
    eq(o) { return o.key === this.key; }
    toDOM(view) {
      const w = document.createElement("span"); w.className = "txp-acts"; w.setAttribute("contenteditable", "false");
      const add = (label, tip, fn) => { const a = document.createElement("span"); a.className = "txp-act"; a.textContent = label; a.title = tip; a.addEventListener("mousedown", e => { e.preventDefault(); e.stopPropagation(); fn(); }); w.appendChild(a); };
      const pr = this.pr;
      add(T("+ concept", "+ concept"), T("Leagă fragmentul de un concept, autor sau teorie (intră în harta lui)", "Link this passage to a concept, author or theory (it joins its map)"),
        () => new (require("./research.js").ConceptPicker)(P, path => { const f = P.app.vault.getAbstractFileByPath(path); if (f) insert(view, pr, link(view, f)); }).open());
      add(T("+ etichetă", "+ tag"), T("O etichetă pentru fragment", "A tag for this passage"), () => new TagPicker(P, t => insert(view, pr, "#" + t)).open());
      add(T("+ pagină", "+ page"), T("Leagă fragmentul de o pagină din seif", "Link this passage to a page in your vault"), () => new PagePicker(P, f => insert(view, pr, link(view, f))).open());
      return w;
    }
    ignoreEvent() { return true; }
  }
  const build = view => {
    if (P.settings.pairsInEditor === false) return Decoration.none;
    let file = null; try { file = view.state.field(require("obsidian").editorInfoField)?.file; } catch (e) {}
    if (!file || !P.isLit?.(file.path)) return Decoration.none;
    const tags = new Set([...(P.hlTags?.() || []), ...(X.HL_TAGS || [])]), doc = view.state.doc, list = pairs(doc.toString(), tags), deco = [];
    list.forEach((pr, k) => {
      if (SKIP.has(X.fold(pr.tag))) return;   // cuvintele de reținut (#word) n-au nevoie de notă
      const end = pr.n2 >= 0 ? pr.n2 : pr.h2, own = pr.n2 >= 0;
      for (let i = pr.h1; i <= end && i < doc.lines; i++) {
        const cls = ["txp-l", own ? "" : "txp-alone", i <= pr.h2 ? "txp-h" : "txp-n", i === pr.h1 ? "txp-top" : "", i === end ? "txp-bot" : "", own && i === pr.n1 ? "txp-own1" : ""].filter(Boolean).join(" ");
        deco.push(Decoration.line({ class: cls, attributes: { "data-txp": String(k) } }).range(doc.line(i + 1).from));
      }
      if (end < doc.lines) deco.push(Decoration.widget({ widget: new Acts(pr, `${pr.h1}:${pr.h2}:${pr.n2}`), side: 1 }).range(doc.line(end + 1).to));
    });
    return Decoration.set(deco, true);
  };
  const safe = view => { try { return build(view); } catch (e) { console.error("Texere · Insights: evidențierea și nota ta", e); return Decoration.none; } };
  // hover pe oricare rând al fragmentului: toată paranteza se aprinde și apar butoanele
  const hover = (view, k) => {
    const root = view.contentDOM; if (view._txpK === k) return; view._txpK = k;
    root.querySelectorAll(".txp-on").forEach(n => n.classList.remove("txp-on"));
    if (k != null) root.querySelectorAll(`.cm-line[data-txp="${k}"]`).forEach(n => n.classList.add("txp-on"));
  };
  P.registerEditorExtension([
    VP.fromClass(class {
      constructor(view) { this.view = view; this.decorations = safe(view); }
      update(u) {
        if (u.transactions.some(t => t.effects.some(e => e.is(refresh)))) { this.decorations = safe(u.view); return; }
        if (u.docChanged) { this.decorations = safe(u.view); u.view._txpK = undefined; }
      }
    }, { decorations: v => v.decorations }),
    EditorView.domEventHandlers({
      mouseover(e, view) { const ln = e.target?.closest?.(".cm-line"); hover(view, ln?.getAttribute("data-txp") ?? null); },
      mouseleave(e, view) { hover(view, null); },
    }),
  ]);
}
function pairsRefresh(P) { P.app.workspace.iterateAllLeaves(l => { try { l.view?.editor?.cm?.dispatch({ effects: P._pairFx.of(null) }); } catch (e) {} }); }

module.exports = { pairs, pairsInit, pairsRefresh };
