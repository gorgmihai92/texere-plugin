# Brief: building a discipline map for Texere

Texere is an Obsidian plugin for researchers (repo: /home/claude/texere-plugin). It ships "discipline maps": linked notes for one
field (a root note, then branches, subfields, periods, movements, theories, concepts, authors). Users tag their reading notes
with these notes (e.g. `subfield: [[Christology]]`) and explore them in the graph. The users are Romanian students and
researchers; the notes are in English with Romanian aliases, so typing `[[Hristologie` finds *Christology*.

The reference map is philosophy: `assets/philosophy.json` (435 notes, built from the PhilPapers taxonomy, every note links to
the Stanford Encyclopedia of Philosophy). Look at a few of its notes, e.g. `Philosophy/Branches/Aesthetics.md`,
`Philosophy/Philosophy.md` (the root, with the "How the map is organised" table and "References").
A list of all philosophy note names (Folder/Name) is in
(make it with: python3 -c "import json;print(\"\\n\".join(sorted(k.split(\"/\",1)[1][:-3] for k in json.load(open(\"assets/philosophy.json\"))[\"files\"])))")

## What you produce

ONE file: `tools/maps/<id>.json` (the spec). Do not edit any other file, do not commit. Validate with
`cd /home/claude/texere-plugin && python3 tools/build-map.py <id>` (it writes assets/<id>.json and fails on any broken link
or relation). `tools/maps/theology.json` is a complete example of the spec. Format:

```
{ "id": "...", "root": "Theology", "date": "2026-12-04", "version": 1,
  "rootAliases": ["Teologie", ...],
  "rootBody": "markdown shown after the root note's frontmatter: a definition, the 'How the map is organised' table (adapt the
               wording per category to this field), how to use it, and a '## References' list of the sources you used",
  "readMore": { "label": "Name of the credible encyclopedia", "search": "https://.../search?q={q}" },   // fallback link
  "entities": [ { "cat": "branch|subfield|period|movements|theories|concepts|authors",
                  "name": "English name", "aliases": ["Romanian name", "other English names"],
                  "desc": "1–2 sentences", "extra": "optional markdown (branches: **Key questions** list; periods: ## Key works)",
                  "ref": { "label": "...", "url": "https://specific-article" },   // optional, only if the URL is verified
                  "rel": { "branch": [...], "subfield": [...], "period": [...], "movements": [...], "theories": [...],
                           "concepts": [...], "authors": [...] } } ] }
```
Write each relation once (a subfield's branch, a concept's subfields, an author's period/movements/theories, a movement's
period); the builder adds the inverse lists and a concept's branch. A subfield may point to a parent subfield. Authors get
the line "[[Name]] · [[movement]], [[period]]" automatically; give an author a `desc` only for a one-line identification you
have checked (e.g. "Romanian sculptor (1876–1957)").

## Rules (they matter more than size)

1. Invent nothing. The structure (which branches, which disciplines) must come from sources you actually fetched, and the
   facts in descriptions (dates, councils, works) must be standard and checked. When unsure, leave the detail out.
   List every source in rootBody's References, saying what each supports.
2. Credibility: prefer the field's peer-reviewed reference work (as SEP is for philosophy), then university curricula and
   major encyclopedias (Britannica). Not Wikipedia as a definition source (it may be used only to find better sources).
3. Descriptions: English, plain, neutral, 1–2 sentences, accurate. Wikilinks only to names in the same spec:
   `[[Name]]` or `[[Name|shown text]]`.
4. Aliases: the Romanian term(s) with correct diacritics (ș ț ă â î), the way Romanian faculties name them, plus common
   English alternatives. Every non-author note needs a Romanian alias unless the Romanian word is identical. Authors: the
   Romanian spelling if it differs (Grigorie Palama, Ioan Gură de Aur, Michelangelo Buonarroti stays).
5. `ref`: a specific article URL only if verified. Efficient way: fetch the encyclopedia's index / A–Z list page(s) once and
   match titles; do not fetch every article. Otherwise omit `ref` and the `readMore.search` link is used. Check once that the
   search URL pattern really works.
