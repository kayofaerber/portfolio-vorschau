import { mkdir, writeFile } from 'node:fs/promises';
import { kontakt, projekte, startseite } from './projekte.mjs';

const website = new URL('../', import.meta.url);
const name = 'Kayo A. Färber';
const seiten = [
  { titel: 'Home', datei: 'index.html' },
  { titel: 'Projektübersicht', datei: 'projekte.html' },
  { titel: 'Kontakt', datei: 'kontakt.html' },
];

function html(wert) {
  const zeichen = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(wert).replace(/[&<>"']/g, (zeichenwert) => zeichen[zeichenwert]);
}

function layout({ titel, beschreibung, pfad = './', aktiv, inhalt, berufspraxis = false }) {
  const links = seiten.map((seite) => {
    const aktuell = seite.datei === aktiv ? ' aria-current="page"' : '';
    return `        <a href="${pfad}${seite.datei}"${aktuell}>${seite.titel}</a>`;
  }).join('\n');

  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${html(beschreibung)}">
  <meta name="theme-color" content="#f7f7f4">
  <title>${html(titel)} · ${name}</title>
  <link rel="stylesheet" href="${pfad}styles.css">${berufspraxis ? `\n  <link rel="stylesheet" href="${pfad}berufspraxis.css">` : ''}
  <script src="${pfad}menue.js" defer></script>
</head>
<body id="anfang">
  <a class="skip" href="#inhalt">Zum Inhalt springen</a>
  <header class="site-header shell">
    <a class="brand" href="${pfad}index.html">${name}</a>
    <details class="menu">
      <summary>Menü<span class="menu-icon" aria-hidden="true"></span></summary>
      <nav aria-label="Hauptnavigation">
${links}
      </nav>
    </details>
  </header>
${inhalt}
  <footer class="site-footer shell">
    <p class="small">${name}</p>
    <a href="#anfang">Nach oben</a>
  </footer>
</body>
</html>
`;
}

function bild(motiv, { pfad = './', klasse = '', vorrang = false, dekorativ = false } = {}) {
  const laden = vorrang ? 'fetchpriority="high"' : 'loading="lazy"';
  const stil = klasse ? ` class="${klasse}"` : '';
  const masse = motiv.breite && motiv.hoehe ? ` width="${motiv.breite}" height="${motiv.hoehe}"` : '';
  return `<img${stil} src="${pfad}assets/bilder/${html(motiv.datei)}" alt="${dekorativ ? '' : html(motiv.alt)}"${masse} ${laden}>`;
}

function projektlink(projekt) {
  return `./projekte/${projekt.id}.html`;
}

function bildkarte(projekt, hero = false) {
  const motiv = projekt.vorschau ?? projekt.bild;
  return `<a class="image-link${hero ? ' hero' : ''}" href="${projektlink(projekt)}">
        <figure>
          ${bild(motiv, { vorrang: hero })}
          <figcaption class="card-caption">
            <span class="card-title">${html(projekt.titel)}</span>
            <span class="small">${html(projekt.art)} · ${html(projekt.jahr)}</span>
          </figcaption>
        </figure>
      </a>`;
}

function archivreihen(gruppe) {
  return gruppe.map((projekt) => {
    const motiv = projekt.vorschau ?? projekt.bild;
    const miniatur = motiv
      ? bild(motiv, { klasse: 'archive-thumbnail', dekorativ: true })
      : projekt.vorlage ? '<span class="archive-thumbnail archive-placeholder" aria-hidden="true"></span>' : '';
    return `<li>
          <a class="archive-row" href="${projektlink(projekt)}">
            <span class="archive-title">${html(projekt.titel)}</span>
            <span class="archive-type small">${html(projekt.art)}</span>
            <span class="archive-year small">${html(projekt.jahr ?? '')}</span>
            ${miniatur}
          </a>
        </li>`;
  }).join('\n        ');
}

function archivliste() {
  const gruppen = [...new Set(projekte.map((projekt) => projekt.gruppe))].map((titel) => ({
    titel,
    id: titel.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  }));
  const spruenge = gruppen.map(({ id, titel }) => `<a href="#${id}">${html(titel)}</a>`).join('\n      ');
  const abschnitte = gruppen.map(({ id, titel }) => `<section class="archive-group" id="${id}" aria-labelledby="gruppe-${id}">
      <h2 class="group-title" id="gruppe-${id}">${html(titel)}</h2>
      <ul class="archive">
        ${archivreihen(projekte.filter((projekt) => projekt.gruppe === titel))}
      </ul>
    </section>`).join('\n    ');
  return `<nav class="archive-nav" aria-label="Projektbereiche">
      ${spruenge}
    </nav>
    ${abschnitte}`;
}

function abbildung(motiv, hauptbild = false) {
  const klasse = hauptbild ? ' class="project-main-image"' : '';
  const beschriftung = motiv.beschriftung ? `\n        <figcaption class="caption">${html(motiv.beschriftung)}</figcaption>` : '';
  return `<figure${klasse}>
        ${bild(motiv, { pfad: '../', vorrang: hauptbild })}${beschriftung}
      </figure>`;
}

function projektseite(projekt) {
  const merkmale = [
    ['Art', projekt.art], ['Jahr', projekt.jahr], ['Ort', projekt.ort],
    ['Hochschule', projekt.hochschule], ['Büro', projekt.buero],
    ['Team', projekt.team],
  ].filter(([, wert]) => wert);
  const meta = merkmale.map(([feld, wert]) => `<div><dt>${feld}</dt><dd>${html(wert)}</dd></div>`).join('\n        ');
  const titelbild = projekt.bild
    ? abbildung(projekt.bild, true)
    : projekt.vorlage ? '<div class="project-main-image"><p class="image-slot image-slot-cover small">Platz für ein Titelbild</p></div>' : '';
  const galeriebilder = projekt.galerie?.length
    ? projekt.galerie.map((motiv) => abbildung(motiv)).join('\n      ')
    : projekt.vorlage ? '<p class="image-slot small">Projektbild</p>\n      <p class="image-slot small">Plan oder Detail</p>' : '';
  const galerie = galeriebilder ? `<section class="project-gallery" aria-label="Projektgalerie">
      ${galeriebilder}
    </section>` : '';
  const beitrag = projekt.beitrag || projekt.vorlage ? `
        <section class="project-role" aria-labelledby="mein-beitrag">
          <h2 id="mein-beitrag" class="section-title">Mein Beitrag</h2>
          <p>${html(projekt.beitrag || 'Meine Aufgaben und mein Anteil am Projekt werden hier ergänzt.')}</p>
        </section>` : '';

  return layout({ titel: projekt.titel, beschreibung: projekt.text || projekt.titel, pfad: '../', berufspraxis: Boolean(beitrag || projekt.vorlage), inhalt: `  <main id="inhalt" class="shell">
    <header class="project-header heading-block">
      <a class="access-link" href="../projekte.html">Projektübersicht</a>
      <h1 class="display-title">${html(projekt.titel)}</h1>
      ${projekt.untertitel ? `<p class="project-subtitle">${html(projekt.untertitel)}</p>` : ''}
    </header>
    ${titelbild}
    <section class="project-info" aria-labelledby="zum-projekt">
      <div class="project-copy">
        <h2 id="zum-projekt" class="section-title">Zum Projekt</h2>
        <p>${html(projekt.text || 'Die Projektbeschreibung wird ergänzt.')}</p>
        ${projekt.bild || galerie ? '' : '<p class="small">Pläne und Abbildungen werden ergänzt.</p>'}${beitrag}
      </div>
      <dl class="project-meta">
        ${meta}
      </dl>
    </section>
    ${galerie}
    <a class="access-link back-end" href="../projekte.html">Alle Projekte</a>
  </main>` });
}

const projekteNachId = new Map(projekte.map((projekt) => [projekt.id, projekt]));
if (projekteNachId.size !== projekte.length || projekte.some(({ id }) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))) {
  throw new Error('Jede Projekt-ID muss eindeutig sein und darf nur Kleinbuchstaben, Zahlen und Bindestriche enthalten.');
}
const [hero, ...auswahl] = [startseite.titelbild, ...startseite.auswahl].map((id) => {
  const projekt = projekteNachId.get(id);
  if (!projekt || !(projekt.vorschau ?? projekt.bild)) throw new Error(`Startseitenprojekt ohne Bild: ${id}`);
  return projekt;
});

const home = layout({ titel: 'Architekturportfolio', beschreibung: `Ausgewählte Architektur- und Studienprojekte von ${name}.`, aktiv: 'index.html', inhalt: `  <main id="inhalt" class="shell">
    <div class="intro">
      <h1 class="display-title">${name}</h1>
      <div class="intro-caption">
        <strong>Architekturportfolio</strong>
        <span class="small">Ausgewählte Arbeiten</span>
      </div>
    </div>
    ${bildkarte(hero, true)}
    <section class="work-section" aria-labelledby="auswahl">
      <div class="section-bar">
        <h2 id="auswahl" class="section-title">Ausgewählte Projekte</h2>
        <a class="access-link" href="./projekte.html">Alle Projekte</a>
      </div>
      <div class="feature-grid">
      ${auswahl.map((projekt) => bildkarte(projekt)).join('\n      ')}
      </div>
    </section>
  </main>` });

const archiv = layout({ titel: 'Projektübersicht', beschreibung: `Projektübersicht im Architekturportfolio von ${name}.`, aktiv: 'projekte.html', berufspraxis: true, inhalt: `  <main id="inhalt" class="shell">
    <header class="heading-block">
      <h1 class="display-title">Projekte</h1>
    </header>
    ${archivliste()}
  </main>` });

const lebenslauf = kontakt.lebenslauf
  ? `<p><a href="./${html(kontakt.lebenslauf)}">Lebenslauf als PDF öffnen</a></p>`
  : '<p class="small">Der Lebenslauf wird hier ergänzt.</p>';
const kontaktseite = layout({ titel: 'Kontakt', beschreibung: `Kontaktseite und Lebenslauf im Portfolio von ${name}.`, aktiv: 'kontakt.html', inhalt: `  <main id="inhalt" class="shell contact-layout">
    <header class="heading-block">
      <h1 class="display-title">Kontakt</h1>
    </header>
    <section class="resume" aria-labelledby="lebenslauf">
      <p>${name}</p>
      <div class="resume-copy">
        <h2 id="lebenslauf" class="section-title">Lebenslauf</h2>
        ${lebenslauf}
      </div>
    </section>
  </main>` });

await mkdir(new URL('projekte/', website), { recursive: true });
await Promise.all([
  ['index.html', home], ['projekte.html', archiv], ['kontakt.html', kontaktseite],
  ...projekte.map((projekt) => [`projekte/${projekt.id}.html`, projektseite(projekt)]),
].map(([datei, inhalt]) => writeFile(new URL(datei, website), inhalt, 'utf8')));
console.log(`Startseite, Kontakt, Übersicht und ${projekte.length} Projektseiten erstellt.`);
