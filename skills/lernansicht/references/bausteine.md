# Bausteine für Lernansichten

Code-Muster, die direkt in `assets/vorlage.html` passen. Alle Klassen sind dort bereits gestylt.

## Inhalt
1. Info-Boxen (Merke, Achtung, Beispiel, Analogie)
2. Fachbegriff mit Tooltip
3. SVG-Zeichnungen (Aufbau/Struktur, Kreislauf, Zeitstrahl, Balken)
4. Mermaid-Diagramme
5. Stepper (Schritt für Schritt)
6. Interaktiver Regler
7. Vergleichstabelle
8. Karteikarte & Quizfrage
9. Formeln (KaTeX)

---

## 1. Info-Boxen
```html
<div class="box merke"><b class="lbl">Merke</b>Kernsatz, den man behalten soll.</div>
<div class="box achtung"><b class="lbl">Achtung, häufiger Fehler</b>…</div>
<div class="box beispiel"><b class="lbl">Beispiel</b>…</div>
<div class="box analogie"><b class="lbl">Analogie</b>…</div>
```

## 2. Fachbegriff
```html
<dfn title="Kurzerklärung des Begriffs">Osmose</dfn>
```

## 3. SVG-Zeichnungen

Regeln:
- `viewBox` setzen, keine festen `width/height` → skaliert automatisch.
- `currentColor` bzw. CSS-Variablen nutzen, damit Dunkelmodus funktioniert: `style="fill:var(--accent)"`.
- Schrift ≥ 14 (in viewBox-Einheiten bei Breite ~600), Beschriftung direkt am Objekt, Pfeile mit `marker`.
- `role="img"` + `aria-label` für Barrierefreiheit.
- Text mit mind. 8 Einheiten Abstand zu Linien/Pfeilen; lange Labels mit `<tspan x=".." dy="1.2em">` umbrechen. `marker`-IDs pro Seite eindeutig halten (z. B. `pf-atom`, `pf-dns`), wenn mehrere SVGs eigene `<defs>` haben.
- Breite Diagramme (viele Spalten, Sequenzdiagramme): `<div class="scroll-x"><svg class="breit" …></div>` – am Handy wird dann gescrollt statt winzig skaliert.

### Aufbau / beschriftete Struktur (Beispiel: Atom)
```html
<figure>
<svg viewBox="0 0 600 320" role="img" aria-label="Atommodell mit Kern und Elektronenschalen">
  <defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs>
  <circle cx="300" cy="160" r="120" fill="none" style="stroke:var(--line)" stroke-width="2"/>
  <circle cx="300" cy="160" r="70"  fill="none" style="stroke:var(--line)" stroke-width="2"/>
  <circle cx="300" cy="160" r="22" style="fill:var(--warn)"/>
  <circle cx="370" cy="160" r="8" style="fill:var(--accent)"/>
  <circle cx="300" cy="40"  r="8" style="fill:var(--accent)"/>
  <text x="300" y="166" text-anchor="middle" font-size="14" fill="#fff">Kern</text>
  <line x1="470" y1="90" x2="378" y2="154" style="stroke:var(--muted)" marker-end="url(#pf)"/>
  <text x="475" y="85" font-size="16" style="fill:var(--text)">Elektron</text>
</svg>
<figcaption>Was man sehen soll: Elektronen kreisen auf Schalen um den Kern.</figcaption>
</figure>
```

### Kreislauf
Elemente auf einem Kreis anordnen: Position i von n bei Winkel `a = -90° + i*360/n`, `x = cx + r*cos(a)`, `y = cy + r*sin(a)`. Gebogene Pfeile mit `<path d="M x1 y1 A r r 0 0 1 x2 y2" marker-end=…>`.

### Zeitstrahl
Horizontale Linie, Punkte als `<circle>`, Jahreszahl über, Ereignis unter der Linie; bei vielen Ereignissen abwechselnd oben/unten, damit nichts überlappt.

### Balken (maßstabsgetreu)
Höhe = Wert / Maximalwert × verfügbare Höhe. Werte direkt an die Balken schreiben, keine Achse nötig, wenn es nur ums Verhältnis geht.

