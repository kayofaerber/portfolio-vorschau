import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { projektbestand, sichtbarkeitLesen, sichtbarkeitSchreiben } from './projektbestand.mjs';
import { rasterregeln } from './raster-editor-regeln.mjs';

const website = new URL('../', import.meta.url);
const bauen = () => promisify(execFile)(process.execPath, [fileURLToPath(new URL('erstellen.mjs', import.meta.url))]);
const host = '127.0.0.1';
const port = 4177;
const adresse = `${host}:${port}`;
const editorDateien = new Map([
  ['/', 'werkzeuge/raster-editor.html'],
  ['/editor.js', 'werkzeuge/raster-editor.js'],
  ['/regeln.mjs', 'werkzeuge/raster-editor-regeln.mjs'],
]);
const rasterdatei = new URL('assets/raster-anpassungen.css', website);
const typen = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
};

function antwort(res, code, inhalt, typ = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': typ, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(inhalt);
}

let speichern = Promise.resolve();
const server = createServer(async (req, res) => {
  if (req.headers.host !== adresse) return antwort(res, 403, 'Der Raster-Editor läuft lokal auf 127.0.0.1.');
  try {
    const pfad = decodeURIComponent(new URL(req.url, `http://${adresse}`).pathname);
    if (pfad === '/entwuerfe/_uebersicht.html' && req.method === 'POST') {
      if (req.headers.origin !== `http://${adresse}` || req.headers['content-type'] !== 'application/x-www-form-urlencoded') {
        return antwort(res, 403, 'Ändere die Sichtbarkeit im lokalen Raster-Editor.');
      }
      const teile = [];
      let bytes = 0;
      for await (const teil of req) {
        bytes += teil.length;
        if (bytes > 2048) return antwort(res, 413, 'Die Anfrage ist zu groß.');
        teile.push(teil);
      }
      const felder = new URLSearchParams(Buffer.concat(teile).toString('utf8'));
      const id = felder.get('projekt');
      const sichtbar = felder.get('sichtbar');
      if (!['true', 'false'].includes(sichtbar) || !(await projektbestand()).some((projekt) => projekt.id === id)) {
        return antwort(res, 400, 'Ungültiges Projekt oder ungültiger Status.');
      }
      speichern = speichern.catch(() => {}).then(async () => {
        const vorher = await sichtbarkeitLesen();
        await sichtbarkeitSchreiben({ ...vorher, [id]: sichtbar === 'true' });
        try {
          await bauen();
        } catch (fehler) {
          await sichtbarkeitSchreiben(vorher);
          await bauen();
          throw fehler;
        }
      });
      await speichern;
      res.writeHead(303, { Location: pfad, 'Cache-Control': 'no-store' });
      return res.end();
    }
    if (pfad === '/einstellungen' && req.method === 'GET') {
      const rasterprojekte = (await projektbestand()).filter(({ spaltenraster, sichtbar }) => spaltenraster && sichtbar)
        .map(({ id, titel }) => ({ id, titel }));
      const css = await readFile(rasterdatei, 'utf8');
      const ersteZeilen = css.match(/^\/\* Portfolio-Raster\r?\n([\s\S]*?)\r?\n\*\//);
      return antwort(res, 200, JSON.stringify({ projekte: rasterprojekte, werte: JSON.parse(ersteZeilen?.[1] ?? '{}') }), 'application/json');
    }
    if (pfad === '/einstellungen' && req.method === 'PUT') {
      if (req.headers.origin !== `http://${adresse}` || req.headers['content-type'] !== 'application/json') {
        return antwort(res, 403, 'Speichere bitte direkt im lokalen Raster-Editor.');
      }
      const teile = [];
      let bytes = 0;
      for await (const teil of req) {
        bytes += teil.length;
        if (bytes > 65536) return antwort(res, 413, 'Die Einstellungen sind zu groß.');
        teile.push(teil);
      }
      let werte;
      try {
        werte = JSON.parse(Buffer.concat(teile).toString('utf8'));
        const rasterIds = new Set((await projektbestand()).filter(({ spaltenraster }) => spaltenraster).map(({ id }) => id));
        for (const id of Object.keys(werte)) {
          if (!rasterIds.has(id)) throw new Error('Das Projekt ist im Raster-Editor nicht verfügbar.');
        }
        const regeln = rasterregeln(werte);
        const datei = `/* Portfolio-Raster\n${JSON.stringify(werte, null, 2)}\n*/\n${regeln}`;
        speichern = speichern.catch(() => {}).then(async () => {
          const temporaer = new URL('assets/raster-anpassungen.tmp', website);
          await writeFile(temporaer, datei, 'utf8');
          await rename(temporaer, rasterdatei);
        });
      } catch (fehler) {
        return antwort(res, 400, fehler.message);
      }
      await speichern;
      return antwort(res, 200, 'Gespeichert.');
    }
    if (req.method !== 'GET') return antwort(res, 405, 'Diese Funktion ist hier nicht verfügbar.');

    const statisch = /^\/(?:assets\/(?:bilder|schrift)\/[\p{L}\p{N}_. -]+|assets\/raster-anpassungen\.css|[\w-]+\.(?:css|js)|(?:index|projekte|kontakt)\.html|(?:projekte|entwuerfe)\/[a-z0-9-]+\.html|entwuerfe\/_uebersicht\.html)$/u.test(pfad);
    const datei = editorDateien.get(pfad) ?? (statisch ? pfad.slice(1) : '');
    const typ = typen[extname(datei)];
    if (!typ) return antwort(res, 404, 'Datei nicht gefunden.');
    antwort(res, 200, await readFile(new URL(datei, website)), typ);
  } catch (fehler) {
    antwort(res, fehler.code === 'ENOENT' ? 404 : 500, fehler.code === 'ENOENT' ? 'Datei nicht gefunden.' : 'Der Raster-Editor konnte die Datei nicht lesen oder schreiben.');
    if (fehler.code !== 'ENOENT') console.error(fehler);
  }
});

server.listen(port, host, () => console.log(`Raster-Editor: http://${adresse}/`));
