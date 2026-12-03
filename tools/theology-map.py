#!/usr/bin/env python3
# Builds assets/theology.json, the map of (Christian) theology, in the same format as assets/philosophy.json.
# Structure: the four classical departments of theology (biblical/exegetical, historical, systematic, practical), the
# disciplines taught in the Romanian Faculties of Orthodox Theology (Bucharest, Cluj), the loci of systematic theology,
# and the standard periods, traditions, doctrinal controversies and authors. Every note links to Encyclopaedia Britannica.
# Run: python3 tools/theology-map.py
import json, re, urllib.parse, os

DATE = "2026-12-03"
ROOT = "Theology"
FOLDER = {"branch": "Branches", "subfield": "Subfields", "period": "Periods", "movements": "Movements", "theories": "Theories", "concepts": "Concepts", "authors": "Authors"}
ORDER = ["branch", "subfield", "period", "movements", "theories", "concepts", "authors"]
E = {}   # name -> {cat, aliases, desc, rel{field: [names]}, extra}

def add(cat, name, aliases=(), desc="", extra="", **rel):
    assert name not in E, name
    E[name] = {"cat": cat, "aliases": list(aliases), "desc": desc, "extra": extra, "rel": {k: list(v) for k, v in rel.items()}}

B, S, P, M, T, C, A = (lambda *a, **k: add("branch", *a, **k)), (lambda *a, **k: add("subfield", *a, **k)), (lambda *a, **k: add("period", *a, **k)), \
    (lambda *a, **k: add("movements", *a, **k)), (lambda *a, **k: add("theories", *a, **k)), (lambda *a, **k: add("concepts", *a, **k)), (lambda *a, **k: add("authors", *a, **k))

# ——— branches: the four departments ———
B("Biblical Theology", ["Exegetical Theology", "Biblical Studies", "Teologie biblică", "Studii biblice"],
  "The study of [[Holy Scripture]]: its languages, texts, history and interpretation; in the classical fourfold division of theology, exegetical theology.",
  "**Key questions**\n- What does a text say and mean in its own context?\n- How are the Old and the New Testament related?\n- How should Scripture be read in the Church today?")
B("Historical Theology", ["Teologie istorică"],
  "The study of the history of the Church and of Christian doctrine: the [[Church Fathers]], the [[Ecumenical Councils|councils]], the controversies and the traditions they produced.",
  "**Key questions**\n- How did Christian doctrine develop?\n- What did the councils decide, and why?\n- How and why did the churches divide?")
B("Systematic Theology", ["Dogmatics", "Teologie sistematică"],
  "The ordered exposition of Christian belief, topic by topic (God, Christ, the Holy Spirit, salvation, the [[Church]], the last things), together with moral theology and apologetics.",
  "**Key questions**\n- Who is God, and who is Christ?\n- What is salvation, and how do humans share in it?\n- How should a Christian live?")
B("Practical Theology", ["Teologie practică"],
  "Theology in the life and ministry of the [[Church]]: worship, preaching, teaching, pastoral care, mission and church order.",
  "**Key questions**\n- How should the Church worship, preach and teach?\n- How is the faith handed on?\n- How should the Church care for people?")

