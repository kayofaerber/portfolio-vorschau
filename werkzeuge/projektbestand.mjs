import { readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { projekte as vorhandeneProjekte } from './projekte.mjs';
import { projektgruppe } from './projektgruppen.mjs';

const ordner = new URL('eigene-projekte/', import.meta.url);
const sichtbarkeitsdatei = new URL('projektsichtbarkeit.json', import.meta.url);
const projektId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function projektseiten(projekt, sichtbar = projekt.sichtbar) {
  const ordner = sichtbar ? 'projekte' : 'entwuerfe';
  return (projekt.blaetter ?? [null]).map((blatt, index) => ({
    datei: `${ordner}/${projekt.id}${index ? `-${blatt.id}` : ''}.html`,
    blatt,
  }));
}

export async function sichtbarkeitLesen() {
  const werte = JSON.parse(await readFile(sichtbarkeitsdatei, 'utf8'));
  if (!werte || Array.isArray(werte) || typeof werte !== 'object' ||
      Object.entries(werte).some(([id, sichtbar]) => !projektId.test(id) || typeof sichtbar !== 'boolean')) {
    throw new Error('Die Projektsichtbarkeit muss pro Projekt-ID true oder false enthalten.');
  }
  return werte;
}

export async function projektbestand() {
  const dateien = await readdir(ordner).catch((fehler) => {
    if (fehler.code === 'ENOENT') return [];
    throw fehler;
  });
  const eigene = await Promise.all(dateien.filter((datei) => datei.endsWith('.json')).sort().map(async (datei) => {
    const inhalt = await readFile(new URL(encodeURIComponent(datei), ordner), 'utf8');
    const projekt = JSON.parse(inhalt.replace(/^\uFEFF/, ''));
    if (typeof projekt?.titel !== 'string' || !projekt.titel.trim() || typeof projekt.gruppe !== 'string' || !projekt.gruppe.trim()) {
      throw new Error(`In werkzeuge/eigene-projekte/${datei} fehlen Titel oder Gruppe.`);
    }
    return { ...projekt, id: datei.slice(0, -5) };
  }));
  const werte = await sichtbarkeitLesen();
  const projekte = [...vorhandeneProjekte, ...eigene];
  if (new Set(projekte.map(({ id }) => id)).size !== projekte.length || projekte.some(({ id }) => !projektId.test(id))) {
    throw new Error('Jede Projekt-ID muss eindeutig sein und darf nur Kleinbuchstaben, Zahlen und Bindestriche enthalten.');
  }
  for (const { id, blaetter } of projekte) {
    if (blaetter && (!Array.isArray(blaetter) || !blaetter.length ||
        new Set(blaetter.map((blatt) => blatt?.id)).size !== blaetter.length ||
        blaetter.some((blatt) => typeof blatt?.id !== 'string' || !projektId.test(blatt.id)))) {
      throw new Error(`Ungültige Kapitel-IDs für ${id}.`);
    }
  }
  const pfade = projekte.flatMap((projekt) => projektseiten(projekt, true).map(({ datei }) => datei));
  if (new Set(pfade).size !== pfade.length) throw new Error('Zwei Projektseiten verwenden dieselbe Adresse.');
  return projekte.map((projekt) => {
    if (Object.hasOwn(projekt, 'sichtbar') && typeof projekt.sichtbar !== 'boolean') {
      throw new Error(`Bei „${projekt.titel}“ muss sichtbar entweder true oder false sein.`);
    }
    return {
      ...projekt,
      gruppe: projektgruppe(projekt.gruppe)?.titel ?? projekt.gruppe,
      sichtbar: Object.hasOwn(werte, projekt.id) ? werte[projekt.id] : projekt.sichtbar !== false,
    };
  });
}

export async function sichtbarkeitSchreiben(werte) {
  const temporaer = new URL('projektsichtbarkeit.tmp', import.meta.url);
  await writeFile(temporaer, `${JSON.stringify(werte, null, 2)}\n`, 'utf8');
  await rename(temporaer, sichtbarkeitsdatei);
}
