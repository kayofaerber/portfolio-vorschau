import { bildwerte, rasterregeln, standardwerte } from '/regeln.mjs';

const formular = document.getElementById('einstellen');
const projektwahl = document.getElementById('projektwahl');
const bildwahl = document.getElementById('bildwahl');
const raster = document.getElementById('raster');
const handy = document.getElementById('handy');
const vorschau = document.getElementById('vorschau');
const einrasten = document.getElementById('einrasten');
const rahmen = document.getElementById('rahmen');
const rahmenBreite = document.getElementById('rahmen-breite');
const rahmenHoehe = document.getElementById('rahmen-hoehe');
const autoHoehe = document.getElementById('auto-hoehe');
const ausschnitt = document.getElementById('ausschnitt');
const speichern = document.getElementById('speichern');
const zuruecksetzen = document.getElementById('zuruecksetzen');
const rueckgaengig = document.getElementById('rueckgaengig');
const meldung = document.getElementById('meldung');
const felder = [...ausschnitt.querySelectorAll('input')];
const moduswahl = document.getElementById('moduswahl');
const position = document.getElementById('position');
const startspalte = document.getElementById('startspalte');
const spaltenbreite = document.getElementById('spaltenbreite');
const positionZuruecksetzen = document.getElementById('position-zuruecksetzen');
const reihenfolge = document.getElementById('reihenfolge');
const paarreihenfolge = document.getElementById('paarreihenfolge');
const bilddatei = (bild) => decodeURIComponent(new URL(bild.src).pathname.split('/').at(-1));
const begrenze = (wert, min, max) => Math.min(max, Math.max(min, wert));
const runde = (wert) => Math.round(wert * 1000) / 1000;

let werte = {};
let bilder = new Map();
let hauptteil;
let format;
let rasterlinien;
let bildrahmen;
let modus = 'rahmen';
const verlauf = [];
let letzterStand = '{}';
let schrittVorher;
let gruppierung = null;
let speichert = false;
const groessenBeobachter = new ResizeObserver(rahmenAktualisieren);
const layout = () => vorschau.contentWindow?.portfolioRaster;

function gewaehlteWerte() {
  return bildwerte(werte[projektwahl.value]?.[bildwahl.value]);
}

function verfuegbareBreite(bild) {
  const feld = bild.parentElement;
  const stil = feld.ownerDocument.defaultView.getComputedStyle(feld);
  return feld.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight);
}

function horizontalerBildbereich(bild) {
  const feld = bild.parentElement;
  const stil = feld.ownerDocument.defaultView.getComputedStyle(feld);
  const links = feld.getBoundingClientRect().left + feld.clientLeft + parseFloat(stil.paddingLeft);
  return { links, breite: verfuegbareBreite(bild) };
}

function rahmenbox(bild) {
  const sichtbar = bild.getBoundingClientRect();
  const stil = bild.ownerDocument.defaultView.getComputedStyle(bild);
  const faktor = Number(stil.getPropertyValue('--raster-bild-faktor')) || 1;
  const width = sichtbar.width / faktor;
  const height = sichtbar.height / faktor;
  const links = sichtbar.left + (sichtbar.width - width) / 2 - width * Number(stil.getPropertyValue('--raster-bild-x')) / 100;
  const oben = sichtbar.top + (sichtbar.height - height) / 2 - height * Number(stil.getPropertyValue('--raster-bild-y')) / 100;
  return new DOMRect(links, oben, width, height);
}

function rasterspalten() {
  return [...(rasterlinien?.children ?? [])].filter((spalte) => spalte.getClientRects().length)
    .map((spalte) => spalte.getBoundingClientRect());
}

function spaltenposition(bild) {
  const feld = bild && layout()?.imRaster(bild);
  const spalten = rasterspalten();
  if (!feld || spalten.length !== 12 || !feld.getClientRects().length) return null;
  const { left, right } = feld.getBoundingClientRect();
  const naechsteSpalte = (kante, achse) => spalten.reduce((naechste, spalte, index) =>
    Math.abs(spalte[achse] - kante) < Math.abs(spalten[naechste][achse] - kante) ? index : naechste, 0);
  const anfang = naechsteSpalte(left, 'left');
  const ende = naechsteSpalte(right, 'right');
  return { feld, spalten, start: anfang + 1, breite: Math.max(ende - anfang + 1, 1) };
}