# ——— subfields: the disciplines ———
BT, HT, ST, PT = ["Biblical Theology"], ["Historical Theology"], ["Systematic Theology"], ["Practical Theology"]
S("Old Testament Studies", ["Studiul Vechiului Testament", "Hebrew Bible Studies"], "The books of the Old Testament (the Hebrew Bible and, in the Orthodox and Catholic [[Canon of Scripture|canons]], the deuterocanonical books): their languages, history, literary forms and theology.", branch=BT)
S("New Testament Studies", ["Studiul Noului Testament"], "The 27 books of the New Testament (the [[Gospel|Gospels]], Acts, the Epistles and Revelation): their Greek text, setting and theology.", branch=BT)
S("Biblical Hermeneutics", ["Ermineutică biblică", "Hermeneutică biblică"], "The principles of interpreting Scripture, from the allegorical reading of the [[Alexandrian School]] and the literal-historical reading of the [[Antiochene School]] to the [[Historical-Critical Method|historical-critical method]].", branch=BT)
S("Biblical Exegesis", ["Exegeză biblică"], "The detailed interpretation of particular biblical texts, in their language and context.", branch=BT)
S("Biblical Languages", ["Limbi biblice", "Ebraică biblică", "Greacă biblică"], "Biblical Hebrew and Aramaic (the Old Testament) and Koine Greek (the New Testament and the [[Septuagint]]), studied in order to read the texts in the original.", branch=BT)
S("Church History", ["Istoria Bisericească Universală", "Istorie bisericească"], "The history of the Christian [[Church]] from the [[Apostolic Age]] to the present: its spread, institutions, councils and divisions.", branch=HT)
S("History of the Romanian Orthodox Church", ["Istoria Bisericii Ortodoxe Române", "Istoria BOR"], "The history of Christianity on the territory of present-day Romania, from the early Christian communities of Scythia Minor (today's Dobruja) to the Romanian Orthodox Church today.", branch=HT)
S("Patrology", ["Patrologie", "Patristică", "Patristic Studies"], "The study of the [[Church Fathers]]: their lives, writings and teaching, from the Apostolic Fathers to (in the East) [[John of Damascus]].", branch=HT)
S("History of Dogma", ["Istoria dogmelor", "History of Doctrine"], "How the doctrines of the Church were formulated and defined over time, especially at the [[Ecumenical Councils]].", branch=HT)
S("Byzantine Studies", ["Bizantinologie"], "The history, culture, art and theology of the Byzantine Empire (330–1453) and of its legacy in the Orthodox world.", branch=HT)
S("History and Philosophy of Religions", ["Istoria și filosofia religiilor", "Istoria religiilor", "History of Religions"], "The historical and comparative study of the world's religions, and philosophical reflection on religion.", branch=HT)
S("Dogmatic Theology", ["Teologie dogmatică", "Dogmatică"], "The systematic exposition of the [[Dogma|dogmas]] of the Church, the truths of faith defined by the councils and handed down in [[Holy Tradition]].", branch=ST)
S("Theology Proper", ["Doctrine of God", "Doctrina despre Dumnezeu"], "The doctrine of [[God]]: his existence, attributes and relation to the world.", branch=ST, subfield=["Dogmatic Theology"])
S("Trinitarian Theology", ["Triadology", "Triadologie", "Teologie trinitară"], "The doctrine of the [[Holy Trinity]]: one God in three persons, Father, Son and Holy Spirit.", branch=ST, subfield=["Dogmatic Theology"])
S("Christology", ["Hristologie"], "The doctrine of the person and work of Jesus Christ, true God and true man, as defined by the councils of Nicaea (325) and Chalcedon (451).", branch=ST, subfield=["Dogmatic Theology"])
S("Pneumatology", ["Pnevmatologie"], "The doctrine of the Holy Spirit: his divinity, his procession from the Father and his work in creation, the Church and the believer.", branch=ST, subfield=["Dogmatic Theology"])
S("Soteriology", ["Soteriologie", "Doctrine of Salvation"], "The doctrine of salvation: what it is, how Christ accomplishes it and how humans share in it ([[Grace|grace]], [[Faith|faith]], [[Theosis|deification]]).", branch=ST, subfield=["Dogmatic Theology"])
S("Ecclesiology", ["Eclesiologie"], "The doctrine of the [[Church]]: its nature, its marks (one, holy, catholic and apostolic), structure and ministry.", branch=ST, subfield=["Dogmatic Theology"])
S("Eschatology", ["Eshatologie"], "The doctrine of the last things: death, the [[Second Coming]], the [[Resurrection|resurrection]], the [[Last Judgment]] and the [[Kingdom of God]].", branch=ST, subfield=["Dogmatic Theology"])
S("Theological Anthropology", ["Antropologie teologică", "Antropologie creștină", "Christian Anthropology"], "The doctrine of the human being, created in the [[Image of God|image and likeness of God]], fallen, and called to communion with God.", branch=ST, subfield=["Dogmatic Theology"])
S("Hamartiology", ["Hamartiologie", "Doctrine of Sin"], "The doctrine of [[Sin|sin]]: its nature, origin and consequences, including [[Original Sin|original sin]].", branch=ST, subfield=["Dogmatic Theology"])
S("Angelology", ["Angelologie"], "The doctrine of angels, and of the fallen angels (demonology).", branch=ST, subfield=["Dogmatic Theology"])
S("Mariology", ["Mariologie"], "The doctrine of Mary, the mother of Jesus, honoured as [[Theotokos]] (Mother of God).", branch=ST, subfield=["Dogmatic Theology"])
S("Sacramental Theology", ["Teologia Sfintelor Taine", "Sacramentology"], "The doctrine of the [[Sacrament|sacraments]] (in Orthodox usage, the holy Mysteries), such as [[Baptism]] and the [[Eucharist]].", branch=ST, subfield=["Dogmatic Theology"])
S("Doctrine of Creation", ["Protology", "Protologie", "Doctrina despre creație"], "The doctrine that God created the world [[Creation ex nihilo|out of nothing]] and sustains it by his [[Providence|providence]].", branch=ST, subfield=["Dogmatic Theology"])
S("Bibliology", ["Doctrine of Scripture", "Bibliologie"], "The doctrine of Scripture: its [[Divine Revelation|revelation]], inspiration and authority, and its relation to [[Holy Tradition|Tradition]].", branch=ST, subfield=["Dogmatic Theology"])
S("Moral Theology", ["Christian Ethics", "Teologie morală", "Morală creștină"], "Christian life and conduct in the light of faith: [[Love|love]], the commandments and the virtues, [[Sin|sin]] and [[Repentance|repentance]].", branch=ST)
S("Fundamental Theology", ["Apologetics", "Teologie fundamentală", "Apologetică"], "The foundations of theology: [[Divine Revelation|revelation]], [[Faith|faith]] and its credibility, and the defence of the faith against objections.", branch=ST)
S("Ascetic and Mystical Theology", ["Spirituality", "Spiritualitate ortodoxă", "Ascetica și Mistica", "Ascetică și mistică"], "The spiritual life: the struggle against the [[Passions|passions]] (ascetics) and union with God in [[Prayer|prayer]] (mystics).", branch=ST)
S("Ecumenical Theology", ["Ecumenism", "Teologie ecumenică"], "The relations between the Christian churches and the search for their unity (see [[Ecumenical Movement]]).", branch=ST)
S("Pastoral Theology", ["Teologie pastorală", "Pastorală"], "The theology of pastoral ministry: the priest's care for the community, confession, counselling and spiritual guidance.", branch=PT)
S("Liturgical Theology", ["Liturgics", "Liturgică", "Teologie liturgică"], "Christian worship, its history, forms and meaning, from the [[Divine Liturgy]] to the daily services and the liturgical year.", branch=PT)
S("Homiletics", ["Omiletică"], "The theory and practice of preaching.", branch=PT)
S("Catechetics", ["Catehetică"], "Teaching the faith to children, to adults and to those preparing for [[Baptism|baptism]].", branch=PT)
S("Missiology", ["Misiologie"], "The study of the Church's [[Mission|mission]]: how the [[Gospel]] is proclaimed and takes root among peoples and cultures.", branch=PT)
S("Canon Law", ["Drept canonic", "Drept bisericesc", "Teologie canonică"], "The canons (rules) of the councils and the Church Fathers, and the law by which the Church is organised and governed.", branch=PT)
S("Church Music", ["Muzică bisericească", "Muzică psaltică", "Liturgical Chant"], "Liturgical chant and its theory; in the Orthodox Church, especially Byzantine (psaltic) chant.", branch=PT)
S("Sacred Art", ["Artă sacră", "Iconografie", "Christian Art"], "Art in the service of worship, especially the painting of [[Icon|icons]] and church architecture.", branch=PT)

# ——— periods ———
P("Apostolic Age", ["Epoca apostolică", "Apostolic Period"],
  "The age of the apostles (c. 30–100), from Pentecost to the death of the last apostles: the time of the New Testament writings.",
  "## Key works\n- The books of the New Testament (c. 50–100)")
P("Patristic Period", ["Epoca patristică", "Patristic Era", "Age of the Church Fathers"],
  "The age of the [[Church Fathers]] (c. 100–750), from the Apostolic Fathers to [[John of Damascus]]: the time of the seven [[Ecumenical Councils]].",
  "## Sub-periods\n- **Ante-Nicene** (to 325): the Apostolic Fathers, the apologists, the first theologians (Irenaeus, Origen, Tertullian).\n- **Nicene and post-Nicene** (325–451): the Trinitarian and Christological controversies, the [[Cappadocian Fathers]], Augustine.\n- **Late patristic** (after 451): Maximus the Confessor, the defence of icons, John of Damascus.\n\n"
  "## Key works\n- [[Irenaeus of Lyon|Irenaeus]], *Against Heresies* (c. 180)\n- [[Athanasius of Alexandria|Athanasius]], *On the Incarnation* (4th century)\n- [[Augustine of Hippo|Augustine]], *Confessions* (397–400) and *The City of God* (413–426)\n- [[John of Damascus|John of Damascus]], *An Exact Exposition of the Orthodox Faith* (8th century)")
P("Medieval Theology", ["Teologia medievală", "Middle Ages", "Ev Mediu", "Byzantine Theology"],
  "Theology from c. 750 to c. 1500: Byzantine theology in the East and [[Scholasticism]] in the West, divided after the [[Great Schism]] (1054).",
  "## Key works\n- [[Anselm of Canterbury|Anselm]], *Why God Became Man* (*Cur Deus Homo*, 1098)\n- [[Peter Lombard|Peter Lombard]], *Sentences* (c. 1150)\n- [[Thomas Aquinas|Thomas Aquinas]], *Summa Theologiae* (1265–1274)\n- [[Gregory Palamas|Gregory Palamas]], *Triads in Defence of the Holy Hesychasts* (c. 1338–1341)\n- [[Nicholas Cabasilas|Nicholas Cabasilas]], *The Life in Christ* (14th century)")
P("Reformation Era", ["Reforma", "Epoca Reformei", "Reformation and Counter-Reformation"],
  "The 16th and early 17th centuries (c. 1517–1648): the Protestant Reformation, the Catholic response at the Council of Trent (1545–1563), and the Orthodox confessions of faith.",
  "## Key works\n- [[Martin Luther|Martin Luther]], *Ninety-five Theses* (1517)\n- The Augsburg Confession (1530)\n- [[John Calvin|John Calvin]], *Institutes of the Christian Religion* (1536; final edition 1559)\n- The decrees of the Council of Trent (1545–1563)\n- [[Peter Mogila|Peter Mogila]], *The Orthodox Confession* (approved at the Synod of Iași, 1642)")
