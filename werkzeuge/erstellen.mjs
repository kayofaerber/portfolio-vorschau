import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { kontakt, projekte as vorhandeneProjekte, startseite } from './projekte.mjs';

const website = new URL('../', import.meta.url);
const projektordner = new URL('eigene-projekte/', import.meta.url);
const projektdateien = await readdir(projektordner).catch((fehler) => {
  if (fehler.code === 'ENOENT') return [];
  throw fehler;
});
const eigeneProjekte = await Promise.all(projektdateien.filter((datei) => datei.endsWith('.json')).sort().map(async (datei) => {
  const inhalt = await readFile(new URL(encodeURIComponent(datei), projektordner), 'utf8');
  const projekt = JSON.parse(inhalt.replace(/^\uFEFF/, ''));
  if (typeof projekt?.titel !== 'string' || !projekt.titel.trim() || typeof projekt.gruppe !== 'string' || !projekt.gruppe.trim()) {
    throw new Error(`In werkzeuge/eigene-projekte/${datei} fehlen Titel oder Gruppe.`);
  }
  return { ...projekt, id: datei.slice(0, -5) };
}));
const projekte = [...vorhandeneProjekte, ...eigeneProjekte];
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

function layout({ titel, beschreibung, pfad = './', aktiv, inhalt, styles = [], scripts = [], themeColor = '#f7f7f4' }) {
  const istStartseite = aktiv === 'index.html';
  const links = seiten.map((seite) => {
    const aktuell = seite.datei === aktiv ? ' aria-current="page"' : '';
    return `        <a href="${pfad}${seite.datei}"${aktuell}>${seite.titel}</a>`;
  }).join('\n');
  const stylesheets = ['styles.css', ...styles].map((datei) => `  <link rel="stylesheet" href="${pfad}${datei}">`).join('\n');
  const scriptTags = ['menue.js', ...scripts].map((datei) => `  <script src="${pfad}${datei}" defer></script>`).join('\n');

  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${html(beschreibung)}">
  <meta name="theme-color" content="${themeColor}">
  <title>${html(titel)} · ${name}</title>
${stylesheets}
${scriptTags}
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
  <footer class="site-footer shell${istStartseite ? ' home-footer' : ''}">
    <p class="small">${name}</p>
    ${istStartseite ? `<a class="home-contact-link" href="${pfad}kontakt.html">Kontakt</a>\n    ` : ''}<a href="#anfang">Nach oben</a>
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

function planabbildung(motiv) {
  const titel = motiv.beschriftung || 'Plan oder Zeichnung';
  const klasse = motiv.einzug ? 'plan-preview plan-preview-inset' : 'plan-preview';
  return `<figure class="plan-figure">
        <a class="${klasse}" href="../assets/bilder/${html(motiv.datei)}" target="_blank" rel="noopener" aria-label="${html(titel)} vergrößern (neuer Tab)">
          ${bild(motiv, { pfad: '../' })}
        </a>
        <figcaption class="caption">${html(titel)}</figcaption>
      </figure>`;
}

function konzeptgalerie(motive) {
  if (motive.length === 1) return `<div class="concept-single">${planabbildung(motive[0])}</div>`;

  return `<div class="concept-slider">
        <div class="concept-slider-controls" hidden>
          <output aria-label="Aktuelle Darstellung">1 / ${motive.length}</output>
          <button type="button" class="concept-prev" aria-label="Vorherige Darstellung" aria-controls="konzept-reihe">←</button>
          <button type="button" class="concept-next" aria-label="Nächste Darstellung" aria-controls="konzept-reihe">→</button>
        </div>
        <div id="konzept-reihe" class="concept-slider-track" role="region" aria-label="Konzeptzeichnungen" tabindex="0">
          ${motive.map(planabbildung).join('\n          ')}
        </div>
      </div>`;
}

function vergleichsbereich({ titel = 'Bilder & Pläne', paare, umschaltbar, weiterePlaene, weiterePlaeneOffen, modellfotos }) {
  const auswahl = umschaltbar ? `
      <fieldset class="project-pair-controls" aria-label="Nutzungszustand" hidden>
        ${paare.map(({ zustand }, index) => `<label><input type="radio" name="nutzung" aria-controls="nutzung-${index + 1}"${index === 0 ? ' checked' : ''}><span>${html(zustand)}</span></label>`).join('\n        ')}
      </fieldset>` : '';
  const vergleiche = paare.map(({ bild, plaene }, index) => `<div class="project-pair"${umschaltbar ? ` id="nutzung-${index + 1}"` : ''}>
        ${abbildung(bild)}
        <div class="project-pair-plans">
          ${plaene.map(planabbildung).join('\n          ')}
        </div>
      </div>`).join('\n      ');
  const zusatzTag = weiterePlaeneOffen ? 'section' : 'details';
  const zusatzTitel = weiterePlaeneOffen ? '<h3 class="project-additional-title">Weitere Darstellungen</h3>' : '<summary>Weitere Darstellungen</summary>';
  return `<section class="project-chapter" id="plaene" aria-labelledby="plan-titel">
      <h2 id="plan-titel" class="section-title">${html(titel)}</h2>${auswahl}
      <div class="project-pairs${umschaltbar ? ' project-pairs-switchable' : ''}">
      ${vergleiche}
      </div>${weiterePlaene?.length ? `
      <${zusatzTag} class="project-additional">
        ${zusatzTitel}
        <div class="plan-gallery">
          ${weiterePlaene.map(planabbildung).join('\n          ')}
        </div>
      </${zusatzTag}>` : ''}
    </section>
    <section class="project-chapter" id="modellfotos" aria-labelledby="modellfotos-titel">
      <h2 id="modellfotos-titel" class="section-title">Modellfotos</h2>
      <div class="project-models">
        ${modellfotos.map((motiv) => abbildung(motiv)).join('\n        ')}
      </div>
    </section>`;
}

function medienbereich(projekt) {
  if (projekt.praesentation) return vergleichsbereich(projekt.praesentation);

  const plaene = projekt.plaene?.length
    ? projekt.plaene.map(planabbildung).join('\n      ')
    : '<p class="image-slot small">Platz für Pläne, Schnitte oder Zeichnungen</p>';
  const galeriebilder = projekt.galerie?.length
    ? projekt.galerie.map((motiv) => abbildung(motiv)).join('\n        ')
    : projekt.vorlage ? '<p class="image-slot small">Platz für ein weiteres Projektbild</p>' : '';
  const galerie = galeriebilder ? `
    <section class="project-chapter" aria-labelledby="weitere-bilder">
      <h2 id="weitere-bilder" class="section-title">Weitere Bilder</h2>
      <div class="project-gallery">
        ${galeriebilder}
      </div>
    </section>` : '';
  return `<section class="project-chapter" id="plaene" aria-labelledby="plan-titel">
      <h2 id="plan-titel" class="section-title">Pläne &amp; Zeichnungen</h2>
      <div class="plan-gallery">
        ${plaene}
      </div>
    </section>${galerie}`;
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
    : '<p class="image-slot image-slot-cover small">Platz für ein Titelbild</p>';
  const vertiefung = projekt.vertiefung?.length ? projekt.vertiefung : ['Hier werden später die Aufgabenstellung und die wichtigsten Entwurfsentscheidungen ausführlicher beschrieben.'];
  const schritte = projekt.konzept?.length ? projekt.konzept : [
    { titel: 'Ausgangspunkt', text: 'Platz für den Ort, die Aufgabe und die zentrale Fragestellung.' },
    { titel: 'Entwurfsidee', text: 'Platz für die wichtigste Entscheidung und ihre räumliche Umsetzung.' },
  ];
  const konzeptbilder = projekt.konzeptbilder?.length ? `\n      ${konzeptgalerie(projekt.konzeptbilder)}` : '';
  const lage = projekt.praesentation?.lage;
  const konzeptEinstieg = lage ? `
      <section id="lageplaene" aria-labelledby="lageplaene-titel" class="concept-location">
        <h3 id="lageplaene-titel" class="concept-subtitle">Lage &amp; Fragestellung</h3>
        <p>${html(lage)}</p>
      </section>
      <h3 class="concept-subtitle concept-approach">Entwurfsansatz</h3>` : '';
  const schrittUeberschrift = lage ? 'h4' : 'h3';
  const beitrag = projekt.beitrag || projekt.vorlage ? `
        <section class="project-role" aria-labelledby="mein-beitrag">
          <h2 id="mein-beitrag" class="section-title">Mein Beitrag</h2>
          <p>${html(projekt.beitrag || 'Meine Aufgaben und mein Anteil am Projekt werden hier ergänzt.')}</p>
        </section>` : '';

  const projektklasse = projekt.praesentation ? 'project-page shell project-presentation' : 'project-page shell';
  const scripts = [];
  if (projekt.konzeptbilder?.length > 1) scripts.push('konzeptgalerie.js');
  if (projekt.praesentation?.umschaltbar) scripts.push('nutzungsvergleich.js');
  return layout({ titel: projekt.titel, beschreibung: projekt.text || projekt.titel, pfad: '../', styles: ['projektdetail.css'], scripts, themeColor: '#ffffff', inhalt: `  <main id="inhalt" class="${projektklasse}">
    <div class="project-opening">
      <header class="project-header heading-block">
        <a class="access-link" href="../projekte.html">Projektübersicht</a>
        <h1 class="display-title">${html(projekt.titel)}</h1>${projekt.untertitel ? `\n        <p class="project-subtitle">${html(projekt.untertitel)}</p>` : ''}
        <nav class="project-jumps" aria-label="Auf dieser Projektseite">
          <a href="#bilder">Bilder</a>
          <a href="#beschreibung">Beschreibung</a>
          <a href="#konzept">Konzept</a>
          ${lage ? '<a href="#lageplaene">Lage</a>\n          ' : ''}<a href="#plaene">Pläne</a>${projekt.praesentation ? '\n          <a href="#modellfotos">Modellfotos</a>' : ''}
        </nav>
      </header>
      <section class="project-visuals" id="bilder" aria-labelledby="visualisierungen">
        <h2 id="visualisierungen" class="visual-heading small">Bilder &amp; Visualisierungen</h2>
        ${titelbild}
      </section>
    </div>
    <section class="project-info" id="beschreibung" aria-labelledby="zum-projekt">
      <div class="project-copy">
        <h2 id="zum-projekt" class="section-title">Projektbeschreibung</h2>
        <details class="project-description">
          <summary>
            <span class="description-lead">${html(projekt.text || 'Die Projektbeschreibung wird ergänzt.')}</span>
            <span class="description-toggle" aria-hidden="true"><span class="read-more">Mehr lesen</span><span class="read-less">Weniger lesen</span></span>
          </summary>
          <div class="description-extra">
            ${vertiefung.map((absatz) => `<p>${html(absatz)}</p>`).join('\n            ')}
          </div>
        </details>${beitrag}
      </div>
      <dl class="project-meta">
        ${meta}
      </dl>
    </section>
    <section class="project-chapter" id="konzept" aria-labelledby="konzept-titel">
      <h2 id="konzept-titel" class="section-title">Idee &amp; Konzept</h2>${konzeptEinstieg}
      <div class="concept-steps">
        ${schritte.map(({ titel, text }) => `<div><${schrittUeberschrift}>${html(titel)}</${schrittUeberschrift}><p>${html(text)}</p></div>`).join('\n        ')}
      </div>${konzeptbilder}
    </section>
    ${medienbereich(projekt)}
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

const archiv = layout({ titel: 'Projektübersicht', beschreibung: `Projektübersicht im Architekturportfolio von ${name}.`, aktiv: 'projekte.html', styles: ['berufspraxis.css'], inhalt: `  <main id="inhalt" class="shell">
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