function positionBefuellen(bild, alleFelder) {
  const geometrie = spaltenposition(bild);
  startspalte.disabled = spaltenbreite.disabled = !geometrie;
  bildrahmen?.classList.toggle('editor-positionierbar', Boolean(geometrie));
  if (geometrie) {
    startspalte.max = 13 - geometrie.breite;
    spaltenbreite.max = 13 - geometrie.start;
  }
  if (alleFelder || !startspalte.matches(':focus')) startspalte.value = geometrie?.start ?? '';
  if (alleFelder || !spaltenbreite.matches(':focus')) spaltenbreite.value = geometrie?.breite ?? '';
  const datei = geometrie && bilddatei(layout().erstesMotiv(geometrie.feld));
  positionZuruecksetzen.disabled = !datei || !werte[projektwahl.value]?.[datei]?.platz;
  const hinweis = document.getElementById('positionshilfe');
  const text = geometrie
    ? 'Ziehe die blaue Lasche oben, um das Feld im Raster zu versetzen.'
    : 'Startspalte und Spaltenbreite sind in der Desktopansicht verfügbar.';
  if (hinweis.textContent !== text) hinweis.textContent = text;
}

function folgeBefuellen(bild) {
  const gruppe = bild && layout()?.gruppeDesBildes(bild);
  const paar = gruppe && gruppe.art !== 'paarfolge' ? layout().paarDesBildes(bild) : null;
  const beschriftungen = { zeilenfolge: 'Reihenfolge der Zeile', bildfolge: 'Reihenfolge der Darstellung', paarfolge: 'Reihenfolge im Paar' };
  document.getElementById('folge-label').textContent = beschriftungen[gruppe?.art] ?? 'Reihenfolge';
  document.getElementById('paarfolge-zeile').hidden = !paar;
  for (const [auswahl, elementgruppe] of [[reihenfolge, gruppe], [paarreihenfolge, paar]]) {
    auswahl.disabled = !elementgruppe;
    if (!elementgruppe) {
      auswahl.replaceChildren(new Option('Einzeldarstellung', ''));
      continue;
    }
    auswahl.replaceChildren(...elementgruppe.alle.map((_, index) => new Option(`${index + 1} von ${elementgruppe.alle.length}`, index)));
    auswahl.value = elementgruppe.alle.indexOf(elementgruppe.el);
  }
}

function rahmenAktualisieren(alleFelder = false) {
  const bild = bilder.get(bildwahl.value);
  if (!bildrahmen || !bild) return;
  const mass = rahmenbox(bild);
  const track = bild.closest('.concept-slider-track')?.getBoundingClientRect();
  bildrahmen.hidden = mass.width === 0 || (track && (mass.left < track.left - 1 || mass.right > track.right + 1));
  bildrahmen.style.left = `${mass.left}px`;
  bildrahmen.style.top = `${mass.top}px`;
  bildrahmen.style.width = `${mass.width}px`;
  bildrahmen.style.height = `${mass.height}px`;
  const feldbreite = verfuegbareBreite(bild);
  if (feldbreite > 0) {
    rahmenBreite.min = Math.ceil(feldbreite * .2);
    rahmenBreite.max = Math.round(feldbreite * (100 - gewaehlteWerte().rahmenLinks) / 100);
    rahmenHoehe.min = Math.max(12, Math.ceil(feldbreite * .03));
    rahmenHoehe.max = Math.floor(feldbreite * 4);
  }
  if (alleFelder === true || !rahmenBreite.matches(':focus')) rahmenBreite.value = mass.width ? Math.round(mass.width) : '';
  if (alleFelder === true || !rahmenHoehe.matches(':focus')) rahmenHoehe.value = mass.height ? Math.round(mass.height) : '';
  positionBefuellen(bild, alleFelder === true);
}

function vorschauAktualisieren(anordnen = false) {
  if (!hauptteil) return;
  format.textContent = rasterregeln(werte);
  if (anordnen) layout()?.anwenden();
  else layout()?.abstaendeOben();
  rasterlinien.classList.toggle('editor-raster-verdeckt', !raster.checked);
  rahmenAktualisieren();
}

function felderBefuellen() {
  const optionen = gewaehlteWerte();
  for (const feld of felder) {
    feld.value = Math.round(optionen[feld.id]);
    const anzeige = feld.labels[0].querySelector('[data-wert]');
    if (anzeige) anzeige.textContent = `${feld.value} %`;
  }
  const hatBild = bilder.has(bildwahl.value);
  position.disabled = !hatBild;
  rahmen.disabled = !hatBild;
  ausschnitt.disabled = !hatBild;
  zuruecksetzen.disabled = !hatBild;
  autoHoehe.checked = optionen.rahmenHoehe === null;
  document.getElementById('horizontal').disabled = optionen.ausschnittBreite === 100;
  document.getElementById('vertikal').disabled = optionen.ausschnittHoehe === 100;
  rahmenAktualisieren();
  folgeBefuellen(bilder.get(bildwahl.value));
  if (!hatBild) rahmenBreite.value = rahmenHoehe.value = '';
}

function motivAendern(datei, aenderung) {
  if (!schrittVorher && !gruppierung?.gesichert) schrittVorher = JSON.stringify(werte);
  const projekt = werte[projektwahl.value] ??= {};
  projekt[datei] = { ...bildwerte(projekt[datei]), ...aenderung };
}