P("Modern Theology", ["Teologia modernă"],
  "Theology from c. 1650 to the First World War: [[Pietism]], the Enlightenment critique of religion, [[Liberal Theology|liberal theology]] and the [[Historical-Critical Method|historical-critical]] study of the Bible in the West, and the [[Philokalic Revival|philokalic revival]] in the Orthodox world.",
  "## Key works\n- [[Nicodemus the Hagiorite|Nicodemus the Hagiorite]] and Macarius of Corinth, *Philokalia* (Venice, 1782)\n- [[Friedrich Schleiermacher|Friedrich Schleiermacher]], *The Christian Faith* (1821–1822)\n- [[John Henry Newman|John Henry Newman]], *An Essay on the Development of Christian Doctrine* (1845)\n- [[Adolf von Harnack|Adolf von Harnack]], *What Is Christianity?* (1900)")
P("Contemporary Theology", ["Teologia contemporană"],
  "Theology since the First World War: [[Neo-Orthodoxy|neo-orthodoxy]], the [[Neo-Patristic Synthesis|neo-patristic synthesis]], [[Ressourcement]] and the Second Vatican Council (1962–1965), the [[Ecumenical Movement|ecumenical movement]], and [[Liberation Theology|liberation theology]].",
  "## Key works\n- [[Karl Barth|Karl Barth]], *The Epistle to the Romans* (1919; 2nd edition 1922) and *Church Dogmatics* (1932–1967)\n- [[Vladimir Lossky|Vladimir Lossky]], *The Mystical Theology of the Eastern Church* (1944)\n- [[Gustavo Gutiérrez|Gustavo Gutiérrez]], *A Theology of Liberation* (1971)\n- [[Dumitru Stăniloae|Dumitru Stăniloae]], *Teologia dogmatică ortodoxă* (1978)")
AP, PP, MT, RE, MO, CT = ["Apostolic Age"], ["Patristic Period"], ["Medieval Theology"], ["Reformation Era"], ["Modern Theology"], ["Contemporary Theology"]

# ——— movements: traditions and schools ———
M("Eastern Orthodoxy", ["Ortodoxie", "Orthodox Church", "Biserica Ortodoxă"], "The communion of self-governing Orthodox churches (among them the Romanian Orthodox Church) that keep the faith of the seven [[Ecumenical Councils]] and the tradition of the [[Church Fathers]].", period=MT + RE + MO + CT)
M("Roman Catholicism", ["Catolicism", "Catholic Church", "Biserica Romano-Catolică"], "The Church in communion with the Bishop of Rome (the Pope), the largest Christian church.", period=MT + RE + MO + CT)
M("Oriental Orthodoxy", ["Biserici ortodoxe orientale", "Biserici necalcedoniene", "Non-Chalcedonian Churches"], "The Coptic, Syriac, Armenian, Ethiopian, Eritrean and Malankara churches, which did not accept the Council of Chalcedon (451).", period=PP + CT, theories=["Monophysitism"])
M("Protestantism", ["Protestantism"], "The churches that came out of the 16th-century [[Reformation Era|Reformation]], marked by [[Sola Scriptura|Scripture alone]] and [[Justification by Faith|justification by faith]].", period=RE + MO + CT)
M("Lutheranism", ["Luteranism"], "The Protestant tradition that follows [[Martin Luther]], set out in the Augsburg Confession (1530) and the Book of Concord (1580).", period=RE, movements=["Protestantism"])
M("Reformed Theology", ["Calvinism", "Teologie reformată"], "The Protestant tradition of [[Huldrych Zwingli|Zwingli]] and [[John Calvin|Calvin]], which stresses the sovereignty of God and [[Predestination|predestination]].", period=RE, movements=["Protestantism"])
M("Anglicanism", ["Anglicanism", "Church of England"], "The tradition of the Church of England and of the Anglican Communion, which keeps the historic episcopate together with the teaching of the Reformation.", period=RE + MO, movements=["Protestantism"])
M("Anabaptism", ["Anabaptism", "Radical Reformation"], "The radical wing of the Reformation, which baptised only believers who professed their faith; its heirs include the Mennonites and the Amish.", period=RE, movements=["Protestantism"])
M("Methodism", ["Metodism"], "The movement begun by [[John Wesley]] in 18th-century England, which stresses personal conversion and holiness of life.", period=MO, movements=["Protestantism"])
M("Pentecostalism", ["Penticostalism"], "The 20th-century movement, begun in the United States in the early 1900s, that stresses the gifts of the Holy Spirit.", period=CT, movements=["Protestantism"])
M("Alexandrian School", ["Școala alexandrină"], "The theological tradition of Alexandria, known for the allegorical interpretation of Scripture and for stressing the divinity and unity of Christ.", period=PP, subfield=["Biblical Hermeneutics", "Christology"])
M("Antiochene School", ["Școala antiohiană"], "The theological tradition of Antioch, known for the literal-historical interpretation of Scripture and for stressing the full humanity of Christ.", period=PP, subfield=["Biblical Hermeneutics", "Christology"])
M("Cappadocian Fathers", ["Părinții capadocieni"], "Basil the Great, Gregory of Nazianzus and Gregory of Nyssa, who in the 4th century gave the classic form of the doctrine of the [[Holy Trinity|Trinity]]: one essence, three persons ([[Hypostasis|hypostases]]).", period=PP, subfield=["Trinitarian Theology"])
M("Desert Fathers", ["Părinții pustiei", "Părinții deșertului"], "The early Christian hermits and monks of the Egyptian desert (from the 3rd and 4th centuries), such as [[Anthony the Great]], whose sayings shaped [[Monasticism|monasticism]].", period=PP, subfield=["Ascetic and Mystical Theology"])
M("Monasticism", ["Monahism"], "The life of monks and nuns given to prayer, [[Asceticism|asceticism]] and obedience, alone or in community.", period=PP + MT + MO + CT, subfield=["Ascetic and Mystical Theology"])
M("Hesychasm", ["Isihasm", "Palamism"], "The Orthodox tradition of inner stillness (hesychia) and unceasing prayer of the heart (the [[Jesus Prayer]]), defended by [[Gregory Palamas]] in the 14th century.", period=MT + MO + CT, subfield=["Ascetic and Mystical Theology"])
M("Scholasticism", ["Scolastică"], "The method of the Western medieval schools and universities, which used logical analysis and disputation to set out and reconcile Christian doctrine.", period=MT, subfield=["Dogmatic Theology"])
M("Thomism", ["Tomism"], "The theology and philosophy of [[Thomas Aquinas]] and his followers.", period=MT + MO + CT, movements=["Scholasticism", "Roman Catholicism"])
M("Pietism", ["Pietism"], "A 17th- and 18th-century Lutheran movement that stressed personal devotion and holy living.", period=MO, movements=["Lutheranism"])
M("Philokalic Revival", ["Renașterea filocalică", "Mișcarea paisiană", "Paisianism"], "The 18th-century renewal of [[Hesychasm|hesychast]] prayer, around the *Philokalia* (1782) of [[Nicodemus the Hagiorite]] and Macarius of Corinth and the monasteries of [[Paisius Velichkovsky]] in Moldavia (Dragomirna, Secu, Neamț).", period=MO, movements=["Hesychasm", "Eastern Orthodoxy"], subfield=["Ascetic and Mystical Theology"])
M("Liberal Theology", ["Liberal Protestantism", "Teologie liberală"], "The 19th- and early 20th-century Protestant theology that sought to reconcile faith with modern science, history and culture, centred on religious experience and ethics.", period=MO, movements=["Protestantism"])
M("Neo-Orthodoxy", ["Dialectical Theology", "Neo-ortodoxie", "Teologie dialectică"], "The Protestant reaction to liberal theology after the First World War, led by [[Karl Barth]], which stresses God's sovereign revelation in Christ.", period=CT, movements=["Protestantism"])
M("Neo-Patristic Synthesis", ["Sinteza neopatristică"], "The 20th-century Orthodox programme, named by [[Georges Florovsky]], of returning to the mind of the [[Church Fathers]].", period=CT, movements=["Eastern Orthodoxy"])
M("Sophiology", ["Sofiologie"], "Teaching about divine Wisdom (Sophia) in Russian religious thought, controversial within Orthodox theology in the 1930s.", period=MO + CT, movements=["Eastern Orthodoxy"])
M("Ressourcement", ["Nouvelle Théologie"], "The 20th-century Catholic movement of return to the sources (Scripture and the Church Fathers), which shaped the Second Vatican Council.", period=CT, movements=["Roman Catholicism"])
M("Liberation Theology", ["Teologia eliberării"], "Latin American theology from the late 1960s that reads the Gospel from the standpoint of the poor and calls for social justice.", period=CT, movements=["Roman Catholicism"], subfield=["Moral Theology"])
M("Feminist Theology", ["Teologie feministă"], "Theology that re-examines the tradition from the experience of women and criticises patriarchal interpretations.", period=CT)
M("Process Theology", ["Teologia procesului"], "Theology based on Alfred North Whitehead's process philosophy, in which God is in relation with a world in becoming.", period=CT, subfield=["Theology Proper"])
M("Ecumenical Movement", ["Mișcarea ecumenică"], "The 20th-century movement for Christian unity, expressed above all in the World Council of Churches (founded 1948).", period=CT, subfield=["Ecumenical Theology"])
M("Burning Bush Movement", ["Rugul Aprins"], "A Romanian Orthodox movement of prayer and spiritual renewal at Antim Monastery in Bucharest (1945–1958), which brought together monks and intellectuals around the [[Jesus Prayer]]; its members were arrested by the communist regime in 1958.", period=CT, movements=["Hesychasm", "Eastern Orthodoxy"], subfield=["Ascetic and Mystical Theology"])