## 4. Mermaid (Ausnahme – braucht Internet)
Nur für große Fluss-/Sequenzdiagramme, deren Layout per Hand zu aufwendig wäre. Offline erscheint nur der Quelltext.
```html
<pre class="mermaid">
flowchart TD
  A([Start]) --> B{Bedingung?}
  B -- ja --> C[Aktion]
  B -- nein --> D[Andere Aktion]
</pre>
```
Weitere nützliche Typen: `sequenceDiagram`, `mindmap`, `timeline`, `stateDiagram-v2`, `classDiagram`.
Tipps: kurze Knotentexte (≤ 4 Wörter), Umlaute sind ok, Sonderzeichen in Anführungszeichen setzen: `A["f(x) = 2x"]`.

## 5. Stepper
```html
<div class="stepper">
  <div class="step"><h3>1. …</h3><figure>…Bild…</figure><p>…</p></div>
  <div class="step"><h3>2. …</h3>…</div>
  <div class="ctrl no-print"><button class="prev">← Zurück</button><span class="pos"></span><button class="next">Weiter →</button></div>
</div>
```
Gut für: Rechenwege, biologische Abläufe, Algorithmen, historische Abfolgen. Jeder Schritt am besten mit eigenem (ähnlichem) Bild, in dem sich nur das Neue ändert/hervorgehoben ist.

## 6. Interaktiver Regler
Wenn ein Parameter das Ergebnis verändert (Funktion, Zinseszins, Hebelgesetz), einen Regler anbieten – Ausprobieren erzeugt Verständnis.
```html
<figure>
  <label>Steigung m: <input type="range" id="m" min="-3" max="3" step="0.5" value="1"> <output id="mv">1</output></label>
  <svg viewBox="-10 -10 20 20" style="max-width:360px"><g transform="scale(1,-1)">
    <line x1="-10" y1="0" x2="10" y2="0" style="stroke:var(--line)" stroke-width=".1"/>
    <line x1="0" y1="-10" x2="0" y2="10" style="stroke:var(--line)" stroke-width=".1"/>
    <line id="gerade" x1="-10" x2="10" style="stroke:var(--accent)" stroke-width=".25"/>
  </g></svg>
  <figcaption>Verändere m und beobachte, wie steil die Gerade wird.</figcaption>
</figure>
<script>
  const m = document.getElementById('m'), g = document.getElementById('gerade');
  const upd = () => { g.setAttribute('y1', -10*m.value); g.setAttribute('y2', 10*m.value); document.getElementById('mv').textContent = m.value; };
  m.addEventListener('input', upd); upd();
</script>
```

## 7. Vergleichstabelle
```html
<div class="table-wrap"><table>
  <tr><th>Merkmal</th><th>A</th><th>B</th></tr>
  <tr><td>…</td><td>…</td><td>…</td></tr>
</table></div>
```
Erste Spalte = Merkmal, das den Unterschied ausmacht. Die wichtigste Unterscheidungszeile nach oben.

## 8. Karteikarte & Quizfrage
```html
<div class="card" tabindex="0"><div class="card-inner">
  <div class="face front">Was ist …?</div><div class="face back">…</div>
</div></div>

<div class="q" data-answer="2">
  <b>Frage?</b>
  <div class="opts"><button>A</button><button>B</button><button>C (richtig)</button><button>D</button></div>
  <p class="why">Warum C stimmt – und warum B ein typischer Denkfehler ist.</p>
</div>
```
Gute Falschantworten (Distraktoren) sind die typischen Missverständnisse aus dem Abschnitt "Häufige Fehler" – so testet das Quiz echtes Verständnis. Position der richtigen Antwort variieren.

## 9. Formeln
Standard (offline): HTML mit `<sup>`, `<sub>`, Unicode (′ · − ⇒ √ ²) in `<div class="formel">`. Brüche: `<span style="display:inline-flex;flex-direction:column;text-align:center"><span style="border-bottom:1px solid">Zähler</span><span>Nenner</span></span>`.

KaTeX per CDN nur bei vielen/komplexen Formeln:
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16/dist/contrib/auto-render.min.js"
  onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}]})"></script>
```
Jede Formel: darunter erklären, wofür jedes Symbol steht (kleine Legende oder farbig markierte Symbole).