6. Names: English, unique, no `/ \ : * ? " < > | # ^ [ ]`. If a name is also in the philosophy map:
   same thing (e.g. a person, "Romanticism" as the cultural movement) → keep the identical name (the note is then shared by
   both maps); different meaning → disambiguate, e.g. "Functionalism (Anthropology)", and put the plain word in aliases.
7. Size: aim for the coverage of the philosophy map (300–450 notes) when the field supports it, without filler. Cover the
   field's whole standard curriculum; do not skip a discipline that is taught. Coverage beats prose.
8. Structure: use the same seven categories. If one does not fit the field, reinterpret it and explain the reinterpretation
   in the root note's table (e.g. "authors: artists, architects and art historians"). Do not add new categories.
9. Be efficient: batch your searches, read index pages, write the JSON with a script if that is faster.

When finished, reply with: the counts per category, the sources (URLs), what you deliberately left out and why, and any
doubts a specialist should check. Keep the reply short.


# Second pass: from a curriculum map to a general map of the field

The owner's feedback on the first versions: the maps must NOT be built strictly on what the University of Bucharest (or any
one faculty) teaches. They must be GENERAL maps of the whole field: every well-known, well-documented branch, subfield,
period, movement/school, theory/position and concept of the discipline, as found in the field's own reference works. The
University of Bucharest disciplines must still all be included (the plugin goes to UB students), but as part of the general
map, not as its frame. Authors: only the major, canonical figures of the field (plus the Romanian ones already present if
notable); not everyone.

What to do, on the existing spec `tools/maps/<id>.json` (keep everything correct that is already there; read the first brief
too, all its rules still apply: the first part of this file):

1. Coverage check against field-specific reference works (not Wikipedia). Fetch their headword / article-title lists (index
   or A–Z pages, one fetch per page, no need to open articles) and list what the map is missing. Good candidates:
   - Oxford Bibliographies (https://www.oxfordbibliographies.com): each subject (Anthropology, Art History, Christianity,
     Biblical Studies, Medieval Studies, …) has a free browsable list of article titles written by specialists. Excellent
     for coverage of concepts, theories, movements and subfields.
   - The field's encyclopedia: St Andrews Encyclopaedia of Theology (all sections, not only Christianity), Open Encyclopedia
     of Anthropology (full A–Z), Tate Art Terms (ALL letters A–Z, the first pass skipped most), The Met Heilbrunn Timeline
     (thematic essays index), the Getty Art & Architecture Thesaurus (terminology hierarchy, for art), Britannica's topic
     pages for the field.
   - Others you can reach that are credible: e.g. MoMA's art terms, the Catholic Encyclopedia/New Advent index only to spot
     missing topics (it is old and confessional, never for definitions), the Encyclopedia of Religion contents if visible.
2. Add what is missing and well documented: concepts, theories, movements/schools, subfields, periods. Prefer the field's
   standard terms. Every new note needs a Romanian alias (correct diacritics) and a short accurate description; add `ref`
   when the index gives you the exact article URL.
3. Restructure only where the curriculum framing distorts the general picture (e.g. a branch that is really a UB programme
   rather than a field of the discipline can become a subfield; keep its Romanian programme name as an alias). Keep the seven
   categories.
4. Rewrite rootBody so it presents the general field (definition, scope, table), and says that the map includes the
   disciplines taught at the University of Bucharest (and Cluj) among the rest. References: list the reference works used,
   saying what each supports.
5. Size: whatever the field needs, roughly 450–650 notes, no filler. Trim obscure authors rather than concepts.
6. Run `python3 tools/build-map.py <id>` until it passes. Also run
   `python3 -c "import json,glob;[print(f) for f in glob.glob('assets/*.json')]"` from the repo: other maps exist
   (philosophy, theology, art, anthropology) and note names are shared across ALL of them when two maps have the same
   name. Before adding a name, check it against the other maps' names (load assets/*.json, take the file basenames): same
   meaning → identical name (shared note), different meaning → qualifier "(Art)", "(Anthropology)", "(Theology)". Never name
   a note exactly "Philosophy", "Theology", "Art" or "Anthropology" (those are the root notes).

Reply briefly: counts per category before → after, the reference works used (URLs), the main additions, what you left out,
and what a specialist should check.