# ——— theories: doctrines, positions and controversies ———
TR, CH = ["Trinitarian Theology"], ["Christology"]
T("Gnosticism", ["Gnosticism"], "A family of 2nd-century movements that taught salvation through secret knowledge (gnosis) and set the spiritual world against the material one; opposed by [[Irenaeus of Lyon]].", period=PP, subfield=["Doctrine of Creation", "Soteriology"])
T("Marcionism", ["Marcionism"], "[[Marcion]]'s 2nd-century teaching that the God of the Old Testament is not the Father of Jesus; he rejected the Old Testament and kept a shortened canon.", period=PP, subfield=["Bibliology"], authors=["Marcion"])
T("Docetism", ["Docetism"], "The view that Christ only seemed (Greek *dokein*) to have a human body and to suffer.", period=PP, subfield=CH)
T("Montanism", ["Montanism"], "A 2nd-century prophetic movement from Phrygia that claimed new revelations of the Holy Spirit.", period=PP, subfield=["Pneumatology"])
T("Modalism", ["Sabellianism", "Sabelianism", "Modalism"], "The view that Father, Son and Holy Spirit are three modes or manifestations of one God, not three distinct persons.", period=PP, subfield=TR)
T("Adoptionism", ["Adopționism"], "The view that Jesus was a man adopted as Son of God (at his baptism or resurrection), not the eternal Son.", period=PP, subfield=CH)
T("Arianism", ["Arianism"], "[[Arius]]'s teaching that the Son is a creature, not eternal and not of the same essence as the Father; condemned at Nicaea (325).", period=PP, subfield=TR + CH, authors=["Arius"])
T("Apollinarianism", ["Apolinarism"], "The view of Apollinaris of Laodicea that in Christ the divine [[Logos (Theology)|Logos]] took the place of a human mind; condemned at Constantinople (381).", period=PP, subfield=CH)
T("Nestorianism", ["Nestorianism"], "The teaching associated with [[Nestorius]], which divided the divine and the human in Christ and rejected the title [[Theotokos]]; condemned at Ephesus (431).", period=PP, subfield=CH + ["Mariology"], authors=["Nestorius"])
T("Monophysitism", ["Monofizitism", "Miaphysitism", "Miafizitism"], "The view that after the union Christ has a single nature; rejected at Chalcedon (451). The [[Oriental Orthodoxy|Oriental Orthodox]] churches call their position miaphysite (one united nature) and reject the label.", period=PP, subfield=CH)
T("Monothelitism", ["Monotelism"], "The 7th-century view that Christ has only one will; opposed by [[Maximus the Confessor]] and condemned at Constantinople (680–681).", period=PP, subfield=CH)
T("Iconoclasm", ["Iconoclasm", "Iconoclasmul"], "The rejection and destruction of [[Icon|icons]] in the Byzantine Empire (726–787 and 815–843); answered at the Second Council of Nicaea (787) and ended in 843 (the Triumph of Orthodoxy).", period=PP + MT, subfield=["Sacred Art", "Christology"])
T("Pelagianism", ["Pelagianism"], "[[Pelagius]]'s teaching that humans can avoid sin and be saved by their own free will, without the help of [[Grace|grace]]; opposed by Augustine and condemned at Carthage (418).", period=PP, subfield=["Soteriology", "Hamartiology"], authors=["Pelagius"])
T("Donatism", ["Donatism"], "A North African schism (4th and 5th centuries) holding that sacraments given by unworthy clergy are invalid; opposed by Augustine.", period=PP, subfield=["Sacramental Theology", "Ecclesiology"])
T("Origenism", ["Origenism"], "Teachings associated with [[Origen]], such as the pre-existence of souls, condemned in the 6th century (Constantinople, 553).", period=PP, subfield=["Theological Anthropology", "Eschatology"])
T("Chalcedonian Christology", ["Hristologia calcedoniană", "Chalcedonian Definition"], "The definition of Chalcedon (451): Christ is one person in two natures, divine and human, united without confusion, without change, without division and without separation.", period=PP, subfield=CH)
T("Essence–Energies Distinction", ["Palamite Theology", "Distincția ființă–energii", "Energiile necreate"], "The Orthodox teaching, set out by [[Gregory Palamas]], that God is unknowable in his essence but truly shares himself through his uncreated energies.", period=MT, subfield=["Theology Proper"], movements=["Hesychasm"], authors=["Gregory Palamas"])
T("Apophatic Theology", ["Negative Theology", "Via Negativa", "Teologie apofatică"], "Theology that speaks of God by negation, saying what God is not, because he surpasses every concept.", period=PP + MT, subfield=["Theology Proper"], authors=["Pseudo-Dionysius the Areopagite"])
T("Cataphatic Theology", ["Teologie catafatică", "Via Positiva"], "Theology that speaks of God by affirmation, through names and attributes known from creation and revelation.", period=PP + MT, subfield=["Theology Proper"])
T("Filioque", ["Filioque"], "The Latin addition “and the Son” to the [[Nicene Creed]]'s statement that the Holy Spirit proceeds from the Father; a main point of dispute between East and West.", period=MT, subfield=["Pneumatology", "Trinitarian Theology"])
T("Transubstantiation", ["Transsubstanțiere"], "The Catholic doctrine that in the [[Eucharist]] the substance of the bread and wine becomes the body and blood of Christ (Lateran IV, 1215; Trent).", period=MT + RE, subfield=["Sacramental Theology"], movements=["Roman Catholicism"])
T("Sola Scriptura", ["Scripture Alone", "Numai Scriptura"], "The Reformation principle that Scripture alone is the supreme authority in matters of faith.", period=RE, subfield=["Bibliology"], movements=["Protestantism"])
T("Justification by Faith", ["Sola Fide", "Îndreptarea prin credință"], "The Reformation doctrine that the sinner is justified before God by grace, through faith alone.", period=RE, subfield=["Soteriology"], movements=["Protestantism"], authors=["Martin Luther"])
T("Predestination", ["Predestinare"], "The doctrine that God has chosen beforehand those who will be saved; in [[Reformed Theology|Calvinism]], double predestination (to salvation and to damnation).", period=RE, subfield=["Soteriology"], authors=["John Calvin"])
T("Arminianism", ["Arminianism"], "The teaching of Jacobus Arminius and the Remonstrants that election depends on foreseen faith and that grace can be resisted; rejected at the Synod of Dort (1618–1619).", period=RE, subfield=["Soteriology"], movements=["Protestantism"])
T("Synergism", ["Sinergie", "Sinergism"], "The view that salvation is the work of divine grace together with human freedom, as taught in the Orthodox tradition.", subfield=["Soteriology"], movements=["Eastern Orthodoxy"])
T("Monergism", ["Monergism"], "The view that salvation is the work of God alone, without human cooperation, as in Augustinian and Reformed theology.", subfield=["Soteriology"], movements=["Reformed Theology"])
T("Satisfaction Theory", ["Satisfaction Theory of Atonement", "Teoria satisfacției"], "[[Anselm of Canterbury|Anselm]]'s account (*Cur Deus Homo*, 1098) that Christ's death makes satisfaction for the offence that sin causes to God's honour.", period=MT, subfield=["Soteriology"], authors=["Anselm of Canterbury"])
T("Penal Substitution", ["Substituție penală"], "The view, developed in the Reformation, that Christ bore in our place the punishment due for sin.", period=RE, subfield=["Soteriology"], movements=["Protestantism"])
T("Christus Victor", ["Christus Victor"], "The view, named by [[Gustaf Aulén]] (1930), that by his death and resurrection Christ triumphs over sin, death and the devil; Aulén traced it to the Church Fathers.", period=CT, subfield=["Soteriology"], authors=["Gustaf Aulén"])
T("Apokatastasis", ["Universalism", "Apocatastază"], "The hope or teaching that all creation, all humans included, will finally be restored to God; associated with [[Origen]] and [[Gregory of Nyssa]].", period=PP, subfield=["Eschatology"])
T("Millenarianism", ["Chiliasm", "Hiliasm", "Millennialism"], "The belief in a thousand-year reign of Christ on earth before the end (Revelation 20), held by some early writers and rejected by most of the Church.", subfield=["Eschatology"])
T("Papal Infallibility", ["Infailibilitate papală"], "The Catholic dogma, defined at the First Vatican Council (1870), that the Pope is preserved from error when he defines a doctrine of faith or morals ex cathedra.", period=MO, subfield=["Ecclesiology"], movements=["Roman Catholicism"])
T("Historical-Critical Method", ["Higher Criticism", "Metoda istorico-critică"], "The study of the Bible as historical texts, their sources, authors, dates and settings, developed from the 18th and 19th centuries.", period=MO + CT, subfield=["Biblical Hermeneutics"])