function aktionenAktualisieren() {
  speichern.disabled = speichert || letzterStand === JSON.stringify(werte);
  rueckgaengig.disabled = verlauf.length === 0;
}

function schrittAbschliessen() {
  if (!schrittVorher) return;
  if (schrittVorher !== JSON.stringify(werte)) {
    verlauf.push(schrittVorher);
    if (verlauf.length > 50) verlauf.shift();
    if (gruppierung) gruppierung.gesichert = true;
  }
  schrittVorher = null;
}

function griffVerlauf(griff) {
  griff.addEventListener('gotpointercapture', () => { gruppierung = { griff, gesichert: false }; });
  griff.addEventListener('lostpointercapture', () => {
    if (gruppierung?.griff === griff) gruppierung = null;
  });
}

function letztenSchrittZurueck() {
  if (!verlauf.length || gruppierung?.griff) return;
  gruppierung = null;
  werte = JSON.parse(verlauf.pop());
  vorschauAktualisieren(true);
  felderBefuellen();
  rahmenAktualisieren(true);
  aktionenAktualisieren();
  meldung.textContent = speichern.disabled && !speichert ? 'Letzten Schritt rückgängig gemacht.'
    : 'Letzten Schritt rückgängig gemacht. Lokal speichern, um die Änderung zu übernehmen.';
}

function rueckgaengigTastatur(ereignis) {
  if (!(ereignis.ctrlKey || ereignis.metaKey) || ereignis.shiftKey || ereignis.altKey || ereignis.key.toLowerCase() !== 'z' || !verlauf.length) return;
  ereignis.preventDefault();
  letztenSchrittZurueck();
}

function aenderungAnzeigen(anordnen = false) {
  schrittAbschliessen();
  aktionenAktualisieren();
  meldung.textContent = 'Ungespeicherte Änderung';
  vorschauAktualisieren(anordnen);
}

function werteAendern(aenderung) {
  motivAendern(bildwahl.value, aenderung);
  aenderungAnzeigen();
}

function festeRahmenmasse(bild) {
  if (gewaehlteWerte().rahmenHoehe !== null) return {};
  const { width, height } = rahmenbox(bild);
  const feldbreite = verfuegbareBreite(bild);
  if (!width || !height || !feldbreite) return {};
  return {
    rahmenBreite: begrenze(runde(width / feldbreite * 100), 20, 100 - gewaehlteWerte().rahmenLinks),
    rahmenHoehe: begrenze(runde(height / feldbreite * 100), 3, 400),
  };
}

function modusAnzeigen() {
  for (const taste of moduswahl.querySelectorAll('button')) {
    taste.setAttribute('aria-pressed', String(taste.dataset.modus === modus));
  }
  const bildmodus = modus === 'bild';
  einrasten.disabled = bildmodus;
  position.hidden = rahmen.hidden = bildmodus;
  ausschnitt.hidden = !bildmodus;
  document.getElementById('bild-hilfe').hidden = !bildmodus;
  document.getElementById('rahmen-hilfe').hidden = bildmodus;
  zuruecksetzen.textContent = bildmodus ? 'Bild zurücksetzen' : 'Rahmen zurücksetzen';
  if (bildrahmen) bildrahmen.dataset.modus = modus;
}

function positionsgriffEinrichten(griff) {
  griffVerlauf(griff);
  let start;
  griff.addEventListener('pointerdown', (ereignis) => {
    const geometrie = spaltenposition(bilder.get(bildwahl.value));
    if (!geometrie || ereignis.button !== 0) return;
    ereignis.preventDefault();
    start = { ...geometrie, id: ereignis.pointerId, x: ereignis.clientX, spalte: geometrie.start };
    griff.setPointerCapture(ereignis.pointerId);
  });
  griff.addEventListener('pointermove', (ereignis) => {
    if (start?.id !== ereignis.pointerId) return;
    const ziel = start.spalten[start.start - 1].left + ereignis.clientX - start.x;
    const moeglicheSpalten = start.spalten.slice(0, 13 - start.breite);
    const spalte = moeglicheSpalten.reduce((naechste, kandidat, index) =>
      Math.abs(kandidat.left - ziel) < Math.abs(moeglicheSpalten[naechste].left - ziel) ? index : naechste, 0) + 1;
    if (spalte === start.spalte) return;
    start.spalte = spalte;
    motivAendern(bilddatei(layout().erstesMotiv(start.feld)), { platz: { start: spalte, spalten: start.breite } });
    aenderungAnzeigen(true);
  });
  griff.addEventListener('lostpointercapture', () => { start = null; });
}

