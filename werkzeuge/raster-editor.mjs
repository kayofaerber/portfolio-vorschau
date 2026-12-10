import { createServer } from 'node:http';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { projekte } from './projekte.mjs';
import { rasterregeln } from './raster-editor-regeln.mjs';

const website = new URL('../', import.meta.url);
const host = '127.0.0.1';
const port = 4177;
const adresse = `${host}:${port}`;
const editorDateien = new Map([
  ['/', 'werkzeuge/raster-editor.html'],
  ['/editor.js', 'werkzeuge/raster-editor.js'],
  ['/regeln.mjs', 'werkzeuge/raster-editor-regeln.mjs'],
]);
const rasterdatei = new URL('assets/raster-anpassungen.css', website);
const rasterprojekte = projekte.filter((projekt) => projekt.spaltenraster && projekt.sichtbar !== false)
  .map(({ id, titel }) => ({ id, titel }));
const projektpfade = new Set(rasterprojekte.map(({ id }) => `/projekte/${id}.html`));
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
    if (pfad === '/einstellungen' && req.method === 'GET') {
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
        for (const id of Object.keys(werte)) {
          if (!projektpfade.has(`/projekte/${id}.html`)) throw new Error('Das Projekt ist im Raster-Editor nicht verfügbar.');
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

    const statisch = /^\/(?:assets\/(?:bilder|schrift)\/[\p{L}\p{N}_. -]+|assets\/raster-anpassungen\.css|[\w-]+\.(?:css|js))$/u.test(pfad);
    const datei = editorDateien.get(pfad) ?? ((statisch || projektpfade.has(pfad)) ? pfad.slice(1) : '');
    const typ = typen[extname(datei)];
    if (!typ) return antwort(res, 404, 'Datei nicht gefunden.');
    antwort(res, 200, await readFile(new URL(datei, website)), typ);
  } catch (fehler) {
    antwort(res, fehler.code === 'ENOENT' ? 404 : 500, fehler.code === 'ENOENT' ? 'Datei nicht gefunden.' : 'Der Raster-Editor konnte die Datei nicht lesen oder schreiben.');
    if (fehler.code !== 'ENOENT') console.error(fehler);
  }
});

server.listen(port, host, () => console.log(`Raster-Editor: http://${adresse}/`));