# ——— concepts ———
C("God", ["Dumnezeu"], "In Christian faith, the one eternal Creator of all, revealed as the [[Holy Trinity]].", subfield=["Theology Proper"])
C("Holy Trinity", ["Trinity", "Sfânta Treime", "Treime"], "One God in three persons ([[Hypostasis|hypostases]]), Father, Son and Holy Spirit, of one essence ([[Homoousios]]).", subfield=TR)
C("Hypostasis", ["Person", "Ipostas", "Ipostază"], "A concrete, personal mode of existence; in the doctrine of the Trinity and in Christology, a “person”, distinguished from essence (ousia).", subfield=TR + CH)
C("Homoousios", ["Consubstantial", "Of One Essence", "Deoființă", "De o ființă"], "“Of the same essence”: the term of the Nicene Creed (325) for the Son's relation to the Father.", subfield=TR, period=PP)
C("Perichoresis", ["Perihoreză", "Întrepătrundere"], "The mutual indwelling of the persons of the Trinity, and, in Christology, of Christ's two natures.", subfield=TR + CH)
C("Logos (Theology)", ["Logos", "The Word", "Cuvântul", "Logosul"], "The Word of God (John 1:1), the eternal Son, who became flesh in Jesus Christ.", subfield=CH)
C("Incarnation", ["Întruparea"], "The Son of God becoming human in Jesus Christ, born of the Virgin Mary, without ceasing to be God.", subfield=CH)
C("Hypostatic Union", ["Unirea ipostatică"], "The union of the divine and human natures in the one [[Hypostasis|person]] of Christ.", subfield=CH)
C("Kenosis", ["Chenoză", "Golire de sine"], "The self-emptying of the Son in becoming human (Philippians 2:7).", subfield=CH)
C("Theotokos", ["Mother of God", "Născătoare de Dumnezeu", "Maica Domnului"], "“God-bearer”: the title of Mary affirmed at the Council of Ephesus (431).", subfield=["Mariology", "Christology"])
C("Resurrection", ["Învierea"], "The rising of Christ from the dead on the third day, and the general resurrection of the dead at the end of time.", subfield=CH + ["Eschatology"])
C("Redemption", ["Atonement", "Răscumpărarea"], "The reconciliation of humanity with God through the life, death and resurrection of Christ.", subfield=["Soteriology"])
C("Grace", ["Harul"], "God's free, unmerited gift; in Orthodox theology, God's uncreated energy given to humans.", subfield=["Soteriology"])
C("Faith", ["Credința"], "Trust in God and assent to what he has revealed.", subfield=["Soteriology", "Fundamental Theology"])
C("Theosis", ["Deification", "Divinization", "Îndumnezeirea"], "Union with God by grace, the goal of human life in Orthodox theology: God became man so that man might become god (Athanasius).", subfield=["Soteriology", "Ascetic and Mystical Theology"])
C("Image of God", ["Imago Dei", "Chipul lui Dumnezeu", "Chipul și asemănarea"], "The human being created “in the image and likeness” of God (Genesis 1:26).", subfield=["Theological Anthropology"])
C("Sin", ["Păcatul"], "Turning away from God in thought, word or deed; a break in communion with God.", subfield=["Hamartiology"])
C("Original Sin", ["Ancestral Sin", "Păcatul strămoșesc", "Păcatul originar"], "The fall of Adam and Eve and its consequences for all humans; Orthodox theology speaks of ancestral sin, Western theology after Augustine also of inherited guilt.", subfield=["Hamartiology", "Theological Anthropology"])
C("Justification (Theology)", ["Justification", "Îndreptarea"], "Being made or declared righteous before God.", subfield=["Soteriology"])
C("Sanctification", ["Sfințirea"], "Growth in holiness through the work of the Holy Spirit.", subfield=["Soteriology", "Pneumatology"])
C("Repentance", ["Metanoia", "Pocăința"], "A change of mind and heart (Greek *metanoia*): turning from sin back to God.", subfield=["Moral Theology"])
C("Love", ["Agape", "Iubirea"], "Self-giving love (agape), which the New Testament identifies with God himself (1 John 4:8).", subfield=["Moral Theology", "Theology Proper"])
C("Holiness", ["Sfințenia"], "Belonging to God and sharing in his life; the saints are those in whom it shows.", subfield=["Moral Theology", "Ascetic and Mystical Theology"])
C("Prayer", ["Rugăciunea"], "Communion with God in words, in silence and in the attention of the heart, personal and liturgical.", subfield=["Ascetic and Mystical Theology", "Liturgical Theology"])
C("Jesus Prayer", ["Prayer of the Heart", "Rugăciunea lui Iisus", "Rugăciunea inimii"], "The short prayer “Lord Jesus Christ, Son of God, have mercy on me”, said continually in [[Hesychasm|hesychast]] practice.", subfield=["Ascetic and Mystical Theology"])
C("Nepsis", ["Watchfulness", "Trezvia"], "Spiritual watchfulness: guarding the heart and mind against harmful thoughts.", subfield=["Ascetic and Mystical Theology"])
C("Passions", ["Patimile"], "In ascetic theology, disordered desires and habits that enslave the soul, healed through [[Asceticism|asceticism]] and grace.", subfield=["Ascetic and Mystical Theology", "Moral Theology"])
C("Asceticism", ["Asceza", "Nevoința"], "Spiritual discipline (fasting, vigil, prayer, obedience) for freedom from the passions and openness to grace.", subfield=["Ascetic and Mystical Theology"])
C("Uncreated Light", ["Taboric Light", "Lumina necreată", "Lumina taborică"], "The divine light seen by the apostles at the Transfiguration on Mount Tabor, which the hesychasts held to be an uncreated energy of God.", subfield=["Ascetic and Mystical Theology", "Theology Proper"])
C("Church", ["Biserica"], "The community of believers, the Body of Christ, confessed in the Creed as one, holy, catholic and apostolic.", subfield=["Ecclesiology"])
C("Sobornost", ["Conciliarity", "Sobornicitate"], "The catholicity of the Church understood as communion in freedom and love; a term developed by [[Aleksey Khomyakov]].", subfield=["Ecclesiology"])
C("Apostolic Succession", ["Succesiunea apostolică"], "The unbroken line of bishops from the apostles, handed down through ordination.", subfield=["Ecclesiology"])
C("Sacrament", ["Mystery", "Taina", "Sfintele Taine"], "A sacred rite through which God's grace is given; the Orthodox and Catholic churches count seven.", subfield=["Sacramental Theology"])
C("Baptism", ["Botezul"], "The sacrament of entry into the Church, by immersion in water in the name of the Trinity.", subfield=["Sacramental Theology"])
C("Eucharist", ["Holy Communion", "Euharistia", "Împărtășania"], "The sacrament of the body and blood of Christ, celebrated at the [[Divine Liturgy]].", subfield=["Sacramental Theology", "Liturgical Theology"])
C("Priesthood", ["Holy Orders", "Preoția"], "The ordained ministry of bishops, priests and deacons.", subfield=["Sacramental Theology", "Pastoral Theology"])
C("Divine Liturgy", ["Mass", "Sfânta Liturghie"], "The Eucharistic service of the Orthodox and Eastern Catholic churches, most often that of [[John Chrysostom]]; in the West, the Mass.", subfield=["Liturgical Theology"])
C("Icon", ["Icoana"], "A sacred image of Christ, the Mother of God or the saints, venerated (not worshipped), as defined at the Second Council of Nicaea (787).", subfield=["Sacred Art", "Christology"])
C("Divine Revelation", ["Revelation", "Revelația", "Descoperirea dumnezeiască"], "God making himself known, handed down in [[Holy Scripture]] and [[Holy Tradition]].", subfield=["Fundamental Theology", "Bibliology"])
C("Holy Scripture", ["Bible", "Biblia", "Sfânta Scriptură"], "The books of the Old and the New Testament, received by the Church as inspired by God.", subfield=["Bibliology", "Old Testament Studies", "New Testament Studies"])
C("Holy Tradition", ["Tradition", "Sfânta Tradiție"], "The faith and life handed down in the Church from the apostles: Scripture, the Creed, the councils, the Fathers and the liturgy.", subfield=["Bibliology", "Fundamental Theology"])
C("Canon of Scripture", ["Biblical Canon", "Canonul biblic"], "The list of books the Church recognises as Scripture; the Orthodox, Catholic and Protestant canons differ in the Old Testament.", subfield=["Bibliology", "Old Testament Studies"])
C("Septuagint", ["LXX", "Septuaginta"], "The Greek translation of the Hebrew Scriptures (3rd–2nd centuries BC), the Old Testament of the early Church and of the Orthodox Church.", subfield=["Old Testament Studies", "Biblical Languages"])
C("Gospel", ["Evanghelia"], "The “good news” of salvation in Jesus Christ; also the four books (Matthew, Mark, Luke, John) that tell his life.", subfield=["New Testament Studies"])
C("Church Fathers", ["Fathers of the Church", "Sfinții Părinți", "Părinții Bisericii"], "The early Christian writers recognised for their holiness and orthodox teaching, whose works are a witness of [[Holy Tradition]].", subfield=["Patrology"], period=PP)
C("Ecumenical Councils", ["Sinoadele ecumenice"], "The councils of bishops of the whole Church that defined doctrine; the Orthodox Church recognises seven, from Nicaea I (325) to Nicaea II (787).", subfield=["History of Dogma", "Canon Law"], period=PP)
C("Nicene Creed", ["Niceno-Constantinopolitan Creed", "Crezul", "Simbolul de credință"], "The statement of faith adopted at Nicaea (325) and completed at Constantinople (381), confessed in the liturgy.", subfield=["Dogmatic Theology", "History of Dogma"], period=PP)
C("Dogma", ["Dogma"], "A truth of faith that the Church has defined as binding, especially at an Ecumenical Council.", subfield=["Dogmatic Theology"])
C("Heresy", ["Erezia"], "A teaching that the Church rejects as contrary to the faith it has received.", subfield=["History of Dogma"])
C("Great Schism", ["East–West Schism", "Marea Schismă", "Schisma cea mare"], "The break of communion between the Church of Rome and the Church of Constantinople, conventionally dated 1054.", subfield=["Church History", "Ecumenical Theology"], period=MT)
C("Covenant", ["Legământul"], "The bond God makes with his people: with Noah, Abraham and Moses (the Old Covenant), and in Christ (the New Covenant).", subfield=["Old Testament Studies", "New Testament Studies"])
C("Messiah", ["Mesia", "Christ"], "“The anointed one” (Hebrew *mashiach*, Greek *christos*): the saviour promised in the Old Testament, whom Christians recognise in Jesus.", subfield=["Old Testament Studies", "Christology"])
C("Kingdom of God", ["Kingdom of Heaven", "Împărăția lui Dumnezeu", "Împărăția cerurilor"], "God's reign, proclaimed by Jesus as already present and still to come.", subfield=["Eschatology", "New Testament Studies"])
C("Second Coming", ["Parousia", "Parusia", "A doua venire"], "The return of Christ in glory at the end of time.", subfield=["Eschatology"])
C("Last Judgment", ["Judecata de apoi"], "The final judgment of all humans by Christ at his [[Second Coming]].", subfield=["Eschatology"])
C("Creation ex nihilo", ["Creation out of Nothing", "Creația din nimic"], "The doctrine that God created the world freely and from nothing, not from pre-existing matter.", subfield=["Doctrine of Creation"])
C("Providence", ["Pronia", "Providența"], "God's continuing care for and governance of creation.", subfield=["Doctrine of Creation"])
C("Theodicy", ["Teodicee"], "The attempt to show that God's goodness and power are compatible with the existence of evil; the term is Leibniz's (1710).", subfield=["Theology Proper", "Fundamental Theology"])
C("Mission", ["Misiunea"], "The Church's sending to proclaim the Gospel to all nations (Matthew 28:19).", subfield=["Missiology"])
C("Martyrdom", ["Martiriul", "Mucenicia"], "Witness to Christ even unto death (Greek *martys*, “witness”).", subfield=["Church History", "Ascetic and Mystical Theology"])

