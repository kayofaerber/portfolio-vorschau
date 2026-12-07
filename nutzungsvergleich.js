const nutzungsauswahl = document.querySelector('.project-pair-controls');
const nutzungszustaende = [...nutzungsauswahl.querySelectorAll('input')].map(eingabe => ({
  eingabe,
  paar: document.getElementById(eingabe.getAttribute('aria-controls')),
}));

function nutzungAnzeigen() {
  for (const { eingabe, paar } of nutzungszustaende) {
    paar.hidden = !eingabe.checked;
  }
}

for (const { paar } of nutzungszustaende) {
  for (const bild of paar.querySelectorAll('img')) bild.loading = 'eager';
}
nutzungsauswahl.addEventListener('change', nutzungAnzeigen);
nutzungAnzeigen();
nutzungsauswahl.hidden = false;
