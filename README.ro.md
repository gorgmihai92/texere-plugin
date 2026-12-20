# Texere

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24501798.svg)](https://doi.org/10.5281/zenodo.24501798) [![Cognitive Centered Design Oath: signed](https://raw.githubusercontent.com/gorgmihai92/ccd-oath/main/badges/ccd-oath-signed.svg)](https://github.com/gorgmihai92/ccd-oath/blob/main/SIGNATORIES.md)

**Cercetarea într-un singur loc**, în [Obsidian](https://obsidian.md). · [English](README.md)

Texere este un plugin gratuit pentru Obsidian care adună într-un singur loc referințele, lectura și scrisul unei lucrări științifice.

De obicei, cercetarea se împarte între mai multe aplicații:
- Zotero sau Mendeley pentru referințe
- un cititor de PDF pentru adnotări
- Word pentru scris

Pe drumul dintre ele se pierd informații: un pasaj subliniat rămâne în PDF, o idee notată acum doi ani nu mai e găsită, iar o citare trebuie verificată încă o dată în text. Texere leagă acești pași între ei, iar Zotero poate rămâne în continuare baza ta de date.

## 0. Instalarea

Pluginul Texere se instalează urmând aceiași pași pe Windows și pe Mac:
1. Instalezi [Obsidian](https://obsidian.md/download) și creezi un seif nou. Continuă de la punctul 2 dacă ai deja un seif în Obsidian.
2. În **Settings → Community plugins** apeși **Turn on community plugins**, apoi instalezi și pornești pluginul **BRAT**.
3. Din lista de comenzi (**Ctrl/Cmd + P**) alegi **BRAT: Add a beta plugin**, lipești `gorgmihai92/texere-plugin` și apeși **Add plugin**.
4. Texere pregătește totul automat. Într-un seif existent adaugă doar ce are nevoie pentru a funcționa corect, fără să mute nimic din ce ai.

## 1. Pagina de pornire

Pagina de pornire Texere se deschide din iconița împletită din stânga sus sau din orice tab nou (+). Sus te salută cu ziua de azi și, după ce ai scris ceva, cu un link de felul **350 de cuvinte azi · 3 zile la rând**, care deschide statistica scrisului (cât ești la început, scrie **Bun venit în Texere**). Dedesubt arată doar ce are ceva de spus:

- o versiune nouă a lui Texere, cu **Actualizează**, și ce aduce ea pentru seif (de exemplu o hartă nouă), cu **Vezi** sau **Nu acum**
- ce trebuie reparat, cu un buton care repară
- **Primii pași**, patru pași care se bifează singuri când îi faci
- **Continuă**: ultimele patru fișiere deschise, cu folderul lor
- **Ideile tale**: cele trei concepte despre care ai cel mai mult material, fiecare cu harta dezbaterii lui, și **Toate →** pentru lista întreagă
- **De pus în ordine**: un singur rând de linkuri, doar pentru ce există: adnotări fără cuvintele tale, referințe de redenumit, PDF-uri în Inbox, legături și nume de verificat

Din bara de jos ajungi la cele patru părți ale pluginului:

- **Acasă**: pagina aceasta.
- **Referințe**: cauți și adaugi lucrări din cataloage online sau din Zotero.
- **Insights**: ideile tale și hărțile lor, statistici despre ce scrii și ce citești și legăturile dintre idei.
- **Export**: descarci eseul, articolul sau teza în PDF, Word sau Markdown, cu citările și bibliografia în stilul ales.

Butonul **(+)** de lângă bară deschide un meniu în trei grupuri: **Scrie** (**Notă nouă**, **Începe o dezbatere**), **Adaugă** (**Adaugă o referință**, **Importă documente…**, **Importă un folder…**) și **Texere** (**Trimite-ți feedback-ul**). Butonul **?** deschide Ajutorul.

![](docs/img/home.png)

## 2. Referințe

O referință se adaugă căutând după autor, titlul articolului sau al cărții, ISBN ori DOI, lipind un BibTeX sau din biblioteca ta Zotero. Fiecare referință devine o notă de lectură, iar PDF-ul îl descarcă Texere atunci când îl găsește. Dacă nu îl găsește, îl adaugi tu.

Pentru ca Texere să comunice cu Zotero, activează **Allow other applications on this computer to communicate with Zotero** din setările avansate ale lui Zotero (**Zotero → Preferences/Settings → Advanced**).

![](docs/img/zotero-setari.png)

Cum funcționează:
- **Caută**: scrii titlul, autorul, DOI-ul sau ISBN-ul, iar Texere caută în cataloage academice deschise precum OpenAlex, Crossref, Semantic Scholar și Google Books. Înainte să scrii, îți arată exemple pe care le poți apăsa. Pentru fiecare rezultat vezi anul, revista, numărul de citări și dacă PDF-ul e gratuit. Butonul **Adaugă în seif** aduce metadatele (autor, titlu, an, revistă, DOI) împreună cu PDF-ul, dacă există. Un capitol de carte care vine fără autori îi primește din carte (autorii unei monografii, editorii unui volum colectiv).

  ![Cauți într-un catalog și adaugi o referință](docs/clips/search.gif)

- **Zotero**: îți vezi biblioteca din Zotero și bifezi ce vrei să adaugi. **Importă referințele** aduce doar metadatele, iar **Importă referințele și PDF-urile** aduce și PDF-urile, cu evidențierile și adnotările făcute în Zotero.

  ![Imporți referințe și PDF-uri din Zotero](docs/clips/zotero.gif)

- **Alte variante**: poți lipi direct în câmpul de căutare o citare, un BibTeX, un DOI sau mai multe referințe deodată, poți completa metadatele de mână cu **Introdu manual** sau poți salva o referință din browser prin Zotero Connector. Un PDF sau un EPUB pe care îl ai deja devine referință cu clic dreapta pe el, **Texere** și **Adaugă ca referință** (dacă are deja una, meniul arată **Deschide referința**).
- **Documente pe care le ai deja**: (+) pe pagina de pornire, **Importă documente…** sau **Importă un folder…** (Word sau PDF). Fereastra te întreabă **Ce faci cu documentul?**: **Adaugă la referințe** (bifată din start: Texere găsește autorul, titlul și anul după DOI, ISBN sau titlu, atașează PDF-ul, iar tu verifici datele înainte să se adauge fiecare) și **Copiază textul într-o notă** (doar dacă o bifezi: tot textul, cu titluri, liste, tabele și note de subsol, într-o notă pe care o poți edita, în folderul pe care îl alegi). Cu amândouă, nota primește legătura spre referința ei.

Ca în Word, **Actualizează din Zotero** (în bara de jos a notei de lectură, sau **Texere: Actualizează referințele din Zotero** pentru toate) aduce ce ai corectat în Zotero: vezi fiecare schimbare, cu valoarea veche tăiată, și bifezi ce preiei.

**Avantaje**: referința, PDF-ul și notițele tale stau împreună, în fișiere Markdown, pe calculatorul tău.

## 3. Lectura și adnotările

PDF-urile se citesc și se adnotează direct în Obsidian. Fiecare culoare are o etichetă, iar pasajul pe care îl subliniezi ajunge automat în nota de lectură, cu pagina, citarea și un link înapoi la locul exact din PDF.

Cum funcționează:
1. Deschizi PDF-ul în paralel cu nota de lectură.
2. Alegi o culoare și selectezi un pasaj.
3. Pasajul este adăugat automat în notă.

![Subliniezi pasaje în PDF, iar ele intră în nota de lectură](docs/clips/highlight.gif)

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

**Avantaje**: într-un cititor de PDF obișnuit, sublinierile rămân în fișier. Aici devin notițe pe care le poți căuta în toate lecturile, de exemplu tot ce ai marcat cu `#disagree`. Culoarea pe care o alegi în timp ce citești este deja o primă judecată asupra textului. Sub fiecare pasaj poți scrie una sau două propoziții cu cuvintele tale (**Distilează**), astfel că atunci când începi să scrii, materialul este deja sortat și citat.

![Scrii o propoziție cu cuvintele tale sub un pasaj](docs/clips/own-words.gif)

Nota ta la un pasaj e ce scrii lipit de el, fără rând gol între ele. Dacă nu e nimic lipit, e paragraful de după exact un rând gol. Două sau mai multe rânduri goale, sau orice vine după acel prim paragraf, înseamnă text liber, iar un rând doar cu etichete (de exemplu `#test`), lipit de nota ta, face parte din ea. Regula e aceeași în nota de lectură, în Distilează și pe hărțile dezbaterii. În nota de lectură, o paranteză estompată în stânga leagă fiecare pasaj de nota ta. Când treci cu mouse-ul peste pasaj sau pui cursorul în el, paranteza se aprinde și apare un (+) mic în margine: deschide o căsuță în care cauți un concept din hărțile tale, o pagină sau o etichetă (sau alegi **Pagină nouă** / **Etichetă nouă**), iar legătura ajunge la finalul rândului pe care e (+), așa că pasajul intră în harta conceptului. Opțiunea o oprești din **Settings → Texere → Insights → Evidențierea și nota ta**.

Fiecare culoare are și o scurtătură, de la **Alt+1** la **Alt+8** (**Option** pe Mac), în ordinea din tabel. Cu text selectat, îl evidențiază în culoarea aceea, iar fără selecție alege culoarea pentru următoarea evidențiere. Dacă preferi să subliniezi în loc să evidențiezi, apasă butonul cu marker de imediat după culori sau **Alt+U**. Culorile trag atunci o linie sub text, cu aceleași etichete, iar același buton te întoarce la evidențiere.

Etichetele le poți schimba. Clic dreapta pe o culoare din bara PDF-ului, apoi **Schimbă eticheta…**, sau **Settings → Texere → Referințe → Note și citări → Etichetele culorilor**. Scrii eticheta nouă, de exemplu `#contra` în loc de `#disagree`, și vezi câte evidențieri din note se schimbă înainte să confirmi. Culoarea își păstrează rolul, așa că Insights, harta dezbaterii și Distilează o recunosc și cu noul nume.

Dacă vrei doar să citești, **pointerul** din bara PDF-ului (sau tasta **H**) îți permite să selectezi textul ca să urmărești rândul, fără ca acesta să fie copiat în notă. Ca să ștergi o evidențiere din PDF, dai clic pe ea și o ștergi din fereastra care apare, chiar dacă ai o culoare aleasă.

## 4. Hărțile disciplinelor

Texere vine cu hărți ale disciplinelor, cu câte o notă pentru fiecare ramură, teorie, concept, curent, perioadă și autor. Sunt patru: **filosofia**, **teologia**, **arta** și **antropologia**, fiecare pornind de la nota cu numele ei în engleză (*Philosophy*, *Theology*, *Art*, *Anthropology*). Notele au nume în engleză și în română, așa că dacă scrii `[[Etică` primești *Ethics*, iar `[[Hristologie` îți dă *Christology*.

La configurare alegi hărțile de care ai nevoie: una, mai multe sau niciuna. Dacă ai configurat Texere înainte să apară o hartă nouă, pagina de pornire ți-o propune pe un singur rând (**Hărți noi: …**, cu **Vezi** și **Nu acum**, iar **Vezi** îți arată ce conține fiecare hartă, cu **Adaugă harta**), iar Texere nu o adaugă singur.

Fiecare hartă acoperă domeniul în general, după enciclopediile lui: teologia după St Andrews Encyclopaedia of Theology, pentru toate tradițiile creștine, arta după glosarul Tate și cronologia Muzeului Metropolitan, cu tradițiile non-europene, iar antropologia după Open Encyclopedia of Anthropology, cu toate ramurile ei. Disciplinele predate la Universitatea din București (și la Cluj) sunt toate în hărți, cu numele lor în română. La autori sunt doar figurile importante ale fiecărui domeniu. Notele pe care le au mai multe hărți, de exemplu *Thomas Aquinas*, există o singură dată și aparțin tuturor.

![](docs/img/harta.png)

Cum funcționează: fiecare referință și fiecare notă primește câteva proprietăți (*discipline*, *branch*, concepte, autori) care trimit spre notele din hartă. O lectură marcată cu *branch: Epistemology* apare pe pagina Epistemologiei, alături de celelalte lecturi din aceeași ramură.

În graficul Obsidian, pe care îl deschizi cu **Ctrl/Cmd + G**, fiecare punct este o notă, iar liniile sunt legăturile dintre ele. Ramurile, subdomeniile, conceptele, teoriile, curentele, perioadele și autorii au fiecare culoarea lor, în fiecare hartă. Culorile vin odată cu Texere, iar într-un seif mai vechi pagina de pornire ți le propune cu butonul **Adaugă**.

![](docs/img/graf.png)

**Avantaje**: lecturile nu mai sunt ordonate doar pe foldere sau pe cursuri, ci și după ramuri și concepte. Când deschizi un concept, vezi tot ce ai citit și ai scris despre el. Harta poate fi adaptată și pentru alte discipline.

## 5. Citarea și bibliografia

Citările se adaugă direct în text, din referințele tale sau din Zotero, iar bibliografia se generează singură la finalul notei.

Cum funcționează:
1. Scrii `@` într-o notă, urmat de un cuvânt din numele autorului sau din titlu.
2. Apar referințele tale și, dacă Zotero este deschis, și cele din Zotero, marcate cu eticheta **Zotero**.

   ![Citezi o referință cu @](docs/clips/cite.gif)

3. Alegi referința. Pentru una din Zotero poți alege între **Doar referința**, care aduce doar metadatele, și **Referința și PDF-ul**, care aduce și adnotările din Zotero.

   ![Citezi o referință din Zotero](docs/clips/cite-zotero.gif)

4. Adaugi pagina, de exemplu `[@descartes_meditations_2022, p. 29]`.

În notă, citarea apare formatată, de pildă *(Descartes, 1641/2022, p. 29)*. Bibliografia se actualizează pe măsură ce scrii, așa că fiecare referință citată apare imediat în ea, iar una pe care nu o mai citezi dispare.

Ca să schimbi o citare, dai clic pe ea și alegi **Editează citarea**. Poți pune altă referință sau pagina, iar bibliografia se schimbă odată cu ea.

![Schimbi referința unei citări și adaugi pagina](docs/clips/fix-citation.gif)

Stilul citărilor se schimbă din bara de jos. Dai clic pe **APA** și alegi alt stil (Chicago, MLA, Harvard, IEEE) sau **Adaugă un stil de citare…**, dintre peste 10.000 disponibile. Citările din text și bibliografia se refac pe loc, iar exportul folosește același stil.

![Treci stilul citărilor de la APA la Chicago](docs/clips/style.gif)

**Avantaje**: funcționează asemănător pluginului Zotero din Word, dar în același loc cu notițele și PDF-urile. Un clic pe o citare te duce la referință sau la pagina din PDF.

## 6. Modul Editare

Când ai o ciornă, modul Editare te ajută s-o lucrezi fără să pierzi nimic. Încerci variante ale unui cuvânt, ale unei propoziții sau ale unui paragraf direct în notă, iar nimic nu e definitiv până nu alegi tu.

![Încerci o variantă a unei propoziții, estompezi un pasaj și muți unul în Tăieturi](docs/clips/edit-mode.gif)

Cum funcționează:
1. Îl pornești cu ✎ din partea de sus a notei sau cu clic dreapta pe notă, **Texere** și **Modul Editare**. Pe o ciornă (`status: draft` sau `type: essay`), ✎ apare cu numele lui, în culoarea temei.
2. Selectezi un cuvânt, o propoziție sau un paragraf și alegi **Variante**. Scrii o variantă, apeși **Enter** și dai clic pe oricare variantă ca s-o vezi în pagină. **Păstrează ce se vede** o păstrează pe cea aleasă, iar originalul rămâne în listă până atunci.
3. **Estompează** face un pasaj mai șters, ca să citești pagina fără el, iar un clic îl aduce înapoi. **Mută în Tăieturi** îl scoate din text și îl păstrează în **Tăieturi**, de unde îl poți aduce înapoi oricând.
4. Butonul **Texere** marchează propozițiile lungi, ezitările sau afirmațiile prea tari, după ghidurile de scris, fără AI.
5. Apeși **Gata** când ai terminat.

**De ce te ajută**: de obicei, a rescrie înseamnă a șterge, iar o propoziție bună se pierde pe drum. Aici originalul rămâne lângă fiecare variantă, restul paginii se estompează ca să vezi doar ce rescrii, iar ce tai se păstrează pentru nota asta.

## 7. Exportul

Orice notă se poate exporta în PDF, Word sau Markdown, cu citările și bibliografia în stilul ales.

Cum funcționează: apeși **Export** în bara de jos, alegi **PDF**, **Word** sau **Markdown**, verifici previzualizarea și apeși **Exportă**.

![Deschizi exportul și verifici previzualizarea](docs/clips/export.gif)

![Treci între PDF, Word și Markdown, apoi exporți](docs/clips/export-formats.gif)
Aspectul paginii vine din șablon, care poate fi unul general sau cel al Facultății de Filosofie, după ghidul de redactare pentru licență și disertație. Cuprinsul și numerele paginilor se adaugă automat, iar fișierul Word poate fi trimis mai departe pentru corecturi, ca orice alt document.

Tot în fereastra exportului poți schimba stilul citărilor sau poți adăuga un cuprins, iar previzualizarea se schimbă pe loc.

![Schimbi stilul citărilor și adaugi un cuprins la export](docs/clips/export-style.gif)

## 8. Insights

Insights citește notele din seif și îți arată cum se leagă ideile tale. Analiza se face local, pe calculatorul tău, prin reguli de programare și fără modele de inteligență artificială. Are patru file: **Idei**, **Lectura**, **Proiecte** și **Scrisul**.

Pentru cercetare, partea cea mai utilă este **Harta dezbaterii**. Alegi un concept, de exemplu *Happiness*, și vezi pe o singură pagină toate pasajele pe care le-ai subliniat despre el în toate lecturile. Fiecare pasaj are citarea, pagina și notița ta, iar pasajele sunt grupate după autorul sau capitolul din care provin.

Cum funcționează:
1. Deschizi harta din **Ideile tale**, pe pagina de pornire sau în prima filă din Insights, din panoul conceptului de la finalul notei lui, cu clic dreapta pe un link spre concept sau cu **Ctrl/Cmd + P** și **Texere: Harta dezbaterii**. Din (+) pe pagina de pornire, **Începe o dezbatere** te duce la ideile tale.
2. Filtrezi după etichete (#disagree, #claim…) și după surse, iar cu **+ Adaugă** pui pe aceeași hartă oricâte concepte, autori, teorii sau discipline. Alegi apoi ce pasaje vezi: despre **Oricare** dintre ele, unde se întâlnesc **Cel puțin două** sau doar cele despre **Toate**. O hartă compusă așa rămâne în fila ei.
3. Apeși **Începe o notă din cele…**, iar Texere creează schița unui text nou cu pasajele alese, grupate pe tipuri, cu citările deja puse și cu un rând pentru răspunsul tău sub fiecare. Schița se deschide în **modul Editare**, cu **Însoțitorul scrisului** alături, care îți arată pentru fiecare paragraf pasajele din lecturi și harta conceptelor lui.

![Filtrezi harta dezbaterii și pornești o notă din pasaje](docs/clips/debate-map.gif)
Pe lângă harta dezbaterii, Insights te mai ajută în trei feluri:
- **Leagă menționările**: Insights găsește cuvintele care sunt titlul sau aliasul unei note, dar n-au link, de exemplu *„acțiunii”* pentru conceptul *Action*. Sus în Insights, lângă **Caută acum**, butonul evidențiat **Leagă menționările (N)** (sau **De pus în ordine (N)**, când nu sunt menționări fără link, dar e altceva de pus în ordine) deschide fereastra **Linkuri și aliasuri**, cu patru file: **Menționări fără link**, **Nume fără notă**, **Aliasuri** și **Dubluri**. Fiecare concept e un rând strâns, care se deschide cu propozițiile în care apare fără link. Conceptele cu cele mai multe menționări sunt sus, iar **Bifează tot** le bifează pe toate deodată. Bifezi ce vrei și apeși jos **Leagă N note**: doar prima menționare din fiecare notă devine link, iar cuvintele tale rămân cum le-ai scris. **Caută acum** doar recitește seiful și nu pune niciun link. Aceeași fereastră se deschide din **De pus în ordine** pe pagina de pornire și cu **Texere: Revizuiește menționările fără link**. Pentru un nume fără notă, **Unde apare** îți arată propozițiile în care apare, iar un nume apropiat de un autor pe care îl ai (*Granding* și *Temple Grandin*) e semnalat ca o posibilă greșeală de scriere.
- **Panoul conceptului**: la finalul notei unui concept apar definițiile lui din referințele tale, notele în care îl folosești și conceptele alături de care apare în aceleași paragrafe. Partea **De pus în ordine** îți arată menționările acelui concept fără link (**Leagă** sau **Leagă-le pe toate (N)**), aliasurile pe care le-ai putea adăuga și notele care par același concept.
- **Tipare**: în fila **Idei**, **Tipare ascunse** îți arată conceptele care apar împreună fără să fie legate (**Pe aceeași hartă** le deschide împreună), iar **De recitit** îți aduce înapoi notele neatinse de peste două luni care au concepte comune cu ce scrii acum. În fila **Lectura**, **Subiecte** îți arată ce citești fără să scrii, ce crește și ce se stinge.

![Panoul conceptului: legi o mențiune și citești definițiile](docs/clips/concept.gif)
**Avantaje**: într-un folder cu documente Word, legătura dintre un text citit acum doi ani și ideea de azi depinde de memorie. În Texere, pasajele subliniate despre același concept se adună singure din toate lecturile, iar un articol nou poate porni direct de la ele.

## Mai multe detalii

- **Configurarea**: alegi limba și apeși **Înainte** până la final. Texere pregătește folderele, bibliografia și stilurile de citare, hărțile disciplinelor pe care le alegi, șabloanele și ghidurile de scris. Pentru PDF++, pluginul pentru adnotări, Texere îți deschide pagina lui din Obsidian: apeși **Install**, apoi **Enable**, iar Texere îi pune singur setările. O poți rula oricând din nou, din **Settings → Texere → General**.
- **Cataloagele**: dacă un catalog îți spune că ai atins limita pe zi, adaugi o cheie gratuită în **Settings → Texere → Referințe → Cataloage**. Un PDF pe care îl ai deja devine referință și cu **Ctrl/Cmd + P** și **Texere: Adaugă acest PDF ca referință**, iar o notă importată dintr-un document își primește referința cu clic dreapta, **Texere** și **Adaugă ca referință**.
- **Anulează ștergerea**: când ștergi o notă, un fișier sau un folder, 10 secunde apare în dreapta sus **Anulează**, care îl pune la loc. Opțiunea o oprești din **Settings → Texere → General → Anulează ștergerea**.
- **Sugestiile de linkuri**: când scrii `[[`, sugestiile Obsidian arată doar numele fiecărei note, fără folderul ei.
- **Zotero**: o referință care e deja în seif primește doar ce îi lipsește, așa că nimic nu se dublează, iar Better BibTeX nu este necesar. Cu o cheie Zotero, adăugată în **Settings → Texere → Referințe → Zotero**, importul merge și cu Zotero închis. Tot acolo pornești butonul Zotero din browser.
- **Unde intră evidențierile**: prima dată când evidențiezi într-un PDF, Texere te întreabă în ce notă intră pasajele: nota de lectură sau altă notă la care e atașat PDF-ul, cum ar fi o notă de seminar sau un eseu. Poți alege și **Nicăieri**, iar atunci evidențierile rămân doar în PDF. Texere salvează fiecare pasaj în nota aceea în fundal, fără s-o deschidă, iar dacă nota e deschisă, vezi pasajul apărând în ea. Alegerea o schimbi din bara de jos a PDF-ului, unde **Adnotări →** arată nota de acum, sau cu clic dreapta pe PDF, **Texere** și **Unde intră adnotările noi…**. Evidențierile lăsate în PDF le adaugi mai târziu în oricare dintre notele lui, din aceeași bară, cu **Importă adnotările într-o notă…**, sau din notă, cu clic dreapta, **Texere** și **Importă adnotările din PDF**.
- **Adnotările**: o evidențiere o ștergi fie din notă, fie din PDF, iar ea dispare din ambele locuri. Adnotările făcute în altă aplicație, cum ar fi Zotero, Preview sau Acrobat, intră și ele în notă, iar pe cele făcute mai târziu le aduci cu clic dreapta pe notă, **Texere** și **Importă adnotările din PDF**.
- **Scurtăturile**: le găsești pe toate în Ajutor, la **1.4 Scurtături**.
- **Culorile din grafic**: dacă lipsesc, le adaugi cu **Ctrl/Cmd + P** și **Texere: Culori în grafic pentru harta disciplinei**.
- **Citările**, pe scurt:

  | Scrii | Primești (APA) |
  | --- | --- |
  | `[@descartes_meditations_2022, p. 29]` | (Descartes, 1641/2022, p. 29) |
  | `[@descartes_meditations_2022; @mill_utilitarianism_2022]` | (Descartes, 1641/2022; Mill, 1863/2022) |
  | `@descartes_meditations_2022 [p. 29]` | Descartes (1641/2022, p. 29) |

- **Exportul**: un șablon al tău îl faci în **Settings → Texere → Export**, iar folderul în care ajung fișierele îl alegi în **Settings → Texere → General → Foldere**. Cuprinsul îl pui unde vrei cu clic dreapta în notă, **Texere** și **Pune cuprinsul aici**.
- **Scrisul**: în fila **Scrisul** din Insights vezi cât scrii și cum scrii. Numărul mare e doar ce tastezi tu, iar ce lipești, pasajele din evidențieri, ce generează AI-ul sau alte unelte și ce ștergi se numără separat, pentru 1Z, 1S, 1L, 3L, 6L, 1A sau Tot. **Verifică ciorna**, din **Însoțitorul scrisului** (clic dreapta pe notă și **Texere**), îți arată ce face fiecare paragraf și ce mai lipsește, după ghidurile de scris din Texere.

## Actualizări și ajutor

Texere caută singur versiunile noi și ți le arată pe pagina de pornire, de unde le instalezi cu **Actualizează**. În Obsidian, butonul **?** de pe pagina de pornire deschide ghidul și întrebările frecvente. Pentru o problemă sau o idee: **Trimite-ți feedback-ul**, din (+) pe pagina de pornire, din **Settings → Texere → Despre** sau din lista de comenzi (mesajul tău și, doar dacă vrei, numele și emailul; se trimite cu versiunile Texere, Obsidian și ale sistemului, nimic din notele tale), sau scrie la [hi@georgemihai.com](mailto:hi@georgemihai.com). Toate versiunile: [CHANGELOG](CHANGELOG.ro.md).

## Licență și autor

Texere e făcut de [George Mihai](https://www.georgemihai.com/?utm_source=texere&utm_medium=texere_github&utm_campaign=texere&utm_content=readme_plugin_ro) ([hi@georgemihai.com](mailto:hi@georgemihai.com)). De la 0.5.45, Texere are un acord de licență (EULA), cu toate drepturile rezervate, pe care îl accepți în primul pas al configurării: poți instala și folosi Texere, dar nu-l poți copia, modifica sau redistribui (vezi [LICENSE.ro](LICENSE.ro), în engleză [LICENSE](LICENSE)). Până îl accepți, Texere nu schimbă nimic în seif. Dacă îl refuzi, Texere se oprește, iar notele, referințele, bibliografia, PDF-urile și setările rămân exact cum sunt. Îl poți accepta mai târziu, pornind Texere din nou din **Settings → Community plugins**. Versiunile până la 0.5.44 rămân sub MIT. Ghidurile și hărțile disciplinelor rămân sub CC BY 4.0, iar bibliotecile incluse rămân sub licențele lor, cu textele întregi în [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.txt) și în **Settings → Texere → Despre → Licențe**. Texere nu trimite nimic din notele tale, iar autorului nu-i ajunge nimic decât dacă îi trimiți tu feedback. Ce conectează Texere la internet (inclusiv formularul Google prin care pleacă feedback-ul) și ce citește de pe calculatorul tău e descris, în engleză, în [README](README.md#privacy).