function rahmenMessen(eingabe) {
  const bild = bilder.get(bildwahl.value);
  const breite = bild && verfuegbareBreite(bild);
  if (!breite || !Number.isFinite(eingabe.valueAsNumber)) return null;
  const pixel = begrenze(eingabe.valueAsNumber, Number(eingabe.min), Number(eingabe.max));
  eingabe.value = pixel;
  return runde(pixel / breite * 100);
}

function naechsterWert(wert, ziele, min, max) {
  const innerhalb = begrenze(wert, min, max);
  const ziel = einrasten.checked ? ziele.reduce((naechstes, kandidat) => {
    if (kandidat < min - .5 || kandidat > max + .5 || Math.abs(kandidat - innerhalb) > 11) return naechstes;
    return naechstes === null || Math.abs(kandidat - innerhalb) < Math.abs(naechstes - innerhalb) ? kandidat : naechstes;
  }, null) : null;
  return { wert: ziel === null ? innerhalb : begrenze(ziel, min, max), eingerastet: ziel !== null };
}

function griffEinrichten(griff, obereKante = false) {
  griffVerlauf(griff);
  let ziehen;
  griff.addEventListener('pointerdown', (ereignis) => {
    const bild = bilder.get(bildwahl.value);
    if (!bild || ereignis.button !== 0) return;
    ereignis.preventDefault();
    const mass = rahmenbox(bild);
    const feldbreite = verfuegbareBreite(bild);
    const breiteZiele = [...rasterlinien.children].filter((spalte) => spalte.getClientRects().length)
      .flatMap((spalte) => {
        const kante = spalte.getBoundingClientRect();
        return [kante.left - mass.left, kante.right - mass.left];
      });
    const zeile = bild.closest('.project-pair, .concept-slider-track, .concept-grid, .plan-gallery, .project-models, .project-opening');
    const hoeheZiele = [...(zeile?.querySelectorAll('figure img') ?? [])].flatMap((nachbar) => {
      const box = rahmenbox(nachbar);
      const daneben = box.left >= mass.right - 1 || box.right <= mass.left + 1;
      if (nachbar === bild || !box.width || !daneben || box.top >= mass.bottom || box.bottom <= mass.top) return [];
      return [box.height, obereKante ? mass.bottom - box.top : box.bottom - mass.top];
    });
    const rahmenOben = obereKante ? parseFloat(bild.ownerDocument.defaultView.getComputedStyle(bild).marginTop) / feldbreite * 100
      : gewaehlteWerte().rahmenOben;
    ziehen = { id: ereignis.pointerId, x: ereignis.clientX, y: ereignis.clientY, mass, feldbreite, breiteZiele, hoeheZiele, rahmenOben };
    griff.setPointerCapture(ereignis.pointerId);
  });
  griff.addEventListener('pointermove', (ereignis) => {
    if (ziehen?.id !== ereignis.pointerId) return;
    const { x, y, mass, feldbreite, breiteZiele, hoeheZiele, rahmenOben } = ziehen;
    if (ereignis.clientX === x && ereignis.clientY === y) return;
    const maximaleBreite = 100 - gewaehlteWerte().rahmenLinks;
    const breite = obereKante ? { wert: mass.width, eingerastet: false }
      : naechsterWert(mass.width + ereignis.clientX - x, breiteZiele, feldbreite * .2, feldbreite * maximaleBreite / 100);
    const hoehe = naechsterWert(mass.height + (ereignis.clientY - y) * (obereKante ? -1 : 1), hoeheZiele,
      Math.max(12, feldbreite * .03), feldbreite * 4);
    const versatz = obereKante ? rahmenOben + (mass.height - hoehe.wert) / feldbreite * 100 : rahmenOben;
    werteAendern({ rahmenBreite: begrenze(runde(breite.wert / feldbreite * 100), 20, maximaleBreite),
      rahmenHoehe: runde(hoehe.wert / feldbreite * 100), rahmenOben: begrenze(runde(versatz), -400, 400) });
    autoHoehe.checked = false;
    bildrahmen.classList.toggle('editor-fang-breite', breite.eingerastet);
    bildrahmen.classList.toggle(obereKante ? 'editor-fang-oben' : 'editor-fang-hoehe', hoehe.eingerastet);
  });
  griff.addEventListener('lostpointercapture', () => {
    ziehen = null;
    bildrahmen.classList.remove('editor-fang-breite', 'editor-fang-hoehe', 'editor-fang-oben');
  });
}

function rasterkante(spalten, seite, x, schnappen) {
  if (!schnappen) {
    const index = seite === 'left' ? spalten.findLastIndex((spalte) => spalte.left <= x)
      : spalten.findIndex((spalte) => spalte.right >= x);
    return index < 0 ? (seite === 'left' ? 0 : spalten.length - 1) : index;
  }
  return spalten.reduce((naechste, spalte, index) =>
    Math.abs(spalte[seite] - x) < Math.abs(spalten[naechste][seite] - x) ? index : naechste, 0);
}

