#!/usr/bin/env python3
# O versiune nouă, de la cap la coadă. Textele (CHANGELOG, .github/release-notes/<v>.md, „Ce e nou” din ghiduri) le scrii întâi;
# scriptul face restul și se oprește la prima problemă.
#
#   python3 tools/release.py 0.5.14 "mesajul commitului"          pluginul și seiful
#   python3 tools/release.py 0.5.14 "mesaj" --no-vault            doar pluginul
#   python3 tools/release.py --vault-only "mesaj"                 doar seiful (pluginul de acum, fără versiune nouă)
#
# Pașii: numărul versiunii (manifest, package, package-lock, versions.json, ghiduri) → build → npm test → check.py
# → commit ca autorul ultimului commit (George), push → seiful (../texere): main.js, styles.css, manifest.json în
# .obsidian/plugins/texere, „(version x)” în README, notele lui de versiune (le creează după un model dacă lipsesc) → commit,
# push → așteaptă GitHub Actions și scrie linkurile ciornelor.
import json, os, re, subprocess, sys, time, shutil, datetime

HERE = os.path.dirname(os.path.abspath(__file__)); PLUGIN = os.path.abspath(os.path.join(HERE, ".."))
VAULT = os.path.abspath(os.path.join(PLUGIN, "..", "texere")); REPO_P, REPO_V = "gorgmihai92/texere-plugin", "gorgmihai92/texere"

def sh(cmd, cwd=PLUGIN, check=True, quiet=False):
    r = subprocess.run(cmd, cwd=cwd, shell=isinstance(cmd, str), text=True, capture_output=True)
    if not quiet and r.stdout.strip(): print(r.stdout.strip()[-1500:])
    if check and r.returncode: print(r.stderr.strip()[-1500:]); sys.exit(f"✗ {cmd if isinstance(cmd, str) else ' '.join(cmd)}")
    return r.stdout.strip()

def commit(cwd, msg):
    a = sh(["git", "log", "-1", "--format=%an"], cwd, quiet=True); e = sh(["git", "log", "-1", "--format=%ae"], cwd, quiet=True)
    sh(["git", "add", "-A"], cwd)
    if not sh(["git", "status", "--porcelain"], cwd, quiet=True): print(f"  (nimic de trimis în {os.path.basename(cwd)})"); return
    sh(["git", "-c", f"user.name={a}", "-c", f"user.email={e}", "commit", "-q", "-m", msg], cwd)
    sh(["git", "push", "-q", "origin", "HEAD"], cwd); print(f"✓ {os.path.basename(cwd)}: {sh(['git', 'log', '-1', '--format=%h %s'], cwd, quiet=True)}")

def bump(v):
    for f in ["manifest.json", "package.json"]:
        d = json.load(open(f)); d["version"] = v; open(f, "w").write(json.dumps(d, indent=2, ensure_ascii=False) + "\n")
    s = open("package-lock.json").read(); old = json.loads(s)["version"]
    open("package-lock.json", "w").write(s.replace(f'"version": "{old}"', f'"version": "{v}"', 2))
    vs = json.load(open("versions.json")); app = json.load(open("manifest.json")).get("minAppVersion")
    if v not in vs: vs[v] = app; open("versions.json", "w").write(json.dumps(vs, indent=2) + "\n")
    today = datetime.date.today(); ro = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"]
    for g, label, d in [("assets/help/guide-ro.md", "Versiunea", f"{today.day} {ro[today.month - 1]} {today.year}"), ("assets/help/guide-en.md", "Version", f"{today.day} {today.strftime('%B')} {today.year}")]:
        s = open(g, encoding="utf-8").read()
        s = re.sub(r'^version: "[^"]+"', f'version: "{v}"', s, count=1, flags=re.M)
        s = re.sub(r'^date: "[^"]+"', f'date: "{label} {v} · {d}"', s, count=1, flags=re.M)
        open(g, "w", encoding="utf-8").write(s)

def drafts():
    print("… aștept GitHub Actions")
    for repo in [REPO_P, REPO_V]:
        for _ in range(60):
            st = sh(["gh", "api", f"repos/{repo}/actions/runs?per_page=1", "--jq", ".workflow_runs[0].status + \" \" + (.workflow_runs[0].conclusion // \"\")"], quiet=True)
            if st.startswith("completed"): break
            time.sleep(10)
        print(f"  {repo}: {st}")
        print("  " + sh(["gh", "api", f"repos/{repo}/releases", "--jq", "[.[] | select(.draft)][0] | \"\\(.tag_name) \\(.html_url)\""], quiet=True))

def vault(v, msg):
    if not os.path.isdir(VAULT): print("  (seiful nu e lângă plugin: ../texere)"); return
    sh(["git", "pull", "-q"], VAULT)
    dst = os.path.join(VAULT, ".obsidian/plugins/texere")
    for f in ["main.js", "styles.css", "manifest.json"]: shutil.copy(os.path.join(PLUGIN, f), dst)
    rd = os.path.join(VAULT, "README.md"); s = open(rd, encoding="utf-8").read()
    open(rd, "w", encoding="utf-8").write(re.sub(r"\(version \d+\.\d+\.\d+\)", f"(version {v})", s, count=1))
    rn = os.path.join(VAULT, f".github/release-notes/{v}.md")
    if not os.path.exists(rn):
        notes = open(os.path.join(PLUGIN, f".github/release-notes/{v}.md"), encoding="utf-8").read()
        body = "\n".join(l for l in notes.splitlines()[1:] if l.startswith("- "))
        d = datetime.date.today()
        open(rn, "w", encoding="utf-8").write(f"**Texere – The Researcher's Vault {v}** · {d.day} {d.strftime('%B')} {d.year}\n\n"
            f"The ready-made Obsidian vault: download **Texere-vault-{v}.zip** below, unzip it and open the folder in Obsidian (**Open folder as vault**, then **Trust author and enable plugins**).\n\n"
            f"- **Texere {v}** inside.\n{body}\n")
        print(f"  am scris {rn} din notele pluginului: verifică-l")
    commit(VAULT, msg)

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]; flags = {a for a in sys.argv[1:] if a.startswith("--")}
    os.chdir(PLUGIN)
    if "--vault-only" in flags:
        v = json.load(open("manifest.json"))["version"]; sh("npm run build", quiet=True); vault(v, args[0] if args else f"Texere {v}"); drafts(); return
    if len(args) < 2: sys.exit(__doc__ or "python3 tools/release.py <versiune> \"mesaj\"")
    v, msg = args[0], args[1]
    bump(v); print(f"✓ versiunea {v}")
    sh("npm run build", quiet=True); print("✓ build")
    sh("node tests/run.js"); sh("python3 tools/check.py")
    commit(PLUGIN, msg)
    if "--no-vault" not in flags: vault(v, msg if msg.startswith(v) else f"Texere {v}: {msg}")
    drafts()

if __name__ == "__main__": main()