# ——— authors ———
AL = []
def a(name, aliases, period, movements=(), theories=()):
    A(name, aliases, period=period, movements=list(movements), theories=list(theories))
a("Paul the Apostle", ["Saint Paul", "Sfântul Apostol Pavel"], AP)
a("Clement of Rome", ["Clement Romanul"], PP)
a("Ignatius of Antioch", ["Ignatie al Antiohiei", "Ignatie Teoforul"], PP)
a("Polycarp of Smyrna", ["Policarp al Smirnei"], PP)
a("Justin Martyr", ["Iustin Martirul și Filosoful"], PP, theories=[])
a("Marcion", ["Marcion of Sinope"], PP, theories=["Marcionism"])
a("Irenaeus of Lyon", ["Irineu de Lyon", "Irineu al Lugdunumului"], PP, theories=[])
a("Tertullian", ["Tertulian"], PP)
a("Clement of Alexandria", ["Clement Alexandrinul"], PP, ["Alexandrian School"])
a("Origen", ["Origen"], PP, ["Alexandrian School"], ["Origenism", "Apokatastasis"])
a("Cyprian of Carthage", ["Ciprian al Cartaginei"], PP)
a("Arius", ["Arie"], PP, theories=["Arianism"])
a("Athanasius of Alexandria", ["Atanasie cel Mare"], PP, ["Alexandrian School"])
a("Anthony the Great", ["Antonie cel Mare"], PP, ["Desert Fathers", "Monasticism"])
a("Basil the Great", ["Vasile cel Mare"], PP, ["Cappadocian Fathers", "Monasticism"])
a("Gregory of Nazianzus", ["Grigorie de Nazianz", "Grigorie Teologul"], PP, ["Cappadocian Fathers"])
a("Gregory of Nyssa", ["Grigorie de Nyssa"], PP, ["Cappadocian Fathers"], ["Apokatastasis"])
a("Ephrem the Syrian", ["Efrem Sirul"], PP)
a("Evagrius Ponticus", ["Evagrie Ponticul"], PP, ["Desert Fathers", "Monasticism"])
a("John Chrysostom", ["Ioan Gură de Aur"], PP, ["Antiochene School"])
a("Theodore of Mopsuestia", ["Teodor de Mopsuestia"], PP, ["Antiochene School"])
a("Ambrose of Milan", ["Ambrozie al Milanului"], PP)
a("Jerome", ["Ieronim"], PP)
a("Augustine of Hippo", ["Fericitul Augustin", "Augustin"], PP)
a("Pelagius", ["Pelagius"], PP, theories=["Pelagianism"])
a("John Cassian", ["Ioan Casian"], PP, ["Monasticism"])
a("Nestorius", ["Nestorie"], PP, theories=["Nestorianism"])
a("Cyril of Alexandria", ["Chiril al Alexandriei"], PP, ["Alexandrian School"])
a("Dionysius Exiguus", ["Dionisie cel Mic", "Dionisie Exiguul"], PP)
a("Pseudo-Dionysius the Areopagite", ["Dionysius the Areopagite", "Dionisie Areopagitul"], PP, theories=["Apophatic Theology"])
a("Gregory the Great", ["Grigorie cel Mare", "Grigorie Dialogul"], PP)
a("Maximus the Confessor", ["Maxim Mărturisitorul"], PP)
a("John of Damascus", ["Ioan Damaschin"], PP)
a("Theodore the Studite", ["Teodor Studitul"], MT, ["Monasticism"])
a("Photios I of Constantinople", ["Photius", "Fotie cel Mare"], MT)
a("Symeon the New Theologian", ["Simeon Noul Teolog"], MT, ["Monasticism"])
a("Anselm of Canterbury", ["Anselm de Canterbury"], MT, ["Scholasticism"], ["Satisfaction Theory"])
a("Bernard of Clairvaux", ["Bernard de Clairvaux"], MT, ["Monasticism"])
a("Peter Lombard", ["Petru Lombardul"], MT, ["Scholasticism"])
a("Thomas Aquinas", ["Toma d'Aquino"], MT, ["Scholasticism", "Thomism"])
a("Bonaventure", ["Bonaventura"], MT, ["Scholasticism"])
a("John Duns Scotus", ["Ioan Duns Scotus"], MT, ["Scholasticism"])
a("Gregory Palamas", ["Grigorie Palama"], MT, ["Hesychasm"], ["Essence–Energies Distinction"])
a("Nicholas Cabasilas", ["Nicolae Cabasila"], MT)
a("Martin Luther", ["Martin Luther"], RE, ["Lutheranism"], ["Justification by Faith"])
a("Huldrych Zwingli", ["Ulrich Zwingli"], RE, ["Reformed Theology"])
a("Philip Melanchthon", ["Filip Melanchthon"], RE, ["Lutheranism"])
a("John Calvin", ["Jean Calvin", "Ioan Calvin"], RE, ["Reformed Theology"], ["Predestination"])
a("Menno Simons", ["Menno Simons"], RE, ["Anabaptism"])
a("Ignatius of Loyola", ["Ignațiu de Loyola"], RE, ["Roman Catholicism"])
a("Peter Mogila", ["Petru Movilă", "Petro Mohyla"], RE, ["Eastern Orthodoxy"])
a("Philipp Jakob Spener", ["Philipp Jakob Spener"], MO, ["Pietism"])
a("John Wesley", ["John Wesley"], MO, ["Methodism"])
a("Paisius Velichkovsky", ["Paisie Velicikovski", "Paisie de la Neamț"], MO, ["Philokalic Revival", "Hesychasm"])
a("Nicodemus the Hagiorite", ["Nicodim Aghioritul"], MO, ["Philokalic Revival", "Hesychasm"])
a("Friedrich Schleiermacher", ["Friedrich Schleiermacher"], MO, ["Liberal Theology"])
a("John Henry Newman", ["John Henry Newman"], MO, ["Roman Catholicism", "Anglicanism"])
a("Aleksey Khomyakov", ["Alexei Homiakov", "Alexei Khomiakov"], MO, ["Eastern Orthodoxy"])
a("Andrei Șaguna", ["Andrei Saguna"], MO, ["Eastern Orthodoxy"])
a("Albrecht Ritschl", ["Albrecht Ritschl"], MO, ["Liberal Theology"])
a("Adolf von Harnack", ["Adolf von Harnack"], MO, ["Liberal Theology"])
a("Vladimir Solovyov", ["Vladimir Soloviov"], MO, ["Sophiology"])
a("Pavel Florensky", ["Pavel Florenski"], CT, ["Sophiology"])
a("Sergei Bulgakov", ["Serghei Bulgakov"], CT, ["Sophiology"])
a("Karl Barth", ["Karl Barth"], CT, ["Neo-Orthodoxy"])
a("Rudolf Bultmann", ["Rudolf Bultmann"], CT, ["Protestantism"])
a("Paul Tillich", ["Paul Tillich"], CT, ["Protestantism"])
a("Dietrich Bonhoeffer", ["Dietrich Bonhoeffer"], CT, ["Lutheranism"])
a("Gustaf Aulén", ["Gustaf Aulén"], CT, ["Lutheranism"], ["Christus Victor"])
a("Karl Rahner", ["Karl Rahner"], CT, ["Roman Catholicism"])
a("Henri de Lubac", ["Henri de Lubac"], CT, ["Ressourcement"])
a("Yves Congar", ["Yves Congar"], CT, ["Ressourcement", "Ecumenical Movement"])
a("Hans Urs von Balthasar", ["Hans Urs von Balthasar"], CT, ["Ressourcement"])
a("Joseph Ratzinger", ["Benedict XVI", "Benedict al XVI-lea"], CT, ["Roman Catholicism"])
a("Jürgen Moltmann", ["Jürgen Moltmann"], CT, ["Protestantism"])
a("Wolfhart Pannenberg", ["Wolfhart Pannenberg"], CT, ["Lutheranism"])
a("Gustavo Gutiérrez", ["Gustavo Gutiérrez"], CT, ["Liberation Theology"])
a("Georges Florovsky", ["Gheorghe Florovski"], CT, ["Neo-Patristic Synthesis"])
a("Vladimir Lossky", ["Vladimir Lossky"], CT, ["Neo-Patristic Synthesis"])
a("Alexander Schmemann", ["Alexander Schmemann"], CT, ["Eastern Orthodoxy"])
a("John Meyendorff", ["Ioan Meyendorff"], CT, ["Neo-Patristic Synthesis"])
a("John Zizioulas", ["Ioannis Zizioulas", "Ioan Zizioulas"], CT, ["Eastern Orthodoxy"])
a("Kallistos Ware", ["Timothy Ware"], CT, ["Eastern Orthodoxy"])
a("Dumitru Stăniloae", ["Dumitru Staniloae", "Părintele Stăniloae"], CT, ["Neo-Patristic Synthesis", "Burning Bush Movement"])
a("André Scrima", ["Andrei Scrima"], CT, ["Burning Bush Movement", "Ecumenical Movement"])

