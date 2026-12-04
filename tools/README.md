# Tools

Scripts for maintaining Texere. All of them run from the repository root.

| Command | What it does |
| --- | --- |
| `npm test` | Runs every `tests/*.test.js` (Zotero index, citation suggestions, Update from Zotero, the discipline maps, undo delete) with an Obsidian stub. `node tests/run.js maps` runs only the matching ones. |
| `python3 tools/build-map.py [id …]` | Builds `assets/<id>.json` from `tools/maps/<id>.json`; fails on any broken link or relation. |
| `python3 tools/check.py [maps\|docs\|version]` | Maps shared between maps with another meaning, root-name clashes, notes without aliases; Romanian style in Help/README (citare, seif, no “—” or “;” in the guide); the same version everywhere. |
| `python3 tools/release.py <version> "message"` | A release from start to end: version numbers, build, tests, checks, commit and push, the vault (`../texere`), and the links of the GitHub drafts. Write the CHANGELOG, `.github/release-notes/<version>.md` and the “What's new” entries first. `--no-vault`, `--vault-only`. |
| `npm run maps` | Builds every map and checks them. |

`tools/maps/BRIEF.md` is the brief for building or revising a discipline map (sources, rules, spec format), written for an agent.
