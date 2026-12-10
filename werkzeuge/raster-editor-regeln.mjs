export const standardwerte = Object.freeze({
  rahmenBreite: 100, rahmenHoehe: null, rahmenOben: 0, rahmenLinks: 0,
  bildGroesse: 100, bildX: 0, bildY: 0,
  ausschnittBreite: 100, ausschnittHoehe: 100, horizontal: 50, vertikal: 50,
});

const imBereich = (wert, min, max) => Number.isFinite(wert) && wert >= min && wert <= max;

export function bildwerte(optionen = standardwerte) {
  // Gespeicherte Einstellungen aus der ersten Version bleiben lesbar.
  const alt = Object.hasOwn(optionen, 'zoom');
  if (alt && (!imBereich(optionen.zoom, 100, 200) || !imBereich(optionen.breite, 50, 100))) {
    throw new Error('Ungültige Werte für den bisherigen Bildausschnitt.');
  }
  const werte = { ...standardwerte, ...(alt ? {
    rahmenBreite: optionen.breite, rahmenHoehe: null,
    ausschnittBreite: 10000 / optionen.zoom, ausschnittHoehe: 10000 / optionen.zoom,
    horizontal: optionen.horizontal, vertikal: optionen.vertikal,
  } : optionen) };
  if (!imBereich(werte.rahmenBreite, 20, 100) ||
      (werte.rahmenHoehe !== null && !imBereich(werte.rahmenHoehe, 3, 400)) ||
      !imBereich(werte.rahmenOben, -400, 400) || !imBereich(werte.rahmenLinks, 0, 100 - werte.rahmenBreite + .001) ||
      !imBereich(werte.bildGroesse, 25, 300) ||
      !imBereich(werte.bildX, -50, 50) || !imBereich(werte.bildY, -50, 50) ||
      !imBereich(werte.ausschnittBreite, 10, 100) || !imBereich(werte.ausschnittHoehe, 10, 100) ||
      !imBereich(werte.horizontal, 0, 100) || !imBereich(werte.vertikal, 0, 100)) {
    throw new Error('Die Bildwerte liegen außerhalb des gültigen Bereichs.');
  }
  return werte;
}

export function rasterregeln(projekte) {
  if (!projekte || typeof projekte !== 'object' || Array.isArray(projekte)) throw new Error('Ungültige Raster-Einstellungen.');
  const regeln = [];
  for (const [id, bilder] of Object.entries(projekte)) {
    if (!/^[\w-]+$/.test(id) || !bilder || typeof bilder !== 'object' || Array.isArray(bilder)) throw new Error('Ungültiges Projekt.');
    for (const [bild, optionen] of Object.entries(bilder)) {
      if (!/^[\p{L}\p{N}_. -]+\.(webp|jpg|png)$/iu.test(bild) || !optionen || typeof optionen !== 'object') {
        throw new Error('Ungültige Bilddatei.');
      }
      const { rahmenBreite, rahmenHoehe, rahmenOben, rahmenLinks, bildGroesse, bildX, bildY,
        ausschnittBreite, ausschnittHoehe, horizontal, vertikal } = bildwerte(optionen);
      const figur = `main.project-page.project-page-grid[data-raster-projekt="${id}"] figure`;
      const motiv = `img[src$="/${bild}"]`;
      const stil = [];
      if (rahmenBreite !== 100) stil.push(`max-width: ${rahmenBreite}%`);
      if (rahmenHoehe !== null) {
        stil.push(`width: ${rahmenBreite}%`, 'height: auto', 'min-height: 0', 'max-height: none',
          `aspect-ratio: ${rahmenBreite} / ${rahmenHoehe}`, 'object-fit: contain');
        regeln.push(`${figur} .plan-preview:has(> ${motiv}) { height: auto; grid-template-rows: auto; }`);
      }
      if (rahmenOben < 0) stil.push('--raster-oben-erweitert: 1',
        `margin-block-start: max(${rahmenOben}%, var(--raster-oben-grenze, 0px))`);
      if (rahmenOben > 0) stil.push(`margin-block-start: ${rahmenOben}%`);
      if (rahmenLinks) stil.push(`margin-inline-start: ${rahmenLinks}%`, 'margin-inline-end: 0');
      if (bildGroesse !== 100 || bildX !== 0 || bildY !== 0) {
        const faktor = bildGroesse / 100;
        const rand = (faktor - 1) * 50;
        // Die Maske wird zusammen mit dem Bild transformiert und begrenzt es auf den Rahmen.
        const maske = [-bildY, bildX, bildY, -bildX].map((versatz) => `${Math.max(0, (rand + versatz) / faktor).toFixed(4)}%`);
        regeln.push(`${figur}:has(> ${motiv}), ${figur} .plan-preview:has(> ${motiv}) { overflow-x: clip; }`);
        stil.push(`--raster-bild-faktor: ${faktor}`, `--raster-bild-x: ${bildX}`, `--raster-bild-y: ${bildY}`,
          'object-fit: contain', 'transform-origin: center', `transform: translate(${bildX}%, ${bildY}%) scale(${faktor})`,
          `clip-path: inset(${maske.join(' ')})`);
      }
      if (ausschnittBreite < 100 || ausschnittHoehe < 100) {
        const restBreite = 100 - ausschnittBreite;
        const restHoehe = 100 - ausschnittHoehe;
        const links = restBreite * horizontal / 100;
        const oben = restHoehe * vertikal / 100;
        const kanten = [oben, restBreite - links, restHoehe - oben, links].map((wert) => `${wert.toFixed(3)}%`);
        stil.push(`object-view-box: inset(${kanten.join(' ')})`);
      }
      const { platz, bildfolge, zeilenfolge, paarfolge } = optionen;
      if (platz != null) {
        const { start, spalten } = platz;
        if (![start, spalten].every(Number.isInteger) || start < 1 || spalten < 1 || start + spalten > 13) {
          throw new Error('Das Bildfeld muss innerhalb des 12-Spalten-Rasters liegen.');
        }
        stil.push(`--raster-start: ${start}`, `--raster-spalten: ${spalten}`);
      }
      for (const [folge, eigenschaft] of [[bildfolge, 'bildfolge'], [zeilenfolge, 'zeilenfolge'], [paarfolge, 'paarfolge']]) {
        if (folge == null) continue;
        if (!Number.isInteger(folge) || folge < 1 || folge > 100) throw new Error('Ungültige Reihenfolge.');
        stil.push(`--raster-${eigenschaft}: ${folge}`);
      }
      if (stil.length) regeln.push(`${figur} ${motiv} { ${stil.join('; ')}; }`);
    }
  }
  return regeln.length ? `${regeln.join('\n')}\n` : '';
}
