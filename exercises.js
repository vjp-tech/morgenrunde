// Braingym-Übungen der Morgenrunde. Jeden Tag kommt die nächste Übung in dieser Liste dran.
//
// Zwei Arten:
//  type "sheet": Übung mit ausgedrucktem Blatt (sheet = Nummer des Blatts).
//                Video zeigt die Übung, danach läuft ein stiller Timer.
//  type "beat":  Bewegungsübung im Takt, ohne Blatt.
// Neue Übungen einfach dazuschreiben – die Reihenfolge hier ist die Reihenfolge der Tage.

window.EXERCISES = [
  { id: "blatt1", type: "sheet", sheet: 1, title: "Hand · Faust · Handkante", video: "videos/blatt1.mp4",
    steps: ["Lege Blatt 1 vor dich auf den Tisch.",
            "Eine Hand zeigt im Kreis von Punkt zu Punkt – beginne bei START.",
            "Die andere Hand legst du passend zur Farbe auf: Rot = ganze Hand, Blau = Faust, Gelb = Handkante."] },
  { id: "daumen", type: "beat", title: "Daumen & kleiner Finger",
    steps: ["Beide Hände zur Faust.", "Eine Hand: Daumen raus. Andere Hand: kleiner Finger raus.", "Bei jedem Signal wechseln."],
    video: "videos/daumen.mp4", cues: ["Wechsel!"] },
  { id: "blatt2", type: "sheet", sheet: 2, title: "Zwei Kreise", video: "videos/blatt2.mp4",
    steps: ["Lege Blatt 2 vor dich auf den Tisch.",
            "Die linke Hand folgt dem linken Kreis, die rechte Hand dem rechten – beide gleichzeitig.",
            "Bei jedem Punkt die passende Bewegung auf dem Tisch: Rot = ganze Hand, Blau = Faust, Gelb = Handkante."] },
  { id: "nase", type: "beat", title: "Nase & Ohr über Kreuz",
    steps: ["Eine Hand fasst an die Nase.", "Die andere Hand greift über Kreuz zum Ohr.", "Klatschen – und die Seiten wechseln."],
    video: "videos/nase_ohr.mp4", cues: ["Klatschen", "Wechsel!"] },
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
