export const projektgruppen = [
  { titel: 'Entwurfsstudien', id: 'studium', bisher: ['Studium'] },
  { titel: 'Realisiert', id: 'berufspraxis', bisher: ['Berufspraxis', 'Berufsleben'] },
  { titel: 'Modelle & Zeichnungen', id: 'modelle-zeichnungen', bisher: [] },
];

export function projektgruppe(name) {
  const suchname = name.trim().toLowerCase();
  return projektgruppen.find(({ titel, bisher }) => [titel, ...bisher].some((eintrag) => eintrag.toLowerCase() === suchname));
}
