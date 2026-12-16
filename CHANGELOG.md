# Changelog

Version numbers: a big new feature raises the middle number (0.4 → 0.5), a change that alters how Texere works raises the first (0.x → 1.0), fixes raise the last (0.4.0 → 0.4.1). Earlier versions were renumbered: 4.0.0 is now 0.4.0, 3.x is 0.3.x, 2.x is 0.2.x, 1.x is 0.1.x.

## 0.5.41 (16 December 2026)

- **The (+) menu in groups, with icons.** **Write** (New note, Start a debate), **Add** (Add a reference, Import documents…, Import a folder…) and, at the end, **Send your feedback**.
- **Import without the extra option.** “Also put the file next to the note” is gone: the file goes into your vault only with the reference, attached to it.

## 0.5.40 (16 December 2026)

- **Import: the reference comes first.** The window asks “What do you want to do with the document?”: **Add to your references** (checked by default) and **Copy the text into a note** (only if you check it), each saying plainly what happens. The folder and **Also put the file next to the note** show up only with the note.

## 0.5.39 (16 December 2026)

- **Chapters get their authors.** Some publishers (Cambridge, for example) don't list authors on a chapter in Crossref. Texere now takes them from the book (found by ISBN, or by the chapter's DOI): the book's authors for a monograph, its editors for an edited volume. Before, such a chapter came in without an author, with a key like `anon_…`.
- **A clearer import window.** At the top, two checkboxes: what each document becomes (a note with its text, a reference, or both). Below, only what goes with your choice. “Keep the original” is now **Also copy the file into your vault**, with what it means; with a reference, the PDF goes into your vault anyway.

## 0.5.38 (16 December 2026)

- **Import as a note, a reference, or both.** The import window (+ → Import documents… / Import a folder…) asks what each document becomes: **A note with its text**, **A reference** (the bibliographic data, found by DOI, ISBN or title, with the PDF attached; you confirm each one), or both. With both, the note gets a `reference` property linking to the reference.
- **Add as reference, from the Texere menu.** On a PDF or EPUB without a reference, and on a note you imported from a document. When there already is one, the menu says **Open the reference**.

## 0.5.37 (10 December 2026)

- **A line with only tags** (for example `#test`) right under your note is part of it, in the bracket and in the maps.

## 0.5.36 (10 December 2026)

- **A dimmed line always joins a highlight and your note.** Where you've written a note, a faint bracket stays on the left, so you can see at a glance what belongs together. On hover or with your cursor in the passage it lights up, with the (+). Highlights without a note have no line.

## 0.5.35 (10 December 2026)

- **The link goes where the (+) is.** If the (+) is on the empty line under your note (where your cursor is), the link goes on that line, not at the end of the line above. A blank line stays between it and the next passage.

## 0.5.34 (10 December 2026)

- **You can reach the (+).** Moving the mouse from the text to the (+) in the margin no longer makes it disappear: the space left of the passage counts as the passage, and the bracket waits half a second after you leave.

## 0.5.33 (10 December 2026)

