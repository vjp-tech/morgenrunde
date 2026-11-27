// Inhalte der Morgenrunde. Neue Artikel oder Wörter einfach am Ende der Liste ergänzen.
// Bei jedem Artikel: "hint" muss wortwörtlich im Text vorkommen (diese Stelle wird bei der Hilfe markiert).
// Bei jeder Frage steht die richtige Antwort immer an erster Stelle – die App mischt die Reihenfolge.

window.ARTICLES = [
{
  subject: "Österreichische Geschichte",
  title: "Die Frau, die eigentlich nicht erben sollte",
  text: [
    "Als Kaiser Karl VI. im Jahr 1740 starb, hatte er keinen Sohn. Damit stand das Haus Habsburg vor einem Problem, denn bis dahin durften nur Männer das Erbe antreten. Karl hatte jedoch vorgesorgt: Mit einem Hausgesetz, der Pragmatischen Sanktion, sollte auch seine Tochter Maria Theresia erben dürfen.",
    "Viele Nachbarn hielten sich nicht an diese Abmachung. Kaum war Maria Theresia mit 23 Jahren an der Macht, griffen Preußen und andere Länder an. Im Österreichischen Erbfolgekrieg verlor sie zwar Schlesien, behauptete sich aber als Herrscherin.",
    "Danach baute sie ihr Reich gründlich um. Sie ordnete die Verwaltung neu, ließ die Bevölkerung zählen und führte 1774 die allgemeine Schulpflicht ein. Kinder sollten nun lesen, schreiben und rechnen lernen.",
    "Nebenbei brachte Maria Theresia 16 Kinder zur Welt, darunter Marie Antoinette, die spätere Königin von Frankreich. Die Kaiserkrone trug übrigens ihr Mann Franz Stephan. Sie selbst wurde zur Königin von Ungarn und Böhmen gekrönt."
  ],
  question: "Was führte Maria Theresia im Jahr 1774 ein?",
  answers: ["Die allgemeine Schulpflicht", "Das Wahlrecht für Frauen", "Die erste Eisenbahn", "Die Briefmarke"],
  hint: "führte 1774 die allgemeine Schulpflicht ein",
  explain: "Mit der Schulpflicht sollten alle Kinder lesen, schreiben und rechnen lernen."
},
{
  subject: "Weltwissen",
  title: "Ein Fluss ohne Brücke",
  text: [
    "Der Amazonas in Südamerika ist der wasserreichste Fluss der Erde. Etwa ein Fünftel des gesamten Süßwassers, das weltweit über Flüsse ins Meer strömt, stammt aus ihm.",
    "Ob er auch der längste Fluss ist, darüber streiten Fachleute bis heute. Je nachdem, wo man die Quelle ansetzt, liegt einmal der Nil und einmal der Amazonas vorne. Beide sind deutlich länger als 6.000 Kilometer.",
    "Besonders erstaunlich: Über den Hauptstrom des Amazonas führt keine einzige Brücke. Er fließt größtenteils durch dichten Regenwald, in den kaum Straßen führen, und verändert in der Regenzeit seine Breite gewaltig. Wer ans andere Ufer will, nimmt das Boot oder die Fähre.",
    "Rund um den Fluss liegt das größte Regenwaldgebiet der Welt. Dort leben unzählige Tier- und Pflanzenarten, darunter der rosa Amazonasdelfin."
  ],
  question: "Warum führt keine Brücke über den Amazonas?",
  answers: ["Er fließt meist durch Regenwald ohne Straßen und ändert seine Breite stark", "Brücken sind dort gesetzlich verboten", "Das Wasser ist zu salzig für Stahl", "Die Delfine würden gestört"],
  hint: "Er fließt größtenteils durch dichten Regenwald, in den kaum Straßen führen, und verändert in der Regenzeit seine Breite gewaltig.",
  explain: "Ohne Straßen gäbe es keinen Verkehr für eine Brücke, und das wechselnde Ufer macht den Bau sehr schwierig."
},
{
  subject: "Physik",
  title: "Warum ist der Himmel blau?",
  text: [
    "Sonnenlicht wirkt weiß, besteht aber aus allen Farben des Regenbogens. Das sieht man, wenn Licht durch ein Glasprisma oder durch Regentropfen fällt.",
    "Auf dem Weg durch die Luft trifft das Licht auf winzige Teilchen, vor allem auf Stickstoff und Sauerstoff. Sie lenken das Licht in alle Richtungen ab. Man nennt das Streuung. Blaues Licht wird dabei viel stärker gestreut als rotes. Deshalb kommt blaues Licht von überall am Himmel zu uns, und der Himmel leuchtet blau.",
    "Am Abend steht die Sonne tief. Ihr Licht muss nun einen viel längeren Weg durch die Luft zurücklegen. Unterwegs wird das Blau fast vollständig herausgestreut, übrig bleiben vor allem Gelb, Orange und Rot. So entsteht das Abendrot.",
    "Auf dem Mond gibt es keine Luft. Dort ist der Himmel selbst am helllichten Tag schwarz."
  ],
  question: "Warum ist der Himmel am Abend oft rot?",
  answers: ["Das Licht hat einen längeren Weg durch die Luft, dabei geht das Blau verloren", "Die Sonne kühlt am Abend ab und leuchtet deshalb rot", "Rotes Licht wird am stärksten gestreut", "Der Mond spiegelt rotes Licht zur Erde"],
  hint: "Ihr Licht muss nun einen viel längeren Weg durch die Luft zurücklegen.",
  explain: "Je länger der Weg durch die Luft, desto mehr Blau wird herausgestreut – Rot und Orange bleiben übrig."
},
{
  subject: "Natur",
  title: "Der Tanz der Bienen",
  text: [
    "Hat eine Honigbiene eine ergiebige Blumenwiese entdeckt, fliegt sie zurück in den Stock und erzählt davon. Nicht mit Worten, sondern mit einem Tanz.",
    "Liegt die Futterquelle weiter entfernt, führt sie den sogenannten Schwänzeltanz auf. Sie läuft eine gerade Strecke und wackelt dabei kräftig mit dem Hinterleib, dann dreht sie eine Schleife und beginnt von vorn. Die Richtung der geraden Strecke zeigt, in welchem Winkel zur Sonne die Blüten liegen. Wie lange die Biene schwänzelt, verrät die Entfernung: Je länger, desto weiter weg ist das Futter.",
    "Entschlüsselt hat diese Bienensprache der Wiener Forscher Karl von Frisch. Für seine Arbeit erhielt er 1973 den Nobelpreis für Medizin.",
    "Die anderen Bienen folgen der Tänzerin dicht auf den Fersen, nehmen den Duft der Blüten auf und fliegen dann selbst los."
  ],
  question: "Was verrät die Dauer des Schwänzelns?",
  answers: ["Wie weit entfernt das Futter ist", "Welche Farbe die Blüten haben", "Wie viel Nektar es gibt", "Wie spät es ist"],
  hint: "Wie lange die Biene schwänzelt, verrät die Entfernung",
  explain: "Je länger die Biene schwänzelt, desto weiter müssen die anderen fliegen."
},
{
  subject: "Musik",
  title: "Ein Wunderkind auf Reisen",
  text: [
    "Wolfgang Amadeus Mozart kam 1756 in Salzburg zur Welt. Sein Vater Leopold war Musiker am Hof des Fürsterzbischofs und erkannte früh die Begabung seiner Kinder.",
    "Schon mit etwa fünf Jahren schrieb Wolfgang erste kleine Stücke. Bald darauf ging die Familie auf Reisen: Mit den Eltern und seiner älteren Schwester Nannerl spielte der kleine Wolfgang an Fürstenhöfen in München, Wien, Paris und London. Die Fahrten in Kutschen über holprige Straßen dauerten oft Monate.",
    "Das Publikum staunte. Der Bub spielte sogar auf einer Tastatur, die mit einem Tuch verdeckt war.",
    "Später lebte Mozart in Wien, wo Werke wie „Die Zauberflöte“ entstanden. Er starb 1791 mit nur 35 Jahren und hinterließ über 600 Werke."
  ],
  question: "Mit wem ging der junge Mozart auf Reisen?",
  answers: ["Mit seinen Eltern und seiner Schwester Nannerl", "Allein mit einem Diener", "Mit dem Fürsterzbischof", "Mit einem ganzen Orchester"],
  hint: "Mit den Eltern und seiner älteren Schwester Nannerl",
  explain: "Auch Nannerl war eine hervorragende Musikerin und trat gemeinsam mit ihrem Bruder auf."
},
{
  subject: "Erfindungen",
  title: "Die Erfindung, die das Wissen befreite",
  text: [
    "Vor rund 600 Jahren waren Bücher kostbare Einzelstücke. Mönche und Schreiber kopierten sie mühsam mit der Hand. Für eine einzige Bibel brauchte man oft Jahre.",
    "Um 1450 entwickelte Johannes Gutenberg in Mainz ein neues Verfahren. Er goss einzelne Buchstaben aus Metall, die sogenannten beweglichen Lettern. Diese konnte man zu Wörtern und ganzen Seiten zusammensetzen, drucken und danach für die nächste Seite wiederverwenden.",
    "Sein berühmtestes Werk ist die Gutenberg-Bibel, gedruckt um 1455. Etwa 180 Stück entstanden, rund 49 davon sind bis heute erhalten.",
    "Plötzlich ließen sich Bücher schnell und günstig vervielfältigen. Wissen verbreitete sich in ganz Europa – oft vergleicht man das mit der Wirkung des Internets in unserer Zeit."
  ],
  question: "Was war das Besondere an Gutenbergs Erfindung?",
  answers: ["Einzelne Metallbuchstaben, die man immer wieder neu zusammensetzen konnte", "Er hat das Papier erfunden", "Er konnte besonders schnell mit der Hand schreiben", "Er druckte nur Bilder, keine Texte"],
  hint: "Diese konnte man zu Wörtern und ganzen Seiten zusammensetzen, drucken und danach für die nächste Seite wiederverwenden.",
  explain: "Weil die Buchstaben wiederverwendbar waren, wurde Drucken schnell und billig."
},
{
  subject: "Sprache",
  title: "Pleite, Schlamassel und Ganove",
  text: [
    "Viele Wörter, die wir täglich verwenden, haben eine lange Reise hinter sich. Einige stammen aus dem Jiddischen, der Sprache, die Juden in Mittel- und Osteuropa jahrhundertelang sprachen.",
    "Nimm das Wort „pleite“. Es geht auf ein hebräisches Wort für „Flucht“ zurück. Wer früher seine Schulden nicht mehr bezahlen konnte, machte sich oft aus dem Staub. Er ging also pleite – auf die Flucht vor seinen Gläubigern.",
    "Auch der „Schlamassel“ kommt aus dem Jiddischen. Er bedeutet so viel wie Unglück und ist das Gegenteil von „Massel“, dem Glück. Wer Massel hat, hat also Glück gehabt.",
    "Ebenso stammen „Ganove“, „meschugge“ oder „Tacheles reden“ aus dieser Sprache. Viele dieser Wörter gelangten über Händler und Märkte in die Alltagssprache."
  ],
  question: "Was bedeutete das Wort „pleite“ ursprünglich?",
  answers: ["Flucht", "Hunger", "Leerer Geldbeutel", "Glück"],
  hint: "Es geht auf ein hebräisches Wort für „Flucht“ zurück.",
  explain: "Wer pleite ging, floh ursprünglich vor seinen Gläubigern."
},
{
  subject: "Österreichische Geschichte",
  title: "Österreich ist frei!",
  text: [
    "Nach dem Zweiten Weltkrieg war Österreich zehn Jahre lang von den vier Siegermächten besetzt: den USA, der Sowjetunion, Großbritannien und Frankreich. Auch Wien war in Zonen aufgeteilt.",
    "Erst nach zähen Verhandlungen kam die Wende. Am 15. Mai 1955 unterzeichneten die Außenminister der vier Mächte und Österreichs im Schloss Belvedere in Wien den Staatsvertrag. Außenminister Leopold Figl zeigte das Dokument danach vom Balkon aus der jubelnden Menge.",
    "Der Vertrag gab Österreich seine volle Freiheit zurück. Im Herbst verließen die letzten Besatzungssoldaten das Land.",
    "Am 26. Oktober 1955 beschloss das Parlament die immerwährende Neutralität. An diesen Tag erinnert seit 1965 der Nationalfeiertag."
  ],
  question: "Woran erinnert der Nationalfeiertag am 26. Oktober?",
  answers: ["An den Beschluss der immerwährenden Neutralität", "An die Unterzeichnung des Staatsvertrags", "An das Kriegsende 1945", "An die Gründung der Stadt Wien"],
  hint: "Am 26. Oktober 1955 beschloss das Parlament die immerwährende Neutralität.",
  explain: "Der Staatsvertrag wurde schon im Mai unterzeichnet – der 26. Oktober steht für die Neutralität."
},
{
  subject: "Weltwissen",
  title: "Die Mauer und der Mond",
  text: [
    "Die Chinesische Mauer ist das längste Bauwerk der Welt. Sie ist keine durchgehende Mauer, sondern ein Netz aus vielen Abschnitten, die über rund 2.000 Jahre hinweg gebaut wurden. Zählt man alle zusammen, kommt man auf über 20.000 Kilometer.",
    "Die gut erhaltenen Teile, die Reisende heute besuchen, stammen meist aus dem 15. bis 17. Jahrhundert. Sie sollten das Reich vor Reitervölkern aus dem Norden schützen.",
    "Hartnäckig hält sich die Behauptung, man könne die Mauer vom Mond aus mit bloßem Auge sehen. Das stimmt nicht. Die Mauer ist zwar sehr lang, aber nur wenige Meter breit und hat fast dieselbe Farbe wie die Landschaft. Selbst von einer Raumstation aus ist sie ohne Hilfsmittel kaum zu erkennen."
  ],
  question: "Was stimmt über die Chinesische Mauer?",
  answers: ["Vom Mond aus kann man sie mit bloßem Auge nicht sehen", "Sie ist eine einzige, durchgehende Mauer", "Sie wurde in nur 50 Jahren gebaut", "Sie ist leuchtend rot und deshalb weithin sichtbar"],
  hint: "Hartnäckig hält sich die Behauptung, man könne die Mauer vom Mond aus mit bloßem Auge sehen. Das stimmt nicht.",
  explain: "Die Mauer ist viel zu schmal und zu unauffällig gefärbt, um aus so großer Entfernung erkennbar zu sein."
},
{
  subject: "Physik",
  title: "Warum schwimmt ein Schiff aus Stahl?",
  text: [
    "Ein Stahlnagel sinkt im Wasser sofort. Ein riesiges Containerschiff aus Tausenden Tonnen Stahl dagegen schwimmt. Wie geht das?",
    "Die Antwort fand schon der griechische Gelehrte Archimedes vor über 2.000 Jahren. Jeder Körper im Wasser verdrängt Wasser, er schiebt es also zur Seite. Das Wasser drückt dafür mit einer Kraft nach oben, dem Auftrieb. Dieser Auftrieb ist genau so groß wie das Gewicht des verdrängten Wassers.",
    "Der Trick des Schiffes ist seine Form. Sein Rumpf ist hohl und mit Luft gefüllt. Dadurch verdrängt er sehr viel Wasser, ohne selbst entsprechend schwer zu sein. Solange das verdrängte Wasser mehr wiegt als das Schiff, schwimmt es.",
    "Der Nagel dagegen ist klein und massiv. Er verdrängt nur wenig Wasser – zu wenig, um sein Gewicht zu tragen."
  ],
  question: "Warum schwimmt das Schiff, der Nagel aber nicht?",
  answers: ["Der hohle Rumpf verdrängt viel Wasser, das mehr wiegt als das Schiff", "Stahl wird im Meerwasser leichter", "Der Motor hält das Schiff an der Oberfläche", "Große Dinge schwimmen immer"],
  hint: "Solange das verdrängte Wasser mehr wiegt als das Schiff, schwimmt es.",
  explain: "Entscheidend ist nicht das Material, sondern wie viel Wasser verdrängt wird."
},
{
  subject: "Natur",
  title: "Die weite Reise der Störche",
  text: [
    "Im Frühling kehren die Weißstörche zurück. In Österreich besonders bekannt ist die Stadt Rust am Neusiedler See, wo viele Paare auf den Dächern brüten.",
    "Im August brechen sie wieder in ihr Winterquartier in Afrika auf. Die meisten österreichischen Störche nehmen dabei die Ostroute: über den Balkan, den Bosporus bei Istanbul und den Nahen Osten bis nach Ost- und Südafrika. Manche legen dabei über 10.000 Kilometer zurück.",
    "Warum dieser Umweg, statt einfach über das Mittelmeer zu fliegen? Störche sind Segelflieger. Sie lassen sich von aufsteigender warmer Luft in die Höhe tragen und gleiten dann weiter. Diese warmen Aufwinde entstehen über Land, kaum aber über dem offenen Meer. Darum meiden Störche lange Strecken über Wasser."
  ],
  question: "Warum fliegen Störche nicht einfach quer über das Mittelmeer?",
  answers: ["Über dem Meer fehlen die warmen Aufwinde zum Segeln", "Sie fürchten sich vor Schiffen", "Sie müssen unterwegs Fische fangen", "Über dem Meer ist es zu kalt"],
  hint: "Diese warmen Aufwinde entstehen über Land, kaum aber über dem offenen Meer.",
  explain: "Ohne Aufwinde müssten Störche ständig mit den Flügeln schlagen – das kostet viel zu viel Kraft."
},
{
  subject: "Kunst",
  title: "Gold auf Leinwand: Klimts „Kuss“",
  text: [
    "Gustav Klimt wurde 1862 in Baumgarten bei Wien geboren. Sein Vater war Goldgraveur – vielleicht stammt daher seine Liebe zum Gold.",
    "1897 gründete Klimt mit anderen Künstlern die Wiener Secession. Sie wollten sich vom altmodischen Kunstbetrieb lösen und Neues wagen. Ihr Leitspruch steht bis heute über dem Eingang des Secessionsgebäudes: „Der Zeit ihre Kunst, der Kunst ihre Freiheit.“",
    "Sein berühmtestes Bild, „Der Kuss“, malte Klimt 1907 und 1908. Ein Liebespaar umarmt sich auf einer Blumenwiese, eingehüllt in prächtige Gewänder mit echtem Blattgold. Schon kurz nach der Fertigstellung kaufte der Staat das Gemälde. Heute hängt es im Oberen Belvedere in Wien."
  ],
  question: "Wo kann man „Der Kuss“ heute sehen?",
  answers: ["Im Oberen Belvedere in Wien", "Im Secessionsgebäude", "Im Louvre in Paris", "Im Geburtshaus von Klimt"],
  hint: "Heute hängt es im Oberen Belvedere in Wien.",
  explain: "Der Staat kaufte das Bild schon 1908 – seither gehört es Österreich."
},
{
  subject: "Erfindungen",
  title: "Das Pferd frisst keinen Gurkensalat",
  text: [
    "Wer hat das Telefon erfunden? Meist fällt der Name Alexander Graham Bell. Er meldete 1876 in den USA ein Patent an und machte daraus ein erfolgreiches Geschäft.",
    "Doch schon 1861 führte der deutsche Lehrer Philipp Reis in Frankfurt ein Gerät vor, mit dem er Töne über einen Draht übertrug. Er nannte es „Telephon“. Um zu zeigen, dass wirklich gesprochene Worte ankamen, wählte er absichtlich einen unsinnigen Satz, den niemand erraten konnte: „Das Pferd frisst keinen Gurkensalat.“",
    "Die Sprache kam allerdings noch sehr undeutlich an. Reis starb 1874, bevor er sein Gerät verbessern konnte. Bell gelang es schließlich, die Stimme klar zu übertragen, und das Telefon eroberte die Welt."
  ],
  question: "Warum wählte Philipp Reis einen unsinnigen Satz?",
  answers: ["Damit niemand den Satz erraten konnte", "Weil er Pferde besonders mochte", "Weil kurze Sätze schneller übertragen werden", "Es war ein Geheimcode für Bell"],
  hint: "wählte er absichtlich einen unsinnigen Satz, den niemand erraten konnte",
  explain: "Ein bekannter Satz hätte erraten werden können – so war klar, dass er wirklich übertragen wurde."
},
{
  subject: "Sprache",
  title: "Paradeiser bleiben Paradeiser",
  text: [
    "Als Österreich 1995 der Europäischen Union beitrat, gab es eine besondere Sorge: Würden auf den Etiketten bald nur noch bundesdeutsche Wörter stehen? Tomaten statt Paradeiser, Kartoffeln statt Erdäpfel?",
    "Darum wurde im Beitrittsvertrag ein eigenes Protokoll festgehalten. Es nennt 23 typisch österreichische Ausdrücke für Lebensmittel, die gleichberechtigt neben den bundesdeutschen Wörtern stehen. Dazu gehören Erdäpfel, Paradeiser, Marillen, Karfiol, Topfen, Ribisel und Kren.",
    "Solche österreichischen Wörter nennt man Austriazismen. Sie sind kein Dialekt, sondern gehören zur österreichischen Standardsprache, genauso wie „Jänner“ für Januar oder „heuer“ für dieses Jahr."
  ],
  question: "Was wurde beim EU-Beitritt festgehalten?",
  answers: ["23 österreichische Wörter für Lebensmittel sind gleichberechtigt", "Alle Etiketten müssen auf Englisch sein", "Paradeiser dürfen nicht mehr verkauft werden", "Österreich übernimmt alle bundesdeutschen Wörter"],
  hint: "Es nennt 23 typisch österreichische Ausdrücke für Lebensmittel, die gleichberechtigt neben den bundesdeutschen Wörtern stehen.",
  explain: "Darum darf auf österreichischen Packungen weiterhin „Marillen“ stehen."
}
];

