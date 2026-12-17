---
name: lernansicht
description: Erstellt sehr übersichtliche, visuelle Lernansichten (eine eigenständige HTML-Lernseite), die komplizierte Themen Schritt für Schritt mit selbst gezeichneten Bildern/Diagrammen (SVG, Mermaid), Analogien, Vergleichstabellen, interaktiven Elementen, Karteikarten und Mini-Quiz erklären. Immer verwenden, wenn jemand etwas lernen, verstehen, wiederholen oder für eine Prüfung aufbereiten will – z. B. "erklär mir X einfach", "mach mir eine Lernübersicht/Lernzettel/Spickzettel zu Y", "ich versteh Z nicht", "fass das Kapitel zum Lernen zusammen", "visualisiere mir das Thema", "bereite das für die Klausur auf" – auch wenn das Wort "Lernansicht" nicht fällt und auch, wenn Unterlagen (PDF, Folien, Notizen) als Quelle mitgeschickt werden.
---

# Lernansicht

Ziel: Aus einem (oft komplizierten) Thema eine **einzige, klar strukturierte Lernseite** machen, mit der man das Thema in kurzer Zeit wirklich *versteht* – nicht nur liest. Bilder und Struktur tragen die Erklärung, Text ergänzt.

Warum dieser Ansatz: Menschen verstehen Neues am schnellsten, wenn sie (1) zuerst das große Ganze sehen, (2) es an Bekanntes andocken können (Analogie), (3) Text und Bild zusammen sehen (Dual Coding) und (4) das Gelernte sofort selbst abrufen (Active Recall). Jeder Baustein unten bedient eines dieser Prinzipien.

## Ablauf

1. **Thema & Niveau klären** – Was genau soll verstanden werden, für wen (Schüler, Studium, Beruf, Laie)? Wenn es aus der Anfrage nicht hervorgeht: sinnvoll annehmen (Standard: interessierter Laie / Oberstufe) und das Niveau oben auf der Seite nennen. Nur nachfragen, wenn das Thema selbst unklar ist.
2. **Quellen lesen** – Hat der Nutzer Unterlagen geschickt (PDF, Folien, Notizen), diese vollständig lesen und als Grundlage nehmen; Begriffe und Notation daraus übernehmen, damit die Lernansicht zur Prüfung passt.
3. **Kern zerlegen** – Bevor du schreibst: Das Thema in 3–7 Kernideen zerlegen, die aufeinander aufbauen. Für jede Kernidee entscheiden, welche Visualisierung sie am besten trägt (siehe Tabelle unten). Das ist der wichtigste Schritt – eine gute Zerlegung macht die Seite übersichtlich.
4. **Lernseite bauen** – Hilfsdateien (Build-Skripte, Zwischenstände, Screenshots) in einen eigenen, neu angelegten Ordner legen (z. B. `mktemp -d`), nie in einen gemeinsam genutzten Ordner mit generischen Namen wie `build.py` – parallele Läufe überschreiben sich sonst gegenseitig.
   Dann bauen – nach der Seitenstruktur unten, als **eine eigenständige HTML-Datei**. Ausgangspunkt: `assets/vorlage.html` (enthält fertiges Layout, Farben, Karteikarten- und Quiz-Logik). Bausteine und Code-Muster: `references/bausteine.md` (vor dem ersten SVG lesen).
5. **Prüfen** – zuerst fachlich: Stimmen Zahlen, Formeln, Rechenwege, Quizlösungen (`data-answer`)? Dann technisch mit dem mitgelieferten Skript:
   ```bash
   node <skill-pfad>/scripts/pruefen.js lernansicht-<thema>.html <ordner-für-screenshots>
   ```
   Es meldet JS-Fehler, doppelte IDs, kaputte Sprungmarken, über den Rand laufende Elemente (Handy), nicht gerenderte Diagramme, und klickt Karteikarte + Quiz an. Danach die beiden Screenshots (Desktop/Handy) **ansehen** – das Skript findet keine überlappenden Beschriftungen in SVGs, das sieht man nur. Fehler beheben, einmal erneut prüfen, fertig. Mehr als zwei Prüfrunden lohnen sich selten; nicht jedes Pixel einzeln nachjustieren. Ohne Playwright: Skript überspringt sich selbst, dann HTML gründlich lesen.
