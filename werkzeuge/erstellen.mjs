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

function layout({ titel, beschreibung, pfad = './', aktiv, inhalt }) {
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
  <link rel="stylesheet" href="${pfad}styles.css">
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
    return `<li>
          <a class="archive-row" href="${projektlink(projekt)}">
            <span class="archive-title">${html(projekt.titel)}</span>
            <span class="archive-type small">${html(projekt.art)}</span>
            <span class="archive-year small">${html(projekt.jahr)}</span>
            ${motiv ? bild(motiv, { klasse: 'archive-thumbnail', dekorativ: true }) : ''}
          </a>
        </li>`;
  }).join('\n        ');
}

function archivliste() {
  const gruppen = [...new Set(projekte.map((projekt) => projekt.gruppe))];
  return gruppen.map((gruppe) => `<section class="archive-group" aria-label="${html(gruppe)}">
      <h2 class="group-title">${html(gruppe)}</h2>
      <ul class="archive">
        ${archivreihen(projekte.filter((projekt) => projekt.gruppe === gruppe))}
      </ul>
    </section>`).join('\n    ');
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
    ['Team', projekt.team], ['Mein Beitrag', projekt.beitrag],
  ].filter(([, wert]) => wert);
  const meta = merkmale.map(([feld, wert]) => `<div><dt>${feld}</dt><dd>${html(wert)}</dd></div>`).join('\n        ');
  const galerie = projekt.galerie?.length ? `<section class="project-gallery" aria-label="Projektgalerie">
      ${projekt.galerie.map((motiv) => abbildung(motiv)).join('\n      ')}
    </section>` : '';

  return layout({ titel: projekt.titel, beschreibung: projekt.text || projekt.titel, pfad: '../', inhalt: `  <main id="inhalt" class="shell">
    <header class="project-header heading-block">
      <a class="access-link" href="../projekte.html">Projektübersicht</a>
      <h1 class="display-title">${html(projekt.titel)}</h1>
      ${projekt.untertitel ? `<p class="project-subtitle">${html(projekt.untertitel)}</p>` : ''}
    </header>
    ${projekt.bild ? abbildung(projekt.bild, true) : ''}
    <section class="project-info" aria-labelledby="zum-projekt">
      <div class="project-copy">
        <h2 id="zum-projekt" class="section-title">Zum Projekt</h2>
        <p>${html(projekt.text || 'Die Projektbeschreibung wird ergänzt.')}</p>
        ${projekt.bild || galerie ? '' : '<p class="small">Pläne und Abbildungen werden ergänzt.</p>'}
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

const archiv = layout({ titel: 'Projektübersicht', beschreibung: `Projektübersicht im Architekturportfolio von ${name}.`, aktiv: 'projekte.html', inhalt: `  <main id="inhalt" class="shell">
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