function seitengriffEinrichten(griff, seite) {
  griffVerlauf(griff);
  const links = seite === 'left';
  let ziehen;
  griff.addEventListener('pointerdown', (ereignis) => {
    const bild = bilder.get(bildwahl.value);
    if (!bild || ereignis.button !== 0) return;
    ereignis.preventDefault();
    const feld = horizontalerBildbereich(bild);
    const geometrie = spaltenposition(bild);
    ziehen = { id: ereignis.pointerId, x: ereignis.clientX, bild, mass: rahmenbox(bild), geometrie,
      feld, abstandOben: gewaehlteWerte().rahmenOben * feld.breite / 100 };
    griff.setPointerCapture(ereignis.pointerId);
  });
  griff.addEventListener('pointermove', (ereignis) => {
    if (ziehen?.id !== ereignis.pointerId) return;
    const { x, bild, mass, geometrie, abstandOben } = ziehen;
    if (!ziehen.bewegt && Math.abs(ereignis.clientX - x) < 2) return;
    ziehen.bewegt = true;
    let start = mass.left + (links ? ereignis.clientX - x : 0);
    let ende = mass.right + (links ? 0 : ereignis.clientX - x);
    let eingerastet = false;
    if (geometrie) {
      const { spalten, feld, start: erste, breite } = geometrie;
      const letzte = erste + breite - 1;
      const anfang = links ? rasterkante(spalten.slice(0, letzte), 'left', start, einrasten.checked) + 1 : erste;
      const schluss = links ? letzte : erste + rasterkante(spalten.slice(erste - 1), 'right', ende, einrasten.checked);
      if (einrasten.checked) {
        if (links) start = spalten[anfang - 1].left;
        else ende = spalten[schluss - 1].right;
        eingerastet = true;
      }
      if (anfang !== ziehen.anfang || schluss !== ziehen.schluss) {
        const datei = bilddatei(layout().erstesMotiv(feld));
        motivAendern(datei, { platz: { start: anfang, spalten: schluss - anfang + 1 } });
        vorschauAktualisieren(true);
        ziehen.anfang = anfang;
        ziehen.schluss = schluss;
      }
    }
    const feld = horizontalerBildbereich(bild);
    if (feld.breite <= 0) return;
    const minimum = feld.breite * .2;
    const maximum = feld.links + feld.breite;
    if (!geometrie && einrasten.checked) {
      const ziele = rasterspalten().map((spalte) => spalte[seite]);
      const kante = links ? naechsterWert(start, ziele, feld.links, ende - minimum)
        : naechsterWert(ende, ziele, start + minimum, maximum);
      if (links) start = kante.wert;
      else ende = kante.wert;
      eingerastet = kante.eingerastet;
    }
    const rechts = begrenze(ende, feld.links + minimum, maximum);
    const linksImFeld = begrenze(start, feld.links, rechts - minimum);
    const rahmenLinks = begrenze(runde((linksImFeld - feld.links) * 100 / feld.breite), 0, 80);
    werteAendern({
      rahmenBreite: begrenze(runde((rechts - linksImFeld) * 100 / feld.breite), 20, 100 - rahmenLinks),
      rahmenLinks,
      rahmenHoehe: begrenze(runde(mass.height * 100 / feld.breite), 3, 400),
      rahmenOben: begrenze(runde(abstandOben * 100 / feld.breite), -400, 400),
    });
    autoHoehe.checked = false;
    bildrahmen.classList.toggle(links ? 'editor-fang-links' : 'editor-fang-breite', eingerastet);
  });
  griff.addEventListener('lostpointercapture', () => {
    ziehen = null;
    bildrahmen.classList.remove('editor-fang-links', 'editor-fang-breite');
  });
}

function bildgesteEinrichten(element, zoomen) {
  griffVerlauf(element);
  let start;
  element.addEventListener('pointerdown', (ereignis) => {
    const bild = bilder.get(bildwahl.value);
    if (!bild || ereignis.button !== 0 || !bild.naturalWidth || !bild.naturalHeight) return;
    ereignis.preventDefault();
    const mass = rahmenbox(bild);
    const werte = gewaehlteWerte();
    start = { id: ereignis.pointerId, x: ereignis.clientX, y: ereignis.clientY, mass, werte,
      rahmen: festeRahmenmasse(bild) };
    element.setPointerCapture(ereignis.pointerId);
  });
  element.addEventListener('pointermove', (ereignis) => {
    if (start?.id !== ereignis.pointerId) return;
    const dx = ereignis.clientX - start.x;
    const dy = ereignis.clientY - start.y;
    const { bildGroesse, bildX, bildY } = start.werte;
    const { width, height } = start.mass;
    const faktor = 1 + (dx * width + dy * height) / (width ** 2 + height ** 2);
    const bildwerte = zoomen ? { bildGroesse: begrenze(Math.round(bildGroesse * faktor), 25, 300) }
      : { bildX: begrenze(runde(bildX + dx * 100 / width), -50, 50),
        bildY: begrenze(runde(bildY + dy * 100 / height), -50, 50) };
    const aktuell = gewaehlteWerte();
    if (Object.entries(bildwerte).every(([name, wert]) => aktuell[name] === wert)) return;
    werteAendern({ ...start.rahmen, ...bildwerte });
    felderBefuellen();
  });
  element.addEventListener('lostpointercapture', () => { start = null; });
}