6. **Ausliefern** – Datei speichern (Name: `lernansicht-<thema>.html`) und dem Nutzer zeigen/schicken. Wenn ein Artifact-/Veröffentlichungs-Tool verfügbar ist, kann die Seite auch dort erscheinen. Im Chat danach nur eine kurze Zusammenfassung in Stichpunkten.

## Seitenstruktur (Reihenfolge)

1. **Kopf** – Titel, Niveau, geschätzte Lernzeit, Inhaltsverzeichnis mit Sprungmarken.
2. **In einem Satz** – Das ganze Thema in einem Satz, ohne Fachjargon. Darunter ein **Überblicksbild** (Concept-Map oder Prozessbild), das alle Kernideen und ihre Verbindungen zeigt.
3. **Analogie** – Ein Vergleich aus dem Alltag ("Stell dir vor …"), der das Grundprinzip trägt. Kurz sagen, wo die Analogie *aufhört* zu stimmen – das verhindert Fehlvorstellungen.
4. **Kernideen (Abschnitt je Idee)** – Jeder Abschnitt:
   - Überschrift als Frage oder Aussage ("Warum leitet Kupfer Strom?")
   - **Bild/Diagramm zuerst**, dann 2–5 knappe Stichpunkte
   - Fachbegriffe beim ersten Auftreten **fett** + kurze Erklärung (oder Tooltip)
   - optional: Merke-Box, Beispiel-Box, Achtung-Box (häufiger Fehler)
5. **Schritt für Schritt / Beispiel** – Ein durchgerechnetes oder durchgespieltes Beispiel, bei Prozessen als klickbarer Stepper (Schritt 1 → 2 → 3).
6. **Vergleich** – Tabelle, wenn es verwechselbare Begriffe gibt (z. B. Mitose vs. Meiose, Bruttoinlandsprodukt vs. Bruttonationaleinkommen).
7. **Häufige Fehler & Missverständnisse** – 2–4 typische Fehlvorstellungen mit Richtigstellung.
8. **Karteikarten** – 6–12 Karten (Vorderseite Frage, Rückseite Antwort), zum Umdrehen klickbar.
9. **Mini-Quiz** – 4–6 Multiple-Choice-Fragen mit sofortigem Feedback *und* Erklärung, warum die Antwort stimmt/nicht stimmt. Mindestens eine Frage zum Anwenden, nicht nur Auswendiglernen.
10. **Spickzettel** – Ganz kompakte Zusammenfassung (Stichpunkte, Formeln, Schlüsselbegriffe), druckfreundlich.

Abschnitte, die zum Thema nicht passen, weglassen (z. B. keine Vergleichstabelle, wenn es nichts zu vergleichen gibt). Lieber weniger und klar als vollständig und überladen.

## Welche Visualisierung wofür?

| Inhalt | Visualisierung |
|---|---|
| Ablauf, Prozess, Algorithmus | Flussdiagramm (Mermaid `flowchart`) oder nummerierter Stepper |
| Zusammenhänge, Begriffsnetz | Concept-Map (Mermaid `mindmap`/`flowchart` oder SVG) |
| Aufbau, Anatomie, Struktur (Zelle, Atom, Motor, Netzwerk) | **Selbst gezeichnetes SVG** mit Beschriftungen |
| Zeitliche Entwicklung, Geschichte | Zeitstrahl (SVG oder `timeline`) |
| Wechselwirkung zwischen Akteuren (Protokolle, Wirtschaftskreislauf) | Sequenzdiagramm oder Kreislauf-SVG |
| Hierarchie, Klassifikation | Baumdiagramm |
| Größen, Mengen, Verhältnisse | Balken/Diagramm in SVG, maßstabsgetreu |
| Mathematische Zusammenhänge | Funktionsgraph in SVG, ggf. mit Schieberegler (interaktiv) |
| Gegenüberstellung | Vergleichstabelle oder Zwei-Spalten-Karten |

