import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { kontakt, startseite } from './projekte.mjs';
import { projektbestand, projektseiten } from './projektbestand.mjs';
import { projektgruppe, projektgruppen } from './projektgruppen.mjs';

const website = new URL('../', import.meta.url);
const projekte = await projektbestand();
const sichtbareProjekte = projekte.filter(istSichtbar);
const entwuerfe = projekte.filter((projekt) => !istSichtbar(projekt));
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

function istSichtbar(projekt) {
  return projekt.sichtbar !== false;
}

function projektdatei(projekt, sichtbar = istSichtbar(projekt)) {
  return projektseiten(projekt, sichtbar)[0].datei;
}

function bildkarte(projekt, hero = false) {
  const motiv = projekt.vorschau ?? projekt.bild;
  return `<a class="image-link${hero ? ' hero' : ''}" href="./${projektdatei(projekt)}">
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
          <a class="archive-row" href="./${projektdatei(projekt)}">
            <span class="archive-title">${html(projekt.titel)}</span>
            <span class="archive-type small">${html(projekt.art)}</span>
            <span class="archive-year small">${html(projekt.jahr ?? '')}</span>
            ${miniatur}
          </a>
        </li>`;
  }).join('\n        ');
}

function archivliste(liste) {
  const titelDerGruppen = new Set(projektgruppen.map(({ titel }) => titel));
  for (const projekt of liste) titelDerGruppen.add(projekt.gruppe);
  const gruppen = [...titelDerGruppen].map((titel) => ({
    titel,
    id: projektgruppe(titel)?.id ?? titel.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    eintraege: liste.filter((projekt) => projekt.gruppe === titel),
  }));
  const spruenge = gruppen.map(({ id, titel }) => `<a href="#${id}">${html(titel)}</a>`).join('\n      ');
  const abschnitte = gruppen.map(({ id, titel, eintraege }) => `<section class="archive-group" id="${id}" aria-labelledby="gruppe-${id}">
      <h2 class="group-title" id="gruppe-${id}">${html(titel)}</h2>${eintraege.length ? `
      <ul class="archive">
        ${archivreihen(eintraege)}
      </ul>` : `
      <p class="archive-empty small">Hier sind noch keine Projekte sichtbar.</p>`}
    </section>`).join('\n    ');
  return `<nav class="archive-nav" aria-label="Projektbereiche">
      ${spruenge}
    </nav>
    ${abschnitte}`;
}

