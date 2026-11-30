// Braingym-Übungen der Morgenrunde.
//
// EXERCISES: Übungen nur mit den Händen – jeden Tag kommt die nächste dran (Pflichtteil).
//   type "beat": Bewegung im Takt. "video" ist freiwillig (Anleitungsvideo im Ordner videos).
// SHEET_EXERCISES: Zusatzübungen mit ausgedrucktem Zettel (sheet = Nummer des Blatts).
//   Sie werden freiwillig angeboten: „Wenn du den Zettel hast“.
// Neue Übungen einfach dazuschreiben – die Reihenfolge ist die Reihenfolge der Tage.

window.EXERCISES = [
  { id: "daumen", type: "beat", title: "Daumen & kleiner Finger",
    steps: ["Beide Hände zur Faust.", "Eine Hand: Daumen raus. Andere Hand: kleiner Finger raus.", "Bei jedem Signal wechseln."],
    video: "videos/daumen.mp4", cues: ["Wechsel!"] },
  { id: "ueberkreuz", type: "beat", title: "Überkreuzbewegung",
    steps: ["Setz dich aufrecht hin, beide Füße am Boden, die Hände auf den Knien.", "Führe eine Hand zum anderen Knie und heb dieses Knie dabei leicht an.", "Beim nächsten Signal die Seite wechseln: die andere Hand zum anderen Knie."],
    video: "videos/ueberkreuz.mp4", cues: ["Wechsel!"] },
  { id: "nase", type: "beat", title: "Nase & Ohr über Kreuz",
    steps: ["Eine Hand fasst an die Nase.", "Die andere Hand greift über Kreuz zum Ohr.", "Klatschen – und die Seiten wechseln."],
    video: "videos/nase_ohr.mp4", cues: ["Klatschen", "Wechsel!"] },
  { id: "lo", type: "beat", title: "L und O",
    steps: ["Eine Hand formt mit Daumen und Zeigefinger ein L.", "Die andere Hand formt mit Daumen und Zeigefinger ein O.", "Bei jedem Signal tauschen: Aus dem L wird ein O und aus dem O ein L."],
    video: "videos/lo.mp4", cues: ["Wechsel!"] },
  { id: "kopfbauch", type: "beat", title: "Kopf klopfen, Bauch kreisen",
    steps: ["Eine Hand klopft sanft auf den Kopf.", "Die andere Hand streicht gleichzeitig im Kreis über den Bauch.", "Bei jedem Signal tauschen die Hände ihre Aufgabe."],
    video: "videos/kopfbauch.mp4", cues: ["Wechsel!"] },
  { id: "flach", type: "beat", title: "Daumen & kleiner Finger – flache Hände",
    steps: ["Leg beide Hände flach vor die Brust, die Finger zeigen zueinander.", "Eine Hand spreizt den Daumen ab, die andere gleichzeitig den kleinen Finger.", "Bei jedem Signal wechseln: Wo der Daumen war, kommt jetzt der kleine Finger – und umgekehrt."],
    video: "videos/flach.mp4", cues: ["Wechsel!"] },
  { id: "seite", type: "beat", title: "Finger zur selben Seite",
    steps: ["Heb beide Hände vor dich, die Finger geschlossen. Eine Hand zeigt die Handfläche nach vorne, die andere den Handrücken.", "Spreize bei einer Hand den Daumen und bei der anderen gleichzeitig den kleinen Finger ab – beide zeigen zur selben Seite.", "Bei jedem Signal wechseln: Jetzt zeigen beide Finger zur anderen Seite."],
    video: "videos/seite.mp4", cues: ["Nach links", "Nach rechts"] },
  { id: "hase", type: "beat", title: "Hasenjagd",
    steps: ["Eine Hand macht Hasenohren: Zeige- und Mittelfinger hoch, die anderen Finger in die Faust.", "Die andere Hand zeigt mit dem Zeigefinger auf den Hasen, der Daumen zeigt nach oben.", "Bei jedem Signal tauschen die Hände ihre Rolle."],
    video: "videos/hase.mp4", cues: ["Wechsel!"] },
  { id: "zeigeklein", type: "beat", title: "Zeigefinger & kleiner Finger",
    steps: ["Beide Fäuste vor dir, sie zeigen zueinander.", "Eine Hand streckt den Zeigefinger aus, die andere gleichzeitig den kleinen Finger.", "Bei jedem Signal beide gleichzeitig wechseln. Die anderen Finger bleiben in der Faust."],
    video: "videos/zeigeklein.mp4", cues: ["Wechsel!"] },
  { id: "daumentipp", type: "beat", title: "Daumen tippt an",
    steps: ["Heb beide Hände, die Finger gestreckt.", "Bei jedem Signal tippt der Daumen den nächsten Finger an: Zeigefinger, Mittelfinger, Ringfinger, kleiner Finger – und wieder zurück.", "Beide Hände gleichzeitig. Kein Finger wird zweimal hintereinander angetippt."],
    video: "videos/daumentipp.mp4", cues: ["Zeigefinger", "Mittelfinger", "Ringfinger", "Kleiner Finger", "Ringfinger", "Mittelfinger"] }
];

