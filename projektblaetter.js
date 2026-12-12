// Leitet gespeicherte Links aus der früheren Einzelseite zu den neuen Kapiteln.
(() => {
  const links = document.querySelectorAll('.project-leaf-nav a');
  const ziele = { '#konstruktion': links[1]?.href, '#materialrecherche': links[2]?.href,
    '#abschluss': links[2] ? `${links[2].href}#abschluss` : null };
  function altesKapitelOeffnen() {
    const ziel = ziele[window.location.hash];
    if (ziel) window.location.replace(ziel);
  }
  window.addEventListener('hashchange', altesKapitelOeffnen);
  altesKapitelOeffnen();
})();
