import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { projekte } from './projekte.mjs';
import { projektgruppe } from './projektgruppen.mjs';

const [projektname, gruppenname = 'Realisiert', eigeneId] = process.argv.slice(2);
const titel = projektname?.trim();
const gruppe = projektgruppe(gruppenname)?.titel;

if (!titel || !gruppe) {
  console.error('Verwendung: node werkzeuge/projekt-anlegen.mjs "Projekttitel" Realisiert');
  console.error('Gruppen: Realisiert oder Entwurfsstudien');
  process.exit(1);
}

const id = eigeneId ?? titel.toLowerCase()
  .replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss')
  .normalize('NFD').replace(/\p{Diacritic}/gu, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
  console.error('Gib nach der Gruppe eine kurze Projekt-ID mit Kleinbuchstaben, Zahlen und Bindestrichen an.');
  process.exit(1);
}
if (projekte.some((projekt) => projekt.id === id)) {
  console.error(`Die Projekt-ID „${id}“ wird bereits verwendet. Gib nach der Gruppe eine andere ID an.`);
  process.exit(1);
}

const ordner = new URL('eigene-projekte/', import.meta.url);
const vorlage = JSON.parse(await readFile(new URL('projekt-vorlage.json', import.meta.url), 'utf8'));
await mkdir(ordner, { recursive: true });
try {
  await writeFile(new URL(`${id}.json`, ordner), `${JSON.stringify({ ...vorlage, titel, gruppe }, null, 2)}\n`, { flag: 'wx' });
} catch (fehler) {
  if (fehler.code !== 'EEXIST') throw fehler;
  console.error(`Die Datei „${id}.json“ ist schon vorhanden. Gib nach der Gruppe eine andere Projekt-ID an.`);
  process.exit(1);
}

await import('./erstellen.mjs');
console.log(`Bearbeiten: werkzeuge/eigene-projekte/${id}.json`);
console.log(`Vorschau:   ${vorlage.sichtbar === false ? 'entwuerfe' : 'projekte'}/${id}.html`);
