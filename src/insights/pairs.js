// Evidențierea și nota ta, în nota de lectură:
// A. o paranteză fină în stânga cuprinde evidențierea și rândurile socotite nota ta (aceeași regulă ca hărțile:
//    rândurile de după evidențiere, până la următoarea evidențiere sau la un titlu). Fără notă, paranteza e punctată.
//    Se vede doar când treci cu mouse-ul peste pasaj sau ai cursorul în el; altfel nota arată ca înainte.
// C. tot atunci, la capătul fragmentului: „#etichetă” și „[[pagină]]” estompate (le scrii direct în notă, cu sugestiile Obsidian)
//    și „+ concept” (o fereastră cu conceptele hărților). Totul ajunge la finalul notei tale (sau al evidențierii), deci harta îl preia.
const { SuggestModal } = require("obsidian");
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

// o singură fereastră: un concept (autor, teorie…), orice pagină din seif, sau #etichetă (scrii # și alegi sau inventezi una)
class LinkPicker extends SuggestModal {
  constructor(P, onPick) { super(P.app); this.P = P; this.onPick = onPick; this.setPlaceholder(P.T("Un concept, un autor, o teorie…", "A concept, an author, a theory…")); this.limit = 41; }
  getSuggestions(q) {
    const P = this.P, k = X.fold(q.trim());
    if (q.trim().startsWith("#")) {
      const all = Object.entries(this.app.metadataCache.getTags?.() || {}).map(([t, n]) => ({ tag: t.replace(/^#/, ""), n })).sort((a, b) => b.n - a.n);
      const kk = X.fold(q.trim().slice(1)), hit = all.filter(x => X.fold(x.tag).includes(kk)).slice(0, 30);
      const typed = q.trim().slice(1).replace(/\s+/g, "-").replace(/[^\p{L}\p{N}_\-/]/gu, "");
      return typed && !hit.some(x => x.tag === typed) ? [{ tag: typed, n: 0, isNew: true }, ...hit] : hit;
    }
    const { kindOf } = require("./research.js"), terms = (P.termEntries?.() || []).map(e => ({ path: e.path, name: P.termOf(e.path) }));
    const seen = new Set(terms.map(t => t.path)), match = n => !k || X.fold(n).includes(k);
    const cs = terms.filter(t => match(t.name)).sort((a, b) => (X.fold(a.name).startsWith(k) ? 0 : 1) - (X.fold(b.name).startsWith(k) ? 0 : 1) || a.name.length - b.name.length).slice(0, 25).map(t => ({ ...t, kind: kindOf?.(P, t.path) || "" }));
    const ps = k ? this.app.vault.getMarkdownFiles().filter(f => !seen.has(f.path) && match(f.basename)).slice(0, 15).map(f => ({ path: f.path, name: f.basename, kind: f.parent?.name || "" })) : [];
    // o pagină care nu există încă: legătura o pune acum, pagina se face când dai clic pe ea (ca oriunde în Obsidian)
    const name = q.trim().replace(/[\[\]|#^:\\/]/g, " ").replace(/\s+/g, " ").trim(), exact = [...cs, ...ps].some(x => X.fold(x.name) === X.fold(name));
    const fresh = name && !exact ? [{ fresh: name }] : [];
    return [...cs, ...ps, ...fresh];
  }
  renderSuggestion(x, el) {
    if (x.tag) { el.setText("#" + x.tag + (x.isNew ? this.P.T("  · etichetă nouă", "  · new tag") : "")); return; }
    if (x.fresh) { el.createSpan({ text: this.P.T(`Pagină nouă: ${x.fresh}`, `New page: ${x.fresh}`) }); return; }
    el.createSpan({ text: x.name }); if (x.kind) el.createSpan({ cls: "txp-kind", text: "  " + x.kind });
  }
  onChooseSuggestion(x) { this.onPick(x); }
}

function pairsInit(P) {
  let VP, Decoration, WidgetType, StateEffect, EditorView;
  try { ({ ViewPlugin: VP, Decoration, WidgetType, EditorView } = require("@codemirror/view")); ({ StateEffect } = require("@codemirror/state")); } catch (e) { return; }
  const T = (a, b) => P.T(a, b), refresh = P._pairFx = StateEffect.define();
  // scrie legătura la capătul fragmentului
  const insert = (view, pr, text, back = 0) => {   // back: câte caractere înapoi stă cursorul (între [[ și ]])
    const doc = view.state.doc;
    // la capătul notei tale; fără notă, la capătul evidențierii (nu un rând nou: n-ar fi „nota ta”, iar un #tag la început de rând ar arăta ca o evidențiere)
    const ln = doc.line((pr.n2 >= 0 ? pr.n2 : pr.h2) + 1), sp = /\s$/.test(ln.text) ? "" : " ";
    view.dispatch({ changes: { from: ln.to, insert: sp + text }, selection: { anchor: ln.to + sp.length + text.length - back }, userEvent: "input" });
    view.focus();
  };
  const link = (view, f) => { const src = (() => { try { return view.state.field(require("obsidian").editorInfoField)?.file?.path || ""; } catch (e) { return ""; } })(); return `[[${P.app.metadataCache.fileToLinktext(f, src, true)}]]`; };
  class Acts extends WidgetType {
    constructor(pr, key) { super(); this.pr = pr; this.key = key; }
    eq(o) { return o.key === this.key; }
    toDOM(view) {
      const w = document.createElement("span"); w.className = "txp-acts"; w.setAttribute("contenteditable", "false");
      const pr = this.pr, btn = (cls, label, tip, fn) => { const b = document.createElement("span"); b.className = cls; b.textContent = label; b.title = tip; b.addEventListener("mousedown", e => { e.preventDefault(); e.stopPropagation(); fn(); }); w.appendChild(b); };
      // în stânga, estompate: scrii direct în notă (# și sugestiile de etichete ale Obsidian; [[ ]] și sugestiile de pagini, o pagină nouă dacă numele nu există)
      btn("txp-act txp-inline", T("#etichetă", "#tag"), T("Scrie o etichetă, aici în notă", "Type a tag, right here in the note"), () => insert(view, pr, "#"));
      btn("txp-act txp-inline", T("[[pagină]]", "[[page]]"), T("Scrie numele unei pagini, aici în notă (una nouă, dacă nu există)", "Type a page name, right here in the note (a new one if it doesn't exist)"), () => insert(view, pr, "[[]]", 2));
      // conceptele: o fereastră cu conceptele, autorii și teoriile din hărți (cu felul lor)
      btn("txp-act", T("+ concept", "+ concept"), T("Leagă pasajul de un concept, autor sau teorie. Intră în harta lui.", "Link this passage to a concept, author or theory. It joins its map."), () => new LinkPicker(P, x => {
        if (x.tag) return insert(view, pr, "#" + x.tag);
        if (x.fresh) return insert(view, pr, `[[${x.fresh}]]`);
        const f = P.app.vault.getAbstractFileByPath(x.path); if (f) insert(view, pr, link(view, f));
      }).open());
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
  const curOf = (view, list) => { if (!list) return -1; const ln = view.state.doc.lineAt(view.state.selection.main.head).number - 1; return list.findIndex(pr => ln >= pr.h1 && ln <= (pr.n2 >= 0 ? pr.n2 : pr.h2)); };
  const build = (view, list, cur) => {
    if (!list) return Decoration.none;
    const doc = view.state.doc, deco = [];
    list.forEach((pr, k) => {
      const end = pr.n2 >= 0 ? pr.n2 : pr.h2, own = pr.n2 >= 0;
      for (let i = pr.h1; i <= end && i < doc.lines; i++) {
        const cls = ["txp-l", own ? "" : "txp-alone", i <= pr.h2 ? "txp-h" : "txp-n", i === pr.h1 ? "txp-top" : "", i === end ? "txp-bot" : "", k === cur ? "txp-cur" : ""].filter(Boolean).join(" ");
        deco.push(Decoration.line({ class: cls, attributes: { "data-txp": String(k) } }).range(doc.line(i + 1).from));
      }
      if (end < doc.lines) deco.push(Decoration.widget({ widget: new Acts(pr, `${pr.h1}:${pr.h2}:${pr.n2}`), side: 1 }).range(doc.line(end + 1).to));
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
      mouseover(e, view) { const ln = e.target?.closest?.(".cm-line"); hover(view, ln?.getAttribute("data-txp") ?? null); },
      mouseleave(e, view) { hover(view, null); },
    }),
  ]);
}
function pairsRefresh(P) { P.app.workspace.iterateAllLeaves(l => { try { l.view?.editor?.cm?.dispatch({ effects: P._pairFx.of(null) }); } catch (e) {} }); }

module.exports = { pairs, pairsInit, pairsRefresh };
