#!/usr/bin/env node
// Prüft eine Lernansicht automatisch und macht Screenshots (Desktop + Handy).
// Aufruf:  node scripts/pruefen.js <lernansicht.html> [ausgabeordner]
// Braucht Playwright (require('playwright')). Gibt einen Bericht aus und
// endet mit Code 1, wenn harte Fehler gefunden wurden.
const path = require('path');
const fs = require('fs');

let chromium;
try { ({ chromium } = require('playwright')); }
catch { console.error('Playwright nicht gefunden – Prüfung übersprungen. Seite manuell kontrollieren.'); process.exit(0); }

(async () => {
  const file = path.resolve(process.argv[2] || '');
  if (!fs.existsSync(file)) { console.error('Datei nicht gefunden:', file); process.exit(2); }
  const out = path.resolve(process.argv[3] || path.dirname(file));
  const base = path.basename(file, '.html');
  const fehler = [], hinweise = [];

  const browser = await chromium.launch();
  for (const [name, vp] of [['desktop', { width: 1000, height: 900 }], ['handy', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport: vp });
    page.on('pageerror', e => fehler.push(`[${name}] JS-Fehler: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error') hinweise.push(`[${name}] Konsole: ${m.text().slice(0, 160)}`); });
    await page.goto('file://' + file, { waitUntil: 'networkidle', timeout: 30000 }).catch(e => hinweise.push(`[${name}] Laden: ${e.message}`));
    await page.waitForTimeout(800);

    if (name === 'desktop') {
      const info = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
        const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
        const mermaidRoh = [...document.querySelectorAll('.mermaid')].filter(e => !e.querySelector('svg')).length;
        return {
          svg: document.querySelectorAll('svg').length - document.querySelectorAll('.mermaid svg').length,
          mermaid: document.querySelectorAll('.mermaid').length, mermaidRoh,
          karten: document.querySelectorAll('.card').length,
          quiz: document.querySelectorAll('.q').length,
          quizOhneErklaerung: [...document.querySelectorAll('.q')].filter(q => !q.querySelector('.why')).length,
          extBilder: [...document.querySelectorAll('img')].filter(i => /^https?:/.test(i.getAttribute('src') || '')).length,
          bilderOhneLabel: [...document.querySelectorAll('svg')].filter(s => !s.closest('.mermaid') && !s.getAttribute('aria-label') && !s.closest('button')).length,
          dup: [...new Set(dup)],
          kaputteAnker: [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(h => h && !document.getElementById(h)),
        };
      });
      console.log(`Bilder: ${info.svg} SVG, ${info.mermaid} Mermaid | Karteikarten: ${info.karten} | Quizfragen: ${info.quiz}`);
      if (info.dup.length) fehler.push(`Doppelte IDs (bricht Skripte/Sprungmarken): ${info.dup.join(', ')}`);
      if (info.kaputteAnker.length) fehler.push(`Sprungmarken ohne Ziel: ${info.kaputteAnker.join(', ')}`);
      if (info.extBilder) fehler.push(`${info.extBilder} externe Bild-URL(s)`);
      if (info.mermaidRoh) hinweise.push(`${info.mermaidRoh} Mermaid-Diagramm(e) nicht gerendert (offline? Syntaxfehler?)`);
      if (info.quizOhneErklaerung) hinweise.push(`${info.quizOhneErklaerung} Quizfrage(n) ohne Erklärung (.why)`);
      if (info.bilderOhneLabel) hinweise.push(`${info.bilderOhneLabel} SVG(s) ohne aria-label`);
      if (info.svg + info.mermaid < 3) hinweise.push('Weniger als 3 Bilder – reicht das für das Thema?');

      // Interaktion: erste Karte umdrehen, erste Quizfrage richtig beantworten
      if (info.karten) {
        await page.click('.card');
        if (!(await page.$eval('.card', c => c.classList.contains('flipped')))) fehler.push('Karteikarte dreht sich nicht um');
      }
      if (info.quiz) {
        const r = await page.$eval('.q', q => +q.dataset.answer);
        await page.click(`.q .opts button:nth-child(${r + 1})`);
        const ok = await page.$eval('.q', q => q.classList.contains('done') && !!q.querySelector('.right'));
        if (!ok) fehler.push('Quiz reagiert nicht auf Klick (data-answer prüfen)');
      }
      for (const s of await page.$$('.stepper .next')) { await s.click().catch(() => fehler.push('Stepper-Knopf nicht klickbar')); }
      await page.reload({ waitUntil: 'networkidle' }).catch(() => {});
      await page.waitForTimeout(500);
    }

    // Über den Rand laufende Elemente (v. a. am Handy)
    const breit = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return [...document.querySelectorAll('main *')].filter(e => {
        const r = e.getBoundingClientRect();
        if (r.right <= w + 2) return false;
        for (let p = e.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return false; }
        return true;
      }).slice(0, 5).map(e => `<${e.tagName.toLowerCase()}${e.className ? ' .' + String(e.className).split(' ')[0] : ''}>`);
    });
    if (breit.length) fehler.push(`[${name}] läuft über den rechten Rand: ${breit.join(', ')}`);

    // Schrift in SVGs am Handy lesbar? (gerenderte Höhe der Beschriftungen)
    if (name === 'handy') {
      const klein = await page.evaluate(() => [...document.querySelectorAll('svg')].filter(svg => {
        if (svg.closest('.mermaid') || svg.closest('button')) return false;
        const t = [...svg.querySelectorAll('text')];
        if (!t.length) return false;
        const hs = t.map(x => x.getBoundingClientRect().height).filter(h => h > 0).sort((a, b) => a - b);
        return hs.length && hs[Math.floor(hs.length / 2)] < 11;   // Median der Beschriftungshöhe < 11 px
      }).map(svg => svg.getAttribute('aria-label') || svg.closest('[id]')?.id || 'SVG'));
      if (klein.length) fehler.push(`[handy] SVG-Beschriftung zu klein zum Lesen (< 11 px): ${klein.slice(0, 6).join(' | ')} – schmaler zeichnen (viewBox-Breite ≤ 480) oder in <div class="scroll-x"> mit class="breit" packen`);
    }

    const shot = path.join(out, `${base}-${name}.png`);
    await page.screenshot({ path: shot, fullPage: true });
    console.log(`Screenshot: ${shot}`);
    await page.close();
  }
  await browser.close();

  hinweise.forEach(h => console.log('Hinweis:', h));
  fehler.forEach(f => console.log('FEHLER:', f));
  console.log(fehler.length ? `\n${fehler.length} Fehler – bitte beheben und erneut prüfen.` : '\nKeine harten Fehler. Screenshots trotzdem ansehen (Überlappungen, Lesbarkeit).');
  process.exit(fehler.length ? 1 : 0);
})();