- **The bracket follows you down.** When you move the cursor below a highlight onto the line where your note would go (the empty line right under it, or, if you haven't written anything yet, the one after a blank line), the bracket stays and reaches that line, with the (+) there. One line further and it goes away: what you write there is free text.

## 0.5.32 (10 December 2026)

- **What counts as your note on a highlight**, the same everywhere (the bracket, the debate maps, Distil): what you wrote right under it, with no blank line; if nothing is there, the paragraph after one blank line. Two blank lines, or anything after that first paragraph, is free text. Before, everything up to the next highlight or heading counted.

## 0.5.31 (10 December 2026)

- **The (+) stays in the margin.** It sits at the bottom end of the bracket, left of the text, so it no longer moves along while you write.
- **One look for the bracket.** Hovering and having your cursor in a passage show the same solid bracket (no more dotted one).

## 0.5.30 (10 December 2026)

- **One small (+).** At the end of a passage (when you hover over it or your cursor is in it) there is only a small (+). It opens a little box right there: search your pages (the concepts of your maps first, with their kind) and tags, or type something new; new ones say **New page** or **New tag** on the right. Enter links it at the end of your note.
- **Cleaner link suggestions.** Obsidian's suggestions for links, in a note or in properties (attachments, for example), show only the name, without the page's path.

## 0.5.29 (10 December 2026)

- **Tags and pages right in the note.** Next to **+ concept**, two dimmed buttons, **#tag** and **[[page]]**, put `#` or `[[ ]]` at the end of your note with the cursor ready: you type and Obsidian's own suggestions help (a name that doesn't exist yet makes a new page). No window. **+ concept** opens the window with the concepts, authors and theories of your maps.

## 0.5.28 (10 December 2026)

- **+ link** also makes a new page or a new tag: type a name that doesn't exist yet and choose **New page** (the link goes in now, the page is made when you click it, as anywhere in Obsidian), or start with # for a tag, new or existing. The window shows these hints at the bottom.

## 0.5.27 (10 December 2026)

- **Your highlight and your note, simpler.** Nothing shows in a reading note until you hover over a passage or put your cursor in it. Then a thin bracket shows which lines count as your note (dotted if you haven't written anything) and one button, **+ link**, opens a single window: a concept, a page, or `#tag` (type # to pick or make one). It adds the link at the end of your note, so the passage joins that concept's map.
- **Send your feedback**: the new name, and the window no longer has a line about who reads it.

## 0.5.26 (10 December 2026)

- **Insights is no longer experimental.** The last “still in the works” marks are gone (settings, Help, the README), along with the code behind the LAB label.

## 0.5.25 (10 December 2026)

- **A new home page.** At the top, a greeting with the day and what you wrote today (words and streak, one click to your writing stats); “Welcome to Texere” and the first steps stay while you're starting out. Then **Continue** (your last 4 notes, with their folder), **Your ideas** (3 concepts, each opening its map) and **To tidy**: one quiet line of links instead of three boxes (annotations without your words, references to rename, PDFs in the Inbox, links and names to check).
- **Send feedback** in the (+) menu, in Settings → About and in the command palette: a problem or an improvement, your message, your name and email if you want. It goes straight to George, with the Texere, Obsidian and system versions (nothing from your notes).
- **Your highlight and your note, marked in reading notes.** A thin bracket on the left joins a highlight and the lines that count as your note on it (the same rule the debate maps use: what you wrote under it, up to the next highlight or heading). Dotted means you haven't written anything yet. Hover over it for **+ concept · + tag · + page**: they add `[[Concept]]`, `#tag` or `[[Page]]` at the end of your note (or of the highlight), so the passage joins that concept's map. Can be turned off in Settings → Insights.

## 0.5.24 (10 December 2026)

- **A lighter home page.** “Your ideas” is one short block: one line per idea (the name, then its annotations and disagreements, right-aligned), “All →” to Insights, and one small line under it only for what has something to say (words written today, a streak of more than a day, how many things to tidy, each a link). Gone from the home page: the writing-style line, the separate words row, the tidy box, and the discipline notes themselves (e.g. *Philosophy*) as ideas, too broad to be one. The welcome text is one line.
- **Screenshots of the real app** for checking changes (`tools/screens/`): Obsidian runs headless with a test vault and the plugin, and a script takes screenshots of its screens.

## 0.5.23 (9 December 2026)

- **Insights without the LAB label**: no more LAB next to Insights (menu, page, settings, Help) and no more “Experimental” band.

## 0.5.22 (9 December 2026)

- The elements on a debate map show only their name; their kind (author, concept…) appears on hover.

## 0.5.21 (9 December 2026)

- **A map of anything, together.** The debate map takes any number of elements of any kind: concepts, authors, theories, movements, disciplines (“On this map:”, each with its kind; **+ Add** picks from all of them, with their kind). Modes: **Any**, **At least two** (from three elements up: passages where at least two meet) and **All**. “Nearby maps” is now “Often alongside”. A map with several elements keeps its own tab: opening another map doesn't replace it.

## 0.5.20 (9 December 2026)

- **From the map straight into writing.** “Start a note from these” opens the draft in Edit mode, and Edit mode now opens the Writing companion beside the note (the cursor stays in the note). For the paragraph you're in, the companion adds the map of its concepts, one click each, and “together” when there are several.
- **✎ on drafts**: on a note with `status: draft` or `type: essay`, the Edit mode button shows with its label, in the accent colour.
- **Insights, tidier.** No more tags next to ideas (the facts line stays). The Links tab is gone: tidying links lives on the home page and in the concept panel; Hidden patterns and Worth rereading move to the Ideas tab. An unlinked pair has a visible **On one map** button, which opens both concepts with **Together**. Worth rereading says what it will show when it's still empty. `openMapMany(paths, mode)`.

## 0.5.19 (9 December 2026)

- **Tags that say what's left to do**, instead of “ready to write”: *not written yet* (none of your notes talks about it, with at least 2 sources), *N open questions* (#question passages from sources you haven't cited), *N without your notes* (at least 3 passages with nothing of yours under them), *one source*. At most two per concept (`research.js → ideaTags`).
- **(+) → Start a debate** on the home page opens Insights on the Ideas tab.

## 0.5.18 (9 December 2026)

- **Your ideas, first.** The home page's Insights block now leads with “Your ideas”: the three concepts with the most material from your reading (passages, sources, disagreements and questions, your notes), each opening its debate map; the words written today drop to a small line under them. Insights opens on a new **Ideas** tab with the full list (`research.js → ideas`, `ideaMeta`; `ui.js → ideasSec`). A concept is **ready to write** with at least 3 sources, a disagreement or a question, and 2 notes of your own.
- **The debate map from anywhere a concept is.** A command (*Debate map*), a right-click on a link to a concept, the file menu of a concept note, and the top line of every concept note: the concept panel is now on for everyone, folded to its title and the map button (`cpMap1`, once); open it with a click.
- **A flexible map.** Filter by the actual tags (#disagree, #claim, #definition…) and by sources, several at once; with **+ Concept** put more concepts on the same map, showing passages about **any** of them or only those about all of them (**Together**). “Start a note from these” takes the concepts into the new note. Rows with a single option don't show.
- The menu order is Home, References, Insights, Export. The Insights tabs are Ideas, Reading, Projects, Writing, Links.

## 0.5.17 (9 December 2026)

- **(+) → Add a reference** opens the References page in the same tab, not a separate window.

## 0.5.16 (9 December 2026)

- **Add a reference: a start screen that guides.** Before you type, the search shows examples you can click (an author, a title, a DOI, an ISBN), four concepts from your discipline maps to search for, and, while you have fewer than five references, what happens after you pick a result (the reading note with the citation, the free PDF, highlights going into the note).
- **No more Paste tab.** The search field takes a pasted citation, BibTeX, RIS, DOI or several references at once and opens the paste review by itself (it already did); the review now has “← Back to search”. Fewer choices at the first step. “Paste the reference” stays among the “Can't find it?” links.
- **Export: where the file went.** The notice after an export says the file name and its folder, with **Open** and **Show in folder**. When Obsidian can't save a PDF directly (no built-in PDF printing on that computer) and opens the print window instead, Texere says which folder to save it in and copies its path, since the system's save window doesn't know the export folder.

## 0.5.15 (4 December 2026)

- **Writing statistics: typed words only, the rest by category.** The headline number, the year calendar and its total (“The last year: N words you typed”), the streak, “You worked most on”, the hours and weekdays now count only what you type. The other inputs are shown separately: pasted, **from highlights** (new: the PDF passages PDF++ or Texere put in a note, until now counted as pasted), generated by AI or other tools (formerly “inserted”), deleted. Before, the year total added pasted text: e.g. a journal pasted in counted as 15,000 words written. Once, past “pasted” words in reading notes move to “from highlights” (`writing.js → splitHighlights`). Periods: 1D, 1W, 1M, 3M, 6M, 1Y and All, as rolling windows ending today.

## 0.5.14 (4 December 2026)

- **New maps take one line on the home page.** The offers for new discipline maps are grouped into one row (“New maps: Theology, Art, Anthropology”) with **View** and **Not now**; **View** opens a list with each map's description and its own **Add the map** / **Not now** (`vaultupdates.js → MapsModal`; offers can now carry `group` and `short`).

## 0.5.13 (4 December 2026)

- **General maps.** The maps of theology, art and anthropology are no longer built on one faculty's curriculum: each covers the whole field, checked against its reference works, and still includes every University of Bucharest discipline with its Romanian name. Theology, 665 notes: all Christian traditions, checked against all 188 Christianity articles of the St Andrews Encyclopaedia of Theology, plus Jewish and Islamic theology, contextual theologies, biblical-critical methods, and positions on atonement, eschatology, sacraments and polity. Art, 677 notes: Tate Art Terms, the Met's Heilbrunn Timeline (all regional chronologies) and MoMA's glossary; non-European traditions as periods, global modernisms, techniques, methods of art history; curriculum programmes that are not general fields became subfields. Anthropology, 651 notes: the Open Encyclopedia of Anthropology A–Z (about 110 of its 129 entries are notes with a link), regional anthropologies, biological, linguistic and archaeological subfields, methods; periods after Eriksen and Nielsen, *A History of Anthropology*. Names with a different meaning in another map get a qualifier.
- **Undo delete** (`src/core/undo.js`): Texere wraps `vault.trash` and `vault.delete`; when you delete something (within 3 s of a click or key, so not what plugins delete on their own), it keeps an in-memory copy of the files (up to 100 MB) and shows a notice with **Undo** for 10 s, grouping deletions made in quick succession. Undo writes the files and folders back at their paths, never over a file that appeared there meanwhile; the copy in Obsidian's trash stays. Setting: General → Undo delete.
- **Progress bar in waiting notices** (`src/shared/wait.js`): finding a PDF, adding a reference, bringing a reference from Zotero, reading a file, installing a style, importing, comparing with Zotero and creating a map show a bar (moving while waiting, filling up when the total is known); the closing notice stays as before.
- **Fix: a map counted as present from stray notes.** 0.5.12 counted a map as present when any note had one of its names (e.g. a note of yours called “Leonardo da Vinci”), so it added the map to your choice and announced it. A map is now present only through notes in its own folder (its root note, or at least 20 notes). Once, at startup, a new map chosen that way but not in the vault leaves your choice and is offered again on the home page (`vaultupdates.js → fixMaps`); nothing is deleted or created.

## 0.5.12 (4 December 2026)

- **Maps are built from specs.** `tools/build-map.py` turns `tools/maps/<id>.json` (entities, aliases, relations written once, optional per-note `ref`) into `assets/<id>.json`: it adds the inverse lists and a concept's branch, and fails on any broken link or relation. `tools/theology-map.py` is replaced by `tools/maps/theology.json`.
- **The map of theology, redone** (477 notes: 4 branches, 81 subfields, 14 periods, 38 movements, 60 theories, 142 concepts, 137 authors). The subfields now cover every programme of the Faculty of Orthodox Theology in Bucharest (pastoral, teaching, social work, sacred art, the ten master's programmes) with the course names as aliases, completed from the Cluj curricula where the Bucharest course sheets could not be read. 88 notes link to their article in the St Andrews Encyclopaedia of Theology; the others to Britannica. Descriptions were checked for neutrality across the Orthodox, Catholic and Protestant traditions.
- **The map of art** (486 notes): the fields of the National University of Arts in Bucharest (painting, sculpture, graphic arts, photography and moving image, mural art, ceramics-glass-metal, textile arts, fashion, design, scenography, art history and theory, conservation and restoration, art education) plus architecture, new media and aesthetics; genres and techniques, periods (with Byzantine and post-Byzantine art), movements (with Brâncovenesc, Neo-Romanian, Tinerimea Artistică, Contimporanul), theories and methods of art history, concepts, and artists, architects and art historians. Terms link to Tate Art Terms and The Met's Heilbrunn Timeline where available.
- **The map of anthropology** (375 notes): social and cultural, biological, linguistic and applied anthropology and archaeology; 66 subfields (with the anthropology of postsocialism), the history of the discipline, schools (with Gusti's Bucharest Sociological School), theories, 143 concepts and methods, and anthropologists. About 60 notes link to the Open Encyclopedia of Anthropology.
- Both new maps are offered on the home page to people who already set up Texere (`map-art-1`, `map-anthropology-1`), never added by themselves, and listed in the setup step. Names shared between maps with the same meaning are one note; different meanings get a qualifier (e.g. *Functionalism (Anthropology)*, *Realism (Art)*).

## 0.5.11 (3 December 2026)

- **The map of theology** (`assets/theology.json`, built by `tools/theology-map.py`): 258 notes in `Disciplines/Theology`, in the same format and with the same properties as the map of philosophy (*discipline*, *branch*, *subfield*, *period*, *movements*, *theories*, *concepts*, *authors*). Branches: the four classical departments (biblical, historical, systematic and practical theology), after the [Outline of Christian theology](https://en.wikipedia.org/wiki/Outline_of_Christian_theology). Subfields: the disciplines of the Faculties of Orthodox Theology in Bucharest and Cluj (Romanian names as aliases) and the loci of systematic theology. Also the periods, the traditions and schools, the doctrinal controversies and positions, the concepts and 85 authors, across the Orthodox, Catholic and Protestant traditions. Every note links to Encyclopaedia Britannica. Twelve notes are also in the map of philosophy (e.g. *Thomas Aquinas*, *God*, *Scholasticism*): they exist once, and the map added second appends its discipline to the note (`mapJoin`); a map counts as present only if it has notes of its own (`mapShared`).
- **Choosing the maps.** The setup step lists every map with nothing ticked: one, several or none. A map is offered by `todo()` and the checks only if you chose it (`fields.chosen`); before the question existed, only the map of philosophy was assumed (`legacy`). The first choice in an older vault keeps the maps already there. If you set up Texere earlier, the home page offers the map of theology (`vaultupdates.js → map-theology-1`) with **Add the map** or **Not now**; it is never added by itself, and **Not now** keeps it in Settings → General → From updates. A new map goes next to the other one (`mapRoot`). The graph colours cover every map in the vault (`graphcolors.js → mapFolders`). Unchoosing a map no longer drops template fields another chosen map uses (`dropMapFields`).
- **Update from Zotero** (`src/sources/zrefresh.js`), like Zotero's *Refresh* in Word: in a reading note's bottom bar, or *Update references from Zotero* for all of them. Texere finds each note's Zotero item (the key recorded when it was added, otherwise DOI, ISBN or title), compares title, authors, editors, translators, dates, container, publisher, place, volume, issue, pages, edition, DOI, ISBN, ISSN and URL with Zotero's CSL, and shows only real changes (normalised names, dates, DOIs, ISBNs; values that are broken in Zotero but fine in the note are skipped). You tick what to take, per reference and per field; only those properties change, never the note's text.
- **Deleting a highlight without the pointer.** With a colour chosen, PDF++ copies a link on every click in the PDF, and a click on a highlight (to delete it from its popup) wrote the selection again as a new highlight. A click on an existing annotation or its popup now clears the text selection first (`highlights.js → patchGeometry`).

## 0.5.10 (27 November 2026)

- **`@` search in Zotero is instant.** It asked Zotero at every key (`items/top?q=…&include=data,csljson`), and Zotero builds CSL for every result, so the list lagged behind the typing. Texere now keeps an index of the Zotero library (`zotero.js → index()`): read once in the background, 100 items per request and without CSL (Texere's own conversion), then only what changed: the most recently modified items (`sort=dateModified`, 25 per request) until one the index already has in the same version, usually a single request. It is refreshed when Obsidian opens, when Zotero starts, when you come back to Obsidian (e.g. from Zotero, where you added something), when Texere sees a new item in Zotero, and at an `@` if the index is older than 5 s; the `@` list waits up to 0.7 s for that refresh, so a reference you just added in Zotero shows up at once. Fully re-read every 10 minutes so deleted items drop out. Typing searches the index locally: exact and prefix matches first, typo matching only when nothing matches exactly (about 4 ms for 3,000 items instead of a round trip to Zotero). The index is read about 6 s after Obsidian opens (and when Zotero starts later), so the first `@` is already instant; until it is ready, the old direct search is used. When you pick a Zotero item, its CSL made by Zotero is fetched for that one item (waiting at most 2 s).
- **LaTeX accents in Zotero names and titles** (`Vic\ua`) are decoded already in the list, not only when the reference is added.

## 0.5.9 (18 November 2026)

- **Underlining stays in the PDF.** Removed the note side: Alt + 1…8 in a note (coloured `<u>`/`<mark>`), the *Underline* command (Ctrl/Cmd + U) and the coloured-underline export and CSS. Alt + U and its keyboard fallback now act only in a PDF. Notes that already have such tags keep them as ordinary HTML.

## 0.5.8 (18 November 2026)

- **Alt + 1…8 and Alt + U on any keyboard.** On a Mac, Option + a key types a character or is a dead key, and with some layouts Obsidian never matched it as a hotkey. Texere now also catches Alt + Digit1…8 and Alt + U by the physical key, in a PDF or a note, only when Obsidian didn't use the key and only while the command still has its Alt hotkey (a hotkey you changed in Settings → Hotkeys stays yours).
- **Writing and deleting an annotation is about twice as fast** in large PDFs. PDF++ reads and rewrites the whole file with pdf-lib, which pauses every 100 objects when reading and every 50 when saving; for an 8 MB book that was about 1 s per highlight or deletion. Texere gives PDF++ the same document read and saved without pauses (about 0.5 s with the file write and the viewer reload). An encrypted PDF still goes the usual way.

## 0.5.7 (18 November 2026)

- **Alt + U works on a Mac.** Option+U is a dead key on a Mac (it prepares „¨”), so Obsidian never matched it as a hotkey. Texere now also catches it by its physical key (`KeyU`) in a PDF, only when Obsidian didn't use it, so on Windows and Linux it still switches once. The button's tooltip shows ⌥U on a Mac.
- **The underline sits under the text, not through it.** PDF++ builds the boxes from the text's baseline up, and viewers draw an underline at the bottom of the box, so it crossed the letters with a tail (p, g, ș). For an underline Texere now lowers the bottom of each box by the depth of those letters. Underlines made before stay as they are. Boxes that already include the tails (taken from the drawn letters) are left alone.
- **Harder PDFs are annotated exactly** (`src/sources/pdfgeom.js`). Two things went wrong in printed books such as Blackburn's *Gândește*: (1) joined letters (ri, rt, fi, ru drawn as one glyph) make fewer glyph positions than letters, so PDF++ fell back to estimating from the text layer and stopped mid-word; Texere now spreads each ligature over its letters so PDF++ uses the real positions. (2) pdf.js's hidden text layer is set in another font stretched to the line, so in the middle of a line its letters don't sit on the printed ones and you select something other than what you see. Texere recognises such pages (ligatures in at least a tenth of the lines, or the text layer more than a quarter of a letter off in at least a fifth of the samples) and, after a drag, moves both ends of the selection onto the letters under the mouse, using the drawn glyphs.
- **Colours in a note: Alt + 1…8** underline the selected text (or highlight it, after Alt + U) in that tag's colour, with plain HTML: `<u style="text-decoration-color:#…">` or `<mark style="background:#…">`. The same key again takes it off, another colour changes it, and without a selection it takes the word under the cursor. Ctrl/Cmd + U stays the plain underline and also takes off a coloured one. Word export keeps the underline's colour.

## 0.5.6 (18 November 2026)

- **Underline instead of highlight**: a button right after the colours in the PDF's toolbar, or **Alt+U** (command *Underline instead of highlight (on/off)*). While it is on, the colour dots turn into lines and every highlight is written into the PDF as an `Underline` annotation instead of a `Highlight` (Texere changes the subtype PDF++ writes), with the same colour, tag and line in the note. The choice is kept (`hlStyle`). Reading, importing and deleting already handled underlines.
- **The chosen note no longer opens when you highlight.** The passage is written into it in the background (into the editor if the note is open, otherwise into the file). Changing the target from the bottom bar only changes it, and **Import annotations into a note…** doesn't open the note either. Highlights left in the PDF (*Nowhere*, or Esc at the question) are remembered (`hlKept`) and never imported by themselves, only when you import them.
- **Highlighting is quicker in a large vault.** The notes a PDF is attached to are worked out once and kept until a note, the bibliography or a file name changes; PDF++ asked for them several times per highlight, and each time Texere read every note's properties.
- **Underline in a note: Ctrl/Cmd + U** (command *Underline*). It wraps the selection in `<u>…</u>`, the same as the U button of Editing Toolbar, and the second time takes it off; export already keeps it in Word and PDF. No menu entry, only the shortcut.
- **Help lists all the shortcuts** (1.4 Shortcuts): the command palette, `@`, Alt+1…8, Alt+U, H, Ctrl/Cmd+U, Focus mode, the add-reference tabs, Ctrl/Cmd+Enter in Distil and Cuts, and Edit mode's keys.
- **Edit mode in the README and Help**, with a short clip (`docs/clips/edit-mode.gif` / `.mp4`): versions of a sentence, Dim, Move to Cuts, the Texere checks and Done. In the README it is its own section (6), so Export is 7 and Insights 8.
- **Edit mode fixes**: after *Move to Cuts*, the **Cuts** button closed the hidden panel instead of showing it, so it took two clicks; it now shows it. A sentence moved to Cuts no longer leaves a double space or a space at the start of the line.

## 0.5.5 (18 November 2026)

- **You choose where a PDF's highlights go.** At the first highlight in a PDF that is in the `attachment` of one or more notes, Texere asks which of them gets the passages, or *Nowhere* (they stay only in the PDF). The choice is kept per PDF (`hlTarget`, follows renames of the PDF and the note); the chosen note opens beside the PDF and gets each passage. The PDF's bottom bar shows it (**Annotations → note** / **PDF only**) and changes it; a note chosen there opens and gets the highlights that are in no note yet. **Import annotations into a note…** (bottom bar, or right-click on the PDF) and **Import annotations from PDF** (right-click on a note, or its bottom bar) add the highlights left in the PDF to any note it is attached to. Adding a PDF as a reference sets its new note as the target. The automatic import (on open and at start-up) uses the chosen note and skips a PDF set to *Nowhere*; until you choose, it uses the reading note, as before.
- **A PDF in the properties of several notes works.** PDF++ stopped every highlight with "Multiple markdown files are associated with this PDF file… Aborting." when the PDF was in the `attachment` of two notes (a reading note and a seminar note, say). Texere now hands PDF++ one note for that copy: the chosen note, else the reading note (the one that is a reference in the bibliography), else the open one.
- **Shortcuts for the highlight colours**: eight commands, *Highlight: #fact (pink)* … *#word (grey)*, on **Alt+1** … **Alt+8** by default. With text selected in the PDF they highlight it in that colour, as a click on the colour does; without a selection they pick the colour for the next highlight.
- **Names without a note** (Insights → Links and aliases): *Where it's used* shows each sentence where the name appears and marks the ones at the start of a sentence. A name one letter away from an author you have is marked "maybe Temple Grandin?". Words at the start of a sentence, a heading, a list item or after an opening quote no longer count as names, and a word you also write in lower case (autism, idea) is left out.

## 0.5.4 (16 November 2026)

- **Help and README show each step as a short clip** instead of still pictures: searching and adding, importing from Zotero, highlighting, writing in your own words, citing (from the vault and from Zotero), changing a citation, switching the style, the export window, formats, the concept panel and the debate map. Help plays them as small videos (`docs/clips/*.mp4`), the README as GIFs (`docs/clips/*.gif`); both languages use the English recordings. The guide also says how to change a citation (**Edit the citation**) and that the export window can change the style and add a table of contents.

## 0.5.3 (16 November 2026)

- **Locked PDFs can be highlighted.** Many PDFs from publishers and libraries are encrypted with an empty password: they open, but PDF++ can't write into them and only says "An error occurred while attempting to add an annotation". Texere now unlocks such a PDF when you open it (and, if a highlight still meets a locked file, unlocks it and writes the highlight again), with a short notice.
- **The unlocking no longer damages the PDF.** The pdf-lib inside PDF++ decrypts the streams correctly but garbles every string (bookmark titles, document info, annotation texts) and drops /Info when it sits in an object stream. Texere now redoes the strings itself from the original file (`src/sources/pdfunlock.js`: RC4 40/128, AES-128, AES-256, R2–R6), so the unlocked copy matches what qpdf produces. This also fixes the Zotero import, which used the same unlocking.
- **Clear messages when a highlight can't be written**: a password-protected PDF, a file that is read-only or open elsewhere, a damaged PDF, a missing PDF++ author name, each with what to do, instead of PDF++'s generic error. The guide's problem table has the new row.

## 0.5.2 (16 November 2026)

- **Romanian: „seif” instead of „vault”** everywhere in the interface, the guide and the README (82 strings; code and the `{{os:vault}}` placeholder unchanged).
- The English README and guide have their own English screenshots and GIFs (`docs/img/en`); the Romanian ones keep the Romanian pictures.

## 0.5.1 (16 November 2026)

- **A short Help, written like the getting-started tutorial.** The guide (EN and RO) goes from about 7,000 to about 2,500 words per language: the same seven chapters (start, references and reading, writing, export, Insights, when something goes wrong, what's new), each in the tutorial's words, with pictures from `docs/img`. Zotero is now part of "Adding a reference" (2.1), with a picture of the Zotero setting it needs, so reading and annotating becomes 2.2. The frequent questions go from 62 to 20, two or three sentences each. The long error table, the glossary and the full version history leave the guide (the history stays in this file); the manual setup stays, in six short steps (6.3), because the setup report quotes it.
- **README** is now the tutorial in English, with a link to the Romanian one (`README.ro.md`), in the tutorial's order (0 installing to 7 Insights); the extra details, privacy, credits and the license come after it.

## 0.5.0 (16 November 2026)

- **Texere installs as a plugin only.** The ready-made vault is no longer the recommended start: README and guide describe one way in (BRAT, in any vault, Windows and Mac). The plugin now ships what the vault used to bring: the faculty's writing guide and the 14 writing-guide sources (`assets/notes/guides`, added by the setup's notes step as `source` notes, counted apart in its summary).
- `createMap` also applies the map's graph colours (missing groups only); the setup's map line says so.
- The guides no longer link to the research-methodology course notes, and the guide no longer relies on the Descartes/Mill example notes.

## 0.4.24 (16 November 2026)

- **Graph colours for the discipline map.** `core/graphcolors.js` adds one colour group per kind of map note (Branches, Subfields, Concepts, Theories, Movements, Periods, Authors) to `.obsidian/graph.json`, after your own groups, only the missing ones; an open graph is recoloured at once. Offered once on the home page (vault update `graph-colors-1`, a new `fn` kind that waits until the map is in the vault) and available as the command **Colours in the graph for the discipline map**.
- The comment of an annotation made in Zotero (or Acrobat, Preview) now comes into the reading note too, on its own line under the passage, when PDF++'s copy format doesn't already include it. Found by the new Windows end-to-end tests.

## 0.4.23 (16 November 2026)

- **Zotero import: references only, or references and PDFs.** The Zotero tab of Add a reference and the Import from Zotero window replace the two boxes (With the PDFs, With annotations) with two buttons, as when citing with `@`: **Import references** and **Import references and PDFs** (the PDF with the Zotero highlights and annotations), each with its count. You see what you get at the moment you click.
- While you type a citation (`@frank…`), the bibliography no longer lists the half-typed key as **Not found**.

## 0.4.22 (16 November 2026)

- **Help brought up to date** with 0.4.14–0.4.21. Guide: focus mode in 1.4; 2.5 now describes auto-paste (the passage goes in by itself, in page order, and the note scrolls to it) and deleting a highlight in either direction; 6.4 has rows for `@` without Zotero results, a highlight that doesn't reach the note, a PDF that reloads (`pdf-reload.log`) and a note that doesn't scroll (`highlights.log`); chapter 7 says how often Texere checks and that BRAT's own auto-update is the one exception. Frequent questions: new ones on citing from Zotero, the Better BibTeX message, reading with the pointer, deleting a highlight and focus mode; updated answers on annotating, citing, updates and whether you need Zotero.

## 0.4.21 (13 November 2026)

- Fixed 0.4.17's cancel: Obsidian hides a menu before it runs the clicked item's action, so the `onHide` cancel (after 0 ms) won over a mouse click on "Reference only" / "Reference and PDF"; it now waits 400 ms and only cancels if no choice was made. Enter, Esc and click-outside were already right.

- `highlights.reveal`: in Source / Live Preview the note's cursor is put at the end of the pasted lines (anything that later scrolls to the cursor lands there too), one more attempt at 1.5 s, and each paste / scroll is written to `.obsidian/plugins/texere/highlights.log` (last 200 lines: mode, target line, scrollTop before and after each attempt) to find out why a note sometimes stays put.

## 0.4.20 (13 November 2026)

- **The note scrolls to the pasted highlight** (`highlights.reveal`): in Reading view (written through `vault.process`, which used to leave the view where it was) via `previewMode.applyScroll`, in Source / Live Preview via `scrollIntoView` plus a direct `scrollTop` from `lineBlockAt` (CodeMirror only scrolls at its next measure, which can lag); repeated at 200 and 700 ms so a note that has just opened (Obsidian restores its old scroll position) still ends up at the new line.

## 0.4.19 (13 November 2026)

- **No full PDF reload on highlight / delete** (`quietPdfReload`): the "written from Obsidian" mark used to be dropped 1.5 s after the first `modify`; on macOS (file watcher, iCloud) the same write can arrive again as a second `modify`, which then reloaded the whole PDF (blank pane, "0 of 269"). Now every `modify` within 15 s of a write from Obsidian takes the quiet path; a `modify` that comes while a redraw is running queues one more redraw. Also: pdf.js through `loadPdfJs()` when `window.pdfjsLib` isn't set, a page-count change still reloads fully, the patched handler is given back to open PDF views when Texere unloads (a Texere restart used to leave them on the old one), and every full reload is logged with its reason in `.obsidian/plugins/texere/pdf-reload.log` (last 200 lines).
- **Updates are announced again, not installed by themselves** (0.4.18's automatic install removed): the home page shows the new version with Update.

## 0.4.18 (13 November 2026)

- **Install new versions by itself** (setting, on by default; `updates.autoInstall`): when a check finds a newer published release (not one you said "Not now" to), `install()` runs right away with the same checks (Texere's manifest, the release's version, a whole main.js) and the current files in `previous/`; the new version starts at the next reload, with the usual "installed, Reload now" notice and Reload on the home page. Off: only announced, as before.

## 0.4.17 (13 November 2026)

- Closing the "Reference only / Reference and PDF" menu (Esc, click outside) now cancels: nothing is added, and the line goes back to what you typed (`@denn`); if the line changed meanwhile, only the `[@key]` is put back to the typed text. Enter still picks "Reference only".

## 0.4.16 (13 November 2026)

- **@ from Zotero, PDF on request** (`cite.pickZotero`, `askPdf`): after picking a Zotero item, Texere asks Zotero for its PDF attachment (2.5 s limit) and annotation count (1.5 s); with a PDF, a menu under the citation offers "Reference only" (preselected, Enter, also on Esc) or "Reference and PDF · n annotations"; without one, the reference is added directly. `add(..., { silent, noFreePdf: true, noZoteroPdf, zoteroHl: true })`; `pdfToVault({ highlights: true })` now forces the Zotero annotations even if the import default is off. One closing notice says what came in.
- **Pointer in PDF selects without copying** (`pdfhand.js`): instead of panning, the pointer turns PDF++'s auto-copy off in memory (PDF++'s mouseup handler checks `settings.autoCopy`), so a selection stays as a reading marker and nothing is written to the PDF or pasted; H / a palette colour restores it. A flag in Texere's settings restores auto-copy if Obsidian closes with the pointer on.
- **Faster highlight placement** (`highlights.docOf`): `positions` and `headSpots` use the PDF document already open in the viewer (falling back to reading the file only for an annotation the viewer doesn't have yet) instead of re-reading and re-parsing the whole file for every paste; one `getTextContent` instead of two; the heading index is kept while the page count stays the same (PDF++ rewrites the file on every highlight, which used to throw it away). On a 20 MB, 300-page PDF Texere's part went from ~770 ms to ~390 ms per highlight.
- **Update checks**: every 20 minutes, on window focus and on the home page, at most once every 2 minutes (was hourly / 10 minutes).

## 0.4.15 (13 November 2026)

- **@ citations from Zotero** (`src/sources/cite.js`): under the vault's matches, the `@` suggester lists Zotero items not yet in the vault (`Zotero.search`, local API with Zotero open, web API with a key; cached per query for a minute; 1.5 s / 3 s timeout so the list never waits on a slow Zotero; stale responses dropped). Picking one writes `[@key]` at once (`sources.keyFor`, the same key rule as new references) and adds the reference in the background (`add(x, { csl, key, stay: true })`: note, bibliography, PDF from Zotero; the note isn't opened). If the reference turned out to be in the vault under another key, the citation is rewritten. No Better BibTeX anywhere: Texere makes the citation keys.
- **"…Better BibTeX plugin is installed"** notices from other plugins (Zotero Integration) get a Texere line and a **How to fix it** button (`hintNotices`, a MutationObserver on the notice container): a dialog with Zotero's live state (closed / open / Better BibTeX probed at `/better-bibtex/cayw?probe=true`), citing with Texere's `@`, turning the other plugin off, or installing Better BibTeX step by step.
- **Bibliography right after the text** in Live Preview / Source mode: CodeMirror's scroll-past-end padding (`.cm-content` padding-bottom, ~half the window) sat between the last line and the panel; with a panel the padding moves under it (`.cm-sizer.tx-has-biblio`).
- **Pointer in PDF** (`src/core/pdfhand.js`): a pointer button in every PDF toolbar (before PDF++'s palette), the **H** key in a PDF (not in PDF++'s Vim mode) and the command "Pointer in PDF": arrow cursor, drag pans the `.pdf-viewer-container`, the text layer can't be selected (so PDF++ copies/pastes nothing), the click after a drag is swallowed. PDF++'s selected colour is left as it was (only dimmed), so H brings back the same colour; picking a colour also turns it off.
- **No new pane per highlight** (`highlights.showNote`): a note open in a sidebar, a popout window or a background tab didn't count as open, so every pasted highlight split a new pane. Now any leaf already showing the note (or holding it, deferred included) is used; a background tab in the main area is brought forward unless it sits behind the PDF itself.
- **No more "Article 1"**: a note stores a journal's issue in `number`; it was copied to `issue` but also left in `number`, which APA prints as an article number (replacing the pages). Now moved, for the note's bibliography and for export.

## 0.4.14 (12 November 2026)

- Focus mode's default hotkey is now **Mod+Shift+D**: Mod+Alt+F is Obsidian's editor Find and replace (an editor keymap, not a command, so it wins and doesn't show as a conflict in Hotkeys). Checked free in Obsidian's commands and the common plugins.

## 0.4.13 (12 November 2026)

- **Focus mode** (`src/core/focus.js`), command "Focus mode: only the open files", default hotkey Mod+Alt+F (0.4.14: Mod+Shift+D): collapses both sidebars (remembering their state) and hides the ribbon, tab headers and view headers of the main area, and the status bar; split panes stay. On macOS (frameless window) a 32 px strip stays at the top to drag the window and keep the traffic lights off the text. The same hotkey restores everything; leaving Texere also restores it.

## 0.4.12 (11 November 2026)

- **Reload** (home page, settings, the "installed" notice, rollback) now reloads the whole app (`app:reload`, fallback `location.reload()`), instead of disabling and re-enabling the plugin, which kept the old manifest in memory: the new version didn't start and "Texere x is installed. It starts after a reload" stayed.

## 0.4.11 (11 November 2026)

- Home → **First steps** redesigned, minimal: "First steps · n of 4" with a thin progress line; the next step highlighted (soft background, accent number) with one line on how and a link to the place (Open References / Open the PDF / New note / Open Export); done steps checked in the accent colour, the first one with the reference you added; later steps faded, still clickable. "Annotate it" → "Annotate its PDF".

## 0.4.10 (11 November 2026)

- **Setup copy, shorter:** "Where Texere keeps things" — two one-line cards, no list (the next steps show what was done); the Texere structure is always preselected and just "Recommended"; "My own folders" — fields without per-place explanations, "Other folders (optional)". Results: top-level folders with what each holds; bibliography and "6 citation styles"; templates and guides counted; the map card "The map of philosophy" + "435 notes · folder"; PDF++ "installed and on" + "Texere's settings". Done: three short lines.
- **Map fields:** fix — a second Next on the map step while it was importing un-chose the map (stale status) and dropped its fields from the reading-note template; the un-choose now checks the live status. Choosing a map also sets its fields' Obsidian property type to *List* (multitext) unless you set another. After an update, a vault with the map but without its fields (and not declined) gets them in the completion window. Declining a map is remembered (`fields.declined`).

## 0.4.9 (11 November 2026)

- Setup, discipline step reworded: title "Your discipline's map"; it says the map is imported into the vault (one note per branch, concept, theory, movement, period and author, linked, like a small dictionary of the field) and what it's for; the card reads "The map of philosophy · 435 notes" with "On Next, I'll import it into …" / "Imported · in …"; how to skip or import later; result "Imported the map of philosophy: 435 notes in …". Settings and home: "Import the map".

## 0.4.8 (11 November 2026)

- **Emptied vault → start over:** at startup, if Texere was set up but the vault has no notes of yours and none of Texere's folders exist (bibliography, reading notes, PDFs, export), the setup state is reset (onboarded, structure, seen folders, presets, completion, field map, folders) and the setup opens as in a new vault — instead of "isn't in the vault anymore" alerts. Language, modules and update state stay.

## 0.4.7 (11 November 2026)

- **Tag colours from PDF++** (`src/core/tagcolors.js`): one `<style>` built from PDF++'s palette, like the ready-made vault's `highlight-tags.css` snippet (text in the tag's colour, grey outline, transparent background; reading view, Live Preview, source mode). Rebuilt when the palette changes (checked every 3 s), removed when PDF++ is gone.
- **Update check:** at start (8 s after), every hour, and when the home page renders — at most once every 10 minutes; immediately if Texere's version changed since the last check (e.g. BRAT updated it). Was: at most once an hour, so a release published soon after a check stayed invisible.

## 0.4.6 (11 November 2026)

- Fix: with Texere's PDF++ settings (write highlights to the PDF on), highlighting failed with "PDF++: An error occurred while attempting to add an annotation" — PDF++ refuses to write an annotation without `author`, which the 0.4.5 preset left empty. The preset now sets it to the computer account's name (`id -F` on macOS, else the username); at startup, a PDF++ with Texere's palette and no author gets one (nothing else is changed).

## 0.4.5 (11 November 2026)

- **PDF++ preset** (`assets/pdfplus-preset.json`, from the ready-made vault's `.obsidian/plugins/pdf-plus/data.json`, without the author): the Texere palette (colours as tags), auto-copy, auto-paste, auto-focus targets, copy commands (Quote in callout, Paragraf, …), display formats (Referință `@id, p.`), `defaultWriteFileToggle`, `proxyMDProperty: attachment`, `enablePDFEdit`. Applied when PDF++ is installed or turned on by Texere (written before it starts), in the setup's PDF++ step, in the completion window after an update, and from the home page (**Apply**) — only when PDF++ still has its default palette (Yellow, Red, Note, Important). PDF++ is restarted after the settings change so its toolbar and ribbon icons follow.
- Home: **Install** for a missing PDF++ installs it through Obsidian (with the preset); its page opens only if that fails.
- Updates: the automatic check runs at startup (at most once an hour; was once a day) and every 6 hours. **What's new** shows after any update (Texere's own, BRAT's or by hand): Texere remembers the last version it ran.
- After an update, the completion window also turns on *Automatically update internal links* if it's off.

## 0.4.4 (11 November 2026)

The setup does everything, one step at a time.

- **The Texere structure** (recommended): after you choose it, each thing is its own step that runs, shows what it did (✓ list), then waits for **Next**: folders (the whole structure of the ready-made vault), bibliography and citation styles, templates and writing guides, the discipline map (your choice), **PDF++**.
- **PDF++ installed by Texere:** through Obsidian's own installer (`app.plugins.installPlugin`, the same as Community plugins → Install, with Obsidian's checks), from the repo in Obsidian's official plugin list, then turned on. If it can't (offline), the step says so, with **Try again** and **Open its page**. In a setup run again, PDF++ is a step with **Install and turn on PDF++** / **Open its page**.
- **My own folders:** Texere's folders (reading notes, PDFs, inbox, export, templates) are filled in with the recommended names and created; the bibliography is shown; the other folders of the structure (Notes, Workspace, Media) are unticked, created only if you tick them. PDF++ is installed too.
- **Finish** opens the home page in a new tab and puts the Texere icon first in the ribbon.
- **After an update, in a vault set up before:** if one of Texere's folders, the bibliography or its styles, a template or writing guide, or PDF++ is missing, a short window adds them, one step at a time (once per version). A folder that was moved or renamed is not recreated empty; the home page offers to use the new one. Your other folders are never recreated.
- **Put it back** for the bibliography only takes a folder with `bibliography.json` and Texere's citation styles (never another plugin's, e.g. BibLib).
- **Home → Recent** lists files you opened or edited, not the notes the setup created.

## 0.4.3 (11 November 2026)

Texere works from the first start, in a new vault and in one you already have.

- **Citations and the bibliography work at once:** if the bibliography folder was never in the vault, Texere creates it with an empty `bibliography.json` and six citation styles (APA, Chicago author-date, Chicago notes, MLA, Harvard, IEEE; CSL, CC BY-SA 3.0) bundled in the plugin. A `bibliography.json` that belongs to another plugin (e.g. BibLib) is never touched.
- **No false alarms on a new vault:** Texere remembers which of its folders were ever in the vault (`seen` in its settings; follows renames in Obsidian). Only a folder that was there and disappeared gives **Put it back** / **Choose…**; one that was never there is created when first needed (reading notes, PDFs, export). Vaults set up before this version keep their alerts as they were. While Texere isn't set up, the home page shows only **Set up**.
- **New vault:** the home page in the new tab, the Texere icon first in the ribbon, links update on rename; the setup proposes the Texere structure, numbered like the ready-made vault (`1. References`, `2. Notes/{Essays, Personal, Imported, Disciplines}`, `3. Workspace/…`, `4. Export`, `Support/{Media, Templates}`), with attachments in `Support/Media`.
- **Existing vault:** the setup selects **My own folders** (empty fields, examples as hints; inbox and templates optional) and marks the Texere structure "Recommended for new vaults"; the ribbon, sidebar and Obsidian settings stay as they are.
- The discipline map goes in `2. Notes/Disciplines` (was `Fields` when the notes folder didn't exist yet). The suggested folders: `Imported` instead of `Poetry`.
- Includes 0.4.2 (not published separately).

## 0.4.2 (9 November 2026)

Smoother, and a few fixes.

- **Performance:** with the Zotero button on and Zotero closed, Texere checked the running programs (`ps`) every second; each check blocked Obsidian for about 50 ms, so scrolling a PDF, typing and closing tabs stuttered. Now the check runs only while Obsidian is in the background (at most every 1.5 s) or once a minute; Zotero starting is still caught at once by watching its files.
- **Citations with @:** the list forgives a typo (`@ascombe` finds Anscombe) and missing diacritics (`@vica` finds Vică), and shows the references you added most recently first.
- **Distil** shows the printed page of an annotation (from its citation), not the PDF's page index.
- **Pasted citations:** an APA book (publisher after the title, no volume or pages) is read as a book, not as a journal article.
- **Help:** the citation example uses `[@citekey, p. 29]`.

## 0.4.1 (9 November 2026)

What a new version brings for your vault is offered, never imposed.

- **Vault updates through the plugin:** new templates, notes and reading-note fields, new versions of Texere's templates, Texere's new settings, settings and minimum versions for other plugins. Templates, notes and fields are only offered on the home page (**Add** / **Not now**, nothing ticked for you) and wait in **Settings → Texere → General → From updates**; a template you changed is never overwritten (**Replace** keeps yours next to it). For developers: `src/core/vaultupdates.js`, and `tools/notehash.js` for the hashes of earlier versions.
- **Install with BRAT** in a vault of your own; the guide and the README say how.
- **Examples:** Descartes' *Meditations on First Philosophy* and Mill's *Utilitarianism* replace the old examples in the guide and in the ready-made vault; Distil and Home no longer count them as yours.

## 0.4.0 (8 November 2026)

One plugin instead of four, a guided setup, Help inside Texere, and the words researchers use.

### One plugin
- **Texere** replaces Texere · Sources, Texere · Export and Texere · Insights. **References**, **Export** and **Insights** are modules you turn on or off in **Settings → Texere → General**. On first start Texere asks before turning the old plugins off, copies their settings and keeps their commands (see MIGRATION.md).
- **No more Templater** and no scripts in the vault: everything the scripts did is in the plugin.
- **Updates when you choose:** a new GitHub release shows up on the home page with an **Update** button; it installs into the plugin's folder only, and **Settings → Texere → General → Updates** can go back to the previous version.

### The words researchers use
- **References** (was Sources), **reading notes** (literature notes), **annotations** (highlights), **PDFs** (Documents), **Cuts** (Overflow) and the **discipline map** (map of fields). Folders and notes were renamed through Obsidian, so links follow.
- Reading notes keep their metadata in the import order: the reference's data, then the template's fields, then the fields you added.

### Setup
- A few short steps: language, where Texere keeps things (the recommended folders or your own), your discipline (Philosophy ticked), PDF++ (only if missing), what's missing in your vault. Each step has one **Next**; untick what you don't want.
- The discipline map's fields (discipline, branch, subfield, period, movements, theories, concepts) come with the map; without Philosophy, they aren't added.
- What the setup did stays in **Help → Your last setup**.

### Help
- Help opens on the guide's contents, under a search that understands your own words; each chapter has its questions folded into one line, and the previous and next chapter on the title's line.
- The guide lives in the plugin and updates with it; the answers are shorter, with lists where they were long.
- **Report a problem** (Settings → Texere → About) opens an e-mail with your versions filled in.

### Folders
- Texere follows the folders you move or rename in Obsidian; its own things sit in **Support/Texere** (Guides with Writing guide references, Bibliography, Cuts).
- **Settings → Texere → General → Folders**: one line per folder saying what goes there, and one **Change…** button with a searchable picker (the export folder can also be anywhere on your computer).

### The Philosophy map
- Folders **Branches**, **Subfields**, **Theories**, **Periods**, **Movements**, **Concepts** and **Authors**; reading notes link to them with **discipline**, **branch**, **subfield**, **period**, **movements**, **theories**, **concepts** and **authors**.
- A note for every author, periods without dates in their titles, Modern split into **Early Modern Philosophy** and **19th-Century Philosophy**, better aliases, unused property types removed. Your own notes and aliases are kept.

### References
- **Add a reference** has its title on one line and its tabs (Search, Zotero, Paste, Enter manually) underneath.
- Citations show in your theme's main color (**Settings → Texere → References → Notes & citations** can make them plain).
- The reading note's fields (discipline, branch…) are edited in their own block in Notes & citations: add, move or remove them.

### Writing and export
- **New essay** replaces New article: title and author, abstract, contents that build themselves, Introduction, Background, Argument, Objections and replies, Limitations, Conclusion, Bibliography, with hints that stay out of the export.
- **Edit mode**: try versions of a word, sentence or paragraph in the note, dim a passage, move text to the note's Cuts; marks and trims without AI. Based on Wordplay by Rob Hardy, after Jason Fried's Write_On.
- **a/an** follows the word when you pick a version (English text).
- Export: **Links and citations: colored** (off by default) colors them with the theme's main color in PDF and Word.

### Insights (Lab)
- Four tabs: Writing, Reading, Links, Projects. Every screen and section has the same layout: title and subtitle on the left, buttons on the right.
- Simpler: one number for how much you wrote, eight key measures first (**Show all** for the rest), one **To tidy** card, empty cards hidden, the Lab note shown once.
- **Projects** can be a folder, a tag or a single note; they're set in one place (**Settings → Texere → Insights**), with one searchable picker.
- **Debate map**: filters combine (e.g. You disagree + Claims and definitions), and **Start a note from these** (or **from all**) makes an outline grouped by kind, with citations, your notes and a prompt for each.

## Earlier (0.3.x, October–November 2026)

### Writing
- **Writing companion**: one side panel for a draft: the skeleton of the argument, what each paragraph is missing, definitions and highlights you can insert, a source you could cite (only when the paragraph names its author or someone its highlights discuss), words to check, writing stats and the full check, with a switch between Philosophical essay and General text.
- Inserting a citation now goes before the final full stop, or after the word the cursor is in, instead of at the start of the paragraph.
- Fewer things on by default: the orange line for uncited claims, the coloured margin lines and the status bar are off until you turn them on; the concept panel and the in-note writing stats start folded; the weekly review is off in new vaults.
- "Surprise me" was removed.

### Concepts and reading
- **Concept panel** at the end of concept notes, with a **To tidy** section for unlinked mentions, aliases you could add and possible duplicates.
- **Debate map** for a concept: who agrees and who disagrees, from tagged highlights; **Start a note from these** turns disagreements into an outline; **Distil them** and **Write your note** send the highlights you have not commented on to Distil.
- **Home page**: the Texere ribbon icon opens the Texere home.

### Sources
- **Source stats** shows how an article's journal is rated: Norway's and Finland's expert-panel levels, ERIH PLUS and DOAJ; search results show "Leading journal" or "Top journal" and ERIH PLUS. No journal citation numbers (unreliable in philosophy).
- Select a reference in a note and add it as a source.

### Writing counts
- Highlights that PDF++ pastes into a note (auto-paste) count as pasted words, passage only, without the tag, citation and PDF link.
- Words typed right after a paste count as typed, not pasted.

### Fixes
- An empty code block no longer hides the rest of a note from Insights.
- Several false positives removed from the writing checks (poems, keyword lines, bibliographies, PDF page breaks).
