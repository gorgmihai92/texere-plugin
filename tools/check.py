#!/usr/bin/env python3
# Verificări rapide înainte de o versiune. Fără argument: toate.
#   python3 tools/check.py maps      hărțile: nume comune între hărți cu alt sens/altă categorie, nume = nota-rădăcină a altei hărți,
#                                    note fără alias românesc (în afară de autori)
#   python3 tools/check.py docs      Help/README în română: „citație”, „vault”, „—” și „;” în text (nu în cod sau HTML)
#   python3 tools/check.py version   aceeași versiune în manifest, package, package-lock, versions.json, ghiduri, CHANGELOG, release notes
# Iese cu 1 dacă găsește ceva de reparat.
import json, re, sys, os, glob, itertools

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
os.chdir(ROOT)
problems = []
def bad(msg): problems.append(msg); print("✗", msg)

def maps():
    M = {}
    for f in sorted(glob.glob("assets/*.json")):
        try: d = json.load(open(f, encoding="utf-8"))
        except Exception: continue
        if not isinstance(d, dict) or "files" not in d: continue
        M[os.path.basename(f)[:-5]] = {p.split("/")[-1][:-3]: (p.split("/")[1] if p.count("/") > 1 else "ROOT", t) for p, t in d["files"].items()}
    roots = {n for m in M.values() for n, (c, _) in m.items() if c == "ROOT"}
    for a, b in itertools.combinations(M, 2):
        for n in sorted(set(M[a]) & set(M[b])):
            ca, cb = M[a][n][0], M[b][n][0]
            if "ROOT" in (ca, cb): bad(f"maps: „{n}” e nota-rădăcină într-o hartă și notă în {a if cb == 'ROOT' else b}")
            elif ca != cb: print(f"  ~ {a}/{b}: „{n}” e {ca} într-una și {cb} în cealaltă (aceeași notă; verifică dacă e același sens)")
    for k, m in M.items():
        if k == "philosophy": continue
        noal = [n for n, (c, t) in m.items() if c not in ("Authors", "ROOT") and "aliases:" not in t.split("\n---", 1)[0]]
        if noal: print(f"  ~ {k}: {len(noal)} note fără alias, probabil același cuvânt în română: {', '.join(noal)}")
    print(f"maps: {', '.join(f'{k} {len(v)}' for k, v in M.items())}")

def docs():
    for p in ["assets/help/guide-ro.md", "README.ro.md"]:
        if not os.path.exists(p): continue
        code = False
        for i, line in enumerate(open(p, encoding="utf-8"), 1):
            if line.startswith("```"): code = not code
            if code or line.lstrip().startswith(("<", "|", "!", "[")) or line.startswith("---"): continue
            text = re.sub(r"`[^`]*`|\([^)]*https?://[^)]*\)|&\w+;", "", line)
            if re.search(r"citați|citație", text, re.I): bad(f"docs: {p}:{i}: „citație/citații” (folosește citare/citări)")
            if re.search(r"\bvault", text, re.I) and "seif" not in text.lower() and not re.search(r"Open folder as vault|vault\.|\bvaults?\b\s*\(", text): bad(f"docs: {p}:{i}: „vault” (în română: seif)")
            if p.startswith("assets/help") and ("—" in text or ";" in text): bad(f"docs: {p}:{i}: „—” sau „;” în textul ghidului")
    hd = open("src/core/help-data.js", encoding="utf-8").read()
    for m in re.finditer(r'"([^"]{40,})"', hd):
        s = m.group(1)
        if re.search(r"[ăâîșț]", s) and ("—" in s or ";" in s): bad(f"docs: help-data: „—” sau „;” în: {s[:70]}…")

def version():
    v = json.load(open("manifest.json"))["version"]
    checks = {
        "package.json": json.load(open("package.json")).get("version") == v,
        "package-lock.json": all(x == v for x in [json.load(open("package-lock.json")).get("version"), json.load(open("package-lock.json")).get("packages", {}).get("", {}).get("version")]),
        "versions.json": v in json.load(open("versions.json")),
        "CHANGELOG.md": f"## {v} (" in open("CHANGELOG.md", encoding="utf-8").read(),
        f".github/release-notes/{v}.md": os.path.exists(f".github/release-notes/{v}.md"),
    }
    for g in ["assets/help/guide-ro.md", "assets/help/guide-en.md"]:
        s = open(g, encoding="utf-8").read()
        checks[g] = f'version: "{v}"' in s and f"**{v}** ·" in s
    for k, ok in checks.items():
        if not ok: bad(f"version {v}: lipsește sau diferă în {k}")
    print(f"version: {v}")

which = sys.argv[1:] or ["maps", "docs", "version"]
for w in which: {"maps": maps, "docs": docs, "version": version}[w]()
print("✓ totul e în regulă" if not problems else f"{len(problems)} de reparat")
sys.exit(1 if problems else 0)