# ——— derived relations: a concept's branch comes from its subfields; every list gets its inverse ———
def rel(n, f): return E[n]["rel"].setdefault(f, [])
for n, e in E.items():
    for s in list(e["rel"].get("subfield", [])):
        for b in E[s]["rel"].get("branch", []):
            if b not in rel(n, "branch"): rel(n, "branch").append(b)
for n, e in list(E.items()):
    for f, vals in list(e["rel"].items()):
        for v in vals:
            assert v in E, f"{n}: {f} → {v}?"
            assert E[v]["cat"] == f, f"{n}: {f} → {v} is {E[v]['cat']}"
            back = e["cat"]
            if back == f: continue   # subfield → subfield, movement → movement: one way
            if n not in rel(v, back): rel(v, back).append(n)

def q(s): return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'
def link(n): return f'"[[{n}]]"'
def url(n): return "https://www.britannica.com/search?query=" + urllib.parse.quote(n.replace("–", " "))

def note(n):
    e = E[n]; out = ["---", f"dateCreated: {DATE}"]
    if e["aliases"]:
        al = [x for x in dict.fromkeys(e["aliases"]) if x != n]
        if al: out += ["aliases:"] + [f"  - {q(x)}" for x in al]
    out += ["discipline:", f"  - {link(ROOT)}"]
    for f in ORDER:
        vals = e["rel"].get(f) or []
        if vals: out += [f"{f}:"] + [f"  - {link(v)}" for v in vals]
    out.append("---")
    if e["cat"] == "authors":
        parts = [f"[[{x}]]" for x in e["rel"].get("movements", []) + e["rel"].get("theories", []) + e["rel"].get("period", [])]
        body = f"[[{n}]] · " + ", ".join(parts)
    else:
        body = e["desc"]
        if e["extra"]: body += "\n\n" + e["extra"]
    return "\n".join(out) + "\n" + body + f"\n\nRead more: [Encyclopaedia Britannica]({url(n)})\n"