window.SHEET_EXERCISES = [
  { id: "blatt1", type: "sheet", sheet: 1, title: "Hand · Faust · Handkante", video: "videos/blatt1.mp4",
    steps: ["Lege Blatt 1 vor dich auf den Tisch.",
            "Eine Hand zeigt im Kreis von Punkt zu Punkt – beginne bei START.",
            "Die andere Hand legst du passend zur Farbe auf: Rot = ganze Hand, Blau = Faust, Gelb = Handkante."] },
  { id: "blatt2", type: "sheet", sheet: 2, title: "Zwei Kreise", video: "videos/blatt2.mp4",
    steps: ["Lege Blatt 2 vor dich auf den Tisch.",
            "Die linke Hand folgt dem linken Kreis, die rechte Hand dem rechten – beide gleichzeitig.",
            "Bei jedem Punkt die passende Bewegung auf dem Tisch: Rot = ganze Hand, Blau = Faust, Gelb = Handkante."] },
  { id: "blatt3", type: "sheet", sheet: 3, title: "Umgekehrte Regel", video: "videos/blatt3.mp4",
    steps: ["Lege Blatt 3 vor dich auf den Tisch.",
            "Eine Hand zeigt im Kreis von Punkt zu Punkt, die andere macht die Bewegung auf dem Tisch.",
            "Achtung, neue Farben: Rot = Faust, Blau = ganze Hand, Gelb = Handkante."] },
  { id: "blatt4", type: "sheet", sheet: 4, title: "Formen statt Farben", video: "videos/blatt4.mp4",
    steps: ["Lege Blatt 4 vor dich auf den Tisch.",
            "Eine Hand zeigt im Kreis von Punkt zu Punkt, die andere macht die Bewegung auf dem Tisch.",
            "Nur die Form zählt: Kreis = Faust, Dreieck = ganze Hand, Quadrat = Handkante. Die Farbe will dich ablenken."] },
  { id: "blatt5", type: "sheet", sheet: 5, title: "Klatschmuster", video: "videos/blatt5.mp4",
    steps: ["Lege Blatt 5 vor dich auf den Tisch.",
            "Folge den Punkten mit den Augen, beginne bei START.",
            "Rot = in die Hände klatschen, Blau = auf die Oberschenkel klopfen, Gelb = Hände auf die Brust legen."] },
  { id: "blatt6", type: "sheet", sheet: 6, title: "Stopp und Go", video: "videos/blatt6.mp4",
    steps: ["Lege Blatt 6 vor dich auf den Tisch und folge den Punkten mit den Augen.",
            "Bei jedem Punkt wechseln die Hände: Eine geht nach vorne, die andere an die Brust.",
            "Grün = vorne eine Faust, Orange = vorne die flache Hand. An der Brust ist immer das Gegenteil."] },
  { id: "blatt7", type: "sheet", sheet: 7, title: "Finger und Daumen", video: "videos/blatt7.mp4",
    steps: ["Lege Blatt 7 vor dich auf den Tisch und folge den Zahlen mit den Augen.",
            "Der Daumen tippt an den Finger mit dieser Zahl: 1 = Zeigefinger, 2 = Mittelfinger, 3 = Ringfinger, 4 = kleiner Finger.",
            "Die andere Hand tippt gleichzeitig rückwärts: Bei 1 der kleine Finger, bei 4 der Zeigefinger."] },
  { id: "blatt8", type: "sheet", sheet: 8, title: "Pfeile", video: "videos/blatt8.mp4",
    steps: ["Lege Blatt 8 vor dich auf den Tisch.",
            "Eine Hand zeigt im Kreis von Pfeil zu Pfeil, der andere Arm folgt dem Pfeil.",
            "Nach oben = Arm heben, zur Seite = Arm zur Seite, nach unten = Hand auf den Oberschenkel. Nur so hoch, wie es angenehm ist."] }
];
