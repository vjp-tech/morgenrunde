// Inhalte der Morgenrunde. Neue Texte, Sätze oder Fragen einfach ergänzen.
//
// LESEN & VERSTEHEN: Jedes Thema gehört zu einem Gebiet (cat) und hat drei Fassungen:
//   leicht, mittel, schwer. Gebiete: "wissenschaft", "kultur", "geschichte", "geografie".
// Bei jeder Fassung: "hint" muss wortwörtlich im Text vorkommen (diese Stelle wird bei der Hilfe markiert).
// Bei jeder Frage steht die richtige Antwort immer an erster Stelle – die App mischt die Reihenfolge.

window.ARTICLES = [
 {
  "cat": "geschichte",
  "leicht": {
   "title": "Maria Theresia",
   "text": [
    "Maria Theresia lebte vor fast 300 Jahren. Ihr Vater war Kaiser Karl VI. Er hatte keinen Sohn, nur Töchter.",
    "Damals durften eigentlich nur Männer herrschen. Doch der Vater sorgte vor: Ein Gesetz erlaubte seiner Tochter, das Erbe zu übernehmen. So wurde Maria Theresia mit 23 Jahren Herrscherin.",
    "Sie hatte 16 Kinder. Und sie führte die Schulpflicht ein: Alle Kinder sollten lesen, schreiben und rechnen lernen."
   ],
   "question": "Warum durfte Maria Theresia herrschen, obwohl sie eine Frau war?",
   "answers": [
    "Ihr Vater sorgte mit einem Gesetz dafür",
    "Sie gewann eine Wahl",
    "Ihr Bruder verzichtete",
    "Der Papst bestimmte es"
   ],
   "hint": "Ein Gesetz erlaubte seiner Tochter, das Erbe zu übernehmen.",
   "explain": "Dieses Gesetz hieß Pragmatische Sanktion."
  },
  "mittel": {
   "title": "Die Frau, die eigentlich nicht erben sollte",
   "text": [
    "Als Kaiser Karl VI. im Jahr 1740 starb, hatte er keinen Sohn. Damit stand das Haus Habsburg vor einem Problem, denn bis dahin durften nur Männer das Erbe antreten. Karl hatte jedoch vorgesorgt: Mit einem Hausgesetz, der Pragmatischen Sanktion, sollte auch seine Tochter Maria Theresia erben dürfen.",
    "Viele Nachbarn hielten sich nicht an diese Abmachung. Kaum war Maria Theresia mit 23 Jahren an der Macht, griffen Preußen und andere Länder an. Im Österreichischen Erbfolgekrieg verlor sie zwar Schlesien, behauptete sich aber als Herrscherin.",
    "Danach baute sie ihr Reich gründlich um. Sie ordnete die Verwaltung neu, ließ die Bevölkerung zählen und führte 1774 die allgemeine Schulpflicht ein. Kinder sollten nun lesen, schreiben und rechnen lernen.",
    "Nebenbei brachte Maria Theresia 16 Kinder zur Welt, darunter Marie Antoinette, die spätere Königin von Frankreich. Die Kaiserkrone trug übrigens ihr Mann Franz Stephan. Sie selbst wurde zur Königin von Ungarn und Böhmen gekrönt."
   ],
   "question": "Was führte Maria Theresia im Jahr 1774 ein?",
   "answers": [
    "Die allgemeine Schulpflicht",
    "Das Wahlrecht für Frauen",
    "Die erste Eisenbahn",
    "Die Briefmarke"
   ],
   "hint": "führte 1774 die allgemeine Schulpflicht ein",
   "explain": "Mit der Schulpflicht sollten alle Kinder lesen, schreiben und rechnen lernen."
  },
  "schwer": {
   "title": "Maria Theresia und der Preis der Thronfolge",
   "text": [
    "Kaiser Karl VI. hatte über Jahre ein einziges Ziel verfolgt: Sein Erbe sollte ungeteilt an seine Tochter Maria Theresia gehen. Mit der Pragmatischen Sanktion legte er 1713 fest, dass die habsburgischen Länder unteilbar seien und im Notfall auch in weiblicher Linie vererbt werden dürften. Diese Regelung ließ er sich von den europäischen Mächten bestätigen – mit Zugeständnissen, die ihn teuer zu stehen kamen.",
    "Die Unterschriften waren jedoch wenig wert. Als Karl 1740 starb, marschierte der preußische König Friedrich II. in Schlesien ein, eine der reichsten Provinzen der Monarchie. Andere Mächte schlossen sich an. Die erst 23-jährige Maria Theresia fand Unterstützung vor allem beim ungarischen Adel, dem sie dafür weitreichende Rechte zusicherte.",
    "Am Ende des Österreichischen Erbfolgekriegs behauptete sie ihre Herrschaft, Schlesien aber blieb verloren. Diese Erfahrung prägte ihre weitere Regierung: Sie ließ Verwaltung, Heer und Steuerwesen straffen, um das Reich widerstandsfähiger zu machen. 1774 folgte die allgemeine Schulpflicht.",
    "Kaiserin war Maria Theresia übrigens nur als Ehefrau. Gekrönter Kaiser war ihr Mann Franz Stephan; sie selbst trug die Kronen von Ungarn und Böhmen."
   ],
   "question": "Welche Lehre zog Maria Theresia aus dem Erbfolgekrieg?",
   "answers": [
    "Sie stärkte Verwaltung, Heer und Steuerwesen",
    "Sie vertraute fortan ganz auf Verträge",
    "Sie schenkte Schlesien an Ungarn",
    "Sie trat als Herrscherin zurück"
   ],
   "hint": "Sie ließ Verwaltung, Heer und Steuerwesen straffen, um das Reich widerstandsfähiger zu machen.",
   "explain": "Die Verträge ihres Vaters hatten sie nicht geschützt – ein starker Staat sollte es künftig tun."
  }
 },
 {
  "cat": "geografie",
  "leicht": {
   "title": "Der Amazonas",
   "text": [
    "Der Amazonas ist ein riesiger Fluss in Südamerika. Kein anderer Fluss der Welt führt so viel Wasser.",
    "Er fließt durch den größten Regenwald der Erde. Dort leben unzählige Tiere, zum Beispiel ein rosa Delfin.",
    "Über den Amazonas führt keine einzige Brücke. Wer auf die andere Seite will, fährt mit dem Boot."
   ],
   "question": "Wie kommt man über den Amazonas?",
   "answers": [
    "Mit dem Boot",
    "Über eine große Brücke",
    "Durch einen Tunnel",
    "Mit der Eisenbahn"
   ],
   "hint": "Wer auf die andere Seite will, fährt mit dem Boot.",
   "explain": "Weil es keine Brücke gibt, sind Boote und Fähren das wichtigste Verkehrsmittel."
  },
  "mittel": {
   "title": "Ein Fluss ohne Brücke",
   "text": [
    "Der Amazonas in Südamerika ist der wasserreichste Fluss der Erde. Etwa ein Fünftel des gesamten Süßwassers, das weltweit über Flüsse ins Meer strömt, stammt aus ihm.",
    "Ob er auch der längste Fluss ist, darüber streiten Fachleute bis heute. Je nachdem, wo man die Quelle ansetzt, liegt einmal der Nil und einmal der Amazonas vorne. Beide sind deutlich länger als 6.000 Kilometer.",
    "Besonders erstaunlich: Über den Hauptstrom des Amazonas führt keine einzige Brücke. Er fließt größtenteils durch dichten Regenwald, in den kaum Straßen führen, und verändert in der Regenzeit seine Breite gewaltig. Wer ans andere Ufer will, nimmt das Boot oder die Fähre.",
    "Rund um den Fluss liegt das größte Regenwaldgebiet der Welt. Dort leben unzählige Tier- und Pflanzenarten, darunter der rosa Amazonasdelfin."
   ],
   "question": "Warum führt keine Brücke über den Amazonas?",
   "answers": [
    "Er fließt meist durch Regenwald ohne Straßen und ändert seine Breite stark",
    "Brücken sind dort gesetzlich verboten",
    "Das Wasser ist zu salzig für Stahl",
    "Die Delfine würden gestört"
   ],
   "hint": "Er fließt größtenteils durch dichten Regenwald, in den kaum Straßen führen, und verändert in der Regenzeit seine Breite gewaltig.",
   "explain": "Ohne Straßen gäbe es keinen Verkehr für eine Brücke, und das wechselnde Ufer macht den Bau sehr schwierig."
  },
  "schwer": {
   "title": "Der Amazonas – ein Fluss, der sich nicht bändigen lässt",
   "text": [
    "Der Amazonas entwässert ein Gebiet, das größer ist als halb Europa. An seiner Mündung in den Atlantik strömt so viel Süßwasser ins Meer, dass es den Salzgehalt noch weit draußen spürbar verringert. Etwa ein Fünftel des Süßwassers, das weltweit über Flüsse ins Meer gelangt, stammt aus diesem einen Strom.",
    "Wie lang er ist, lässt sich gar nicht so leicht sagen. Je nachdem, welchen der vielen Quellflüsse in den Anden man als Ursprung zählt, liegt einmal der Nil, einmal der Amazonas vorne. Fachleute streiten darüber seit Jahrzehnten.",
    "Ein Rekord steht dagegen fest: Über den Hauptstrom führt keine Brücke. Das liegt nicht an fehlender Technik. Der Fluss fließt großteils durch dünn besiedelten Regenwald, in den kaum Straßen führen – für wen sollte man also eine Brücke bauen? Dazu kommt, dass er in der Regenzeit kilometerweit über die Ufer tritt. Wo das Ufer im Sommer liegt, steht im Winter oft Wasser. Für eine Brücke müsste man also nicht nur einen Fluss, sondern ein ganzes Überschwemmungsgebiet überspannen."
   ],
   "question": "Warum wäre eine Brücke über den Amazonas so aufwendig?",
   "answers": [
    "Sie müsste ein großes Überschwemmungsgebiet überspannen",
    "Brückenbau ist in Südamerika unbekannt",
    "Das Wasser ist zu salzig",
    "Der Nil wäre dann länger"
   ],
   "hint": "Für eine Brücke müsste man also nicht nur einen Fluss, sondern ein ganzes Überschwemmungsgebiet überspannen.",
   "explain": "Weil der Fluss in der Regenzeit weit über die Ufer tritt, gibt es kein festes Ufer für Brückenpfeiler."
  }
 },
 {
  "cat": "wissenschaft",
  "leicht": {
   "title": "Warum ist der Himmel blau?",
   "text": [
    "Das Licht der Sonne sieht weiß aus. In Wirklichkeit steckt darin aber jede Farbe des Regenbogens.",
    "Die Luft lenkt das blaue Licht besonders stark ab und verteilt es über den ganzen Himmel. Darum sehen wir den Himmel blau.",
    "Am Abend steht die Sonne tief. Das Licht muss einen langen Weg durch die Luft nehmen, und dabei geht das Blau verloren. Übrig bleiben Gelb, Orange und Rot."
   ],
   "question": "Welche Farbe lenkt die Luft besonders stark ab?",
   "answers": [
    "Blau",
    "Rot",
    "Gelb",
    "Grün"
   ],
   "hint": "Die Luft lenkt das blaue Licht besonders stark ab",
   "explain": "Weil das Blau überall verteilt wird, leuchtet der ganze Himmel blau."
  },
  "mittel": {
   "title": "Warum ist der Himmel blau?",
   "text": [
    "Sonnenlicht wirkt weiß, besteht aber aus allen Farben des Regenbogens. Das sieht man, wenn Licht durch ein Glasprisma oder durch Regentropfen fällt.",
    "Auf dem Weg durch die Luft trifft das Licht auf winzige Teilchen, vor allem auf Stickstoff und Sauerstoff. Sie lenken das Licht in alle Richtungen ab. Man nennt das Streuung. Blaues Licht wird dabei viel stärker gestreut als rotes. Deshalb kommt blaues Licht von überall am Himmel zu uns, und der Himmel leuchtet blau.",
    "Am Abend steht die Sonne tief. Ihr Licht muss nun einen viel längeren Weg durch die Luft zurücklegen. Unterwegs wird das Blau fast vollständig herausgestreut, übrig bleiben vor allem Gelb, Orange und Rot. So entsteht das Abendrot.",
    "Auf dem Mond gibt es keine Luft. Dort ist der Himmel selbst am helllichten Tag schwarz."
   ],
   "question": "Warum ist der Himmel am Abend oft rot?",
   "answers": [
    "Das Licht hat einen längeren Weg durch die Luft, dabei geht das Blau verloren",
    "Die Sonne kühlt am Abend ab und leuchtet deshalb rot",
    "Rotes Licht wird am stärksten gestreut",
    "Der Mond spiegelt rotes Licht zur Erde"
   ],
   "hint": "Ihr Licht muss nun einen viel längeren Weg durch die Luft zurücklegen.",
   "explain": "Je länger der Weg durch die Luft, desto mehr Blau wird herausgestreut – Rot und Orange bleiben übrig."
  },
  "schwer": {
   "title": "Blauer Himmel, rotes Abendlicht – und ein schwarzer Mond",
   "text": [
    "Sonnenlicht ist eine Mischung aus allen Farben. Was wir als Farbe wahrnehmen, hängt von der Wellenlänge des Lichts ab: Blaues Licht schwingt in kurzen, rotes Licht in langen Wellen.",
    "Trifft Licht auf die winzigen Moleküle der Luft, wird ein Teil davon in alle Richtungen abgelenkt. Physiker sprechen von Streuung, genauer von Rayleigh-Streuung, benannt nach dem britischen Physiker Lord Rayleigh. Entscheidend ist: Kurzwelliges Licht wird um ein Vielfaches stärker gestreut als langwelliges. Das Blau wird also kreuz und quer über den Himmel verteilt und erreicht uns aus allen Richtungen.",
    "Warum ist der Himmel dann nicht violett, obwohl violettes Licht noch kürzer ist? Zum einen enthält das Sonnenlicht weniger Violett, zum anderen reagieren unsere Augen darauf weniger empfindlich.",
    "Am Abend durchquert das Licht eine viel dickere Luftschicht. Bis es uns erreicht, ist das Blau weitgehend herausgestreut – das Abendrot entsteht. Und wo es keine Luft gibt, etwa auf dem Mond, wird nichts gestreut: Der Himmel bleibt selbst bei Sonnenschein schwarz."
   ],
   "question": "Warum ist der Himmel nicht violett, obwohl Violett noch stärker gestreut wird?",
   "answers": [
    "Das Sonnenlicht enthält weniger Violett und unsere Augen sind dafür weniger empfindlich",
    "Violettes Licht gibt es in der Natur nicht",
    "Der Mond verschluckt das violette Licht",
    "Violett wird gar nicht gestreut"
   ],
   "hint": "Zum einen enthält das Sonnenlicht weniger Violett, zum anderen reagieren unsere Augen darauf weniger empfindlich.",
   "explain": "Es kommen also zwei Gründe zusammen – einer liegt bei der Sonne, einer bei uns."
  }
 },
 {
  "cat": "wissenschaft",
  "leicht": {
   "title": "Bienen tanzen",
   "text": [
    "Findet eine Biene viele Blüten, fliegt sie zurück nach Hause in den Bienenstock.",
    "Dort tanzt sie für die anderen Bienen. Der Tanz zeigt, in welche Richtung sie fliegen müssen und wie weit die Blüten entfernt sind.",
    "Herausgefunden hat das ein Forscher aus Wien: Karl von Frisch. Er bekam dafür den Nobelpreis."
   ],
   "question": "Was zeigt die Biene mit ihrem Tanz?",
   "answers": [
    "Wo die Blüten sind",
    "Wie spät es ist",
    "Wer die Königin ist",
    "Wie das Wetter wird"
   ],
   "hint": "Der Tanz zeigt, in welche Richtung sie fliegen müssen und wie weit die Blüten entfernt sind.",
   "explain": "Richtung und Entfernung – mehr brauchen die anderen Bienen nicht."
  },
  "mittel": {
   "title": "Der Tanz der Bienen",
   "text": [
    "Hat eine Honigbiene eine ergiebige Blumenwiese entdeckt, fliegt sie zurück in den Stock und erzählt davon. Nicht mit Worten, sondern mit einem Tanz.",
    "Liegt die Futterquelle weiter entfernt, führt sie den sogenannten Schwänzeltanz auf. Sie läuft eine gerade Strecke und wackelt dabei kräftig mit dem Hinterleib, dann dreht sie eine Schleife und beginnt von vorn. Die Richtung der geraden Strecke zeigt, in welchem Winkel zur Sonne die Blüten liegen. Wie lange die Biene schwänzelt, verrät die Entfernung: Je länger, desto weiter weg ist das Futter.",
    "Entschlüsselt hat diese Bienensprache der Wiener Forscher Karl von Frisch. Für seine Arbeit erhielt er 1973 den Nobelpreis für Medizin.",
    "Die anderen Bienen folgen der Tänzerin dicht auf den Fersen, nehmen den Duft der Blüten auf und fliegen dann selbst los."
   ],
   "question": "Was verrät die Dauer des Schwänzelns?",
   "answers": [
    "Wie weit entfernt das Futter ist",
    "Welche Farbe die Blüten haben",
    "Wie viel Nektar es gibt",
    "Wie spät es ist"
   ],
   "hint": "Wie lange die Biene schwänzelt, verrät die Entfernung",
   "explain": "Je länger die Biene schwänzelt, desto weiter müssen die anderen fliegen."
  },
  "schwer": {
   "title": "Eine Landkarte aus Bewegung",
   "text": [
    "Eine Honigbiene, die eine ergiebige Futterquelle entdeckt hat, kann ihren Stockgenossinnen erstaunlich genau mitteilen, wo diese liegt. Sie tut das im Dunkeln des Stocks, auf einer senkrechten Wabe – und ausschließlich mit Bewegung.",
    "Liegt das Futter nahe, genügt ein einfacher Rundtanz. Bei größeren Entfernungen folgt der Schwänzeltanz: Die Biene läuft eine gerade Strecke und wackelt dabei mit dem Hinterleib, dreht dann abwechselnd links und rechts eine Schleife und beginnt erneut.",
    "Die Richtung der geraden Strecke übersetzt den Sonnenstand. Läuft die Biene senkrecht nach oben, liegt das Futter genau in Richtung Sonne; weicht sie um 40 Grad nach rechts ab, müssen die anderen 40 Grad rechts von der Sonne fliegen. Die Dauer des Schwänzelns verrät die Entfernung.",
    "Entschlüsselt hat diese Sprache der in Wien geborene Zoologe Karl von Frisch. Viele Fachkollegen hielten seine Deutung zunächst für zu kühn. 1973 erhielt er dafür jedoch den Nobelpreis für Medizin."
   ],
   "question": "Die Biene läuft beim Tanz 40 Grad nach rechts von der Senkrechten. Wo liegt das Futter?",
   "answers": [
    "40 Grad rechts von der Sonne",
    "40 Meter entfernt",
    "Genau in Richtung Sonne",
    "40 Grad links vom Stock"
   ],
   "hint": "weicht sie um 40 Grad nach rechts ab, müssen die anderen 40 Grad rechts von der Sonne fliegen",
   "explain": "Die Senkrechte auf der Wabe steht für die Richtung der Sonne."
  }
 },
 {
  "cat": "kultur",
  "leicht": {
   "title": "Der kleine Mozart",
   "text": [
    "Wolfgang Amadeus Mozart wurde 1756 in Salzburg geboren. Schon als kleiner Bub konnte er wunderbar Klavier spielen.",
    "Mit seinen Eltern und seiner Schwester Nannerl reiste er durch Europa. In vielen Städten spielte er vor Königen und Fürsten.",
    "Später lebte Mozart in Wien. Dort schrieb er die Oper „Die Zauberflöte“."
   ],
   "question": "In welcher Stadt wurde Mozart geboren?",
   "answers": [
    "Salzburg",
    "Wien",
    "Linz",
    "Innsbruck"
   ],
   "hint": "Wolfgang Amadeus Mozart wurde 1756 in Salzburg geboren.",
   "explain": "Sein Geburtshaus in der Getreidegasse ist heute ein Museum."
  },
  "mittel": {
   "title": "Ein Wunderkind auf Reisen",
   "text": [
    "Wolfgang Amadeus Mozart kam 1756 in Salzburg zur Welt. Sein Vater Leopold war Musiker am Hof des Fürsterzbischofs und erkannte früh die Begabung seiner Kinder.",
    "Schon mit etwa fünf Jahren schrieb Wolfgang erste kleine Stücke. Bald darauf ging die Familie auf Reisen: Mit den Eltern und seiner älteren Schwester Nannerl spielte der kleine Wolfgang an Fürstenhöfen in München, Wien, Paris und London. Die Fahrten in Kutschen über holprige Straßen dauerten oft Monate.",
    "Das Publikum staunte. Der Bub spielte sogar auf einer Tastatur, die mit einem Tuch verdeckt war.",
    "Später lebte Mozart in Wien, wo Werke wie „Die Zauberflöte“ entstanden. Er starb 1791 mit nur 35 Jahren und hinterließ über 600 Werke."
   ],
   "question": "Mit wem ging der junge Mozart auf Reisen?",
   "answers": [
    "Mit seinen Eltern und seiner Schwester Nannerl",
    "Allein mit einem Diener",
    "Mit dem Fürsterzbischof",
    "Mit einem ganzen Orchester"
   ],
   "hint": "Mit den Eltern und seiner älteren Schwester Nannerl",
   "explain": "Auch Nannerl war eine hervorragende Musikerin und trat gemeinsam mit ihrem Bruder auf."
  },
  "schwer": {
   "title": "Mozart – Wunderkind und Unternehmer",
   "text": [
    "Leopold Mozart erkannte früh, welches Talent in seinen Kindern steckte, und er erkannte auch, wie man es nutzen konnte. Ab 1762 nahm er Wolfgang und dessen ältere Schwester Nannerl auf ausgedehnte Konzertreisen mit, unter anderem nach München, Wien, Paris und London. Die Reisen dienten nicht nur dem Ruhm, sondern sollten die Familie bekannt machen und ihr Einnahmen und Kontakte verschaffen.",
    "Das Publikum wurde mit Kunststücken gelockt: Der kleine Wolfgang spielte auf einer mit einem Tuch verdeckten Tastatur oder bestimmte Töne, die man ihm vorspielte. Für das Kind waren die monatelangen Kutschenfahrten über schlechte Straßen eine Strapaze; mehrmals war es auf den Reisen schwer krank.",
    "Als Erwachsener suchte Mozart eine feste Anstellung, fand aber keine, die ihn zufriedenstellte. 1781 kehrte er dem Salzburger Fürsterzbischof den Rücken und ließ sich in Wien nieder – als einer der ersten großen Komponisten, die ohne festen Dienstherrn lebten. Er verdiente mit Unterricht, Konzerten und Opern, schwankte aber zwischen Erfolg und Geldsorgen. Er starb 1791 mit 35 Jahren."
   ],
   "question": "Was war ungewöhnlich an Mozarts Leben in Wien?",
   "answers": [
    "Er lebte ohne festen Dienstherrn",
    "Er war Hofkapellmeister des Kaisers",
    "Er gab nie Konzerte",
    "Er wurde dort zum Fürsterzbischof"
   ],
   "hint": "als einer der ersten großen Komponisten, die ohne festen Dienstherrn lebten",
   "explain": "Freiheit hatte ihren Preis: Er musste sein Einkommen selbst zusammenbringen."
  }
 },
 {
  "cat": "geschichte",
  "leicht": {
   "title": "Gutenberg und der Buchdruck",
   "text": [
    "Früher wurden Bücher mit der Hand abgeschrieben. Das dauerte sehr lange, deshalb waren Bücher selten und teuer.",
    "Vor fast 600 Jahren hatte Johannes Gutenberg eine Idee: Er machte einzelne Buchstaben aus Metall. Diese setzte er zu Wörtern zusammen und druckte damit ganze Seiten.",
    "Nun konnte man Bücher schnell und billig herstellen. Viel mehr Menschen konnten lesen und lernen."
   ],
   "question": "Woraus machte Gutenberg seine Buchstaben?",
   "answers": [
    "Aus Metall",
    "Aus Papier",
    "Aus Glas",
    "Aus Stoff"
   ],
   "hint": "Er machte einzelne Buchstaben aus Metall.",
   "explain": "Metall-Buchstaben konnte man immer wieder verwenden."
  },
  "mittel": {
   "title": "Die Erfindung, die das Wissen befreite",
   "text": [
    "Vor rund 600 Jahren waren Bücher kostbare Einzelstücke. Mönche und Schreiber kopierten sie mühsam mit der Hand. Für eine einzige Bibel brauchte man oft Jahre.",
    "Um 1450 entwickelte Johannes Gutenberg in Mainz ein neues Verfahren. Er goss einzelne Buchstaben aus Metall, die sogenannten beweglichen Lettern. Diese konnte man zu Wörtern und ganzen Seiten zusammensetzen, drucken und danach für die nächste Seite wiederverwenden.",
    "Sein berühmtestes Werk ist die Gutenberg-Bibel, gedruckt um 1455. Etwa 180 Stück entstanden, rund 49 davon sind bis heute erhalten.",
    "Plötzlich ließen sich Bücher schnell und günstig vervielfältigen. Wissen verbreitete sich in ganz Europa – oft vergleicht man das mit der Wirkung des Internets in unserer Zeit."
   ],
   "question": "Was war das Besondere an Gutenbergs Erfindung?",
   "answers": [
    "Einzelne Metallbuchstaben, die man immer wieder neu zusammensetzen konnte",
    "Er hat das Papier erfunden",
    "Er konnte besonders schnell mit der Hand schreiben",
    "Er druckte nur Bilder, keine Texte"
   ],
   "hint": "Diese konnte man zu Wörtern und ganzen Seiten zusammensetzen, drucken und danach für die nächste Seite wiederverwenden.",
   "explain": "Weil die Buchstaben wiederverwendbar waren, wurde Drucken schnell und billig."
  },
  "schwer": {
   "title": "Gutenberg – mehr als eine Druckerpresse",
   "text": [
    "Gedruckt wurde schon vor Gutenberg, etwa mit geschnitzten Holztafeln, in die man eine ganze Seite spiegelverkehrt einschnitt. Für jede neue Seite musste man eine neue Tafel schnitzen. In China und Korea gab es sogar schon bewegliche Schriftzeichen, doch bei Tausenden verschiedenen Zeichen blieb das mühsam.",
    "Gutenbergs Leistung um 1450 in Mainz war die Verbindung mehrerer Erfindungen zu einem System: ein Handgießinstrument, mit dem sich Buchstaben in großer Zahl gleichförmig gießen ließen; eine Metallmischung, die schnell erstarrte; eine ölhaltige Druckfarbe, die auf Metall haftete; und eine Presse nach dem Vorbild der Weinpressen.",
    "Mit nur rund zwei Dutzend Buchstaben des lateinischen Alphabets – samt Großbuchstaben, Satzzeichen und Abkürzungen – ließ sich jeder Text setzen. Nach dem Druck wurden die Lettern wieder zerlegt und neu verwendet.",
    "Geschäftlich war Gutenberg übrigens wenig erfolgreich. Ein Rechtsstreit mit seinem Geldgeber Johann Fust kostete ihn einen Teil seiner Werkstatt. Die Idee aber verbreitete sich rasch: Um 1500 gab es in Europa bereits in über 200 Städten Druckereien."
   ],
   "question": "Warum war das Drucken mit beweglichen Lettern in Europa besonders praktisch?",
   "answers": [
    "Das Alphabet kommt mit wenigen Zeichen aus",
    "In Europa gab es mehr Holz",
    "Gutenberg hatte viele Mitarbeiter",
    "Bücher waren in Europa kürzer"
   ],
   "hint": "Mit nur rund zwei Dutzend Buchstaben des lateinischen Alphabets",
   "explain": "In China und Korea brauchte man Tausende verschiedene Zeichen – mit 26 Buchstaben ging es viel leichter."
  }
 },
 {
  "cat": "kultur",
  "leicht": {
   "title": "Wörter mit langer Reise",
   "text": [
    "Manche Wörter, die wir jeden Tag sagen, kommen aus einer anderen Sprache: aus dem Jiddischen. Das ist die Sprache vieler Juden in Mittel- und Osteuropa.",
    "Wer kein Geld mehr hat, ist „pleite“. Wer Pech hat, sitzt im „Schlamassel“. Und wer Glück hat, hat „Massel“.",
    "Auch „Ganove“ und „meschugge“ sind jiddische Wörter."
   ],
   "question": "Was bedeutet „Massel haben“?",
   "answers": [
    "Glück haben",
    "Pech haben",
    "Geld haben",
    "Hunger haben"
   ],
   "hint": "Und wer Glück hat, hat „Massel“.",
   "explain": "Das Gegenteil davon ist der Schlamassel."
  },
  "mittel": {
   "title": "Pleite, Schlamassel und Ganove",
   "text": [
    "Viele Wörter, die wir täglich verwenden, haben eine lange Reise hinter sich. Einige stammen aus dem Jiddischen, der Sprache, die Juden in Mittel- und Osteuropa jahrhundertelang sprachen.",
    "Nimm das Wort „pleite“. Es geht auf ein hebräisches Wort für „Flucht“ zurück. Wer früher seine Schulden nicht mehr bezahlen konnte, machte sich oft aus dem Staub. Er ging also pleite – auf die Flucht vor seinen Gläubigern.",
    "Auch der „Schlamassel“ kommt aus dem Jiddischen. Er bedeutet so viel wie Unglück und ist das Gegenteil von „Massel“, dem Glück. Wer Massel hat, hat also Glück gehabt.",
    "Ebenso stammen „Ganove“, „meschugge“ oder „Tacheles reden“ aus dieser Sprache. Viele dieser Wörter gelangten über Händler und Märkte in die Alltagssprache."
   ],
   "question": "Was bedeutete das Wort „pleite“ ursprünglich?",
   "answers": [
    "Flucht",
    "Hunger",
    "Leerer Geldbeutel",
    "Glück"
   ],
   "hint": "Es geht auf ein hebräisches Wort für „Flucht“ zurück.",
   "explain": "Wer pleite ging, floh ursprünglich vor seinen Gläubigern."
  },
  "schwer": {
   "title": "Jiddisch im Alltag – und warum gerade diese Wörter?",
   "text": [
    "Jiddisch entstand vor rund tausend Jahren aus dem Mittelhochdeutschen, angereichert mit Wörtern aus dem Hebräischen und Aramäischen und später aus slawischen Sprachen. Geschrieben wird es mit hebräischen Buchstaben. Über Jahrhunderte war es die Alltagssprache vieler Juden in Mittel- und Osteuropa.",
    "Ins Deutsche gelangten jiddische Wörter vor allem über den Handel, über Märkte und Viehmärkte, aber auch über die Gaunersprache, das Rotwelsch. Auffällig ist, aus welchen Bereichen sie stammen: Geld, Geschäft und Gefahr. „Pleite“ geht auf ein Wort für Flucht zurück – wer seine Schulden nicht zahlen konnte, setzte sich ab. „Ganove“ kommt von einem Wort für Dieb.",
    "Gerade in Wien, wo bis 1938 eine große jüdische Bevölkerung lebte, sind viele dieser Ausdrücke bis heute lebendig: „Haberer“ für einen guten Freund, „Beisl“ für ein einfaches Gasthaus oder „Tacheles reden“ für offenes Sprechen. Oft wissen die Sprecher gar nicht, woher die Wörter stammen."
   ],
   "question": "Auf welchem Weg kamen viele jiddische Wörter ins Deutsche?",
   "answers": [
    "Über Handel, Märkte und die Gaunersprache",
    "Über Schulbücher",
    "Über das Radio",
    "Über Kirchenlieder"
   ],
   "hint": "vor allem über den Handel, über Märkte und Viehmärkte, aber auch über die Gaunersprache, das Rotwelsch",
   "explain": "Darum betreffen so viele dieser Wörter Geld, Geschäft und Gefahr."
  }
 },
 {
  "cat": "geschichte",
  "leicht": {
   "title": "Der Staatsvertrag",
   "text": [
    "Nach dem Zweiten Weltkrieg waren in Österreich zehn Jahre lang fremde Soldaten. Sie kamen aus den USA, der Sowjetunion, Großbritannien und Frankreich.",
    "Am 15. Mai 1955 wurde in Wien der Staatsvertrag unterschrieben. Damit war Österreich wieder frei. Außenminister Leopold Figl zeigte den Vertrag vom Balkon des Schlosses Belvedere.",
    "Im Herbst gingen die letzten Soldaten nach Hause."
   ],
   "question": "In welchem Jahr wurde der Staatsvertrag unterschrieben?",
   "answers": [
    "1955",
    "1945",
    "1965",
    "1938"
   ],
   "hint": "Am 15. Mai 1955 wurde in Wien der Staatsvertrag unterschrieben.",
   "explain": "Zehn Jahre nach Kriegsende war Österreich wieder ganz selbstständig."
  },
  "mittel": {
   "title": "Österreich ist frei!",
   "text": [
    "Nach dem Zweiten Weltkrieg war Österreich zehn Jahre lang von den vier Siegermächten besetzt: den USA, der Sowjetunion, Großbritannien und Frankreich. Auch Wien war in Zonen aufgeteilt.",
    "Erst nach zähen Verhandlungen kam die Wende. Am 15. Mai 1955 unterzeichneten die Außenminister der vier Mächte und Österreichs im Schloss Belvedere in Wien den Staatsvertrag. Außenminister Leopold Figl zeigte das Dokument danach vom Balkon aus der jubelnden Menge.",
    "Der Vertrag gab Österreich seine volle Freiheit zurück. Im Herbst verließen die letzten Besatzungssoldaten das Land.",
    "Am 26. Oktober 1955 beschloss das Parlament die immerwährende Neutralität. An diesen Tag erinnert seit 1965 der Nationalfeiertag."
   ],
   "question": "Woran erinnert der Nationalfeiertag am 26. Oktober?",
   "answers": [
    "An den Beschluss der immerwährenden Neutralität",
    "An die Unterzeichnung des Staatsvertrags",
    "An das Kriegsende 1945",
    "An die Gründung der Stadt Wien"
   ],
   "hint": "Am 26. Oktober 1955 beschloss das Parlament die immerwährende Neutralität.",
   "explain": "Der Staatsvertrag wurde schon im Mai unterzeichnet – der 26. Oktober steht für die Neutralität."
  },
  "schwer": {
   "title": "Der lange Weg zum Staatsvertrag",
   "text": [
    "Österreich galt nach 1945 offiziell als befreites Land, war aber dennoch in vier Besatzungszonen geteilt. Über den Staatsvertrag wurde jahrelang verhandelt, Hunderte Sitzungen blieben ohne Ergebnis. Das Land war zum Spielball im Kalten Krieg geworden: Keine der Mächte wollte Österreich der jeweils anderen Seite überlassen.",
    "Die Wende kam 1955. In Moskau wurde eine österreichische Regierungsdelegation empfangen, und im Moskauer Memorandum sagte Österreich zu, sich künftig neutral zu verhalten – nach dem Vorbild der Schweiz. Für die Sowjetunion war das die entscheidende Bedingung: Ein neutrales Österreich würde keinem westlichen Militärbündnis beitreten.",
    "Am 15. Mai 1955 unterzeichneten die Außenminister der vier Mächte und Österreichs im Schloss Belvedere den Staatsvertrag. Bemerkenswert ist, dass die Neutralität darin gar nicht vorkommt. Sie wurde erst nach dem Abzug der letzten Besatzungssoldaten beschlossen – am 26. Oktober 1955, als eigenes Verfassungsgesetz des österreichischen Parlaments. So konnte man betonen, dass Österreich die Neutralität aus freien Stücken gewählt hatte."
   ],
   "question": "Warum wurde die Neutralität erst im Oktober beschlossen?",
   "answers": [
    "Um zu zeigen, dass Österreich sie freiwillig gewählt hatte",
    "Weil die Schweiz es verlangte",
    "Weil der Staatsvertrag sie verbot",
    "Weil das Parlament im Sommer Urlaub hatte"
   ],
   "hint": "So konnte man betonen, dass Österreich die Neutralität aus freien Stücken gewählt hatte.",
   "explain": "Hätte sie im Staatsvertrag gestanden, hätte sie wie eine Bedingung der Siegermächte gewirkt."
  }
 },
 {
  "cat": "geografie",
  "leicht": {
   "title": "Die Chinesische Mauer",
   "text": [
    "Die Chinesische Mauer ist das längste Bauwerk der Welt. Sie wurde vor sehr langer Zeit gebaut, um das Land vor Feinden zu schützen.",
    "Viele Menschen glauben, man könne die Mauer vom Mond aus sehen. Das stimmt aber nicht. Die Mauer ist zwar sehr lang, aber nur wenige Meter breit."
   ],
   "question": "Kann man die Chinesische Mauer vom Mond aus sehen?",
   "answers": [
    "Nein, dafür ist sie zu schmal",
    "Ja, sie leuchtet in der Nacht",
    "Ja, aber nur im Winter",
    "Nein, weil sie unterirdisch ist"
   ],
   "hint": "Das stimmt aber nicht.",
   "explain": "Aus so großer Entfernung ist ein paar Meter breites Bauwerk unsichtbar."
  },
  "mittel": {
   "title": "Die Mauer und der Mond",
   "text": [
    "Die Chinesische Mauer ist das längste Bauwerk der Welt. Sie ist keine durchgehende Mauer, sondern ein Netz aus vielen Abschnitten, die über rund 2.000 Jahre hinweg gebaut wurden. Zählt man alle zusammen, kommt man auf über 20.000 Kilometer.",
    "Die gut erhaltenen Teile, die Reisende heute besuchen, stammen meist aus dem 15. bis 17. Jahrhundert. Sie sollten das Reich vor Reitervölkern aus dem Norden schützen.",
    "Hartnäckig hält sich die Behauptung, man könne die Mauer vom Mond aus mit bloßem Auge sehen. Das stimmt nicht. Die Mauer ist zwar sehr lang, aber nur wenige Meter breit und hat fast dieselbe Farbe wie die Landschaft. Selbst von einer Raumstation aus ist sie ohne Hilfsmittel kaum zu erkennen."
   ],
   "question": "Was stimmt über die Chinesische Mauer?",
   "answers": [
    "Vom Mond aus kann man sie mit bloßem Auge nicht sehen",
    "Sie ist eine einzige, durchgehende Mauer",
    "Sie wurde in nur 50 Jahren gebaut",
    "Sie ist leuchtend rot und deshalb weithin sichtbar"
   ],
   "hint": "Hartnäckig hält sich die Behauptung, man könne die Mauer vom Mond aus mit bloßem Auge sehen. Das stimmt nicht.",
   "explain": "Die Mauer ist viel zu schmal und zu unauffällig gefärbt, um aus so großer Entfernung erkennbar zu sein."
  },
  "schwer": {
   "title": "Die Chinesische Mauer – ein Bauwerk aus vielen Mauern",
   "text": [
    "Von „der“ Chinesischen Mauer zu sprechen, ist eigentlich ungenau. Über rund zwei Jahrtausende haben verschiedene Herrscherhäuser immer wieder Wälle, Mauern, Gräben und Wachtürme errichtet, teils aus gestampfter Erde, teils aus Stein und Ziegeln. Manche Abschnitte verlaufen parallel, andere wurden aufgegeben und verfielen. Eine chinesische Vermessung kam 2012 auf eine Gesamtlänge aller Abschnitte von über 21.000 Kilometern.",
    "Die eindrucksvollen Teile, die heute Reisende besuchen, stammen überwiegend aus der Ming-Zeit, also dem 14. bis 17. Jahrhundert. Damals wurde besonders sorgfältig mit Ziegeln gebaut. Militärisch war die Mauer weniger eine unüberwindbare Grenze als ein System aus Beobachtungsposten: Von Turm zu Turm konnten Rauchzeichen in kurzer Zeit Truppen alarmieren.",
    "Die bekannte Behauptung, die Mauer sei vom Mond aus sichtbar, hält sich hartnäckig, ist aber falsch. Entscheidend für die Sichtbarkeit ist nicht die Länge, sondern die Breite und der Kontrast zur Umgebung. Die Mauer ist nur wenige Meter breit und farblich kaum von der Landschaft zu unterscheiden."
   ],
   "question": "Wovon hängt laut Text ab, ob man etwas aus großer Entfernung sieht?",
   "answers": [
    "Von der Breite und dem Kontrast zur Umgebung",
    "Von der Länge des Bauwerks",
    "Vom Alter des Bauwerks",
    "Von der Anzahl der Türme"
   ],
   "hint": "Entscheidend für die Sichtbarkeit ist nicht die Länge, sondern die Breite und der Kontrast zur Umgebung.",
   "explain": "Ein sehr langes, aber schmales und unauffälliges Band verschwindet aus der Ferne."
  }
 },
 {
  "cat": "wissenschaft",
  "leicht": {
   "title": "Warum schwimmt ein Schiff?",
   "text": [
    "Ein kleiner Nagel aus Stahl geht im Wasser sofort unter. Ein riesiges Schiff aus Stahl schwimmt aber. Wie kann das sein?",
    "Das Schiff ist innen hohl und voller Luft. Es schiebt sehr viel Wasser zur Seite. Das Wasser drückt dafür kräftig von unten gegen das Schiff und trägt es."
   ],
   "question": "Warum schwimmt ein Schiff aus Stahl?",
   "answers": [
    "Es ist innen hohl und das Wasser trägt es",
    "Stahl ist leichter als Wasser",
    "Der Motor hält es oben",
    "Es ist mit Holz verkleidet"
   ],
   "hint": "Das Schiff ist innen hohl und voller Luft.",
   "explain": "Die Form macht den Unterschied, nicht das Material."
  },
  "mittel": {
   "title": "Warum schwimmt ein Schiff aus Stahl?",
   "text": [
    "Ein Stahlnagel sinkt im Wasser sofort. Ein riesiges Containerschiff aus Tausenden Tonnen Stahl dagegen schwimmt. Wie geht das?",
    "Die Antwort fand schon der griechische Gelehrte Archimedes vor über 2.000 Jahren. Jeder Körper im Wasser verdrängt Wasser, er schiebt es also zur Seite. Das Wasser drückt dafür mit einer Kraft nach oben, dem Auftrieb. Dieser Auftrieb ist genau so groß wie das Gewicht des verdrängten Wassers.",
    "Der Trick des Schiffes ist seine Form. Sein Rumpf ist hohl und mit Luft gefüllt. Dadurch verdrängt er sehr viel Wasser, ohne selbst entsprechend schwer zu sein. Solange das verdrängte Wasser mehr wiegt als das Schiff, schwimmt es.",
    "Der Nagel dagegen ist klein und massiv. Er verdrängt nur wenig Wasser – zu wenig, um sein Gewicht zu tragen."
   ],
   "question": "Warum schwimmt das Schiff, der Nagel aber nicht?",
   "answers": [
    "Der hohle Rumpf verdrängt viel Wasser, das mehr wiegt als das Schiff",
    "Stahl wird im Meerwasser leichter",
    "Der Motor hält das Schiff an der Oberfläche",
    "Große Dinge schwimmen immer"
   ],
   "hint": "Solange das verdrängte Wasser mehr wiegt als das Schiff, schwimmt es.",
   "explain": "Entscheidend ist nicht das Material, sondern wie viel Wasser verdrängt wird."
  },
  "schwer": {
   "title": "Auftrieb – vom Badewannenrand bis zum Containerschiff",
   "text": [
    "Der Überlieferung nach kam dem griechischen Gelehrten Archimedes die entscheidende Idee in der Badewanne: Als er hineinstieg, stieg der Wasserspiegel. Ein Körper im Wasser verdrängt Wasser – und das Wasser drückt mit einer Kraft zurück, die genau so groß ist wie das Gewicht der verdrängten Wassermenge. Das ist das archimedische Prinzip.",
    "Ein Stahlwürfel verdrängt nur so viel Wasser, wie er selbst Raum einnimmt. Weil Stahl fast achtmal so schwer ist wie Wasser, reicht dieser Auftrieb nicht – der Würfel sinkt. Formt man aus demselben Stahl eine hohle Schale, verdrängt sie ein Vielfaches an Wasser, während ihr Gewicht gleich bleibt. Sie sinkt nur so tief ein, bis das verdrängte Wasser genau so viel wiegt wie die Schale.",
    "Darum liegt ein beladenes Schiff tiefer im Wasser als ein leeres. Auch das Wasser selbst spielt eine Rolle: Salzwasser ist schwerer als Süßwasser und trägt deshalb besser. Ein Schiff, das vom Meer in einen Fluss fährt, sinkt ein Stück tiefer ein."
   ],
   "question": "Was passiert, wenn ein Schiff vom Meer in einen Fluss fährt?",
   "answers": [
    "Es sinkt ein Stück tiefer ein",
    "Es steigt höher aus dem Wasser",
    "Es geht unter",
    "Nichts, es bleibt genau gleich"
   ],
   "hint": "Ein Schiff, das vom Meer in einen Fluss fährt, sinkt ein Stück tiefer ein.",
   "explain": "Süßwasser ist leichter als Salzwasser und trägt daher etwas schlechter."
  }
 },
 {
  "cat": "wissenschaft",
  "leicht": {
   "title": "Die Störche fliegen nach Afrika",
   "text": [
    "Im Frühling kommen die Störche zu uns. In Rust am Neusiedler See bauen viele Störche ihre Nester auf den Dächern.",
    "Im Spätsommer fliegen sie nach Afrika, wo es im Winter warm ist. Sie fliegen nicht über das Meer, sondern lieber über Land. Über dem Land gibt es warme Luft, die sie nach oben trägt."
   ],
   "question": "Warum fliegen Störche lieber über Land als über das Meer?",
   "answers": [
    "Über Land trägt sie die warme Luft",
    "Über dem Meer gibt es keine Fische",
    "Sie können nicht schwimmen",
    "Über Land gibt es mehr Futter"
   ],
   "hint": "Über dem Land gibt es warme Luft, die sie nach oben trägt.",
   "explain": "So müssen sie kaum mit den Flügeln schlagen und sparen Kraft."
  },
  "mittel": {
   "title": "Die weite Reise der Störche",
   "text": [
    "Im Frühling kehren die Weißstörche zurück. In Österreich besonders bekannt ist die Stadt Rust am Neusiedler See, wo viele Paare auf den Dächern brüten.",
    "Im August brechen sie wieder in ihr Winterquartier in Afrika auf. Die meisten österreichischen Störche nehmen dabei die Ostroute: über den Balkan, den Bosporus bei Istanbul und den Nahen Osten bis nach Ost- und Südafrika. Manche legen dabei über 10.000 Kilometer zurück.",
    "Warum dieser Umweg, statt einfach über das Mittelmeer zu fliegen? Störche sind Segelflieger. Sie lassen sich von aufsteigender warmer Luft in die Höhe tragen und gleiten dann weiter. Diese warmen Aufwinde entstehen über Land, kaum aber über dem offenen Meer. Darum meiden Störche lange Strecken über Wasser."
   ],
   "question": "Warum fliegen Störche nicht einfach quer über das Mittelmeer?",
   "answers": [
    "Über dem Meer fehlen die warmen Aufwinde zum Segeln",
    "Sie fürchten sich vor Schiffen",
    "Sie müssen unterwegs Fische fangen",
    "Über dem Meer ist es zu kalt"
   ],
   "hint": "Diese warmen Aufwinde entstehen über Land, kaum aber über dem offenen Meer.",
   "explain": "Ohne Aufwinde müssten Störche ständig mit den Flügeln schlagen – das kostet viel zu viel Kraft."
  },
  "schwer": {
   "title": "Segeln statt Flattern – die Strategie der Störche",
   "text": [
    "Ein Weißstorch wiegt rund drei bis vier Kilogramm. Würde er die Strecke nach Afrika im Ruderflug zurücklegen, also mit ständigem Flügelschlag, bräuchte er dafür enorm viel Energie. Stattdessen nutzt er die Thermik: Über sonnenbeschienenem Boden erwärmt sich die Luft und steigt in Säulen auf. Der Storch kreist darin nach oben, gleitet dann im Sinkflug zur nächsten Aufwindsäule und lässt sich wieder emportragen.",
    "Über dem offenen Meer entstehen solche Aufwinde kaum, weil sich das Wasser viel langsamer erwärmt als der Boden. Darum meiden Störche lange Wasserüberquerungen. Die Vögel aus Westeuropa ziehen meist über die Meerenge von Gibraltar, die aus Mittel- und Osteuropa – auch die meisten österreichischen – über den Bosporus, den Nahen Osten und das Niltal bis nach Ost- und Südafrika.",
    "Weil Thermik erst entsteht, wenn die Sonne den Boden aufgeheizt hat, fliegen Störche vor allem tagsüber und machen bei Schlechtwetter Pause. Besenderte Tiere haben gezeigt, dass manche dabei weit über 10.000 Kilometer zurücklegen."
   ],
   "question": "Warum fliegen Störche vor allem tagsüber?",
   "answers": [
    "Weil die Thermik erst entsteht, wenn die Sonne den Boden aufheizt",
    "Weil sie nachts nichts sehen",
    "Weil es nachts zu windig ist",
    "Weil sie nachts Futter suchen"
   ],
   "hint": "Weil Thermik erst entsteht, wenn die Sonne den Boden aufgeheizt hat",
   "explain": "Ohne Sonne keine Aufwinde – und ohne Aufwinde kein kraftsparender Segelflug."
  }
 },
 {
  "cat": "kultur",
  "leicht": {
   "title": "Gustav Klimt und „Der Kuss“",
   "text": [
    "Gustav Klimt war ein berühmter Maler aus Wien. Er liebte die Farbe Gold.",
    "Sein bekanntestes Bild heißt „Der Kuss“. Es zeigt ein Liebespaar in goldenen Kleidern auf einer Blumenwiese. Für das Bild verwendete Klimt echtes Blattgold.",
    "Heute kann man das Bild im Schloss Belvedere in Wien sehen."
   ],
   "question": "Was verwendete Klimt für das Bild „Der Kuss“?",
   "answers": [
    "Echtes Blattgold",
    "Glitzerpapier",
    "Silberfarbe",
    "Bunte Glassteine"
   ],
   "hint": "Für das Bild verwendete Klimt echtes Blattgold.",
   "explain": "Darum glänzt das Bild bis heute so besonders."
  },
  "mittel": {
   "title": "Gold auf Leinwand: Klimts „Kuss“",
   "text": [
    "Gustav Klimt wurde 1862 in Baumgarten bei Wien geboren. Sein Vater war Goldgraveur – vielleicht stammt daher seine Liebe zum Gold.",
    "1897 gründete Klimt mit anderen Künstlern die Wiener Secession. Sie wollten sich vom altmodischen Kunstbetrieb lösen und Neues wagen. Ihr Leitspruch steht bis heute über dem Eingang des Secessionsgebäudes: „Der Zeit ihre Kunst, der Kunst ihre Freiheit.“",
    "Sein berühmtestes Bild, „Der Kuss“, malte Klimt 1907 und 1908. Ein Liebespaar umarmt sich auf einer Blumenwiese, eingehüllt in prächtige Gewänder mit echtem Blattgold. Schon kurz nach der Fertigstellung kaufte der Staat das Gemälde. Heute hängt es im Oberen Belvedere in Wien."
   ],
   "question": "Wo kann man „Der Kuss“ heute sehen?",
   "answers": [
    "Im Oberen Belvedere in Wien",
    "Im Secessionsgebäude",
    "Im Louvre in Paris",
    "Im Geburtshaus von Klimt"
   ],
   "hint": "Heute hängt es im Oberen Belvedere in Wien.",
   "explain": "Der Staat kaufte das Bild schon 1908 – seither gehört es Österreich."
  },
  "schwer": {
   "title": "Klimt, die Secession und die „goldene Periode“",
   "text": [
    "Gustav Klimt begann als erfolgreicher Maler im Stil seiner Zeit: Mit seinem Bruder und einem Studienkollegen gestaltete er Deckenbilder für das Burgtheater und das Kunsthistorische Museum. Doch die etablierte Kunstwelt engte ihn bald ein.",
    "1897 gründete er mit Gleichgesinnten die Wiener Secession – die Abspaltung von der traditionellen Künstlervereinigung. Ihr Ausstellungsgebäude mit der goldenen Blätterkuppel trägt bis heute den Leitspruch „Der Zeit ihre Kunst, der Kunst ihre Freiheit“. Klimts eigene Werke lösten heftige Skandale aus: Für die Universität Wien malte er Deckenbilder, die als anstößig galten; schließlich zog er sie zurück.",
    "In seiner sogenannten goldenen Periode verband er Malerei mit Blattgold und flächigen Ornamenten, angeregt unter anderem von byzantinischen Mosaiken, die er in Ravenna gesehen hatte. Höhepunkt ist „Der Kuss“ von 1907/08. Bemerkenswert: Während Klimt anderswo umstritten blieb, kaufte der Staat dieses Bild schon 1908, gleich bei seiner ersten Ausstellung. Heute hängt es im Oberen Belvedere."
   ],
   "question": "Was regte Klimt zu seinem Stil mit Gold und Ornamenten an?",
   "answers": [
    "Byzantinische Mosaike in Ravenna",
    "Japanische Holzschnitte in Paris",
    "Bauernmalerei aus Tirol",
    "Fotografien aus Amerika"
   ],
   "hint": "angeregt unter anderem von byzantinischen Mosaiken, die er in Ravenna gesehen hatte",
   "explain": "Die goldglänzenden Mosaike in den Kirchen von Ravenna beeindruckten ihn tief."
  }
 },
 {
  "cat": "wissenschaft",
  "leicht": {
   "title": "Wer hat das Telefon erfunden?",
   "text": [
    "Viele denken, Alexander Graham Bell hat das Telefon erfunden. Er ließ seine Erfindung 1876 in Amerika schützen.",
    "Aber schon vorher baute der Lehrer Philipp Reis in Deutschland ein Gerät, das Töne über einen Draht schickte. Zum Ausprobieren sprach er einen lustigen Satz hinein: „Das Pferd frisst keinen Gurkensalat.“"
   ],
   "question": "Welchen Satz sprach Philipp Reis in sein Gerät?",
   "answers": [
    "Das Pferd frisst keinen Gurkensalat",
    "Hallo, hören Sie mich?",
    "Guten Morgen, Herr Bell",
    "Die Katze liegt auf dem Sofa"
   ],
   "hint": "„Das Pferd frisst keinen Gurkensalat.“",
   "explain": "Ein unsinniger Satz konnte nicht erraten werden – so war klar, dass er wirklich übertragen wurde."
  },
  "mittel": {
   "title": "Das Pferd frisst keinen Gurkensalat",
   "text": [
    "Wer hat das Telefon erfunden? Meist fällt der Name Alexander Graham Bell. Er meldete 1876 in den USA ein Patent an und machte daraus ein erfolgreiches Geschäft.",
    "Doch schon 1861 führte der deutsche Lehrer Philipp Reis in Frankfurt ein Gerät vor, mit dem er Töne über einen Draht übertrug. Er nannte es „Telephon“. Um zu zeigen, dass wirklich gesprochene Worte ankamen, wählte er absichtlich einen unsinnigen Satz, den niemand erraten konnte: „Das Pferd frisst keinen Gurkensalat.“",
    "Die Sprache kam allerdings noch sehr undeutlich an. Reis starb 1874, bevor er sein Gerät verbessern konnte. Bell gelang es schließlich, die Stimme klar zu übertragen, und das Telefon eroberte die Welt."
   ],
   "question": "Warum wählte Philipp Reis einen unsinnigen Satz?",
   "answers": [
    "Damit niemand den Satz erraten konnte",
    "Weil er Pferde besonders mochte",
    "Weil kurze Sätze schneller übertragen werden",
    "Es war ein Geheimcode für Bell"
   ],
   "hint": "wählte er absichtlich einen unsinnigen Satz, den niemand erraten konnte",
   "explain": "Ein bekannter Satz hätte erraten werden können – so war klar, dass er wirklich übertragen wurde."
  },
  "schwer": {
   "title": "Reis, Bell und die Frage, wer zuerst da war",
   "text": [
    "Die Geschichte des Telefons ist eine Geschichte vieler Väter. Der Lehrer Philipp Reis stellte 1861 in Frankfurt ein Gerät vor, das er „Telephon“ nannte. Eine Membran nach dem Vorbild des Trommelfells unterbrach im Takt der Schallwellen einen Stromkreis. Musik und Töne kamen gut an, Sprache dagegen nur bruchstückhaft. Um zu beweisen, dass dennoch Worte übertragen wurden, wählte er unsinnige Sätze, die der Zuhörer nicht erraten konnte – darunter den berühmten über das Pferd und den Gurkensalat.",
    "Das Grundproblem: Reis' Gerät schaltete den Strom nur ein und aus. Die feinen Schwankungen der Stimme gingen dabei verloren. Alexander Graham Bell und andere setzten auf ein anderes Prinzip, bei dem sich die Stromstärke stufenlos mit der Schallwelle veränderte. So kam die Stimme deutlich verständlicher an.",
    "Bell meldete sein Patent 1876 an – am selben Tag reichte auch der Erfinder Elisha Gray Unterlagen zu einer ähnlichen Idee ein. Der Streit darüber, wem die Erfindung gebührt, beschäftigte Gerichte über Jahre. Reis selbst erlebte das nicht mehr; er starb 1874."
   ],
   "question": "Warum kam bei Reis' Gerät die Sprache nur bruchstückhaft an?",
   "answers": [
    "Es schaltete den Strom nur ein und aus",
    "Der Draht war zu kurz",
    "Die Membran war aus Holz",
    "Er sprach zu leise"
   ],
   "hint": "Reis' Gerät schaltete den Strom nur ein und aus.",
   "explain": "Für eine klare Stimme muss sich der Strom stufenlos mit dem Schall verändern."
  }
 },
 {
  "cat": "kultur",
  "leicht": {
   "title": "Paradeiser und Erdäpfel",
   "text": [
    "In Österreich sagen wir Paradeiser, Erdäpfel und Marillen. In Deutschland sagt man Tomaten, Kartoffeln und Aprikosen.",
    "Als Österreich 1995 der Europäischen Union beitrat, wurde aufgeschrieben: Die österreichischen Wörter dürfen bleiben. Sie dürfen auch weiterhin auf den Verpackungen stehen."
   ],
   "question": "Was sagt man in Deutschland zu Marillen?",
   "answers": [
    "Aprikosen",
    "Pfirsiche",
    "Pflaumen",
    "Kirschen"
   ],
   "hint": "In Deutschland sagt man Tomaten, Kartoffeln und Aprikosen.",
   "explain": "Paradeiser – Tomaten, Erdäpfel – Kartoffeln, Marillen – Aprikosen."
  },
  "mittel": {
   "title": "Paradeiser bleiben Paradeiser",
   "text": [
    "Als Österreich 1995 der Europäischen Union beitrat, gab es eine besondere Sorge: Würden auf den Etiketten bald nur noch bundesdeutsche Wörter stehen? Tomaten statt Paradeiser, Kartoffeln statt Erdäpfel?",
    "Darum wurde im Beitrittsvertrag ein eigenes Protokoll festgehalten. Es nennt 23 typisch österreichische Ausdrücke für Lebensmittel, die gleichberechtigt neben den bundesdeutschen Wörtern stehen. Dazu gehören Erdäpfel, Paradeiser, Marillen, Karfiol, Topfen, Ribisel und Kren.",
    "Solche österreichischen Wörter nennt man Austriazismen. Sie sind kein Dialekt, sondern gehören zur österreichischen Standardsprache, genauso wie „Jänner“ für Januar oder „heuer“ für dieses Jahr."
   ],
   "question": "Was wurde beim EU-Beitritt festgehalten?",
   "answers": [
    "23 österreichische Wörter für Lebensmittel sind gleichberechtigt",
    "Alle Etiketten müssen auf Englisch sein",
    "Paradeiser dürfen nicht mehr verkauft werden",
    "Österreich übernimmt alle bundesdeutschen Wörter"
   ],
   "hint": "Es nennt 23 typisch österreichische Ausdrücke für Lebensmittel, die gleichberechtigt neben den bundesdeutschen Wörtern stehen.",
   "explain": "Darum darf auf österreichischen Packungen weiterhin „Marillen“ stehen."
  },
  "schwer": {
   "title": "Eine Sprache, mehrere Standards",
   "text": [
    "Deutsch ist eine sogenannte plurizentrische Sprache: Es gibt nicht ein einziges richtiges Hochdeutsch, sondern mehrere gleichberechtigte Standardformen – vor allem in Deutschland, Österreich und der Schweiz. „Jänner“ ist also kein Dialektwort und kein Fehler, sondern österreichisches Standarddeutsch, ebenso wie „heuer“, „Matura“ oder „Schlagobers“.",
    "Beim Beitritt zur Europäischen Union 1995 wurde diese Eigenständigkeit erstmals in einem internationalen Vertrag festgehalten. Das Protokoll Nr. 10 nennt 23 österreichische Bezeichnungen für Lebensmittel, die im EU-Recht dieselbe Geltung haben wie ihre bundesdeutschen Entsprechungen, darunter Erdäpfel, Paradeiser, Marillen, Topfen, Kren und Vogerlsalat.",
    "Kritiker merkten an, dass die Liste eher symbolisch sei: Sie betrifft nur Lebensmittel und nur 23 Wörter. Befürworter hielten dagegen, dass gerade Lebensmittel jeden Tag auf Verpackungen und Speisekarten auftauchen und damit besonders sichtbar sind."
   ],
   "question": "Was bedeutet „plurizentrisch“ im Text?",
   "answers": [
    "Es gibt mehrere gleichberechtigte Standardformen einer Sprache",
    "Die Sprache hat viele Dialekte, aber nur einen Standard",
    "Die Sprache wird in vielen Städten gesprochen",
    "Die Sprache hat viele Fremdwörter"
   ],
   "hint": "Es gibt nicht ein einziges richtiges Hochdeutsch, sondern mehrere gleichberechtigte Standardformen",
   "explain": "Österreichisches Deutsch ist also genauso „richtig“ wie das Deutsch in Deutschland."
  }
 },
 {
  "cat": "geschichte",
  "leicht": {
   "title": "Der Wiener Kongress",
   "text": [
    "Vor gut 200 Jahren trafen sich Kaiser, Könige und Minister aus ganz Europa in Wien. Der französische Kaiser Napoleon war besiegt, und nun sollte Europa neu geordnet werden.",
    "Die Gäste verhandelten nicht nur. Es gab auch viele Feste und Bälle. Darum sagte man spöttisch: „Der Kongress tanzt.“"
   ],
   "question": "Warum sagte man „Der Kongress tanzt“?",
   "answers": [
    "Weil es viele Feste und Bälle gab",
    "Weil Napoleon ein Tänzer war",
    "Weil man im Tanzsaal verhandelte",
    "Weil ein Walzer komponiert wurde"
   ],
   "hint": "Es gab auch viele Feste und Bälle.",
   "explain": "Neben den Verhandlungen wurde in Wien viel gefeiert."
  },
  "mittel": {
   "title": "Der Kongress tanzt",
   "text": [
    "Im Herbst 1814 wurde Wien für einige Monate zum Mittelpunkt Europas. Der französische Kaiser Napoleon war besiegt und auf die Insel Elba verbannt worden. Nun kamen Monarchen, Minister und Gesandte aus ganz Europa nach Wien, um die Landkarte des Kontinents neu zu ordnen.",
    "Gastgeber war Kaiser Franz I., die Fäden zog sein Außenminister Fürst Metternich. Die Verhandlungen zogen sich hin, während die Gäste mit Bällen, Konzerten und Jagden unterhalten wurden. Ein Teilnehmer meinte spöttisch: „Der Kongress tanzt, aber er kommt nicht voran.“",
    "Im März 1815 kam die Nachricht, dass Napoleon von Elba geflohen war. Nun einigte man sich rasch. Die Schlussakte wurde im Juni 1815 unterzeichnet, wenige Tage vor Napoleons endgültiger Niederlage bei Waterloo."
   ],
   "question": "Was brachte die Verhandlungen plötzlich in Schwung?",
   "answers": [
    "Die Nachricht von Napoleons Flucht von Elba",
    "Ein großer Ball in der Hofburg",
    "Ein Machtwort des Papstes",
    "Der Tod von Kaiser Franz I."
   ],
   "hint": "Im März 1815 kam die Nachricht, dass Napoleon von Elba geflohen war. Nun einigte man sich rasch.",
   "explain": "Die gemeinsame Gefahr zwang die Mächte, sich schnell zu einigen."
  },
  "schwer": {
   "title": "Der Wiener Kongress und das Gleichgewicht der Mächte",
   "text": [
    "Nach über zwanzig Jahren Krieg standen die Sieger über Napoleon 1814 vor einer gewaltigen Aufgabe: Grenzen mussten neu gezogen, vertriebene Herrscherhäuser wieder eingesetzt und vor allem ein neuer großer Krieg verhindert werden. Dazu versammelten sich die Vertreter der europäischen Staaten in Wien.",
    "Leitender Gedanke war das Gleichgewicht der Mächte: Kein Staat sollte so stark werden, dass er die anderen beherrschen konnte. Der österreichische Außenminister Metternich verfolgte dieses Ziel besonders beharrlich. Bemerkenswert ist, dass auch das besiegte Frankreich mit am Verhandlungstisch saß. Sein Gesandter Talleyrand nutzte geschickt die Streitigkeiten der Sieger, etwa um Polen und Sachsen, um Frankreichs Stellung zu stärken.",
    "Die Unterhaltung der Gäste war zugleich Politik: Auf Bällen und Empfängen wurden Gespräche geführt, die am Verhandlungstisch nicht möglich waren. Nach Napoleons Flucht von Elba im März 1815 einigte man sich rasch; die Schlussakte wurde im Juni 1815 unterzeichnet.",
    "Die Ordnung des Kongresses sicherte Europa für Jahrzehnte einen weitgehenden Frieden zwischen den Großmächten. Zugleich unterdrückte sie aber Forderungen nach Freiheit und nationaler Einheit – Spannungen, die sich 1848 in Revolutionen entluden."
   ],
   "question": "Welchen Nachteil hatte die Ordnung des Wiener Kongresses laut Text?",
   "answers": [
    "Sie unterdrückte Forderungen nach Freiheit und nationaler Einheit",
    "Sie führte sofort zu einem neuen Krieg",
    "Sie schloss Frankreich aus Europa aus",
    "Sie schaffte alle Monarchien ab"
   ],
   "hint": "Zugleich unterdrückte sie aber Forderungen nach Freiheit und nationaler Einheit",
   "explain": "Der Frieden zwischen den Staaten hatte seinen Preis im Inneren – bis zu den Revolutionen von 1848."
  }
 },
 {
  "cat": "geografie",
  "leicht": {
   "title": "Der Großglockner",
   "text": [
    "Der Großglockner ist der höchste Berg Österreichs. Er ist 3.798 Meter hoch und liegt zwischen Kärnten und Tirol.",
    "Unter dem Gipfel liegt ein großer Gletscher, die Pasterze. Der Gletscher wird jedes Jahr kleiner, weil es wärmer wird.",
    "Auf einer berühmten Bergstraße, der Großglockner-Hochalpenstraße, kann man mit dem Auto hinauffahren und den Gletscher anschauen."
   ],
   "question": "Wie heißt der Gletscher unter dem Großglockner?",
   "answers": [
    "Pasterze",
    "Dachstein",
    "Hintertux",
    "Wildspitze"
   ],
   "hint": "Unter dem Gipfel liegt ein großer Gletscher, die Pasterze.",
   "explain": "Die Pasterze ist der größte Gletscher Österreichs."
  },
  "mittel": {
   "title": "Der Großglockner und sein Gletscher",
   "text": [
    "Mit 3.798 Metern ist der Großglockner der höchste Berg Österreichs. Er liegt an der Grenze zwischen Kärnten und Osttirol und ist das Herzstück des Nationalparks Hohe Tauern. Zum ersten Mal bestiegen wurde er im Jahr 1800, von einer Expedition, die der Gurker Fürstbischof Salm ausgerüstet hatte.",
    "An seinem Fuß liegt die Pasterze, der größte Gletscher Österreichs. Doch sie schmilzt: Seit Jahrzehnten wird sie Jahr für Jahr kürzer und dünner. Wo früher Eis lag, sieht man heute Geröll und Schmelzwasserseen. Am Weg zur Gletscherzunge zeigen Markierungen, wo das Eis in früheren Jahren noch reichte.",
    "Erreichbar ist der Blick auf Gipfel und Gletscher über die Großglockner-Hochalpenstraße. Sie wurde 1935 eröffnet und führt mit vielen Kehren bis auf über 2.500 Meter Höhe."
   ],
   "question": "Was zeigen die Markierungen am Weg zur Pasterze?",
   "answers": [
    "Wie weit das Eis früher reichte",
    "Den kürzesten Weg zum Gipfel",
    "Wo man Gold finden kann",
    "Die Grenze zwischen Kärnten und Tirol"
   ],
   "hint": "Am Weg zur Gletscherzunge zeigen Markierungen, wo das Eis in früheren Jahren noch reichte.",
   "explain": "So sieht man mit eigenen Augen, wie stark der Gletscher geschrumpft ist."
  },
  "schwer": {
   "title": "Die Pasterze – ein Gletscher als Klimazeuge",
   "text": [
    "Gletscher entstehen, wo über viele Jahre mehr Schnee fällt, als im Sommer schmilzt. Der Schnee verdichtet sich unter seinem eigenen Gewicht zu Firn und schließlich zu Eis, das langsam talwärts fließt. Ein Gletscher wächst also, wenn im oberen Teil mehr Eis entsteht, als unten an der Zunge abschmilzt – und er schrumpft, wenn es umgekehrt ist.",
    "Die Pasterze am Fuß des Großglockners ist der größte Gletscher Österreichs. Ihre Länge wird seit dem späten 19. Jahrhundert regelmäßig vermessen. Diese lange Messreihe macht sie zu einem wichtigen Zeugen des Klimawandels: Seit ihrem letzten großen Höchststand Mitte des 19. Jahrhunderts hat sie einen großen Teil ihrer Länge und Masse verloren, und der Rückgang hat sich in den letzten Jahrzehnten deutlich beschleunigt.",
    "Dabei verliert der Gletscher nicht nur an Länge, sondern vor allem an Dicke. Weil die Oberfläche immer tiefer sinkt, mussten Wege und Treppen zur Gletscherzunge mehrmals verlängert werden. Besucher steigen heute von der Kaiser-Franz-Josefs-Höhe weit hinab, um das Eis überhaupt zu erreichen."
   ],
   "question": "Wann wächst ein Gletscher?",
   "answers": [
    "Wenn oben mehr Eis entsteht, als unten abschmilzt",
    "Wenn es im Sommer besonders heiß ist",
    "Wenn er schneller ins Tal fließt",
    "Wenn viele Besucher ihn betreten"
   ],
   "hint": "Ein Gletscher wächst also, wenn im oberen Teil mehr Eis entsteht, als unten an der Zunge abschmilzt",
   "explain": "Entscheidend ist das Verhältnis von Schneefall oben und Schmelze unten."
  }
 },
 {
  "cat": "geografie",
  "leicht": {
   "title": "Der Neusiedler See",
   "text": [
    "Der Neusiedler See liegt im Burgenland. Ein Teil des Sees gehört zu Ungarn.",
    "Der See ist sehr groß, aber erstaunlich seicht. An den meisten Stellen ist er nicht einmal zwei Meter tief. Rund um den See wächst viel Schilf, und dort leben viele Vögel."
   ],
   "question": "Was ist am Neusiedler See besonders?",
   "answers": [
    "Er ist groß, aber sehr seicht",
    "Er ist der tiefste See Österreichs",
    "Er liegt hoch in den Bergen",
    "Er ist im Sommer immer zugefroren"
   ],
   "hint": "Der See ist sehr groß, aber erstaunlich seicht.",
   "explain": "Man kann an vielen Stellen im See stehen."
  },
  "mittel": {
   "title": "Ein See, der austrocknen kann",
   "text": [
    "Der Neusiedler See ist der größte See Österreichs, sein südlicher Teil gehört zu Ungarn. Er ist ein Steppensee: Er hat keinen nennenswerten Abfluss und wird vor allem durch Regen gespeist. Verdunstet im Sommer viel Wasser, sinkt der Wasserspiegel.",
    "Besonders ist seine geringe Tiefe. An den meisten Stellen ist er kaum mehr als einen Meter tief. Weht starker Wind, schiebt er das Wasser von einem Ufer zum anderen – auf der einen Seite steigt der Wasserstand, auf der anderen fallen Uferstreifen trocken.",
    "In der Vergangenheit ist der See sogar schon ganz verschwunden. Zuletzt trocknete er zwischen 1865 und 1871 vollständig aus. Bauern bestellten damals Felder auf dem Seeboden, bis das Wasser zurückkehrte. Heute ist die Landschaft mit dem breiten Schilfgürtel Nationalpark und Welterbe."
   ],
   "question": "Warum kann der Neusiedler See austrocknen?",
   "answers": [
    "Er wird vor allem durch Regen gespeist und ist sehr seicht",
    "Weil ein Damm gebrochen ist",
    "Weil Ungarn das Wasser abpumpt",
    "Weil der Wind das Wasser ins Meer bläst"
   ],
   "hint": "Er hat keinen nennenswerten Abfluss und wird vor allem durch Regen gespeist.",
   "explain": "Ein flacher See ohne großen Zufluss reagiert stark auf trockene Jahre."
  },
  "schwer": {
   "title": "Der Neusiedler See – Steppensee zwischen Wind und Verdunstung",
   "text": [
    "Der Neusiedler See ist der westlichste Steppensee Europas. Als Steppensee hat er weder große Zuflüsse noch einen natürlichen Abfluss. Sein Wasserhaushalt hängt fast ausschließlich davon ab, wie viel Regen fällt und wie viel Wasser wieder verdunstet. Seit gut hundert Jahren regelt allerdings ein künstlicher Kanal, der Einserkanal auf ungarischer Seite, den Wasserstand bei Hochwasser.",
    "Weil der See im Durchschnitt nur rund einen Meter tief ist, reagiert er empfindlich auf Wind. Bei kräftigem Nordwestwind wird das Wasser regelrecht nach Südosten geschoben: Am einen Ufer liegt der Seeboden frei, am anderen steigt der Pegel deutlich. Der Wind wirbelt außerdem den feinen Schlamm am Grund auf. Deshalb ist das Wasser meist trüb – das ist natürlich und kein Zeichen von Verschmutzung.",
    "Mehrmals in der Geschichte ist der See ganz verschwunden, zuletzt in den Jahren 1865 bis 1871. In trockenen Jahren der jüngeren Vergangenheit sank der Wasserstand erneut deutlich, was für Schifffahrt, Badebetrieb und Tourismus Folgen hatte. Für die Vogelwelt im breiten Schilfgürtel ist dieses Auf und Ab dagegen Teil der natürlichen Dynamik."
   ],
   "question": "Warum ist das Wasser des Neusiedler Sees meist trüb?",
   "answers": [
    "Der Wind wirbelt feinen Schlamm am Grund auf",
    "Weil das Wasser verschmutzt ist",
    "Weil Schiffe den Grund aufwühlen",
    "Weil Schilf das Wasser färbt"
   ],
   "hint": "Der Wind wirbelt außerdem den feinen Schlamm am Grund auf.",
   "explain": "In einem so seichten See erreicht der Wind fast überall den Grund."
  }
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

// Die Gewinnleiter: Fragen in sechs Stufen. Leicht nutzt Stufe 1–3, mittel 1–5, schwer 3–6.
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
 ],
 [ // Stufe 6 – nur bei „schwer“
  ["Unter welcher Herrscherin wurde 1741 das Wiener Burgtheater gegründet?", "Maria Theresia", "Elisabeth („Sisi“)", "Maria Ludovika", "Zita"],
  ["Wie heißt der längste Fluss Europas?", "Wolga", "Donau", "Dnepr", "Rhein"],
  ["Welches Metall ist bei Zimmertemperatur flüssig?", "Quecksilber", "Blei", "Zinn", "Natrium"],
  ["Wer schrieb die „Schachnovelle“?", "Stefan Zweig", "Robert Musil", "Joseph Roth", "Franz Werfel"],
  ["Welcher Komponist wurde in Ansfelden in Oberösterreich geboren?", "Anton Bruckner", "Joseph Haydn", "Franz Schubert", "Franz Lehár"],
  ["Wie heißt der höchste Berg der Alpen?", "Mont Blanc", "Matterhorn", "Großglockner", "Zugspitze"],
  ["Welcher Physiker formulierte die Unschärferelation?", "Werner Heisenberg", "Albert Einstein", "Max Planck", "Erwin Schrödinger"],
  ["In welchem Jahr begann der Wiener Kongress?", "1814", "1789", "1848", "1866"],
  ["Welches ist das größte Organ des Menschen?", "Die Haut", "Die Leber", "Die Lunge", "Das Gehirn"],
  ["Welche ist die größte heiße Wüste der Erde?", "Sahara", "Gobi", "Kalahari", "Atacama"],
  ["Wer malte die Decke der Sixtinischen Kapelle?", "Michelangelo", "Raffael", "Leonardo da Vinci", "Tizian"],
  ["Wie heißt die Hauptstadt von Neuseeland?", "Wellington", "Auckland", "Christchurch", "Queenstown"],
  ["Welches Land gehörte 1945–1955 NICHT zu den Besatzungsmächten in Österreich?", "Italien", "Frankreich", "Großbritannien", "USA"],
  ["Wie viele Sekunden hat ein Tag?", "86.400", "36.000", "64.800", "100.000"],
  ["Mit welchem griechischen Buchstaben bezeichnet man die Kreiszahl 3,14…?", "Pi", "Alpha", "Omega", "Sigma"]
 ]
];
