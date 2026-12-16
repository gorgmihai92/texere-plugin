---
title: Texere
subtitle: Cercetarea într-un singur loc
author: George Mihai
lang: ro
version: "0.5.41"
date: "Versiunea 0.5.41 · 16 decembrie 2026"
---

## 1. Început

Texere este un plugin gratuit pentru Obsidian care adună într-un singur loc referințele, lectura și scrisul unei lucrări științifice.

De obicei, cercetarea se împarte între mai multe aplicații:
- Zotero sau Mendeley pentru referințe
- un cititor de PDF pentru adnotări
- Word pentru scris

Pe drumul dintre ele se pierd informații: un pasaj subliniat rămâne în PDF, o idee notată acum doi ani nu mai e găsită, iar o citare trebuie verificată încă o dată în text. Texere leagă acești pași între ei, iar Zotero poate rămâne în continuare baza ta de date.

### 1.1 Instalarea

Pluginul Texere se instalează urmând aceiași pași pe Windows și pe Mac:
1. Instalezi [Obsidian](https://obsidian.md/download) și creezi un seif nou. Continuă de la punctul 2 dacă ai deja un seif în Obsidian.
2. În **Settings → Community plugins** apeși **Turn on community plugins**, apoi instalezi și pornești pluginul **BRAT**.
3. Din lista de comenzi (**Ctrl/Cmd + P**) alegi **BRAT: Add a beta plugin**, lipești `gorgmihai92/texere-plugin` și apeși **Add plugin**.
4. Texere pregătește totul automat. Într-un seif existent adaugă doar ce are nevoie pentru a funcționa corect, fără să mute nimic din ce ai.

La configurare alegi limba și apeși **Înainte** până la final. Texere pregătește folderele, bibliografia și stilurile de citare, hărțile disciplinelor pe care le alegi, șabloanele, ghidurile de scris și PDF++, pluginul pentru adnotări. Configurarea o poți rula oricând din nou, din **Settings → Texere → General**.

### 1.2 Pagina de pornire

Pagina de pornire Texere se deschide din iconița împletită din stânga sus sau din orice tab nou (+). Din bara ei de jos ajungi la cele patru părți ale pluginului:

- **Acasă**: primii pași, notele recente și noutățile din Texere.
- **Referințe**: cauți și adaugi lucrări din cataloage online sau din Zotero.
- **Export**: descarci eseul, articolul sau teza în PDF, Word sau Markdown, cu citările și bibliografia în stilul ales.
- **Insights**: statistici despre ce scrii și ce citești, împreună cu legăturile dintre idei.

Butonul **?** de lângă bară deschide acest Ajutor, unde poți scrie întrebarea cu cuvintele tale.

![](https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/img/home.png)

### 1.3 Obsidian în câteva cuvinte

Obsidian lucrează cu fișiere text de pe calculatorul tău, fără cont și fără cloud. Fiecare notă e un fișier `.md`. În stânga ai fișierele și căutarea, la mijloc notele deschise în taburi, iar în dreapta informații despre nota deschisă, de exemplu **Backlinks**, adică notele care trimit la ea. Scrii `[[` ca să legi o notă de alta, iar **Ctrl/Cmd + P** deschide lista tuturor comenzilor. **Ctrl/Cmd + Shift + D** ascunde tot în afară de notele deschise, ca să te poți concentra.

### 1.4 Scurtături

| Scurtătura | Ce face |
| --- | --- |
| **Ctrl/Cmd + P** | lista tuturor comenzilor, inclusiv ale lui Texere |
| `@` într-o notă | referințele tale și cele din Zotero, ca să citezi una |
| **Alt + 1** … **Alt + 8** | într-un PDF: evidențiază selecția în culoarea aceea sau alege culoarea pentru următoarea evidențiere |
| **Alt + U** | într-un PDF: subliniezi în loc să evidențiezi, și înapoi |
| **H** | într-un PDF: pointerul, ca să selectezi text fără să-l copiezi în notă |
| **Ctrl/Cmd + Shift + D** | rămân la vedere doar notele deschise, iar a doua oară revine totul |
| **Ctrl/Cmd + 1** … **3** | în fereastra în care adaugi o referință: Caută, Zotero și Introdu manual |
| **Ctrl/Cmd + Enter** | în Distilează salvează ce ai scris, iar în Tăieturi pune pasajul înapoi în notă |
| **Ctrl + Cmd + ← →** pe Mac, **Ctrl + Alt + Shift + ← →** pe Windows | în modul Editare: treci prin variante |
| **Ctrl + Cmd + ↑ ↓** pe Mac, **Ctrl + Alt + Shift + ↑ ↓** pe Windows | în modul Editare: următorul loc cu variante |
| **Ctrl + Cmd + ⌫** pe Mac, **Ctrl + Alt + Shift + ⌫** pe Windows | în modul Editare: șterge varianta pe care o vezi |

Pe Mac, **Alt** e tasta **Option**. Oricare dintre ele o schimbi în **Settings → Hotkeys**, unde cauți *Texere*.

## 2. Referințele și lectura

### 2.1 Adaugi o referință

O referință se adaugă căutând după autor, titlul articolului sau al cărții, ISBN ori DOI, lipind un BibTeX sau din biblioteca ta Zotero. Fiecare referință devine o notă de lectură în **Reading Notes**, iar PDF-ul îl descarcă Texere atunci când îl găsește. Dacă nu îl găsește, îl adaugi tu.

Pentru ca Texere să comunice cu Zotero, activează **Allow other applications on this computer to communicate with Zotero** din setările avansate ale lui Zotero (**Zotero → Preferences/Settings → Advanced**).

![](https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/img/zotero-setari.png)

Cum funcționează:
- **Caută**: scrii titlul, autorul, DOI-ul sau ISBN-ul, iar Texere caută în cataloage academice deschise precum OpenAlex, Crossref, Semantic Scholar și Google Books. Pentru fiecare rezultat vezi anul, revista, numărul de citări și dacă PDF-ul e gratuit. Butonul **Adaugă în seif** aduce metadatele (autor, titlu, an, revistă, DOI) împreună cu PDF-ul, dacă există.

  <video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/search.mp4" title="Cauți într-un catalog și adaugi o referință" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

- **Zotero**: îți vezi biblioteca din Zotero și bifezi ce vrei să adaugi. **Importă referințele** aduce doar metadatele, iar **Importă referințele și PDF-urile** aduce și PDF-urile, cu evidențierile și adnotările făcute în Zotero, fiecare cu eticheta culorii ei.

  <video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/zotero.mp4" title="Imporți referințe și PDF-uri din Zotero" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

- **Alte variante**: poți lipi o citare, un BibTeX sau un DOI, poți completa metadatele de mână, poți salva o referință din browser prin Zotero Connector sau poți face o referință dintr-un PDF pe care îl ai deja, cu **Ctrl/Cmd + P** și **Texere: Adaugă acest PDF ca referință**.

**Avantaje**: referința, PDF-ul și notițele tale stau împreună, în fișiere Markdown, pe calculatorul tău.

O referință din Zotero care e deja în seif primește doar ce îi lipsește, așa că nimic nu se dublează, iar Better BibTeX nu este necesar. Zotero trebuie să fie deschis, dar cu o cheie Zotero, adăugată în **Settings → Texere → Referințe → Zotero**, importul merge și cu Zotero închis. Tot acolo pornești butonul Zotero din browser, prin care un articol salvat cu Zotero Connector ajunge direct în seif. Dacă un catalog îți spune că ai atins limita pe zi, adaugi o cheie gratuită în **Settings → Texere → Referințe → Cataloage**.

Ca în Word, poți aduce în seif ce ai corectat în Zotero (titlul, autorii, anul, revista, paginile, DOI-ul și celelalte date ale unei referințe). Pe nota de lectură, în bara de jos, apeși **Actualizează din Zotero**, sau, pentru toate referințele, **Ctrl/Cmd + P** și **Texere: Actualizează referințele din Zotero**. Texere îți arată ce s-a schimbat, cu valoarea veche tăiată și cea nouă alături, iar tu bifezi ce vrei să preiei. Restul notei și ce ai scris în ea rămân neatinse.

### 2.2 Lectura și adnotările

PDF-urile se citesc și se adnotează direct în Obsidian. Fiecare culoare are o etichetă, iar pasajul pe care îl subliniezi ajunge automat în nota de lectură, cu pagina, citarea și un link înapoi la locul exact din PDF.

Cum funcționează:
1. Deschizi PDF-ul în paralel cu nota de lectură.
2. Alegi o culoare și selectezi un pasaj.
3. Pasajul este adăugat automat în notă.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/highlight.mp4" title="Subliniezi pasaje în PDF, iar ele intră în nota de lectură" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

| Culoare | Etichetă | Ce marchezi |
| --- | --- | --- |
| roz | `#fact` | fapte, date, cifre |
| galben | `#claim` | afirmațiile autorului |
| roșu | `#disagree` | cu ce nu ești de acord |
| turcoaz | `#agree` | cu ce ești de acord |
| albastru | `#connection` | legături cu alte texte |
| mov | `#question` | întrebări |
| portocaliu | `#definition` | definiții |
| gri | `#word` | termeni de reținut |

**Avantaje**: într-un cititor de PDF obișnuit, sublinierile rămân în fișier. Aici devin notițe pe care le poți căuta în toate lecturile, de exemplu tot ce ai marcat cu `#disagree`. Culoarea pe care o alegi în timp ce citești este deja o primă judecată asupra textului. Sub fiecare pasaj poți scrie una sau două propoziții cu cuvintele tale (**Distilează**, din pagina de pornire), astfel că atunci când începi să scrii, materialul este deja sortat și citat. Nota ta e ce scrii lipit de pasaj sau, dacă nu e nimic lipit, paragraful de după un singur rând gol. O linie estompată leagă pasajul de nota ta, iar când treci peste el se aprinde și îți arată ce se socotește notă, iar (+) din margine îl leagă de o pagină sau o etichetă.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/own-words.mp4" title="Scrii o propoziție cu cuvintele tale sub un pasaj" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

Fiecare culoare are și o scurtătură, de la **Alt+1** la **Alt+8** (**Option** pe Mac), în ordinea din tabel. Cu text selectat, îl evidențiază în culoarea aceea, iar fără selecție alege culoarea pentru următoarea evidențiere. Dacă preferi să subliniezi în loc să evidențiezi, apasă butonul cu marker de imediat după culori sau **Alt+U**. Culorile trag atunci o linie sub text, cu aceleași etichete, iar același buton te întoarce la evidențiere.

Prima dată când evidențiezi într-un PDF, Texere te întreabă în ce notă intră pasajele: nota de lectură sau altă notă la care e atașat PDF-ul, cum ar fi o notă de seminar sau un eseu. Poți alege și **Nicăieri**, iar atunci evidențierile rămân doar în PDF. Texere salvează fiecare pasaj în nota aceea în fundal, fără s-o deschidă, iar dacă nota e deschisă, vezi pasajul apărând în ea. Alegerea o schimbi din bara de jos a PDF-ului, unde **Adnotări →** arată nota de acum, sau cu clic dreapta pe PDF, **Texere** și **Unde intră adnotările noi…**. Evidențierile lăsate în PDF le adaugi mai târziu în oricare dintre notele lui, din aceeași bară, cu **Importă adnotările într-o notă…**, sau din notă, cu clic dreapta, **Texere** și **Importă adnotările din PDF**.

Dacă vrei doar să citești, **pointerul** din bara PDF-ului (sau tasta **H**) îți permite să selectezi textul ca să urmărești rândul, fără ca acesta să fie copiat în notă. O evidențiere o ștergi fie din notă, fie din PDF, iar ea dispare din ambele locuri. În PDF dai clic pe ea și o ștergi din fereastra care apare, chiar dacă ai o culoare aleasă, fără să treci pe pointer. Adnotările făcute în altă aplicație, cum ar fi Zotero, Preview sau Acrobat, intră și ele în notă, iar pe cele făcute mai târziu le aduci cu clic dreapta pe notă, **Texere** și **Importă adnotările din PDF**.

## 3. Scrisul

### 3.1 Harta disciplinei

Texere vine cu hărți ale disciplinelor, cu câte o notă pentru fiecare ramură, teorie, concept, curent, perioadă și autor. Sunt patru: **filosofia**, **teologia**, **arta** și **antropologia**, fiecare pornind de la nota cu numele ei în engleză (*Philosophy*, *Theology*, *Art*, *Anthropology*). Notele au nume în engleză și în română, așa că dacă scrii `[[Etică` primești *Ethics*, iar dacă scrii `[[Hristologie` primești *Christology*.

La configurare alegi hărțile de care ai nevoie: una, mai multe sau niciuna. Dacă ai configurat Texere înainte să apară o hartă nouă, pagina de pornire ți-o propune cu **Adaugă harta** sau **Nu acum**, iar Texere nu o adaugă singur. O poți adăuga oricând din **Settings → Texere → General → Foldere → Harta disciplinei**.

Fiecare hartă acoperă domeniul în general, după enciclopediile lui: teologia după St Andrews Encyclopaedia of Theology, pentru toate tradițiile creștine, arta după glosarul Tate și cronologia Muzeului Metropolitan, cu tradițiile non-europene, iar antropologia după Open Encyclopedia of Anthropology, cu toate ramurile ei. Disciplinele predate la Universitatea din București (și la Cluj) sunt toate în hărți, cu numele lor în română. La autori sunt doar figurile importante ale fiecărui domeniu. Notele pe care le au mai multe hărți, de exemplu *Thomas Aquinas*, există o singură dată și aparțin tuturor.

![](https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/img/harta.png)

Cum funcționează: fiecare referință și fiecare notă primește câteva proprietăți (*discipline*, *branch*, concepte, autori) care trimit spre notele din hartă. O lectură marcată cu *branch: Epistemology* apare pe pagina Epistemologiei, alături de celelalte lecturi din aceeași ramură.

În graficul Obsidian, pe care îl deschizi cu **Ctrl/Cmd + G**, fiecare punct este o notă, iar liniile sunt legăturile dintre ele. Ramurile, subdomeniile, conceptele, teoriile, curentele, perioadele și autorii au fiecare culoarea lor, în fiecare hartă. Culorile vin odată cu Texere, iar într-un seif mai vechi pagina de pornire ți le propune cu butonul **Adaugă**. Le poți adăuga oricând și cu **Ctrl/Cmd + P** și **Texere: Culori în grafic pentru harta disciplinei**.

![](https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/img/graf.png)

**Avantaje**: lecturile nu mai sunt ordonate doar pe foldere sau pe cursuri, ci și după ramuri și concepte. Când deschizi un concept, vezi tot ce ai citit și ai scris despre el. Harta poate fi adaptată și pentru alte discipline.

### 3.2 Citarea și bibliografia

Citările se adaugă direct în text, din referințele tale sau din Zotero, iar bibliografia se generează singură la finalul notei.

Cum funcționează:
1. Scrii `@` într-o notă, urmat de un cuvânt din numele autorului sau din titlu.
2. Apar referințele tale și, dacă Zotero este deschis, și cele din Zotero, marcate cu eticheta **Zotero**.

   <video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/cite.mp4" title="Citezi o referință cu @" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

3. Alegi referința. Pentru una din Zotero poți alege între **Doar referința**, care aduce doar metadatele, și **Referința și PDF-ul**, care aduce și adnotările din Zotero.

   <video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/cite-zotero.mp4" title="Citezi o referință din Zotero" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

4. Adaugi pagina, de exemplu `[@descartes_meditations_2022, p. 29]`.

În notă, citarea apare formatată, de pildă *(Descartes, 1641/2022, p. 29)*. Bibliografia se actualizează pe măsură ce scrii, așa că fiecare referință citată apare imediat în ea, iar una pe care nu o mai citezi dispare.

Ca să schimbi o citare, dai clic pe ea și alegi **Editează citarea**. Poți pune altă referință sau pagina, iar bibliografia se schimbă odată cu ea.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/fix-citation.mp4" title="Schimbi referința unei citări și adaugi pagina" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

Stilul citărilor se schimbă din bara de jos. Dai clic pe **APA** și alegi alt stil (Chicago, MLA, Harvard, IEEE) sau **Adaugă un stil de citare…**, dintre peste 10.000 disponibile. Citările din text și bibliografia se refac pe loc, iar exportul folosește același stil.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/style.mp4" title="Treci stilul citărilor de la APA la Chicago" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

| Scrii | Primești (APA) |
| --- | --- |
| `[@descartes_meditations_2022, p. 29]` | (Descartes, 1641/2022, p. 29) |
| `[@descartes_meditations_2022; @mill_utilitarianism_2022]` | (Descartes, 1641/2022; Mill, 1863/2022) |
| `@descartes_meditations_2022 [p. 29]` | Descartes (1641/2022, p. 29) |

**Avantaje**: funcționează asemănător pluginului Zotero din Word, dar în același loc cu notițele și PDF-urile. Un clic pe o citare te duce la referință sau la pagina din PDF.

### 3.3 Șabloane și ghiduri de scris

Lucrările pornesc ușor dintr-un șablon din **Support/Templates**: **New essay** pentru un eseu sau un articol, **Licență** și **Disertație** pentru lucrările de la Facultatea de Filosofie a Universității din București, după ghidul de redactare al facultății. În **Support/Texere/Guides** găsești ghidurile de scris (**Primii pași în filosofie**, cu varianta în engleză), sursele lor și ghidul de redactare al facultății.

### 3.4 Modul Editare

Când ai o ciornă, **Modul Editare** te ajută s-o lucrezi fără să pierzi nimic. Încerci variante ale unui cuvânt, ale unei propoziții sau ale unui paragraf direct în notă, iar nimic nu e definitiv până nu alegi tu.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/edit-mode.mp4" title="Încerci o variantă a unei propoziții, estompezi un pasaj și muți unul în Tăieturi" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

Cum funcționează:
1. Îl pornești cu ✎ din partea de sus a notei sau cu clic dreapta pe notă, **Texere** și **Modul Editare**.
2. Selectezi un cuvânt, o propoziție sau un paragraf și alegi **Variante**. Scrii o variantă, apeși **Enter** și dai clic pe oricare variantă ca s-o vezi în pagină. **Păstrează ce se vede** o păstrează pe cea aleasă, iar originalul rămâne în listă până atunci.
3. **Estompează** face un pasaj mai șters, ca să citești pagina fără el, iar un clic îl aduce înapoi. **Mută în Tăieturi** îl scoate din text și îl păstrează în **Tăieturi**, de unde îl poți aduce înapoi oricând.
4. Butonul **Texere** marchează propozițiile lungi, ezitările sau afirmațiile prea tari, după ghidurile de scris, fără AI.
5. Apeși **Gata** când ai terminat.

## 4. Exportul

Orice notă se poate exporta în PDF, Word sau Markdown, cu citările și bibliografia în stilul ales.

Cum funcționează: apeși **Export** în bara de jos, alegi **PDF**, **Word** sau **Markdown**, verifici previzualizarea și apeși **Exportă**.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/export.mp4" title="Deschizi exportul și verifici previzualizarea" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/export-formats.mp4" title="Treci între PDF, Word și Markdown, apoi exporți" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>
Aspectul paginii vine din șablon, care poate fi unul general sau cel al Facultății de Filosofie, după ghidul de redactare pentru licență și disertație. Cuprinsul și numerele paginilor se adaugă automat, iar fișierul Word poate fi trimis mai departe pentru corecturi, ca orice alt document.

Tot în fereastra exportului poți schimba stilul citărilor sau poți adăuga un cuprins, iar previzualizarea se schimbă pe loc.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/export-style.mp4" title="Schimbi stilul citărilor și adaugi un cuprins la export" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>

Un șablon al tău îl faci în **Settings → Texere → Export**, iar folderul în care ajung fișierele îl alegi în **Settings → Texere → General → Foldere**. Cuprinsul îl pui unde vrei cu clic dreapta în notă, **Texere** și **Pune cuprinsul aici**.

## 5. Insights (BETA)

Insights citește notele din seif și îți arată cum se leagă ideile tale. Analiza se face local, pe calculatorul tău, prin reguli de programare și fără modele de inteligență artificială.

Pentru cercetare, partea cea mai utilă este **Harta dezbaterii**. Alegi un concept, de exemplu *Happiness*, și vezi pe o singură pagină toate pasajele pe care le-ai subliniat despre el în toate lecturile. Fiecare pasaj are citarea, pagina și notița ta, iar pasajele sunt grupate după autorul sau capitolul din care provin.

Cum funcționează:
1. Deschizi harta din **Ideile tale**, pe pagina de pornire sau în prima filă din Insights, din rândul de sus al notei conceptului sau cu clic dreapta pe un link spre concept. Din (+) pe pagina de pornire, **Începe o dezbatere** te duce la ideile tale.
2. Filtrezi după etichete (#disagree, #claim…) și după surse, iar cu **+ Adaugă** pui pe aceeași hartă oricâte concepte, autori, teorii sau discipline. Alegi apoi ce pasaje vezi: despre **Oricare** dintre ele, unde se întâlnesc **Cel puțin două** sau doar cele despre **Toate**. O hartă compusă așa rămâne în fila ei.
3. Apeși **Începe o notă din cele…**, iar Texere creează schița unui text nou cu pasajele alese, grupate pe tipuri, cu citările deja puse și cu un rând pentru răspunsul tău sub fiecare. Schița se deschide în **modul Editare**, cu **Însoțitorul scrisului** alături, care îți arată pentru fiecare paragraf pasajele din lecturi și harta conceptelor lui.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/debate-map.mp4" title="Filtrezi harta dezbaterii și pornești o notă din pasaje" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>
Pe lângă harta dezbaterii, Insights te mai ajută în trei feluri:
- **Linkuri lipsă**: găsește conceptele și autorii pe care i-ai menționat fără link, numele care nu au încă o notă și posibilele dubluri. **Revizuiește** le grupează, iar **Leagă selectate** pune linkurile fără să-ți schimbe textul, astfel încât *„acțiunii”* devine un link spre conceptul *Action*. Pentru un nume fără notă, **Unde apare** îți arată propozițiile în care apare, iar un nume apropiat de un autor pe care îl ai (*Granding* și *Temple Grandin*) e semnalat ca o posibilă greșeală de scriere.
- **Panoul conceptului**: în nota unui concept apar definițiile lui din referințele tale, notele în care îl folosești și conceptele alături de care apare în aceleași paragrafe.
- **Tipare**: vezi ce citești, dar nu folosești în scris, subiectele care revin des și conceptele care apar împreună fără să fie legate.

<video src="https://raw.githubusercontent.com/gorgmihai92/texere-plugin/main/docs/clips/concept.mp4" title="Panoul conceptului: legi o mențiune și citești definițiile" autoplay muted loop playsinline style="width:100%;border-radius:8px"></video>
În fila **Scrisul** vezi cât scrii și cum scrii. Numărul mare e doar ce tastezi tu. Separat vezi ce lipești, pasajele din evidențieri, ce generează AI-ul sau alte unelte și ce ștergi, pentru 1Z, 1S, 1L, 3L, 6L, 1A sau tot. **Verifică ciorna**, din **Însoțitorul scrisului** (clic dreapta pe notă și **Texere**), îți arată ce face fiecare paragraf și ce mai lipsește, după ghidurile de scris din Texere.

**Avantaje**: într-un folder cu documente Word, legătura dintre un text citit acum doi ani și ideea de azi depinde de memorie. În Texere, pasajele subliniate despre același concept se adună singure din toate lecturile, iar un articol nou poate porni direct de la ele.

## 6. Când ceva nu merge

### 6.1 Ce faci întâi

Deschide un tab nou sau **Settings → Texere**. Amândouă îți arată ce lipsește, cu un buton care repară. Dacă tot nu merge, rulează configurarea din nou din **Settings → Texere → General**, iar dacă problema rămâne, scrie-ne din **Settings → Texere → Despre → Semnalează o problemă**. Din când în când, copiază folderul seifului pe un hard disk extern, ca să ai o copie de siguranță.

### 6.2 Probleme frecvente

| Ce vezi | Ce faci |
| --- | --- |
| nu pornește niciun plugin („Restricted mode”) | **Settings → Community plugins → Turn on community plugins** |
| citările rămân `[@citekey]` | pornește modulul **Referințe** din **Settings → Texere → General** |
| la `@` nu apar referințele din Zotero | deschide Zotero și bifează în setările lui, la **Advanced**, **Allow other applications on this computer to communicate with Zotero** |
| un mesaj despre Better BibTeX | vine de la alt plugin, de exemplu Zotero Integration. Texere nu are nevoie de el, iar **Cum rezolv** din mesaj îți arată pașii |
| evidențierea nu intră în notă | pointerul e pornit: apasă **H** sau alege o culoare |
| „PDF++: An error occurred while attempting to add an annotation” | PDF-ul e încuiat de editor. Texere îl descuie singur când îl deschizi, iar dacă are parolă, îți spune ce să faci |
| lipsesc adnotări în notă | clic dreapta pe notă, **Texere** și **Importă adnotările din PDF** |
| „limită atinsă” la căutare | adaugă o cheie gratuită în **Settings → Texere → Referințe → Cataloage** |
| nu găsești fișierul exportat | verifică folderul exportului în **Settings → Texere → General → Foldere** |

### 6.3 Configurarea manuală

Dacă configurarea nu a putut face un pas, îl faci tu, de mână:

1. **Pluginurile**: în **Settings → Community plugins** apeși **Turn on community plugins**.
2. **Modulele**: în **Settings → Texere → General → Modulele** pornești Referințe și Export.
3. **PDF++**: în **Settings → Texere → General → Avansat** apeși **Deschide pagina lui**, apoi **Install** și **Enable**, sau **Pornește**, dacă e deja instalat.
4. **Bibliografia**: în **Settings → Texere → Referințe → Note și citări**, **Eticheta notei** trebuie să fie `literature_note`, apoi apeși **Avansat → Bibliografia → Refă din note**.
5. **Folderul exportului**: îl alegi în **Settings → Texere → General → Foldere → Folderul exportului**.
6. **Șabloanele și ghidurile**: **Settings → Texere → General → Avansat → Șabloanele și ghidurile de scris** le adaugă pe cele care lipsesc, fără să le atingă pe ale tale.

## 7. Ce e nou

Texere caută singur versiunile noi. Când apare una, pagina de pornire ți-o arată, iar tu o instalezi cu **Actualizează** și **Reîncarcă**. Ce aduce o versiune pentru seif, de exemplu un șablon nou, doar ți se propune, cu **Adaugă** sau **Nu acum**. Toate versiunile sunt pe [pagina Texere](https://github.com/gorgmihai92/texere-plugin/blob/main/CHANGELOG.md).

**0.5.41** · 16 decembrie 2026
- **Meniul (+) pe grupuri, cu iconițe:** Scrie (Notă nouă, Începe o dezbatere), Adaugă (o referință, documente, un folder) și, la final, Trimite-ți feedback-ul.
- **Importul fără opțiunea în plus:** fișierul intră în seif doar cu referința, atașat ei.

**0.5.40** · 16 decembrie 2026
- **La import, referința e prima:** **Adaugă la referințe** e bifată din start, iar **Copiază textul într-o notă**, doar dacă o bifezi tu.

**0.5.39** · 16 decembrie 2026
- **Capitolele își primesc autorii** din carte, când editura nu-i trece la capitol (Cambridge, de exemplu).
- **Fereastra de import, mai clară:** sus, două bife pentru ce devine fiecare document. „Păstrează originalul” se numește acum **Copiază și fișierul în seif**.

**0.5.38** · 16 decembrie 2026
- **Importă ca notă, ca referință sau amândouă:** fereastra de import te întreabă ce devine fiecare document. Cu amândouă, nota primește legătura spre referința ei.
- **Adaugă ca referință** din meniul Texere al unui PDF sau al unei note importate dintr-un document. Dacă are deja una: **Deschide referința**.

**0.5.37** · 10 decembrie 2026
- **Un rând doar cu etichete** (de exemplu `#test`), lipit de nota ta, face parte din ea.

**0.5.36** · 10 decembrie 2026
- **O linie estompată leagă mereu evidențierea de nota ta**, acolo unde ai scris o notă. La hover sau cu cursorul în pasaj, se aprinde, cu (+).

**0.5.35** · 10 decembrie 2026
- **Legătura ajunge unde e (+):** pe rândul pe care l-ai deschis, nu pe cel de deasupra.

**0.5.34** · 10 decembrie 2026
- **Ajungi la (+):** când duci mouse-ul de la text spre (+) din margine, nu mai dispare.

**0.5.33** · 10 decembrie 2026
- **Paranteza te urmează în jos:** când cobori cu cursorul pe rândul unde ar continua nota ta, paranteza rămâne și ajunge până acolo. Un rând mai jos dispare, iar ce scrii acolo e text liber.

**0.5.32** · 10 decembrie 2026
- **Nota ta la o evidențiere**, la fel peste tot (paranteza, hărțile, Distilează): ce scrii lipit de ea. Dacă nu e nimic lipit, paragraful de după un singur rând gol. Două rânduri goale înseamnă text liber.

**0.5.31** · 10 decembrie 2026
- **(+) stă în margine**, la capătul parantezei, și nu se mai mută cu textul când scrii. Paranteza arată la fel la hover și când ai cursorul în pasaj.

**0.5.30** · 10 decembrie 2026
- **Un singur (+) mic** la capătul pasajului: o căsuță în care cauți sau scrii o pagină ori o etichetă. Ce e nou are în dreapta **Pagină nouă** sau **Etichetă nouă**.
- **Sugestii de linkuri mai curate:** doar numele, fără calea paginii.

**0.5.29** · 10 decembrie 2026
- **Etichete și pagini direct în notă:** lângă **+ concept**, **#etichetă** și **[[pagină]]** pun `#` sau `[[ ]]` la finalul notei tale și scrii acolo, cu sugestiile Obsidian. Fără fereastră.

**0.5.28** · 10 decembrie 2026
- **+ leagă face și o pagină nouă sau o etichetă nouă:** scrii un nume care nu există și alegi **Pagină nouă**, sau începi cu # pentru o etichetă.

**0.5.27** · 10 decembrie 2026
- **Evidențierea și nota ta, mai simplu:** nimic nu se vede până nu treci peste un pasaj sau pui cursorul în el. Atunci apare paranteza cu nota ta și un singur buton, **+ leagă**: un concept, o pagină sau #etichetă.
- **Trimite-ți feedback-ul**, noul nume din meniul (+).

**0.5.26** · 10 decembrie 2026
- **Insights nu mai e experimental:** nicăieri LAB, BETA sau „încă în lucru”.

**0.5.25** · 10 decembrie 2026
- **O pagină de pornire nouă:** un salut cu ziua și ce ai scris azi, apoi Continuă (ultimele note), Ideile tale și un singur rând „De pus în ordine”.
- **Trimite-ți feedback-ul** din meniul (+): o problemă sau o îmbunătățire, direct la George.
- **Evidențierea și nota ta, marcate:** o paranteză fină leagă evidențierea de nota ta (punctată, dacă n-ai scris încă nimic). La hover: + concept, + etichetă, + pagină, ca pasajul să intre în harta conceptului.

**0.5.24** · 10 decembrie 2026
- **O pagină de pornire mai aerisită:** ideile tale pe câte un rând, iar dedesubt un singur rând mic, doar cu ce are ceva de spus.

**0.5.23** · 9 decembrie 2026
- Insights nu mai are eticheta LAB.

**0.5.22** · 9 decembrie 2026
- Pe hartă, elementele arată doar numele.

**0.5.21** · 9 decembrie 2026
- **Pe aceeași hartă, orice:** concepte, autori, teorii, discipline, oricâte, cu pasajele despre oricare, unde se întâlnesc cel puțin două sau despre toate. Fiecare astfel de hartă rămâne în fila ei.

**0.5.20** · 9 decembrie 2026
- **De la hartă direct în scris.** Nota pornită din hartă se deschide în modul Editare, cu Însoțitorul scrisului alături, iar pentru fiecare paragraf vezi harta conceptelor lui.
- **Insights mai simplu:** fără etichete la idei, fără fila Linkuri (ordinea linkurilor e pe pagina de pornire), iar perechile de concepte se deschid cu un clic pe aceeași hartă.

**0.5.19** · 9 decembrie 2026
- **Etichete care spun ce e de făcut** lângă fiecare idee: nescrisă încă, întrebări deschise, pasaje fără notițele tale, o singură sursă.
- **(+) → Începe o dezbatere** deschide ideile tale.

**0.5.18** · 9 decembrie 2026
- **Ideile tale, primele.** Pagina de pornire și Insights încep cu conceptele despre care ai cel mai mult material, fiecare cu harta lui, iar unele primesc **gata de scris**.
- **Harta dezbaterii, de oriunde e un concept:** din nota lui, cu clic dreapta pe un link spre el sau din comanda **Harta dezbaterii**.
- **O hartă flexibilă:** filtrezi după etichete și surse și pui mai multe concepte pe aceeași hartă.

**0.5.17** · 9 decembrie 2026
- **(+) → Adaugă o referință** deschide pagina Referințe în același tab.

**0.5.16** · 9 decembrie 2026
- **Adaugă o referință te ghidează.** Înainte să scrii, vezi exemple pe care le apeși, concepte din hărțile tale și ce urmează după ce alegi un rezultat.
- **Fără fila Lipește.** Lipești direct în câmpul de căutare o citare, un BibTeX sau mai multe referințe deodată.
- **Exportul îți spune unde a ajuns fișierul**, cu **Deschide** și **Arată în folder**.

**0.5.15** · 4 decembrie 2026
- **Statistica scrisului, corectată.** Numărul mare și calendarul anului arată doar ce scrii tu. Lipitul, pasajele din evidențieri și ce generează AI-ul sau alte unelte apar separat. Perioadele sunt 1Z, 1S, 1L, 3L, 6L, 1A și Tot.

**0.5.14** · 4 decembrie 2026
- **Hărțile noi ocupă un singur rând** în pagina de pornire. **Vezi** deschide lista, cu ce conține fiecare hartă și butoanele ei.

**0.5.13** · 4 decembrie 2026
- **Hărți generale.** Teologia (665 de note), arta (677) și antropologia (651) acoperă acum fiecare domeniu întreg, după enciclopediile lui, și includ toate disciplinele de la Universitatea din București.
- **Anulează ștergerea.** După ce ștergi o notă, un fișier, o imagine sau un folder, 10 secunde ai în dreapta sus **Anulează**, care îl pune la loc. Îl oprești din **Settings → Texere → General**.
- **O bară de progres** în notificările din dreapta sus, cât timp cauți un PDF, adaugi o referință sau o hartă, aduci din Zotero sau imporți.
- Hărțile noi nu mai apar ca adăugate dacă ai o notă cu același nume (de exemplu „Leonardo da Vinci”). Ți le propune doar pagina de pornire.

**0.5.12** · 4 decembrie 2026
- **Hărțile artei și antropologiei**, construite ca harta filosofiei, cu aliasuri în română pentru fiecare notă. Le alegi la configurare, iar dacă ai configurat deja Texere, pagina de pornire ți le propune, fără să le adauge singură.
- **Harta teologiei, refăcută** după programele facultăților de teologie ortodoxă din București și Cluj (pastorală, didactică, asistență socială, artă sacră și masterate): acum are 477 de note, cu trimiteri la St Andrews Encyclopaedia of Theology.

**0.5.11** · 3 decembrie 2026
- **Harta teologiei.** O hartă nouă, ca a filosofiei, cu cele patru ramuri ale teologiei, disciplinele, doctrinele, tradițiile, perioadele și autorii. La configurare alegi hărțile de care ai nevoie, iar dacă ai configurat deja Texere, pagina de pornire ți-o propune, fără să o adauge singură.
- **Actualizează din Zotero**, ca în Word: ce ai corectat într-o referință în Zotero ajunge și în nota de lectură, după ce vezi și bifezi schimbările.
- **Ștergi o evidențiere fără să treci pe pointer.** Când o culoare era aleasă, un clic pe evidențiere urmat de ștergere o făcea la loc.

**0.5.10** · 27 noiembrie 2026
- **Căutarea în Zotero cu `@` e pe loc.** Texere citește biblioteca ta Zotero o dată, în fundal, imediat ce se deschide Obsidian, și caută în ea pe măsură ce scrii, în loc să întrebe Zotero la fiecare tastă. După aceea, îl întreabă doar ce s-a schimbat, așa că o referință pe care tocmai ai adăugat-o în Zotero apare imediat.
- **Numele scrise cu accente LaTeX** în Zotero (de exemplu „Vic\ua”) apar corect („Vică”).

**0.5.9** · 18 noiembrie 2026
- **Sublinierea rămâne în PDF.** Culorile și sublinierea din note nu mai sunt, așa că nota rămâne Markdown simplu.

**0.5.8** · 18 noiembrie 2026
- **Alt + 1…8 și Alt + U merg pe orice tastatură**, și pe Mac, unde Option + o tastă scrie un semn.
- **Evidențierea și ștergerea unei evidențieri merg de două ori mai repede** în PDF-urile mari.

**0.5.7** · 18 noiembrie 2026
- **Alt + U merge și pe Mac**, ca să treci între subliniere și evidențiere într-un PDF.
- **Sublinierea stă sub text**, nu mai taie literele cu coadă.
- **PDF-urile mai grele se adnotează exact.** În cărțile tipărite cu litere legate sau acolo unde textul ascuns nu stă peste literele pe care le vezi, Texere recunoaște pagina și pune evidențierea sau sublinierea exact pe cuvintele selectate.

**0.5.6** · 18 noiembrie 2026
- **Sublinierea în loc de evidențiere:** un buton după culori sau Alt+U, cu aceleași culori și etichete.
- **Modul Editare** are un clip scurt în Ajutor și o secțiune proprie în README, iar butonul **Tăieturi** deschide panoul de la primul clic.
- **Toate scurtăturile într-un tabel** (1.4).
- **Nota nu se mai deschide** când evidențiezi: pasajele se salvează în ea în fundal, iar evidențierea merge mai repede.

**0.5.5** · 18 noiembrie 2026
- **Scurtături pentru culori:** de la Alt+1 la Alt+8, câte una pentru fiecare culoare a evidențierii.
- **Alegi unde intră evidențierile:** la prima evidențiere dintr-un PDF, într-una dintre notele la care e atașat sau nicăieri. Pasajele se salvează în nota aleasă, iar alegerea o schimbi din bara de jos a PDF-ului.
- **Un PDF legat din mai multe note** nu mai oprește evidențierea, iar evidențierile lăsate în PDF le poți adăuga mai târziu în oricare dintre notele lui.
- **Nume fără notă:** vezi unde apare fiecare nume, iar cuvintele de la început de propoziție nu mai sunt luate drept nume.

**0.5.4** · 16 noiembrie 2026
- **Ajutorul arată fiecare pas într-un clip scurt:** căutarea, importul din Zotero, sublinierea, citarea, schimbarea unei citări, exportul și Insights.

**0.5.3** · 16 noiembrie 2026
- **PDF-urile încuiate se pot sublinia:** un PDF încuiat de editor (fără parolă) e descuiat când îl deschizi, fără să i se strice cuprinsul. Când o evidențiere nu se poate scrie, mesajul îți spune de ce și ce poți face.

**0.5.2** · 16 noiembrie 2026
- **Seif în loc de vault:** în română, Texere spune acum peste tot „seif”.

**0.5.1** · 16 noiembrie 2026
- **Un Ajutor mai scurt:** ghidul și întrebările frecvente urmează tutorialul de început, pe scurt și cu imagini.

**0.5.0** · 16 noiembrie 2026
- **Un singur drum, doar pluginul:** Texere se instalează prin BRAT în orice seif, gol sau cu notele tale, pe Windows și pe Mac. Configurarea aduce tot, inclusiv ghidul de redactare al facultății și sursele ghidurilor de scris, iar harta filosofiei vine colorată în grafic.

**0.4.24** · 16 noiembrie 2026
- **Harta filosofiei, colorată în grafic**, și **comentariile adnotărilor din Zotero**, care ajung acum în nota de lectură.