function sichtbarkeitsliste(id, titel, liste, leertext) {
  return `<section aria-labelledby="${id}">
        <h2 class="section-title" id="${id}">${titel} <span class="small">(${liste.length})</span></h2>${liste.length ? `
        <ul class="visibility-list">
          ${liste.map((projekt) => `<li>
            <a href="../${projektdatei(projekt)}"><span>${html(projekt.titel)}</span><span class="small">${html(projekt.gruppe)}</span></a>
            <form method="post" action="./_uebersicht.html">
              <input type="hidden" name="projekt" value="${projekt.id}">
              <button type="submit" name="sichtbar" value="${!projekt.sichtbar}" aria-label="${html(projekt.titel)} ${projekt.sichtbar ? 'ausblenden' : 'einblenden'}">${projekt.sichtbar ? 'Ausblenden' : 'Einblenden'}</button>
            </form>
          </li>`).join('\n          ')}
        </ul>` : `
        <p class="archive-empty small">${leertext}</p>`}
      </section>`;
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
  const klasse = ['plan-preview', motiv.einzug && 'plan-preview-inset', motiv.kopfraum && 'plan-preview-headroom'].filter(Boolean).join(' ');
  const figur = ['plan-figure', motiv.breit && 'plan-figure-wide', motiv.massstab && 'plan-figure-massstab'].filter(Boolean).join(' ');
  return `<figure class="${figur}">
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

function vergleichsbereich({ titel = 'Bilder & Pläne', paare, umschaltbar, kompakt, leitplaene, weiterePlaene, weiterePlaeneOffen }, abschluss) {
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
  const breitePlaene = leitplaene?.length ? `
        <div class="project-wide-plans">
          ${leitplaene.map(planabbildung).join('\n          ')}
        </div>` : '';
  return `<section class="project-chapter" id="plaene" aria-labelledby="plan-titel">
      <h2 id="plan-titel" class="section-title">${html(titel)}</h2>${auswahl}
      <div class="project-pairs${umschaltbar ? ' project-pairs-switchable' : ''}${kompakt ? ' project-pairs-compact' : ''}">
      ${vergleiche}${breitePlaene}
      </div>${weiterePlaene?.length ? `
      <${zusatzTag} class="project-additional">
        ${zusatzTitel}
        <div class="plan-gallery">
          ${weiterePlaene.map(planabbildung).join('\n          ')}
        </div>
      </${zusatzTag}>` : ''}
    </section>${abschluss ? `
    <section class="project-chapter" id="${abschluss.id}" aria-labelledby="${abschluss.id}-titel">
      <h2 id="${abschluss.id}-titel" class="section-title">${html(abschluss.titel)}</h2>
      <div class="project-models">
        ${abschluss.bilder.map((motiv) => abbildung(motiv)).join('\n        ')}
      </div>
    </section>` : ''}`;
}

function medienbereich(projekt, zeigtPlaene, abschluss) {
  if (projekt.praesentation) return vergleichsbereich(projekt.praesentation, abschluss);

  const plaene = projekt.plaene?.length
    ? projekt.plaene.map(planabbildung).join('\n      ')
    : '<p class="image-slot small">Platz für Pläne, Schnitte oder Zeichnungen</p>';
  const galeriebilder = projekt.galerie?.length
    ? projekt.galerie.map((motiv) => abbildung(motiv)).join('\n        ')
    : projekt.vorlage ? '<p class="image-slot small">Platz für ein weiteres Projektbild</p>' : '';
  const galerie = galeriebilder ? `${zeigtPlaene ? '\n    ' : ''}<section class="project-chapter"${zeigtPlaene ? '' : ' id="galerie"'} aria-labelledby="weitere-bilder">
      <h2 id="weitere-bilder" class="section-title">${html(projekt.galerietitel || 'Weitere Bilder')}</h2>
      <div class="${zeigtPlaene ? 'project-gallery' : 'project-models'}">
        ${galeriebilder}
      </div>
    </section>` : '';
  return zeigtPlaene ? `<section class="project-chapter" id="plaene" aria-labelledby="plan-titel">
      <h2 id="plan-titel" class="section-title">${html(projekt.plantitel || 'Pläne & Zeichnungen')}</h2>
      <div class="plan-gallery">
        ${plaene}
      </div>
    </section>${galerie}` : galerie;
}

function blattabschnitt({ id, titel, text, punkte, medien }) {
  const einzelmotiv = medien?.length === 1 && medien[0].breite <= medien[0].hoehe * 1.15;
  return `<section class="project-chapter leaf-section${einzelmotiv ? ' leaf-section-single' : ''}" id="${html(id)}" aria-labelledby="${html(id)}-titel">
      <header class="leaf-section-intro">
        <h2 class="section-title" id="${html(id)}-titel">${html(titel)}</h2>
        <div class="leaf-section-copy">
          ${text.map((absatz) => `<p>${html(absatz)}</p>`).join('\n          ')}${punkte?.length ? `
          <ul>${punkte.map((punkt) => `<li>${html(punkt)}</li>`).join('')}</ul>` : ''}
        </div>
      </header>${medien?.length ? `
      <div class="plan-gallery">
        ${medien.map((motiv) => motiv.foto ? abbildung(motiv) : planabbildung(motiv)).join('\n        ')}
      </div>` : ''}
    </section>`;
}

function blattseite(projekt, blatt) {
  const { titel, text, bild: titelmotiv, abschnitte } = blatt;
  const seiten = projektseiten(projekt);
  const ersteSeite = blatt === seiten[0].blatt;
  const zurueck = istSichtbar(projekt) ? '../projekte.html' : './_uebersicht.html';
  const blattlinks = seiten.map(({ datei, blatt: ziel }) =>
    `<a href="./${datei.split('/').at(-1)}"${ziel === blatt ? ' aria-current="page"' : ''}>${html(ziel.titel)}</a>`).join('\n      ');
  const sprunglinks = abschnitte.map(({ id, titel, kurz }) =>
    `<a href="#${html(id)}">${html(kurz ?? titel)}</a>`).join('\n      ');
  const seitenTitel = ersteSeite ? projekt.titel : `${projekt.titel} · ${titel}`;
  const scripts = ersteSeite ? ['raster-layout.js', 'projektblaetter.js'] : ['raster-layout.js'];

  return layout({ titel: seitenTitel, beschreibung: text, pfad: '../', styles: ['projektdetail.css', 'assets/raster-anpassungen.css'], scripts, themeColor: '#ffffff', inhalt: `  <main id="inhalt" class="project-page shell project-page-grid project-leaf-page" data-raster-projekt="${html(projekt.id)}">
    <nav class="project-leaf-nav" aria-label="${html(projekt.titel)} – Projektseiten">
      ${blattlinks}
    </nav>
    <header class="project-opening project-leaf-heading" id="beschreibung">
      <div class="project-header heading-block">
        <a class="access-link" href="${zurueck}">Projektübersicht</a>
        <p class="leaf-project-name">${html(projekt.titel)} <span class="small">· ${html(projekt.art)} ${html(projekt.jahr)}</span></p>
        <h1 class="display-title">${html(titel)}</h1>${ersteSeite ? `
        <p class="project-subtitle">${html(projekt.untertitel)}</p>` : ''}
        <p class="leaf-intro">${html(text)}</p>
      </div>
      <div class="project-visuals" id="bilder">
        ${abbildung(titelmotiv, true)}
      </div>
    </header>
    <nav class="leaf-index" aria-label="Abschnitte auf dieser Seite">
      ${sprunglinks}
    </nav>
    ${abschnitte.map(blattabschnitt).join('\n    ')}
    <a class="access-link back-end" href="${zurueck}">Alle Projekte</a>
  </main>` });
}

function projektseite(projekt, blatt) {
  if (blatt) return blattseite(projekt, blatt);
  const uebersicht = istSichtbar(projekt)
    ? { pfad: '../projekte.html', titel: 'Projektübersicht', zurueck: 'Alle Projekte' }
    : { pfad: './_uebersicht.html', titel: 'Projektsichtbarkeit', zurueck: 'Zur Statusübersicht' };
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
  const motive = projekt.konzeptbilder;
  const konzeptImRaster = projekt.spaltenraster && !projekt.konzeptkarussell;
  const galerie = konzeptImRaster && motive?.length ? `<div class="concept-grid">
        ${motive.map(planabbildung).join('\n        ')}
      </div>` : motive?.length ? konzeptgalerie(motive) : '';
  const konzeptbilder = galerie ? `\n      ${galerie}` : '';
  const lage = projekt.praesentation?.lage;
  const zeigtPlaene = Boolean(projekt.praesentation || projekt.plaene?.length || projekt.vorlage || !projekt.galerie?.length);
  const abschluss = projekt.praesentation?.modellfotos?.length
    ? { id: 'modellfotos', titel: 'Modellfotos', bilder: projekt.praesentation.modellfotos }
    : projekt.praesentation?.abschluss?.bilder?.length ? { ...projekt.praesentation.abschluss, id: 'abschluss' } : null;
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

  const projektklasse = [
    'project-page shell',
    projekt.praesentation && 'project-presentation',
    projekt.spaltenraster && 'project-page-grid',
    projekt.originalformate && 'project-original-media',
    projekt.id === 'pinakothek' && 'pinakothek-project',
    projekt.id === 'stadl-manufakturen' && 'stadl-project',
    projekt.id === 'literaturhochhaus' && 'literaturhochhaus-project',
  ].filter(Boolean).join(' ');
  const scripts = [];
  if (projekt.spaltenraster) scripts.push('raster-layout.js');
  if (!konzeptImRaster && motive?.length > 1) scripts.push('konzeptgalerie.js');
  if (projekt.praesentation?.umschaltbar) scripts.push('nutzungsvergleich.js');
  const styles = projekt.spaltenraster ? ['projektdetail.css', 'assets/raster-anpassungen.css'] : ['projektdetail.css'];
  const rasterProjekt = projekt.spaltenraster ? ` data-raster-projekt="${html(projekt.id)}"` : '';
  return layout({ titel: projekt.titel, beschreibung: projekt.text || projekt.titel, pfad: '../', styles, scripts, themeColor: '#ffffff', inhalt: `  <main id="inhalt" class="${projektklasse}"${rasterProjekt}>
    <div class="project-opening">
      <header class="project-header heading-block">
        <a class="access-link" href="${uebersicht.pfad}">${uebersicht.titel}</a>
        <h1 class="display-title">${html(projekt.titel)}</h1>${projekt.untertitel ? `\n        <p class="project-subtitle">${html(projekt.untertitel)}</p>` : ''}
        <nav class="project-jumps" aria-label="Auf dieser Projektseite">
          <a href="#bilder">Bilder</a>
          <a href="#beschreibung">Beschreibung</a>
          <a href="#konzept">Konzept</a>
          ${lage ? '<a href="#lageplaene">Lage</a>\n          ' : ''}${zeigtPlaene ? `<a href="#plaene">${projekt.plantitel ? 'Zeichnungen' : 'Pläne'}</a>` : `<a href="#galerie">${html(projekt.galerietitel || 'Weitere Bilder')}</a>`}${abschluss ? `\n          <a href="#${abschluss.id}">${html(abschluss.titel)}</a>` : ''}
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
    ${medienbereich(projekt, zeigtPlaene, abschluss)}
    <a class="access-link back-end" href="${uebersicht.pfad}">${uebersicht.zurueck}</a>
  </main>` });
}

const projekteNachId = new Map(projekte.map((projekt) => [projekt.id, projekt]));
const ausgewaehlteProjekte = [startseite.titelbild, ...startseite.auswahl].map((id) => {
  const projekt = projekteNachId.get(id);
  if (!projekt || (istSichtbar(projekt) && !(projekt.vorschau ?? projekt.bild))) throw new Error(`Startseitenprojekt ohne Bild: ${id}`);
  return projekt;
}).filter(istSichtbar);
const [hero = sichtbareProjekte.find((projekt) => projekt.vorschau ?? projekt.bild), ...auswahl] = ausgewaehlteProjekte;

const home = layout({ titel: 'Architekturportfolio', beschreibung: `Ausgewählte Architektur- und Studienprojekte von ${name}.`, aktiv: 'index.html', inhalt: `  <main id="inhalt" class="shell">
    <div class="intro">
      <h1 class="display-title">${name}</h1>
      <div class="intro-caption">
        <strong>Architekturportfolio</strong>
        <span class="small">Ausgewählte Arbeiten</span>
      </div>
    </div>
    ${hero ? bildkarte(hero, true) : ''}${auswahl.length ? `
    <section class="work-section" aria-labelledby="auswahl">
      <div class="section-bar">
        <h2 id="auswahl" class="section-title">Ausgewählte Projekte</h2>
        <a class="access-link" href="./projekte.html">Alle Projekte</a>
      </div>
      <div class="feature-grid">
      ${auswahl.map((projekt) => bildkarte(projekt)).join('\n      ')}
      </div>
    </section>` : ''}
  </main>` });

const archiv = layout({ titel: 'Projektübersicht', beschreibung: `Projektübersicht im Architekturportfolio von ${name}.`, aktiv: 'projekte.html', styles: ['berufspraxis.css'], inhalt: `  <main id="inhalt" class="shell">
    <header class="heading-block">
      <h1 class="display-title">Projekte</h1>
    </header>
    ${archivliste(sichtbareProjekte)}
  </main>` });

const sichtbarkeitsuebersicht = layout({ titel: 'Projektsichtbarkeit', beschreibung: 'Status der sichtbaren Projekte und lokalen Entwürfe', pfad: '../', styles: ['berufspraxis.css'], inhalt: `  <main id="inhalt" class="shell">
    <header class="heading-block visibility-heading">
      <h1 class="display-title">Projektsichtbarkeit</h1>
      <p>Schalte Projekte für deine lokale Vorschau ein oder aus. Die Änderung gilt für Startseite, Übersicht und Detailseite.</p>
      <p><a class="access-link" href="http://127.0.0.1:4177/entwuerfe/_uebersicht.html">Im lokalen Editor öffnen</a> · <a class="access-link" href="https://github.com/kayofaerber/portfolio-vorschau/actions/workflows/portfolio-pages.yml">Online-Sichtbarkeit auf GitHub ändern</a></p>
    </header>
    <div class="visibility-grid">
      ${sichtbarkeitsliste('sichtbar', 'Sichtbar', sichtbareProjekte, 'Keine sichtbaren Projekte.')}
      ${sichtbarkeitsliste('ausgeblendet', 'Ausgeblendet', entwuerfe, 'Keine ausgeblendeten Projekte.')}
    </div>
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

const dateien = [
  ['index.html', home], ['projekte.html', archiv], ['kontakt.html', kontaktseite],
  ['entwuerfe/_uebersicht.html', sichtbarkeitsuebersicht],
  ...projekte.flatMap((projekt) => projektseiten(projekt).map(({ datei, blatt }) => [datei, projektseite(projekt, blatt)])),
];
await Promise.all(['projekte/', 'entwuerfe/'].map((ordner) => mkdir(new URL(ordner, website), { recursive: true })));
await Promise.all(projekte.flatMap((projekt) => projektseiten(projekt, !istSichtbar(projekt)).map(({ datei }) => {
  return unlink(new URL(datei, website)).catch((fehler) => {
    if (fehler.code !== 'ENOENT') throw fehler;
  });
})));
await Promise.all(dateien.map(([datei, inhalt]) => writeFile(new URL(datei, website), inhalt, 'utf8')));
console.log(`${sichtbareProjekte.length} sichtbare Projektseiten und ${entwuerfe.length} lokale Entwürfe erstellt.`);
console.log('Statusübersicht: entwuerfe/_uebersicht.html');