Grundsätze für Bilder:
- **Jede Kernidee bekommt mindestens ein Bild.** Ein Abschnitt nur aus Text ist ein Warnsignal.
- Bilder selbst als **Inline-SVG** zeichnen – das ist der Standard, weil es offline, im Druck und im Dunkelmodus zuverlässig funktioniert. Mermaid nur als Ausnahme für große Flussdiagramme, deren Layout von Hand mühsam wäre – es braucht Internet (CDN) und zeigt offline nur Quelltext. Keine externen Bild-URLs und keine erfundenen Fotos.
- **Handy zuerst denken:** Ein SVG wird am Handy auf ~350 px Breite geschrumpft. Bei `viewBox`-Breite 600 wird Schrift 16 dort ~9 px – unlesbar. Daher Diagramme eher schmal/hochkant anlegen (viewBox-Breite ≤ 480, Schrift ≥ 16) oder breite Diagramme in `<div class="scroll-x">` mit `class="breit"` packen und in der Bildunterschrift „↔ seitlich wischen“ ergänzen. Das Prüfskript meldet zu kleine Beschriftungen.
- SVG-Text: genug Abstand zu Linien und Rändern lassen (Text nie direkt auf eine Linie setzen), lange Beschriftungen auf zwei `<tspan>`-Zeilen umbrechen. Das ist der häufigste sichtbare Fehler.
- Beschriftungen direkt ins Bild (nicht nur Legende), große Schrift, wenige Farben mit fester Bedeutung (z. B. Blau = Eingabe, Grün = Ergebnis, Rot = Achtung). Farbbedeutung einmal erklären.
- Ein Bild zeigt *eine* Aussage. Lieber zwei einfache Bilder als ein überladenes.
- Unter jedes Bild eine kurze Bildunterschrift, die sagt, *was man sehen soll*.

## Text-Stil

- Sprache des Nutzers (meist Deutsch), Du-Form, freundlich-direkt.
- **Stichpunkte statt Fließtext**; Sätze kurz. Ein Absatz höchstens 3 Zeilen.
- Vom Konkreten zum Abstrakten: erst Beispiel, dann Regel/Formel.
- Fachbegriffe nicht vermeiden (sie sind prüfungsrelevant), aber immer sofort erklären.
- Nichts erfinden: Bei Zahlen, Daten, Formeln korrekt bleiben. Wenn unsicher, das kennzeichnen statt raten.

## Technische Anforderungen an die HTML-Datei

- Eine Datei, ohne Build-Schritt, möglichst komplett offline lauffähig (Bilder als SVG, Formeln als HTML/Unicode mit `<sup>`/`<sub>`; KaTeX/Mermaid per CDN nur wenn wirklich nötig).
- **Alle `id`s eindeutig** – auch zwischen Abschnitten und Reglern/Interaktionen (z. B. Abschnitt `#licht` und Regler `#lichtRegler`, nie beide `#licht`). Doppelte IDs lassen Skripte still scheitern.
- Responsive (Handy!): Formeln in `.formel` (bricht um), breite Diagramme in `<div class="scroll-x">`; gut lesbar (≥ 17 px Fließtext, hoher Kontrast), heller und dunkler Modus über `prefers-color-scheme`.
- Druckansicht: interaktive Elemente aufgeklappt, Karteikarten zeigen beide Seiten.
- Keine Tracking-/Fremdskripte außer Mermaid; Formeln bei Bedarf mit KaTeX per CDN.

## Varianten

- **"Nur kurz" / Spickzettel**: Abschnitte 2, 4 (stark gekürzt, je Regel/Idee ein Bild), 10 im Vordergrund – kompakt und druckbar. Aber **den Übungsteil nicht streichen**: Ein Spickzettel wird zum Lernen benutzt, und Verstehen entsteht erst beim Abrufen. Daher immer noch 4–6 Karteikarten und 3–5 Quizfragen in kompakter Form am Ende, und die Analogie als ein Satz in einer Box statt als eigener Abschnitt.
- **Prüfungsvorbereitung** (Test, Klausur, Abi steht an): Karteikarten und Quiz ausbauen (12+ Karten, 8+ Fragen), Abschnitt "Typische Prüfungsfragen" mit aufklappbaren Musterlösungen.
- **Kombination** (z. B. "Spickzettel fürs Abi"): Kompakte Erklärteile wie beim Spickzettel, Übungsteil wie bei Prüfungsvorbereitung.
- **Kein HTML gewünscht** (z. B. "als PDF", "als Word"): gleiche Struktur, interaktive Teile werden zu Aufgaben mit Lösungsteil am Ende; Diagramme als Bilder einbetten. Ggf. passenden Dokument-Skill nutzen.
- **Mehrere Themen / ganzes Kapitel**: Pro Unterthema ein Abschnitt mit eigenem Mini-Überblick; Inhaltsverzeichnis wird wichtiger.