// Englisch: ein Satz pro Tag. "say" ist eine Aussprachehilfe in deutscher Schreibweise,
// die GROSS geschriebene Silbe wird betont.
window.SENTENCES = [
  { en: "Good morning, how are you?", de: "Guten Morgen, wie geht es dir?", say: "Gud MOR-ning, hau AR ju?" },
  { en: "Could you help me, please?", de: "Könnten Sie mir bitte helfen?", say: "Kud ju HELP mi, pliis?" },
  { en: "Where is the train station?", de: "Wo ist der Bahnhof?", say: "Wär is dhe TREIN-stei-schn?" },
  { en: "I would like a cup of tea.", de: "Ich hätte gern eine Tasse Tee.", say: "Ai wud LAIK e KAP ow TII." },
  { en: "How much does this cost?", de: "Wie viel kostet das?", say: "Hau MATSCH das dhis KOST?" },
  { en: "Nice to meet you.", de: "Schön, Sie kennenzulernen.", say: "Nais tu MIIT ju." },
  { en: "What time is it?", de: "Wie spät ist es?", say: "Wott TAIM is it?" },
  { en: "The weather is lovely today.", de: "Das Wetter ist heute herrlich.", say: "Dhe WE-dher is LAW-li tu-DEI." },
  { en: "Can I pay by card?", de: "Kann ich mit Karte zahlen?", say: "Kän ai PEI bai KAARD?" },
  { en: "I don't understand.", de: "Ich verstehe das nicht.", say: "Ai dount an-der-STÄND." },
  { en: "Could you speak more slowly, please?", de: "Könnten Sie bitte langsamer sprechen?", say: "Kud ju SPIIK mor SLOU-li, pliis?" },
  { en: "Thank you very much for your help.", de: "Vielen Dank für Ihre Hilfe.", say: "Thänk ju WE-ri matsch for jor HELP." },
  { en: "Have a nice day!", de: "Einen schönen Tag noch!", say: "Häw e nais DEI!" },
  { en: "See you tomorrow.", de: "Bis morgen.", say: "Sii ju tu-MO-rou." }
];

