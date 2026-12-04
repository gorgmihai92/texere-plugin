// Anulează ștergerea: după ce ștergi o notă, un fișier, o imagine sau un folder, 10 secunde ai în dreapta sus „Anulează”, care le
// pune la loc, cu același nume, în același folder. Texere ține o copie în memorie doar cât stă notificarea (fișierele de peste
// 100 MB în total nu se copiază: pe acelea le găsești tot în coșul ales în Obsidian). Doar ce ștergi tu (la scurt timp după un
// clic sau o tastă), nu ce șterg pluginurile singure. Ce e în coș rămâne acolo: Texere doar scrie fișierele înapoi.
"use strict";
const { Notice, TFile, TFolder } = require("obsidian");

const KEEP_MS = 10000, MAX_BYTES = 100 * 1024 * 1024, USER_MS = 3000;

class Undo {
  constructor(P) {
    this.P = P; this.app = P.app; this.batch = null; this.lastInput = 0;
    const mark = () => { this.lastInput = Date.now(); };
    for (const ev of ["pointerdown", "keydown"]) P.registerDomEvent(window, ev, mark, true);
    const V = this.app.vault, self = this;
    for (const name of ["trash", "delete"]) {
      const orig = V[name]; if (typeof orig !== "function") continue;
      V[name] = async function (file, ...rest) {
        let saved = null;
        try { if (self.on() && Date.now() - self.lastInput < USER_MS) saved = await self.snapshot(file); } catch (e) { saved = null; }
        const r = await orig.call(this, file, ...rest);
        if (saved) self.add(saved);
        return r;
      };
      P.register(() => { if (V[name] !== orig) V[name] = orig; });
    }
  }
  on() { return this.P.settings.undoDelete !== false; }
  // fișierele și folderele de sub ce ștergi, cu conținutul lor
  async snapshot(file) {
    const out = { folders: [], files: [], bytes: 0, name: file.name, path: file.path };
    const walk = async f => {
      if (f instanceof TFolder || Array.isArray(f?.children)) { out.folders.push(f.path); for (const c of [...f.children]) await walk(c); return; }
      if (!(f instanceof TFile) && !f?.stat) return;
      out.bytes += f.stat?.size || 0; if (out.bytes > MAX_BYTES) throw new Error("prea mare");
      out.files.push({ path: f.path, data: await this.app.vault.readBinary(f) });
    };
    await walk(file);
    return out;
  }
  // mai multe ștergeri una după alta (ai selectat mai multe fișiere): o singură notificare
  add(s) {
    if (this.batch && Date.now() - this.batch.at < 1500) { this.batch.items.push(s); this.batch.render(); return; }
    this.batch?.close(); const T = (a, b) => this.P.T(a, b), b = { at: Date.now(), items: [s] };
    const frag = document.createDocumentFragment(), txt = document.createElement("span"), a = document.createElement("a");
    a.href = "#"; a.textContent = T("Anulează", "Undo"); a.style.marginLeft = "0.6em"; frag.append(txt, a);
    b.render = () => { const n = b.items.length; txt.textContent = n === 1 ? T(`Ai șters „${b.items[0].name}”.`, `Deleted “${b.items[0].name}”.`) : T(`Ai șters ${n} elemente.`, `Deleted ${n} items.`); };
    b.render();
    const note = new Notice(frag, KEEP_MS);
    b.close = () => { try { note.hide(); } catch (e) {} if (this.batch === b) this.batch = null; };
    const timer = setTimeout(() => { if (this.batch === b) this.batch = null; }, KEEP_MS);
    a.addEventListener("click", async e => { e.preventDefault(); clearTimeout(timer); b.close(); await this.restore(b.items); });
    this.batch = b;
  }
  async restore(items) {
    const V = this.app.vault, T = (a, b) => this.P.T(a, b); let ok = 0, skip = 0;
    const mkdir = async p => { let cur = ""; for (const part of p.split("/").filter(Boolean)) { cur = cur ? `${cur}/${part}` : part; if (!V.getAbstractFileByPath(cur)) { try { await V.createFolder(cur); } catch (e) {} } } };
    for (const s of items) {
      for (const d of s.folders) await mkdir(d);
      for (const f of s.files) {
        if (V.getAbstractFileByPath(f.path)) { skip++; continue; }   // între timp a apărut altceva cu același nume: nu-l acoperim
        const dir = f.path.includes("/") ? f.path.slice(0, f.path.lastIndexOf("/")) : ""; if (dir) await mkdir(dir);
        try { await V.createBinary(f.path, f.data); ok++; } catch (e) { console.warn("Texere: anularea ștergerii", f.path, e); skip++; }
      }
    }
    new Notice(skip ? T(`Am pus la loc ${ok}; ${skip} n-au putut fi puse (există deja un fișier cu același nume).`, `Restored ${ok}; ${skip} couldn't be (a file with the same name exists).`)
      : T("Am pus la loc ce ai șters.", "Restored what you deleted."), 5000);
  }
}

module.exports = { Undo };
