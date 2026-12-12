import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projektbestand, projektseiten } from './projektbestand.mjs';

const quelle = fileURLToPath(new URL('../', import.meta.url));
const ziel = join(quelle, '_site');
await mkdir(ziel);
const projekte = (await projektbestand()).filter(({ sichtbar }) => sichtbar);
const dateien = new Set([
  'index.html', 'projekte.html', 'kontakt.html', 'assets/schrift/OFL.txt',
  ...projekte.flatMap((projekt) => projektseiten(projekt).map(({ datei }) => datei)),
]);

for (const datei of dateien) {
  const typ = extname(datei);
  if (!['.html', '.css'].includes(typ)) continue;
  const inhalt = await readFile(join(quelle, datei), 'utf8');
  const links = typ === '.html'
    ? inhalt.matchAll(/\b(?:src|href)="([^"]+)"/g)
    : inhalt.matchAll(/\burl\(\s*['"]?([^'")\s]+)/g);
  for (const [, link] of links) {
    if (/^(?:[\w+.-]+:|\/\/|#)/.test(link)) continue;
    const pfad = decodeURIComponent(link.split(/[?#]/)[0]);
    const referenz = relative(quelle, resolve(quelle, dirname(datei), pfad)).replaceAll('\\', '/');
    if (isAbsolute(referenz) || referenz.startsWith('..') ||
        referenz.startsWith('entwuerfe/') || referenz.startsWith('werkzeuge/') ||
        (referenz.startsWith('projekte/') && !dateien.has(referenz))) {
      throw new Error(`Öffentliche Seite ${datei} verweist auf ${link}.`);
    }
    dateien.add(referenz);
  }
}

for (const datei of dateien) {
  const zielDatei = join(ziel, datei);
  await mkdir(dirname(zielDatei), { recursive: true });
  await copyFile(join(quelle, datei), zielDatei);
}
console.log(`${projekte.length} Projekte und ${dateien.size} Dateien zur Veröffentlichung vorbereitet.`);