// Die Gewinnleiter: jeden Tag eine Frage aus jeder der fünf Stufen (leicht bis schwer).
// Die richtige Antwort steht immer an erster Stelle – die App mischt.
window.QUIZ = [
 [ // Stufe 1 – 100 €
  ["Wie viele Tage hat ein Schaltjahr?", "366", "365", "364", "360"],
  ["Welche Farbe entsteht, wenn man Blau und Gelb mischt?", "Grün", "Orange", "Violett", "Braun"],
  ["Wie heißt die Hauptstadt von Italien?", "Rom", "Mailand", "Neapel", "Venedig"],
  ["Wie viele Beine hat eine Spinne?", "Acht", "Sechs", "Zehn", "Zwölf"],
  ["In welchem Bundesland liegt Graz?", "Steiermark", "Kärnten", "Burgenland", "Salzburg"],
  ["Was misst ein Thermometer?", "Die Temperatur", "Den Luftdruck", "Die Windstärke", "Die Luftfeuchtigkeit"],
  ["Wie heißt der höchste Berg Österreichs?", "Großglockner", "Dachstein", "Wildspitze", "Schneeberg"],
  ["Welcher Fluss fließt durch Wien?", "Donau", "Mur", "Inn", "Enns"],
  ["Wie viele Spieler einer Fußballmannschaft stehen gleichzeitig auf dem Feld?", "Elf", "Zehn", "Neun", "Zwölf"],
  ["Wer begleitet in Österreich den Nikolaus?", "Der Krampus", "Das Christkind", "Der Osterhase", "Der Weihnachtsmann"],
  ["Wie viele Tasten hat ein gewöhnliches Klavier?", "88", "64", "100", "72"],
  ["In welcher Stadt steht der Eiffelturm?", "Paris", "Lyon", "Brüssel", "Marseille"],
  ["Welcher Planet wird „der Rote Planet“ genannt?", "Mars", "Venus", "Jupiter", "Saturn"],
  ["Welcher Feiertag ist in Österreich am 1. Mai?", "Staatsfeiertag", "Nationalfeiertag", "Allerheiligen", "Fronleichnam"],
  ["Wie nennt man ein Dreieck mit drei gleich langen Seiten?", "Gleichseitig", "Rechtwinkelig", "Stumpfwinkelig", "Unregelmäßig"]
 ],
 [ // Stufe 2 – 1.000 €
  ["Wer komponierte den Walzer „An der schönen blauen Donau“?", "Johann Strauss (Sohn)", "Wolfgang Amadeus Mozart", "Joseph Haydn", "Franz Schubert"],
  ["Welches Gas nehmen Pflanzen für die Fotosynthese auf?", "Kohlendioxid", "Sauerstoff", "Stickstoff", "Helium"],
  ["In welchem Land liegt die Stadt Krakau?", "Polen", "Tschechien", "Ungarn", "Slowakei"],
  ["Wie viele Bundesländer hat Österreich?", "Neun", "Acht", "Zehn", "Sieben"],
  ["Welcher ist der größte Ozean der Erde?", "Pazifischer Ozean", "Atlantischer Ozean", "Indischer Ozean", "Arktischer Ozean"],
  ["Wer malte die „Mona Lisa“?", "Leonardo da Vinci", "Michelangelo", "Raffael", "Rembrandt"],
  ["Wo steht das Wiener Riesenrad?", "Im Prater", "Im Augarten", "In Schönbrunn", "Beim Belvedere"],
  ["Wie viele Gramm hat ein Dekagramm?", "10", "100", "1", "1.000"],
  ["Welcher Vogel gilt als Symbol des Friedens?", "Die Taube", "Der Adler", "Der Storch", "Die Eule"],
  ["Was ist die Hauptzutat von Guacamole?", "Avocado", "Paradeiser", "Erbsen", "Zucchini"],
  ["Wie heißt die Hauptstadt von Kanada?", "Ottawa", "Toronto", "Montreal", "Vancouver"],
  ["Wie viele Zähne hat ein Erwachsener mit Weisheitszähnen normalerweise?", "32", "28", "30", "36"],
  ["Wer schrieb das Drama „Faust“?", "Johann Wolfgang von Goethe", "Friedrich Schiller", "Gotthold Ephraim Lessing", "Heinrich Heine"],
  ["In welchem Jahr fiel die Berliner Mauer?", "1989", "1987", "1991", "1985"],
  ["Welches Edelmetall hat das chemische Zeichen Au?", "Gold", "Silber", "Platin", "Kupfer"]
 ],
 [ // Stufe 3 – 10.000 €
  ["Welcher Kaiser regierte Österreich 68 Jahre lang?", "Franz Joseph I.", "Karl I.", "Ferdinand I.", "Leopold II."],
  ["Wie lautet der eigentliche Vorname von Kaiserin „Sisi“?", "Elisabeth", "Sophie", "Maria", "Amalie"],
  ["Welches Land hat seit 2023 die meisten Einwohner der Welt?", "Indien", "China", "USA", "Indonesien"],
  ["Was gibt ein „Lichtjahr“ an?", "Eine Entfernung", "Eine Zeitspanne", "Eine Helligkeit", "Eine Temperatur"],
  ["Wer entwickelte die Relativitätstheorie?", "Albert Einstein", "Isaac Newton", "Max Planck", "Niels Bohr"],
  ["Wie viele Sterne hat die Flagge der Europäischen Union?", "12", "15", "27", "10"],
  ["Welches Bundesland grenzt an keinen anderen Staat?", "Wien", "Salzburg", "Kärnten", "Burgenland"],
  ["Welches ist das größte heute lebende Tier?", "Der Blauwal", "Der Afrikanische Elefant", "Der Pottwal", "Der Walhai"],
  ["Welcher Planet ist für seine auffälligen Ringe bekannt?", "Saturn", "Mars", "Merkur", "Venus"],
  ["Welcher Maler schnitt sich einen Teil seines Ohrs ab?", "Vincent van Gogh", "Claude Monet", "Pablo Picasso", "Gustav Klimt"],
  ["Wie heißt die Hauptstadt von Australien?", "Canberra", "Sydney", "Melbourne", "Perth"],
  ["Was ist ein „Palindrom“?", "Ein Wort, das vorwärts und rückwärts gleich lautet", "Ein sehr langes Gedicht", "Ein Wort mit zwei Bedeutungen", "Ein Wort ohne Vokale"],
  ["Welches Vitamin bildet der Körper mithilfe von Sonnenlicht?", "Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B12"],
  ["Wer betrat 1969 als erster Mensch den Mond?", "Neil Armstrong", "Buzz Aldrin", "Juri Gagarin", "Michael Collins"],
  ["Wie viele Saiten hat eine gewöhnliche Geige?", "Vier", "Fünf", "Sechs", "Drei"]
 ],
 [ // Stufe 4 – 100.000 €
  ["In welchem Jahr trat Österreich der Europäischen Union bei?", "1995", "1989", "1999", "2002"],
  ["Welcher ist der größte See, der vollständig in Österreich liegt?", "Attersee", "Traunsee", "Wörthersee", "Mondsee"],
  ["Welche Stadt war vor Tokio über 1.000 Jahre lang Kaiserstadt Japans?", "Kyoto", "Osaka", "Hiroshima", "Sapporo"],
  ["Welches chemische Element hat das Zeichen „Fe“?", "Eisen", "Fluor", "Phosphor", "Blei"],
  ["Wer schrieb den Roman „Der Mann ohne Eigenschaften“?", "Robert Musil", "Stefan Zweig", "Joseph Roth", "Arthur Schnitzler"],
  ["Wer entdeckte das Penicillin?", "Alexander Fleming", "Louis Pasteur", "Robert Koch", "Marie Curie"],
  ["Wie heißt der höchste Berg Afrikas?", "Kilimandscharo", "Mount Kenia", "Atlas", "Ruwenzori"],
  ["Welche Sprache hat weltweit die meisten Muttersprachler?", "Chinesisch (Mandarin)", "Englisch", "Spanisch", "Hindi"],
  ["In welcher Stadt wurde Ludwig van Beethoven geboren?", "Bonn", "Wien", "Salzburg", "Leipzig"],
  ["Wie heißt die Wissenschaft von den Pilzen?", "Mykologie", "Ornithologie", "Entomologie", "Geologie"],
  ["Welcher Komponist wurde in Rohrau in Niederösterreich geboren?", "Joseph Haydn", "Franz Schubert", "Anton Bruckner", "Franz Liszt"],
  ["Wie viele Spieler einer Volleyballmannschaft stehen gleichzeitig auf dem Feld?", "Sechs", "Fünf", "Sieben", "Acht"],
  ["Was ist die kleinste Primzahl?", "2", "1", "3", "0"],
  ["Welche Stadt wird „die Ewige Stadt“ genannt?", "Rom", "Athen", "Jerusalem", "Istanbul"],
  ["In welchem Jahr wurde in Österreich erstmals die Republik ausgerufen?", "1918", "1945", "1867", "1934"]
 ],
 [ // Stufe 5 – 1 Million €
  ["Bei wie viel Grad Fahrenheit gefriert Wasser?", "32", "0", "100", "212"],
  ["Welcher Wiener Physiker ist für seine berühmte Wellengleichung bekannt?", "Erwin Schrödinger", "Ludwig Boltzmann", "Ernst Mach", "Wolfgang Pauli"],
  ["Wie viele Knochen hat ein erwachsener Mensch ungefähr?", "206", "156", "256", "306"],
  ["Welcher dieser Flüsse mündet bei Passau in die Donau?", "Inn", "Enns", "Traun", "Salzach"],
  ["In welchem Jahr wurde die Universität Wien gegründet?", "1365", "1492", "1683", "1155"],
  ["Wie heißt die Hauptstadt der Mongolei?", "Ulan Bator", "Astana", "Bischkek", "Taschkent"],
  ["Wer schrieb „Die letzten Tage der Menschheit“?", "Karl Kraus", "Franz Kafka", "Hugo von Hofmannsthal", "Peter Altenberg"],
  ["Welches Element kommt im Universum am häufigsten vor?", "Wasserstoff", "Sauerstoff", "Helium", "Kohlenstoff"],
  ["Welches Land hat die längste Küstenlinie der Welt?", "Kanada", "Russland", "Australien", "Norwegen"],
  ["Welches Gebäck soll der Legende nach an die Wiener Türkenbelagerung von 1683 erinnern?", "Das Kipferl", "Der Krapfen", "Die Sachertorte", "Der Apfelstrudel"],
  ["In welchem Jahr endete die zweite Wiener Türkenbelagerung?", "1683", "1529", "1715", "1648"],
  ["Auf welchem Planeten geht die Sonne im Westen auf?", "Venus", "Mars", "Jupiter", "Merkur"],
  ["Wer war der erste Bundespräsident der Zweiten Republik?", "Karl Renner", "Theodor Körner", "Adolf Schärf", "Leopold Figl"],
  ["Was ist die Quadratwurzel aus 169?", "13", "12", "14", "17"],
  ["Wer komponierte die Oper „Der Rosenkavalier“?", "Richard Strauss", "Johann Strauss", "Gustav Mahler", "Richard Wagner"]
 ]
];
