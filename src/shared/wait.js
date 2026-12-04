// O notificare de așteptare (sus, în dreapta) cu o bară de progres: cât timp merge o acțiune lungă (cauți PDF-ul, adaugi o hartă,
// imporți din Zotero…). Fără număr, bara curge continuu; cu setMessage(text, i, n) arată cât s-a făcut. done(text) o închide
// și lasă mesajul de la final. Se folosește ca o Notice obișnuită: setMessage(text) și hide() merg la fel.
"use strict";
const { Notice } = require("obsidian");

function waitNotice(text) {
  if (typeof document === "undefined") { const q = { setMessage() { return q; }, progress() { return q; }, hide() {}, done() {} }; return q; }   // fără fereastră (teste)
  const frag = document.createDocumentFragment(), box = document.createElement("div"); box.className = "tx-wait";
  const msg = document.createElement("div"); msg.className = "tx-wait-msg";
  const bar = document.createElement("div"); bar.className = "tx-wait-bar is-busy"; const fill = document.createElement("div"); fill.className = "tx-wait-fill"; bar.append(fill);
  box.append(msg, bar); frag.append(box);
  const put = t => { msg.textContent = ""; if (t instanceof Node) msg.append(t); else msg.textContent = String(t ?? ""); };
  put(text);
  const n = new Notice(frag, 0);
  let closed = false;
  const api = {
    noticeEl: n.noticeEl,
    setMessage(t, i, total) {
      if (t != null) put(t);
      if (Number.isFinite(i) && Number.isFinite(total) && total > 0) { bar.classList.remove("is-busy"); fill.style.width = Math.max(2, Math.min(100, Math.round((i / total) * 100))) + "%"; }
      else if (i === null) { bar.classList.add("is-busy"); fill.style.width = ""; }
      return api;
    },
    progress(i, total) { return api.setMessage(null, i, total); },
    hide() { if (!closed) { closed = true; n.hide(); } },
    // închide bara și lasă mesajul final (dacă e) câteva secunde
    done(t, ms = 6000) { api.hide(); if (t) new Notice(t, ms); },
  };
  return api;
}

module.exports = { waitNotice };