function bildAnzeigen() {
  const bild = bilder.get(bildwahl.value);
  if (!bild) return;
  const paar = bild.closest('.project-pair[hidden]');
  if (paar) hauptteil.querySelector(`.project-pair-controls input[aria-controls="${paar.id}"]`)?.click();
  const bereich = bild.closest('details');
  if (bereich) bereich.open = true;
  bild.closest('figure').scrollIntoView({ block: 'center', inline: 'nearest' });
}

projektwahl.addEventListener('change', () => {
  groessenBeobachter.disconnect();
  bilder = new Map();
  bildwahl.replaceChildren();
  felderBefuellen();
  const url = `/projekte/${projektwahl.value}.html`;
  document.getElementById('projektseite').href = url;
  vorschau.src = url;
});

vorschau.addEventListener('load', () => {
  groessenBeobachter.disconnect();
  const seite = vorschau.contentDocument;
  hauptteil = seite?.querySelector('[data-raster-projekt]');
  if (!hauptteil) return;
  document.getElementById('projektseite').href = seite.URL;

  // Das Original liest seine gespeicherte CSS-Datei. Der Editor ersetzt sie in der Vorschau live.
  const gespeichert = seite.querySelector('link[href$="/raster-anpassungen.css"]');
  if (gespeichert) gespeichert.disabled = true;
  const hilfen = seite.createElement('style');
  hilfen.textContent = `
    .project-page-grid { position: relative; }
    .editor-raster { position: absolute; inset: 0; z-index: 5; pointer-events: none; display: grid;
      grid-template-columns: repeat(var(--project-columns), minmax(0, 1fr)); gap: var(--project-gutter); }
    .editor-raster-verdeckt { visibility: hidden; }
    .editor-raster span:nth-child(n + 5) { display: none; }
    .editor-raster span { border-inline: 1px solid rgb(49 73 162 / .32); background: rgb(49 73 162 / .09); }
    @media (min-width: 49rem) { .editor-raster span:nth-child(n + 5) { display: block; } }
    .editor-rahmen { position: fixed; z-index: 6; pointer-events: none; outline: 2px solid #3149a2; }
    .editor-griff { position: absolute; bottom: -7px; right: -7px; width: 16px; height: 16px;
      border: 2px solid #fff; background: #3149a2; pointer-events: auto; touch-action: none; cursor: nwse-resize; }
    .editor-oberkante { top: -8px; bottom: auto; right: 0; width: 34px; cursor: ns-resize; }
    .editor-seitenkante { top: 50%; bottom: auto; width: 16px; height: 38px; transform: translateY(-50%); cursor: ew-resize; }
    .editor-linke-kante { left: -7px; right: auto; }
    .editor-bildbewegung, .editor-bildgriff { display: none; }
    .editor-positionsgriff { display: none; position: absolute; top: -8px; left: 50%; width: 38px; height: 16px;
      transform: translateX(-50%); border: 2px solid #fff; border-radius: 4px; background: #3149a2;
      pointer-events: auto; touch-action: none; cursor: grab; }
    .editor-rahmen[data-modus="rahmen"].editor-positionierbar .editor-positionsgriff { display: block; }
    .editor-positionsgriff:active { cursor: grabbing; }
    .editor-rahmen[data-modus="bild"] .editor-rahmengriff { display: none; }
    .editor-rahmen[data-modus="bild"] .editor-bildbewegung { display: block; position: absolute; inset: 3px;
      border: 1px dashed #d87322; pointer-events: auto; touch-action: none; cursor: grab; }
    .editor-bildbewegung:active { cursor: grabbing; }
    .editor-rahmen[data-modus="bild"] .editor-bildgriff { display: block; background: #bb560d; }
    .editor-fang-breite { border-right: 3px solid #26796a; }
    .editor-fang-links { border-left: 3px solid #26796a; }
    .editor-fang-hoehe { border-bottom: 3px solid #26796a; }
    .editor-fang-oben { border-top: 3px solid #26796a; }
    .project-page-grid figure img { cursor: pointer; }
  `;
  format = seite.createElement('style');
  seite.head.append(hilfen, format);
  rasterlinien = seite.createElement('div');
  rasterlinien.className = 'editor-raster';
  rasterlinien.setAttribute('aria-hidden', 'true');
  for (let spalte = 0; spalte < 12; spalte++) rasterlinien.append(seite.createElement('span'));
  hauptteil.append(rasterlinien);
  bildrahmen = seite.createElement('div');
  bildrahmen.className = 'editor-rahmen';
  bildrahmen.setAttribute('aria-hidden', 'true');
  bildrahmen.hidden = true;
  const griff = seite.createElement('span');
  griff.className = 'editor-griff editor-rahmengriff';
  const oberkante = seite.createElement('span');
  oberkante.className = 'editor-griff editor-rahmengriff editor-oberkante';
  const linkeKante = seite.createElement('span');
  linkeKante.className = 'editor-griff editor-rahmengriff editor-seitenkante editor-linke-kante';
  const rechteKante = seite.createElement('span');
  rechteKante.className = 'editor-griff editor-rahmengriff editor-seitenkante editor-rechte-kante';
  const bildBewegung = seite.createElement('span');
  bildBewegung.className = 'editor-bildbewegung';
  const bildGriff = seite.createElement('span');
  bildGriff.className = 'editor-griff editor-bildgriff';
  const positionsgriff = seite.createElement('span');
  positionsgriff.className = 'editor-positionsgriff';
  bildrahmen.append(griff, oberkante, linkeKante, rechteKante, bildBewegung, bildGriff, positionsgriff);
  seite.body.append(bildrahmen);
  griffEinrichten(griff);
  griffEinrichten(oberkante, true);
  seitengriffEinrichten(linkeKante, 'left');
  seitengriffEinrichten(rechteKante, 'right');
  bildgesteEinrichten(bildBewegung, false);
  bildgesteEinrichten(bildGriff, true);
  positionsgriffEinrichten(positionsgriff);
  modusAnzeigen();
  groessenBeobachter.observe(vorschau);
  groessenBeobachter.observe(hauptteil);
  seite.addEventListener('scroll', rahmenAktualisieren, { capture: true, passive: true });
  seite.addEventListener('load', rahmenAktualisieren, true);
  seite.addEventListener('keydown', rueckgaengigTastatur);
  hauptteil.addEventListener('change', rahmenAktualisieren);

  bilder = new Map([...hauptteil.querySelectorAll('figure img')].map((bild) => [bilddatei(bild), bild]));
  const optionen = [...bilder].map(([datei, bild]) => new Option(bild.closest('figure').querySelector('figcaption')?.textContent || bild.alt, datei));
  bildwahl.replaceChildren(...optionen);
  hauptteil.addEventListener('click', (ereignis) => {
    const bild = ereignis.target.closest('figure img, figure .plan-preview');
    if (!bild) return;
    ereignis.preventDefault();
    bildwahl.value = bilddatei(bild.matches('img') ? bild : bild.querySelector('img'));
    felderBefuellen();
    vorschauAktualisieren();
  });
  seite.addEventListener('click', (ereignis) => {
    const link = ereignis.target.closest('a');
    if (link && !link.getAttribute('href').startsWith('#') && !link.closest('.project-leaf-nav')) ereignis.preventDefault();
  });
  felderBefuellen();
  vorschauAktualisieren(true);
});

