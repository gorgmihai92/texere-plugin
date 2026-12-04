#!/usr/bin/env python3
# Builds a discipline map (assets/<id>.json, the format of assets/philosophy.json) from its spec, tools/maps/<id>.json.
# Usage: python3 tools/build-map.py theology [art anthropology …]   (no argument: every spec in tools/maps)
#
# Spec: { id, root, date, version, rootAliases: [..], rootBody: "markdown after the root note's frontmatter",
#         readMore: { label, search: "https://…{q}" }, references: [ {label, url} ] (optional, listed in the root note),
#         entities: [ { cat, name, aliases: [..], desc, extra?, ref?: {label, url}, rel: { field: [names] } } ] }
# cat / fields: branch, subfield, period, movements, theories, concepts, authors.
# Relations are written once (e.g. a concept's subfield); the builder adds the inverse lists and a concept's branch.
import json, re, sys, os, urllib.parse

FOLDER = {"branch": "Branches", "subfield": "Subfields", "period": "Periods", "movements": "Movements", "theories": "Theories", "concepts": "Concepts", "authors": "Authors"}
ORDER = list(FOLDER)
HERE = os.path.dirname(os.path.abspath(__file__))

def q(s): return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'
def link(n): return q(f"[[{n}]]")

def build(mid):
    spec = json.load(open(os.path.join(HERE, "maps", mid + ".json"), encoding="utf-8"))
    ROOT, DATE, errs = spec["root"], spec["date"], []
    E = {}
    for e in spec["entities"]:
        n = e["name"]
        if n in E: errs.append(f"duplicate: {n}"); continue
        if e["cat"] not in FOLDER: errs.append(f"{n}: bad cat {e['cat']}"); continue
        if re.search(r'[\\/:*?"<>|#^\[\]]', n): errs.append(f"{n}: character not allowed in a file name")
        E[n] = {**e, "rel": {k: list(dict.fromkeys(v)) for k, v in (e.get("rel") or {}).items() if v}}
    def rel(n, f): return E[n]["rel"].setdefault(f, [])
    for n, e in E.items():
        for f, vals in e["rel"].items():
            if f not in FOLDER: errs.append(f"{n}: bad field {f}")
            for v in vals:
                if v not in E: errs.append(f"{n}: {f} → {v} is missing")
                elif E[v]["cat"] != f: errs.append(f"{n}: {f} → {v} is a {E[v]['cat']}")
    if errs: sys.exit("\n".join(errs))
    for n, e in E.items():   # a note's branch also comes from its subfields
        for s in list(e["rel"].get("subfield", [])):
            for b in E[s]["rel"].get("branch", []):
                if b not in rel(n, "branch") and e["cat"] != "branch": rel(n, "branch").append(b)
    for n, e in list(E.items()):   # inverse lists
        for f, vals in list(e["rel"].items()):
            for v in vals:
                back = e["cat"]
                if back == f: continue
                if n not in rel(v, back): rel(v, back).append(n)

    rm = spec["readMore"]
    def more(e):
        r = e.get("ref")
        if r and r.get("url"): return f"Read more: [{r['label']}]({r['url']})"
        return f"Read more: [{rm['label']}]({rm['search'].replace('{q}', urllib.parse.quote(e['name'].replace('–', ' ')))})"

    def note(n):
        e = E[n]; out = ["---", f"dateCreated: {DATE}"]
        al = [x for x in dict.fromkeys(e.get("aliases") or []) if x and x != n]
        if al: out += ["aliases:"] + [f"  - {q(x)}" for x in al]
        out += ["discipline:", f"  - {link(ROOT)}"]
        for f in ORDER:
            vals = e["rel"].get(f) or []
            if vals: out += [f"{f}:"] + [f"  - {link(v)}" for v in vals]
        out.append("---")
        if e["cat"] == "authors":
            parts = [f"[[{x}]]" for x in e["rel"].get("movements", []) + e["rel"].get("theories", []) + e["rel"].get("period", [])]
            body = f"[[{n}]]" + (" · " + ", ".join(parts) if parts else "")
            if e.get("desc"): body += "\n\n" + e["desc"]
        else:
            body = e.get("desc") or ""
        if e.get("extra"): body += "\n\n" + e["extra"]
        return "\n".join(out) + "\n" + body + "\n\n" + more(e) + "\n"

    files = {f"{ROOT}/{FOLDER[e['cat']]}/{n}.md": note(n) for n, e in E.items()}
    fm = ["---", f"dateCreated: {DATE}"]
    if spec.get("rootAliases"): fm += ["aliases:"] + [f"  - {q(x)}" for x in spec["rootAliases"]]
    for f in ORDER:
        vals = [n for n, e in E.items() if e["cat"] == f]
        if vals: fm += [f"{f}:"] + [f"  - {link(v)}" for v in vals]
    fm.append("---")
    body = spec["rootBody"].rstrip() + "\n"
    if spec.get("references") and "## References" not in body:
        body += "\n## References\n\n" + "\n".join(f"- [{r['label']}]({r['url']})" + (f": {r['note']}" if r.get("note") else "") for r in spec["references"]) + "\n"
    files[f"{ROOT}/{ROOT}.md"] = "\n".join(fm) + "\n" + body

    names = {p.split("/")[-1][:-3] for p in files}
    bad = sorted({l for t in files.values() for l in re.findall(r"\[\[([^\]|#]+)", t) if l not in names})
    if bad: sys.exit(f"{mid}: links to missing notes: {bad}")
    out = os.path.join(HERE, "..", "assets", mid + ".json")
    json.dump({"version": spec.get("version", 1), "date": DATE, "root": "Fields", "files": files}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    from collections import Counter
    print(mid, len(files), "notes", dict(Counter(e["cat"] for e in E.values())))

ids = sys.argv[1:] or sorted(f[:-5] for f in os.listdir(os.path.join(HERE, "maps")) if f.endswith(".json"))
for i in ids: build(i)
