const galerie = document.querySelector('.concept-slider');
const reihe = galerie.querySelector('.concept-slider-track');
const bedienung = galerie.querySelector('.concept-slider-controls');
const zurueck = galerie.querySelector('.concept-prev');
const weiter = galerie.querySelector('.concept-next');
const anzeige = galerie.querySelector('output');

function linksVon(bild) {
  return reihe.scrollLeft + bild.getBoundingClientRect().left - reihe.getBoundingClientRect().left;
}

function aktuellesBild(bilder) {
  const abstand = (bild) => Math.abs(linksVon(bild) - reihe.scrollLeft);
  return bilder.reduce((aktueller, bild, index) => abstand(bild) < abstand(bilder[aktueller]) ? index : aktueller, 0);
}

function bedienungAktualisieren() {
  const bilder = [...reihe.children];
  const index = aktuellesBild(bilder);
  anzeige.value = `${index + 1} / ${bilder.length}`;
  zurueck.setAttribute('aria-disabled', String(index === 0));
  weiter.setAttribute('aria-disabled', String(index === bilder.length - 1));
}

function groesseAktualisieren() {
  const scrollbar = reihe.scrollWidth > reihe.clientWidth + 1;
  bedienung.hidden = !scrollbar;
  reihe.tabIndex = scrollbar ? 0 : -1;
  bedienungAktualisieren();
}

function blättern(richtung) {
  const bilder = [...reihe.children];
  const bild = bilder[aktuellesBild(bilder) + richtung];
  if (bild) reihe.scrollTo({ left: linksVon(bild) });
}

zurueck.addEventListener('click', () => blättern(-1));
weiter.addEventListener('click', () => blättern(1));
reihe.addEventListener('scroll', bedienungAktualisieren, { passive: true });
reihe.addEventListener('keydown', (event) => {
  if (event.target !== reihe || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  blättern(event.key === 'ArrowRight' ? 1 : -1);
});

new ResizeObserver(groesseAktualisieren).observe(reihe);
new MutationObserver(groesseAktualisieren).observe(reihe, { childList: true });
groesseAktualisieren();