bildwahl.addEventListener('change', () => {
  bildAnzeigen();
  felderBefuellen();
  vorschauAktualisieren();
});
raster.addEventListener('change', () => vorschauAktualisieren());
handy.addEventListener('change', () => vorschau.classList.toggle('handysicht', handy.checked));
moduswahl.addEventListener('click', (ereignis) => {
  const taste = ereignis.target.closest('[data-modus]');
  if (!taste) return;
  modus = taste.dataset.modus;
  modusAnzeigen();
});

position.addEventListener('change', (ereignis) => {
  if (![startspalte, spaltenbreite].includes(ereignis.target)) return;
  const bild = bilder.get(bildwahl.value);
  const geometrie = spaltenposition(bild);
  if (!geometrie) return;
  const start = begrenze(Math.round(startspalte.valueAsNumber || geometrie.start), 1, 12);
  const spalten = begrenze(Math.round(spaltenbreite.valueAsNumber || geometrie.breite), 1, 13 - start);
  startspalte.value = start;
  spaltenbreite.value = spalten;
  motivAendern(bilddatei(layout().erstesMotiv(geometrie.feld)), { platz: { start, spalten } });
  aenderungAnzeigen(true);
});

positionZuruecksetzen.addEventListener('click', () => {
  const feld = layout()?.imRaster(bilder.get(bildwahl.value));
  if (!feld) return;
  motivAendern(bilddatei(layout().erstesMotiv(feld)), { platz: null });
  aenderungAnzeigen(true);
});