files = {}
for n, e in E.items(): files[f"{ROOT}/{FOLDER[e['cat']]}/{n}.md"] = note(n)

# ——— the root note ———
fm = ["---", f"dateCreated: {DATE}", "aliases:", '  - "Teologie"', '  - "Christian Theology"', '  - "Teologie creștină"']
for f in ORDER:
    vals = [n for n, e in E.items() if e["cat"] == f]
    fm += [f"{f}:"] + [f"  - {link(v)}" for v in vals]
fm.append("---")
root = "\n".join(fm) + """
Theology is the study of [[God]] and of his relation to the world. This map covers Christian theology, as it is taught in faculties of theology, across the Orthodox, Catholic and Protestant traditions.

Its metadata lists every branch, discipline, period, tradition, doctrine, concept and author in this map. Each has its own note, with a short definition, that links back here. Open **Graph view**, or the **Backlinks** of any note, to explore the connections.

## How the map is organised

| Metadata | What it contains | Folder |
| --- | --- | --- |
| branch | the four departments of theology, such as [[Systematic Theology]] | Branches |
| subfield | the disciplines within a department, such as [[Christology]] or [[Patrology]] | Subfields |
| period | the periods of the history of theology, such as [[Patristic Period]] | Periods |
| movements | traditions and schools, such as [[Eastern Orthodoxy]] or [[Hesychasm]] | Movements |
| theories | doctrines, positions and controversies, such as [[Arianism]] or [[Filioque]] | Theories |
| concepts | key notions, such as [[Grace]] or [[Theosis]] | Concepts |
| authors | theologians and Church Fathers, such as [[Basil the Great]] | Authors |

Use the same metadata in your reading notes (for example **subfield:** [[Christology]]); then the **Backlinks** of [[Christology]] list everything you read in that discipline.

Some notes (such as [[God]], [[Faith]], [[Thomism]], [[Thomas Aquinas]] or [[Augustine of Hippo]]) are also in the map of philosophy. If you have both maps, each such note exists once and belongs to both.

## References

- The four departments (exegetical or biblical, historical, systematic and practical theology): [Outline of Christian theology](https://en.wikipedia.org/wiki/Outline_of_Christian_theology).
- The loci of systematic theology: [Systematic theology](https://en.wikipedia.org/wiki/Systematic_theology).
- The disciplines and their Romanian names: the curricula of the [Faculty of Orthodox Theology, University of Bucharest](https://unibuc.ro/studii/facultati/facultatea-de-teologie-ortodoxa/) and of the [Faculty of Orthodox Theology, Babeș-Bolyai University](https://ot.ubbcluj.ro/wp-content/uploads/2026/07/Teologie-Ortodoxa-Pastorala-.pdf).
- Fuller definitions: [Encyclopaedia Britannica](https://www.britannica.com), linked from every note.
"""
files[f"{ROOT}/{ROOT}.md"] = root

# every [[link]] must point to a note of this map
names = {p.split("/")[-1][:-3] for p in files}
bad = sorted({l for t in files.values() for l in re.findall(r"\[\[([^\]|#]+)", t) if l not in names})
assert not bad, bad
here = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(here, "..", "assets", "theology.json")
json.dump({"version": 1, "date": DATE, "root": "Fields", "files": files}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
from collections import Counter
print(len(files), "notes", dict(Counter(e["cat"] for e in E.values())))
