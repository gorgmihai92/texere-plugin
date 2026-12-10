// „Trimite feedback”: o fereastră în Texere (problemă sau îmbunătățire, mesajul, numele și emailul opționale)
// care completează în spate formularul Google al lui George; răspunsurile ajung în foaia de calcul a formularului
// (fără cont, fără aplicația de mail). Se trimit și versiunea, Obsidian și sistemul, nimic din note.
const { Modal, Notice, requestUrl } = require("obsidian");

const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdJCBDFgR6bBial8y_k01C6G4Nv3Wx2x3VDdPzqHPS0hj_zCQ";
const F = { type: "entry.120538455", msg: "entry.2026188444", name: "entry.1139691741", email: "entry.345310813", tech: "entry.795422159" };

// versiunea, Obsidian, sistemul, limba și modulele pornite
function techInfo(P) {
  let api = ""; try { api = require("obsidian").apiVersion || ""; } catch (e) {}
  let os = ""; try { const o = require("os"); os = `${o.type()} ${o.release()}`; } catch (e) { os = (typeof process !== "undefined" && process.platform) || ""; }
  const mods = ["sources", "export", "insights", "edit"].filter(m => { try { return !!P.mod?.(m); } catch (e) { return false; } });
  return [`Texere ${P.manifest?.version || ""}`, `Obsidian ${api}`, os, P.en ? "en" : "ro", mods.length ? (P.en ? "modules: " : "module: ") + mods.join(", ") : ""].filter(Boolean).join(" · ");
}

const enc = o => Object.entries(o).map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(v)).join("&");

// trimite răspunsul; dacă formularul refuză câmpul tehnic (de exemplu, dacă e o întrebare de tip dată), îl pune la finalul mesajului
async function send(P, d) {
  const tech = techInfo(P), base = { [F.type]: d.type, [F.name]: d.name || "", [F.email]: d.email || "" };
  const post = body => requestUrl({ url: FORM + "/formResponse", method: "POST", contentType: "application/x-www-form-urlencoded", body: enc(body), throw: false });
  let r = await post({ ...base, [F.msg]: d.msg, [F.tech]: tech });
  if (r.status >= 200 && r.status < 300) return true;
  r = await post({ ...base, [F.msg]: d.msg + "\n\n— " + tech });
  return r.status >= 200 && r.status < 300;
}

class FeedbackModal extends Modal {
  constructor(P, type) { super(P.app); this.P = P; this.type = type || "problem"; }
  onOpen() {
    const P = this.P, T = (a, b) => P.T(a, b), el = this.contentEl; el.addClass("tx-fb");
    this.titleEl?.setText?.(T("Trimite feedback", "Send feedback"));
    el.createEl("p", { cls: "setting-item-description", text: T("Îl citește George, care face Texere.", "George, who makes Texere, reads it.") });
    // problemă sau îmbunătățire: două butoane, unul ales
    const seg = el.createDiv("tx-fb-seg"), types = [["problem", T("O problemă", "A problem")], ["idea", T("O îmbunătățire", "An improvement")]];
    const btns = types.map(([k, label]) => { const b = seg.createEl("button", { text: label }); b.addEventListener("click", () => { this.type = k; paint(); ta.placeholder = ph(); ta.focus(); }); return [k, b]; });
    const ph = () => this.type === "problem" ? T("Ce s-a întâmplat și ce te așteptai să se întâmple?", "What happened, and what did you expect?") : T("Ce ți-ar fi de folos? Cum ai folosi-o?", "What would help you? How would you use it?");
    const paint = () => btns.forEach(([k, b]) => b.toggleClass("is-on", k === this.type));
    const ta = el.createEl("textarea", { cls: "tx-fb-msg" }); ta.rows = 6; ta.placeholder = ph(); paint();
    // numele și emailul: opționale, ținute minte pentru data viitoare (doar pe calculatorul acesta)
    let saved = {}; try { saved = this.app.loadLocalStorage("texere-feedback") || {}; } catch (e) {}
    const row = el.createDiv("tx-fb-row");
    const nm = row.createEl("input", { type: "text", placeholder: T("Numele tău (opțional)", "Your name (optional)") }); nm.value = saved.name || "";
    const em = row.createEl("input", { type: "email", placeholder: T("Emailul tău (opțional)", "Your email (optional)") }); em.value = saved.email || "";
    el.createEl("p", { cls: "tx-fb-note", text: T("Cu emailul, îți pot răspunde. Se trimit și: ", "With your email, I can reply. Also sent: ") + techInfo(P) + T(". Nimic din notele tale.", ". Nothing from your notes.") });
    const acts = el.createDiv("tx-fb-acts");
    acts.createEl("button", { text: T("Renunță", "Cancel") }).addEventListener("click", () => this.close());
    const go = acts.createEl("button", { cls: "mod-cta", text: T("Trimite", "Send") });
    go.addEventListener("click", async () => {
      const msg = ta.value.trim(); if (!msg) { ta.focus(); ta.addClass("is-empty"); return; }
      const name = nm.value.trim(), email = em.value.trim();
      try { this.app.saveLocalStorage("texere-feedback", { name, email }); } catch (e) {}
      go.disabled = true; go.setText(T("Se trimite…", "Sending…"));
      let ok = false; try { ok = await send(P, { type: this.type === "problem" ? "Problemă" : "Îmbunătățire", msg, name, email }); } catch (e) { console.warn("Texere: feedback", e); }
      if (ok) { new Notice(T("Mulțumesc! Feedback-ul a ajuns.", "Thank you! Your feedback was sent."), 5000); this.close(); return; }
      // fără internet sau formularul închis: mesajul rămâne aici; îl poți copia
      go.disabled = false; go.setText(T("Încearcă din nou", "Try again"));
      if (!el.querySelector(".tx-fb-err")) {
        const er = el.createDiv("tx-fb-err"); er.setText(T("N-a mers trimiterea (ești conectat la internet?). Mesajul tău e încă aici. ", "Sending failed (are you online?). Your message is still here. "));
        const c = er.createEl("a", { href: "#", text: T("Copiază-l", "Copy it") }); c.addEventListener("click", e => { e.preventDefault(); navigator.clipboard?.writeText(msg + "\n\n— " + techInfo(P)); new Notice(T("Copiat.", "Copied.")); });
      }
    });
    setTimeout(() => ta.focus(), 50);
  }
  onClose() { this.contentEl.empty(); }
}

module.exports = { FeedbackModal, techInfo, send, FORM, F };