function folgeAendern(auswahl) {
  const bild = bilder.get(bildwahl.value);
  const gruppe = bild && (auswahl === paarreihenfolge ? layout()?.paarDesBildes(bild) : layout()?.gruppeDesBildes(bild));
  if (!gruppe) return;
  gruppe.alle.splice(gruppe.alle.indexOf(gruppe.el), 1);
  gruppe.alle.splice(Number(auswahl.value), 0, gruppe.el);
  for (const [index, item] of gruppe.alle.entries()) {
    motivAendern(bilddatei(layout().erstesMotiv(item)), { [gruppe.art]: index + 1 });
  }
  aenderungAnzeigen(true);
  folgeBefuellen(bild);
  bildAnzeigen();
}

reihenfolge.addEventListener('change', () => folgeAendern(reihenfolge));
paarreihenfolge.addEventListener('change', () => folgeAendern(paarreihenfolge));

rahmenBreite.addEventListener('change', () => {
  const breite = rahmenMessen(rahmenBreite);
  if (breite !== null) werteAendern({ rahmenBreite: begrenze(breite, 20, 100 - gewaehlteWerte().rahmenLinks) });
  else rahmenAktualisieren();
});

rahmenHoehe.addEventListener('change', () => {
  const hoehe = rahmenMessen(rahmenHoehe);
  if (hoehe !== null) werteAendern({ rahmenHoehe: begrenze(hoehe, 3, 400) });
  else rahmenAktualisieren();
  autoHoehe.checked = gewaehlteWerte().rahmenHoehe === null;
});

autoHoehe.addEventListener('change', () => {
  const hoehe = autoHoehe.checked ? null : rahmenMessen(rahmenHoehe);
  werteAendern(hoehe === null ? { rahmenHoehe: null, rahmenOben: 0 } : { rahmenHoehe: begrenze(hoehe, 3, 400) });
});

ausschnitt.addEventListener('input', (ereignis) => {
  const feld = ereignis.target;
  const { valueAsNumber } = feld;
  const bild = bilder.get(bildwahl.value);
  if (!bild || !Number.isFinite(valueAsNumber) || !feld.validity.valid) return;
  gruppierung ??= { feld, gesichert: false };
  werteAendern({ ...festeRahmenmasse(bild), [feld.id]: valueAsNumber });
  const anzeige = feld.labels[0].querySelector('[data-wert]');
  if (anzeige) anzeige.textContent = `${feld.value} %`;
  const optionen = gewaehlteWerte();
  autoHoehe.checked = optionen.rahmenHoehe === null;
  document.getElementById('horizontal').disabled = optionen.ausschnittBreite === 100;
  document.getElementById('vertikal').disabled = optionen.ausschnittHoehe === 100;
});

ausschnitt.addEventListener('change', () => {
  felderBefuellen();
});
ausschnitt.addEventListener('focusout', (ereignis) => {
  if (gruppierung?.feld === ereignis.target) gruppierung = null;
});

rueckgaengig.addEventListener('click', letztenSchrittZurueck);
document.addEventListener('keydown', rueckgaengigTastatur);

zuruecksetzen.addEventListener('click', () => {
  const projekt = werte[projektwahl.value];
  if (!projekt || !Object.hasOwn(projekt, bildwahl.value)) return;
  const felder = modus === 'rahmen'
    ? ['rahmenBreite', 'rahmenHoehe', 'rahmenOben', 'rahmenLinks']
    : ['bildGroesse', 'bildX', 'bildY', 'ausschnittBreite', 'ausschnittHoehe', 'horizontal', 'vertikal'];
  werteAendern(Object.fromEntries(felder.map((name) => [name, standardwerte[name]])));
  felderBefuellen();
});

formular.addEventListener('submit', async (ereignis) => {
  ereignis.preventDefault();
  if (speichern.disabled) return;
  speichert = true;
  aktionenAktualisieren();
  const inhalt = JSON.stringify(werte);
  try {
    const antwort = await fetch('/einstellungen', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: inhalt });
    if (!antwort.ok) throw new Error(await antwort.text());
    letzterStand = inhalt;
    meldung.textContent = inhalt === JSON.stringify(werte) ? 'Gespeichert. Die Projektseite übernimmt die Werte beim Neuladen.' : 'Weitere Änderungen sind ungespeichert.';
  } catch (fehler) {
    meldung.textContent = `Speichern fehlgeschlagen. ${fehler.message}`;
  } finally {
    speichert = false;
    aktionenAktualisieren();
  }
});

try {
  const antwort = await fetch('/einstellungen');
  if (!antwort.ok) throw new Error(await antwort.text());
  const daten = await antwort.json();
  werte = daten.werte;
  letzterStand = JSON.stringify(werte);
  for (const { id, titel } of daten.projekte) projektwahl.add(new Option(titel, id));
  projektwahl.dispatchEvent(new Event('change'));
} catch (fehler) {
  meldung.textContent = `Der Raster-Editor konnte nicht geladen werden. ${fehler.message}`;
}
