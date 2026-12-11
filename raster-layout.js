(() => {
  const seite = document.querySelector('.project-page-grid');
  if (!seite) return;

  const bildgruppen = '.concept-slider-track, .concept-grid, .plan-gallery, .project-models, .project-pair-plans, .project-wide-plans';
  const zeilengruppen = '.project-pairs:not(.project-pairs-switchable)';
  const breiteAnsicht = window.matchMedia('(min-width: 49rem)');
  const ursprung = new WeakMap();

  function imRaster(bild) {
    const block = bild.closest('.project-visuals, .project-pair-plans');
    if (block) return block;
    const figur = bild.closest('figure');
    return figur?.parentElement.matches(`${bildgruppen}, .project-pair`) ? figur : null;
  }

  function erstesMotiv(element) {
    return [...element.querySelectorAll('img')].sort((a, b) => a.src.localeCompare(b.src))[0];
  }

  function paarDesBildes(bild) {
    const paar = bild.closest('.project-pair');
    if (!paar) return null;
    const el = bild.closest('.project-pair-plans') ?? bild.closest('figure');
    return { el, alle: [...paar.children], art: 'paarfolge' };
  }

  function gruppeDesBildes(bild) {
    const figur = bild.closest('figure');
    if (figur?.parentElement.matches(bildgruppen) && figur.parentElement.querySelectorAll(':scope > figure').length > 1) {
      return { el: figur, alle: [...figur.parentElement.querySelectorAll(':scope > figure')], art: 'bildfolge' };
    }
    const zeile = figur?.closest('.project-pair, .project-wide-plans');
    if (zeile?.parentElement.matches(zeilengruppen) && zeile.parentElement.children.length > 1) {
      return { el: zeile, alle: [...zeile.parentElement.children], art: 'zeilenfolge' };
    }
    return paarDesBildes(bild);
  }

  function spaltenzahl(bild, name) {
    return Number(getComputedStyle(bild).getPropertyValue(`--raster-${name}`));
  }

  function abstaendeOben() {
    const motive = [...seite.querySelectorAll('figure img')].filter((bild) =>
      bild.style.getPropertyValue('--raster-oben-grenze') || spaltenzahl(bild, 'oben-erweitert'));
    // Beim Messen liegen alle oberen Ränder in ihrem normalen Rasterfeld.
    for (const bild of motive) bild.style.removeProperty('--raster-oben-grenze');
    const grenzen = motive.map((bild) => {
      const feld = bild.parentElement;
      const box = feld.getBoundingClientRect();
      const transform = getComputedStyle(bild);
      const start = transform.marginTop === '0px'
        ? box.top + parseFloat(getComputedStyle(feld).paddingTop) : box.top;
      let naechster = -Infinity;
      for (let element = bild; element && element !== seite; element = element.parentElement) {
        for (let davor = element.previousElementSibling; davor; davor = davor.previousElementSibling) {
          const rand = davor.getBoundingClientRect();
          if (rand.width && rand.height && rand.left < box.right && rand.right > box.left && rand.bottom <= start + 1) {
            naechster = Math.max(naechster, rand.bottom);
          }
        }
      }
      const frei = Math.max(0, start - (Number.isFinite(naechster) ? naechster : seite.getBoundingClientRect().top) - 6);
      return bild.getClientRects().length && spaltenzahl(bild, 'oben-erweitert') ? -frei : null;
    });
    for (const [index, bild] of motive.entries()) {
      if (grenzen[index] !== null) bild.style.setProperty('--raster-oben-grenze', `${grenzen[index]}px`);
    }
  }

  function anwenden() {
    for (const box of seite.querySelectorAll(`${bildgruppen}, ${zeilengruppen}, .project-pair`)) {
      const art = box.matches(zeilengruppen) ? 'zeilenfolge' : box.matches('.project-pair') ? 'paarfolge' : 'bildfolge';
      const elemente = art === 'bildfolge' ? [...box.querySelectorAll(':scope > figure')] : [...box.children];
      if (elemente.length < 2) continue;
      if (!ursprung.has(box)) ursprung.set(box, [...elemente]);
      const sortiert = elemente.map((el) => {
        const index = ursprung.get(box).indexOf(el) + 1;
        const bild = erstesMotiv(el);
        return { el, index, folge: bild ? spaltenzahl(bild, art) || index : index };
      }).sort((a, b) => a.folge - b.folge || a.index - b.index);
      if (sortiert.some(({ el }, index) => el !== elemente[index])) box.append(...sortiert.map(({ el }) => el));
    }
    const raender = new Set([...seite.querySelectorAll('figure img')].map(imRaster).filter(Boolean));
    for (const rand of raender) {
      const bild = erstesMotiv(rand);
      const start = spaltenzahl(bild, 'start');
      const spalten = spaltenzahl(bild, 'spalten');
      const aktiv = breiteAnsicht.matches && start > 0 && spalten > 0;
      rand.style.gridColumn = aktiv ? `${start} / span ${spalten}` : '';
      if (rand.matches('.stadl-project .project-pair > figure')) {
        rand.parentElement.style.setProperty('--paar-bild-spalten', aktiv ? spalten : '');
      }
    }
    abstaendeOben();
  }

  window.portfolioRaster = { imRaster, erstesMotiv, gruppeDesBildes, paarDesBildes, anwenden, abstaendeOben };
  breiteAnsicht.addEventListener('change', anwenden);
  window.addEventListener('resize', abstaendeOben);
  window.addEventListener('load', abstaendeOben);
  seite.addEventListener('change', abstaendeOben);
  anwenden();
})();
