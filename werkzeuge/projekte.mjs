export const startseite = {
  titelbild: 'pinakothek',
  auswahl: ['l25', 'kulturgarage'],
};

export const kontakt = {
  lebenslauf: null,
};

const stadlSilostrasse = { datei: 'stadl-manufakturen.webp', breite: 1600, hoehe: 1044, alt: 'Perspektive entlang der Silostraße mit Werkstattzugängen und Menschen im Außenraum', beschriftung: 'Perspektive an der Silostraße' };
const sendlingerNutzungspaar = { datei: 'sendlinger-visualisierung.webp', breite: 1256, hoehe: 827, alt: 'Zwei Innenperspektiven derselben Halle mit Hockeyfeld und Marktständen', beschriftung: 'Hockeyhalle und Kleinmarkthalle im Vergleich' };

export const projekte = [
  {
    id: 'l25',
    titel: 'L25',
    untertitel: 'Bauen mit Hanf, Holz und Lehm',
    art: 'Masterthesis',
    jahr: '2026',
    ort: 'München',
    hochschule: 'Technische Universität München',
    gruppe: 'Entwurfsstudien',
    text: 'Die Masterthesis untersucht, wie sich Hanf, Holz und Lehm im städtischen Wohnungsbau einsetzen lassen. Der Entwurf für ein Wohnhaus an der Ligsalzstraße übersetzt die Materialstudien in eine konkrete Bauaufgabe.',
    vertiefung: ['Im Erdgeschoss liegen Gewerbe und Gemeinschaftsräume, darüber die Wohnungen. Der Schnitt zeigt die Geschosse zwischen Straße und Hof. In der Konstruktion übernehmen der Kern aus Brettsperrholz, das Holztragwerk und die Gebäudehülle verschiedene Aufgaben. Ein Musterstück aus Hanfkalk ergänzt die gezeichneten Wanddetails.'],
    konzept: [
      { titel: 'Material als Ausgangspunkt', text: 'Hanf, Holz und Lehm werden daraufhin untersucht, welche Aufgaben sie im Bau übernehmen können.' },
      { titel: 'Vom Detail zum Stadthaus', text: 'Die Materialstudien werden an einem konkreten Wohnhaus erprobt, vom Grundriss bis zum Fassadenaufbau.' },
    ],
    bild: { datei: 'l25-strasse.webp', breite: 1093, hoehe: 1640, alt: 'Straßenperspektive des Wohnhauses L25 zwischen zwei Bestandsgebäuden', beschriftung: 'Straßenansicht, Entwurfsvisualisierung' },
    vorschau: { datei: 'l25-hof.webp', alt: 'Begrünter Hof mit Balkonen des Wohnhauses L25' },
    konzeptbilder: [
      { datei: 'l25-nutzungen.webp', breite: 1353, hoehe: 1549, alt: 'Drei Axonometrien markieren Wohnungen, Erschließung, Gemeinschaftsräume und Gewerbe nach Geschoss', beschriftung: 'Nutzungsverteilung im Haus' },
      { datei: 'l25-konstruktion.webp', breite: 1605, hoehe: 1650, alt: 'Vier Aufbauschritte vom Keller über Kern und Holztragwerk bis zur Gebäudehülle', beschriftung: 'Aufbau des Tragwerks und der Hülle' },
    ],
    praesentation: {
      lage: 'Das Wohnhaus schließt eine Lücke in der Ligsalzstraße. Die Straßenfront setzt die Häuserzeile fort. Zum Hof öffnen sich das Erdgeschoss und die Balkone der Wohnungen.',
      titel: 'Von der Straße zum Hof',
      kompakt: true,
      paare: [
        {
          bild: { datei: 'l25-hof.webp', breite: 1080, hoehe: 1440, alt: 'Begrünter Hof mit Balkonen und Sitzbereichen am Wohnhaus', beschriftung: 'Hofperspektive' },
          plaene: [{ datei: 'l25-erdgeschoss.webp', breite: 1600, hoehe: 2120, alt: 'Erdgeschoss mit Gemeinschaftsräumen, Ladeneinheit und Hof', beschriftung: 'Erdgeschoss mit Hof' }],
        },
        {
          bild: { datei: 'l25-innen.webp', breite: 1184, hoehe: 1440, alt: 'Innenraum mit sichtbaren Holzbalken und einer langen Fensterseite', beschriftung: 'Innenperspektive' },
          plaene: [{ datei: 'l25-gebaeudeschnitt.webp', breite: 2400, hoehe: 1600, alt: 'Gebäudeschnitt mit Wohnungen, Balkonen und Hof zwischen den Nachbarhäusern', beschriftung: 'Gebäudeschnitt zwischen Straße und Hof' }],
        },
      ],
      weiterePlaeneOffen: true,
      weiterePlaene: [
        { datei: 'l25-regelgeschoss.webp', breite: 1506, hoehe: 1699, alt: 'Zwei Wohnungen eines Regelgeschosses mit gemeinsamer Erschließung', beschriftung: 'Regelgeschoss', einzug: true },
        { datei: 'l25-fassadenschnitt.webp', breite: 619, hoehe: 1950, alt: 'Vertikaler Schnitt durch die Fassade und ihre Geschossanschlüsse', beschriftung: 'Fassadenschnitt' },
        { datei: 'l25-wandaufbau.webp', breite: 2099, hoehe: 1360, alt: 'Schnitt und aufgelöste Axonometrie mit beschrifteten Schichten einer Außenwand', beschriftung: 'Schichten der Außenwand' },
      ],
      abschluss: {
        titel: 'Materialversuch',
        bilder: [{ datei: 'l25-materialversuch.webp', breite: 1218, hoehe: 1349, alt: 'Musterstück mit Hanfkalk und sichtbaren Holzteilen auf einem Rollwagen in der Werkstatt', beschriftung: 'Hanfkalk-Musterstück in der Werkstatt' }],
      },
    },
  },
  {
    id: 'kulturgarage',
    titel: 'Kulturgarage',
    untertitel: 'Konzertsaal und Parkgarage in Sendling',
    art: 'Masterentwurf',
    jahr: '2025',
    ort: 'München-Sendling',
    hochschule: 'Technische Universität München',
    gruppe: 'Entwurfsstudien',
    team: 'mit Robin Rüger',
    spaltenraster: true,
    konzeptkarussell: true,
    text: 'Die Kulturgarage bringt Parken und Konzert in einer Halle unter dem Hof eines Sendlinger Wohnblocks zusammen. Der Entwurf entstand im Studio Transformative Stadt.',
    vertiefung: ['Die Parkgarage nutzt die Rampe als Fahrweg und rote Stahlplattformen als Stellflächen. In der Konzertvariante nimmt der ovale Raum Bühne und Bestuhlung auf. Die gestaffelten Ebenen werden zu Zuschauerrängen und richten den Blick auf die Bühne.'],
    konzept: [
      { titel: 'Ein Raum für beide Nutzungen', text: 'Tragwerk, Rampen und Geschosse geben der Halle ihren Grundriss. Die ovale Mitte bleibt beim Nutzungswechsel erkennbar.' },
      { titel: 'Von der Fahrspur zum Zuschauerraum', text: 'Die Garage organisiert die Bewegung der Autos um die Mitte. Im Konzertbetrieb stehen Bühne, Sitzplätze und die Sicht von den umlaufenden Rängen im Vordergrund.' },
    ],
    bild: { datei: 'kulturgarage-rampe.webp', breite: 1300, hoehe: 823, alt: 'Zwei festlich gekleidete Personen gehen eine gebogene Betonrampe entlang', beschriftung: 'Über die Rampe zum Konzert' },
    vorschau: { datei: 'kulturgarage.webp', breite: 1650, hoehe: 971, alt: 'Blick in den Konzertsaal mit umlaufenden roten Rängen' },
    konzeptbilder: [
      { datei: 'kulturgarage-nutzungskonzept.webp', breite: 1500, hoehe: 1134, alt: 'Farbiges Volumendiagramm mit der unterirdischen Halle unter dem Wohnblock', beschriftung: 'Nutzungskonzept', einzug: true },
      { datei: 'kulturgarage-axonometrie.webp', breite: 2000, hoehe: 1647, alt: 'Axonometrie des Wohnblocks mit offenem Hof und der umliegenden Bebauung', beschriftung: 'Die Kulturgarage im Quartier' },
      { datei: 'kulturgarage-schwarzplan.webp', breite: 1599, hoehe: 1496, alt: 'Schwarzplan von Sendling mit rot hervorgehobenem Projekt', beschriftung: 'Schwarzplan Sendling' },
    ],
    praesentation: {
      titel: 'Von der Parkgarage zur Konzerthalle',
      lage: 'Die Kulturgarage liegt unter dem Hof eines Wohnblocks in München-Sendling. Wie lässt sich dieser Raum so entwerfen, dass er sowohl den Fahrverkehr einer Garage als auch einen Konzertabend aufnehmen kann?',
      umschaltbar: true,
      paare: [
        {
          zustand: 'Struktur',
          bild: { datei: 'kulturgarage-struktur.webp', breite: 1600, hoehe: 941, alt: 'Innenperspektive der unmöblierten Halle mit ovaler Mitte, Stützen und gestaffelten Ebenen', beschriftung: 'Gemeinsame Raumstruktur' },
          plaene: [{ datei: 'kulturgarage-ug-struktur.webp', breite: 2400, hoehe: 1291, alt: 'Untergeschoss ohne Nutzungseinbauten mit Tragwerksraster und ovaler Hallenmitte', beschriftung: 'Untergeschoss · Struktur' }],
        },
        {
          zustand: 'Garage',
          bild: { datei: 'kulturgarage-garage.webp', breite: 1440, hoehe: 847, alt: 'Innenperspektive der Parkgarage mit Fahrzeugen auf roten Stahlplattformen', beschriftung: 'Nutzung als Parkgarage' },
          plaene: [{ datei: 'kulturgarage-ug-garage.webp', breite: 2400, hoehe: 1291, alt: 'Untergeschoss als Parkgarage mit Fahrspur und Stellplätzen in der ovalen Halle', beschriftung: 'Untergeschoss · Parkgarage' }],
        },
        {
          zustand: 'Konzerthalle',
          bild: { datei: 'kulturgarage.webp', breite: 1650, hoehe: 971, alt: 'Innenperspektive der Konzerthalle mit Bühne, Flügel und umlaufenden roten Rängen', beschriftung: 'Nutzung als Konzerthalle' },
          plaene: [{ datei: 'kulturgarage-ug-konzert.webp', breite: 2400, hoehe: 1291, alt: 'Untergeschoss als Konzerthalle mit Bühne und Sitzreihen in der ovalen Halle', beschriftung: 'Untergeschoss · Konzerthalle' }],
        },
      ],
      weiterePlaeneOffen: true,
      weiterePlaene: [
        { datei: 'kulturgarage-erdgeschoss.webp', breite: 2400, hoehe: 1328, alt: 'Erdgeschoss des Wohnblocks mit Hof, Rampenzugang und umliegenden Freiflächen', beschriftung: 'Erdgeschoss im Umfeld' },
        { datei: 'kulturgarage-laengsschnitt.webp', breite: 2400, hoehe: 721, alt: 'Längsschnitt durch den Baukörper und die darunterliegenden Rampenebenen', beschriftung: 'Längsschnitt' },
        { datei: 'kulturgarage-querschnitt.webp', breite: 2200, hoehe: 872, alt: 'Querschnitt durch die Bebauung und die unterirdische Halle', beschriftung: 'Querschnitt' },
      ],
      modellfotos: [
        { datei: 'kulturgarage-strukturmodell.webp', breite: 1600, hoehe: 1202, alt: 'Filigranes Tragwerksmodell der langgestreckten Halle auf einer roten Grundplatte', beschriftung: 'Strukturmodell der Halle' },
        { datei: 'kulturgarage-modell.webp', breite: 1440, hoehe: 1081, alt: 'Blick auf die ovale Öffnung im Hof des Gruppenmodells mit umliegenden Wohnfassaden', beschriftung: 'Ausschnitt aus dem Gruppenmodell' },
      ],
    },
  },
  {
    id: 'sendlinger-blocks',
    titel: 'Sendlinger Blocks',
    untertitel: 'Städtebauliche Studie aus Transformative Stadt',
    art: 'Städtebau',
    jahr: '2025',
    ort: 'München-Sendling',
    hochschule: 'Technische Universität München',
    gruppe: 'Entwurfsstudien',
    team: 'mit Robin Rüger',
    text: 'Die Studie verbindet Wohnen und Gewerbe in einer Blockstruktur. Eine Hockeyhalle und eine Kleinmarkthalle sind als Nutzungspaar Teil des städtebaulichen Vorschlags.',
    vertiefung: ['Zwei Blöcke fassen eigene Höfe, die von der gemeinsamen Mitte aus zugänglich sind. Im Erdgeschoss und im Schnitt lässt sich ablesen, wie die Halle in die Blockstruktur eingebunden ist. Das Bildpaar stellt Hockeyhalle und Kleinmarkthalle als Nutzungen gegenüber.'],
    konzept: [
      { titel: 'Zwei Blöcke, eine Mitte', text: 'Der Raum zwischen den Blöcken verbindet die Eingänge und führt in beide Innenhöfe.' },
      { titel: 'Sport und Markt', text: 'Die Halle ergänzt Wohnungen und Gewerbe. Zwei Nutzungsbilder vergleichen das Hockeyfeld mit der offenen Fläche für Marktstände.' },
    ],
    bild: { datei: 'sendlinger-axonometrie.webp', breite: 904, hoehe: 1025, alt: 'Städtebauliche Axonometrie mit zwei Blöcken im Sendlinger Quartier', beschriftung: 'Die beiden Blöcke im Quartier' },
    vorschau: sendlingerNutzungspaar,
    konzeptbilder: [
      { datei: 'sendlinger-lageplan.webp', breite: 1650, hoehe: 1243, alt: 'Lageplan mit beiden Blöcken, ihren Höfen und den angrenzenden Straßen', beschriftung: 'Lageplan in Sendling' },
      { datei: 'sendlinger-blockschema.webp', breite: 1376, hoehe: 806, alt: 'Vier Schemata zu Gebäudetiefen, Hofzugängen, Laubengang und Wohnformen', beschriftung: 'Höfe, Zugänge und Wohnformen' },
    ],
    praesentation: {
      lage: 'Die Studie entstand im Studio Transformative Stadt. Von der Bebauung in Sendling ausgehend untersucht sie, wie Wohnen, Gewerbe und ein öffentlicher Hallenraum in derselben Blockstruktur zusammenfinden.',
      titel: 'Nutzungen im Block',
      kompakt: true,
      paare: [{
        bild: sendlingerNutzungspaar,
        plaene: [
          { datei: 'sendlinger-erdgeschoss.webp', breite: 1700, hoehe: 922, alt: 'Erdgeschoss mit Hockeyfeld und gelb hervorgehobenen Nutzungsflächen', beschriftung: 'Erdgeschoss der beiden Blöcke' },
          { datei: 'sendlinger-schnitt.webp', breite: 1950, hoehe: 377, alt: 'Schnitt durch die Blöcke mit gelb markierter Halle und Wohnungen darüber', beschriftung: 'Schnitt durch beide Blöcke' },
        ],
      }],
      weiterePlaeneOffen: true,
      weiterePlaene: [{ datei: 'sendlinger-regelgeschoss.webp', breite: 1550, hoehe: 769, alt: 'Regelgeschoss mit Wohnungen und Erschließung um die Innenhöfe', beschriftung: 'Regelgeschoss' }],
    },
  },
  {
    id: 'pinakothek',
    titel: 'Pinakothek des 21. Jahrhunderts',
    untertitel: 'P21 im Münchner Kunstareal',
    art: 'Masterentwurf',
    jahr: '2023/24',
    ort: 'München',
    hochschule: 'Technische Universität München',
    gruppe: 'Entwurfsstudien',
    team: 'mit Tom Prante',
    spaltenraster: true,
    konzeptkarussell: true,
    text: 'Der Museumsentwurf setzt sich mit dem Bestand im Münchner Kunstareal auseinander. Der Rückbau ausgewählter Teile öffnet das Grundstück zur Maxvorstadt. Eine große Halle bildet das Zentrum des Entwurfs.',
    vertiefung: ['Der Entwurf lässt sich über zwei Maßstäbe lesen. Im Erdgeschossplan steht das Verhältnis zwischen Museum, Freiraum und Stadtraum im Vordergrund. Im Längsschnitt wird sichtbar, wie die zentrale Halle über mehrere Geschosse die innere Organisation bestimmt.'],
    konzept: [
      { titel: 'Zum Stadtraum öffnen', text: 'Der Entwurf untersucht, welche Teile des Bestands zurückgebaut werden, um das Grundstück zur Maxvorstadt zu öffnen.' },
      { titel: 'Die Halle als Mitte', text: 'Die zentrale Halle gibt dem Museum einen räumlichen Schwerpunkt und macht seine Geschosse im Zusammenhang erfahrbar.' },
    ],
    bild: { datei: 'pinakothek.webp', breite: 2048, hoehe: 1412, alt: 'Blick durch die Stützen einer Halle auf den Museumsentwurf im Kunstareal', beschriftung: 'Blick auf die Pinakothek' },
    konzeptbilder: [
      { datei: 'pinakothek-konzept.webp', breite: 1731, hoehe: 1900, alt: 'Drei Axonometrien zeigen den Bestand, den Rückbau zur Maxvorstadt und den Endzustand des Museums', beschriftung: 'Bestand, Rückbau und Endzustand', einzug: true },
      { datei: 'pinakothek-axonometrie.webp', breite: 2400, hoehe: 1686, alt: 'Der Museumsentwurf in einer Axonometrie mit den umliegenden Gebäuden des Kunstareals', beschriftung: 'Entwurf im Kunstareal' },
      { datei: 'pinakothek-kunstareal-gedreht.webp', breite: 1684, hoehe: 2400, alt: 'Lageplan mit der Pinakothek und den umliegenden Museen im Münchner Kunstareal', beschriftung: 'Kunstareal im Stadtgrundriss' },
    ],
    praesentation: {
      lage: 'Im Münchner Kunstareal steht die Pinakothek inmitten mehrerer Museen und öffentlicher Freiräume. Wie lässt sich der Standort zur Maxvorstadt öffnen und mit dem umliegenden Stadtraum verbinden?',
      paare: [
        {
          bild: { datei: 'pinakothek-ecke.webp', breite: 1440, hoehe: 994, alt: 'Museumsentwurf zwischen Bäumen im öffentlichen Freiraum', beschriftung: 'Ansicht aus dem Stadtraum' },
          plaene: [{ datei: 'pinakothek-eg-stadtraum.webp', breite: 2700, hoehe: 1323, alt: 'Erdgeschoss der Pinakothek mit den Wegen und Freiflächen rund um das Museum', beschriftung: 'Erdgeschoss im Stadtraum', massstab: true }],
        },
        {
          bild: { datei: 'pinakothek-halle.webp', breite: 1440, hoehe: 993, alt: 'Mehrgeschossige Museumshalle mit zentraler Treppenanlage unter einem Glasdach', beschriftung: 'Zentrale Halle' },
          plaene: [
            { datei: 'pinakothek-ostansicht.webp', breite: 2700, hoehe: 597, alt: 'Ostansicht des Museums mit den angrenzenden Gebäuden und Bäumen', beschriftung: 'Ansicht Ost', massstab: true },
            { datei: 'pinakothek-laengsschnitt.webp', breite: 2700, hoehe: 666, alt: 'Längsschnitt durch das Museum mit der hohen Halle in der Mitte', beschriftung: 'Längsschnitt durch die zentrale Halle', massstab: true },
          ],
        },
        {
          bild: { datei: 'pinakothek-innen.webp', breite: 2000, hoehe: 1379, alt: 'Innenperspektive der obersten Museumsebene mit Glasfassade und Blick über die Stadt', beschriftung: 'Innenraum mit Blick zur Stadt' },
          plaene: [{ datei: 'pinakothek-regelgeschoss.webp', breite: 2700, hoehe: 1323, alt: 'Grundriss des Regelgeschosses mit Ausstellungsräumen rund um die zentrale Halle', beschriftung: 'Regelgeschoss', massstab: true }],
        },
      ],
      weiterePlaene: [
        { datei: 'pinakothek-fassadendetail.webp', breite: 2338, hoehe: 1900, alt: 'Detailansicht und Detailschnitt der Fassade bis zum gewölbten Dach', beschriftung: 'Fassade in Ansicht und Detailschnitt', kopfraum: true },
        { datei: 'pinakothek-dachgeschoss.webp', breite: 2700, hoehe: 1323, alt: 'Grundriss des Dachgeschosses mit zentralem Luftraum', beschriftung: 'Dachgeschoss', massstab: true },
      ],
      modellfotos: [
        { datei: 'pinakothek-modell.webp', breite: 1062, hoehe: 1900, alt: 'Fotografie des Fassadenmodells auf einem grauen Untergrund', beschriftung: 'Modellfoto' },
      ],
    },
  },
  {
    id: 'stadl-manufakturen',
    titel: 'Stadl Manufakturen',
    untertitel: 'Wohnen und Arbeiten am Ort',
    art: 'Bachelorentwurf',
    jahr: '2022',
    ort: 'Fridolfing',
    hochschule: 'Technische Universität München',
    gruppe: 'Entwurfsstudien',
    team: 'mit Jannes Scherzer',
    text: 'Auf dem ehemaligen Brauereiareal in Fridolfing verbinden gereihte Parzellen Wohnen und handwerkliches Arbeiten. Die Silostraße führt zu den Werkstätten. Eine Gemeinschaftshalle neben dem alten Bräustadl öffnet das Areal zum Dorf.',
    vertiefung: [
      'Die Werkstatt wird von der Silostraße beliefert und lässt sich im Sommer nach draußen erweitern. Auf der Gartenseite bündelt ein Einbau Küche und Bad. Darüber liegt die Schlafgalerie.',
      'Die Gemeinschaftshalle nimmt Angebote auf, die sich die Bewohnerinnen und Bewohner teilen können. Vorgesehen sind unter anderem ein Waschraum, ein kleiner Dorfladen und Platz für Feste. Der Freiraum steht auch dem Dorf offen.',
    ],
    konzept: [
      { titel: 'Die Silostraße weiter nutzen', text: 'Entlang des früheren Arbeitswegs reihen sich die Werkstätten. Über die Straße werden sie beliefert und können ihr Handwerk im Freien zeigen.' },
      { titel: 'Eine Parzelle mit zwei Seiten', text: 'Die Werkstatt öffnet sich nach Norden zur Silostraße. Auf der Südseite liegen der Wohn- und Essbereich mit Terrasse zum Garten.' },
    ],
    bild: stadlSilostrasse,
    konzeptbilder: [
      { datei: 'stadl-konzept-areal.webp', breite: 1750, hoehe: 899, alt: 'Axonometrie mit farbiger Unterscheidung von Wohnen, Arbeiten und Gemeinschaft', beschriftung: 'Wohnen, Arbeiten und Gemeinschaft im Areal' },
      { datei: 'stadl-konzept-parzelle.webp', breite: 1599, hoehe: 619, alt: 'Schematische Parzelle mit Wohnseite am Garten und Arbeitsseite an der Anlieferung', beschriftung: 'Nutzungsschema einer Parzelle', einzug: true },
      { datei: 'stadl-schwarzplan.webp', breite: 1239, hoehe: 1450, alt: 'Schwarzplan von Fridolfing mit hervorgehobenem Projektareal', beschriftung: 'Schwarzplan Fridolfing' },
    ],
    praesentation: {
      titel: 'Von der Silostraße zur einzelnen Parzelle',
      lage: 'Das ehemalige Brauereiareal liegt in Fridolfing nahe dem Dorfkern. Wie lässt sich dort wieder Platz für lokales Handwerk schaffen und zugleich ein Freiraum gewinnen, den das ganze Dorf nutzen kann?',
      paare: [
        {
          bild: stadlSilostrasse,
          plaene: [{ datei: 'stadl-arealplan.webp', breite: 2549, hoehe: 1279, alt: 'Arealgrundriss mit altem Bräustadl, Gemeinschaftshalle, Garten und gereihten Manufakturen', beschriftung: 'Erdgeschoss des Areals' }],
        },
        {
          bild: { datei: 'stadl-parzelle-innen.webp', breite: 1440, hoehe: 1440, alt: 'Blick aus einer Werkstatt durch das geöffnete Tor und das halbrunde Gitterfenster', beschriftung: 'Innenperspektive einer Manufaktur' },
          plaene: [{ datei: 'stadl-parzelle-plaene.webp', breite: 2149, hoehe: 2010, alt: 'Erdgeschoss, Obergeschoss und Querschnitt einer Parzelle mit Wohnbereich, Galerie und Werkstatt', beschriftung: 'Parzelle im Grundriss und Querschnitt' }],
        },
        {
          bild: { datei: 'stadl-halle-innen.webp', breite: 1440, hoehe: 1440, alt: 'Innenraum der Gemeinschaftshalle mit freier Mitte und sichtbarem Dachtragwerk', beschriftung: 'Innenperspektive der Gemeinschaftshalle' },
          plaene: [{ datei: 'stadl-halle-plaene.webp', breite: 1875, hoehe: 2200, alt: 'Grundriss mit vier Einbauten und Querschnitt durch die Gemeinschaftshalle', beschriftung: 'Gemeinschaftshalle im Grundriss und Querschnitt' }],
        },
      ],
      weiterePlaeneOffen: true,
      weiterePlaene: [
        { datei: 'stadl-arealansicht.webp', breite: 2400, hoehe: 263, alt: 'Ansicht mit Bräustadl, Gemeinschaftshalle und der Reihe der Manufakturen', beschriftung: 'Ansicht zur Silostraße', breit: true },
        { datei: 'stadl-parzelle-isometrie.webp', breite: 1127, hoehe: 1649, alt: 'Explosionsisometrie mit Dach, Galerie, Wänden und Toren der Parzelle', beschriftung: 'Konstruktion der Parzelle' },
        { datei: 'stadl-fassadendetail.webp', breite: 2050, hoehe: 1326, alt: 'Schnitt und farbige Ansicht der Werkstattfassade mit einem Rundbogen', beschriftung: 'Fassade der Manufaktur im Detail' },
        { datei: 'stadl-halle-detailschnitt.webp', breite: 1370, hoehe: 1800, alt: 'Detailschnitt durch die Fassade der Gemeinschaftshalle vom Dachanschluss bis zum Fundament', beschriftung: 'Detailschnitt der Gemeinschaftshalle' },
      ],
      modellfotos: [
        { datei: 'stadl-modell-areal.webp', breite: 1440, hoehe: 1440, alt: 'Übersicht des Arealmodells mit dem Kirchturm von Fridolfing im Vordergrund', beschriftung: 'Arealmodell' },
        { datei: 'stadl-modell-silostrasse.webp', breite: 1720, hoehe: 1290, alt: 'Blick auf Augenhöhe entlang der Baumreihe und der Rundbögen im Modell', beschriftung: 'Silostraße im Modell' },
      ],
    },
  },
  {
    id: 'literaturhochhaus',
    titel: 'Literaturhochhaus',
    untertitel: 'Eine öffentliche Bibliothek über Frankfurt',
    art: 'Entwurf im Bestand',
    jahr: '2021/22',
    ort: 'Frankfurt am Main',
    hochschule: 'Technische Universität München',
    gruppe: 'Entwurfsstudien',
    team: 'mit Jannes Scherzer',
    text: 'In den leerstehenden oberen Geschossen des Frankfurter Schwesternhochhauses entsteht eine öffentliche Bibliothek. Ein Lesesaal und ein Dachgarten ergänzen den Bestand und öffnen den Blick über die Stadt.',
    vertiefung: [
      'Die Bibliotheksgeschosse bieten Platz für Ausleihe, ruhiges Lesen und konzentriertes Arbeiten. Auf der ehemaligen Dachebene liegt ein Lesesaal, der sich auch für Lesungen und Vorträge nutzen lässt.',
      'Über dem Lesesaal bildet der Dachgarten den Abschluss. Die bestehenden Wohngeschosse darunter behalten ihre Nutzung.',
    ],
    konzept: [
      { titel: 'Das Hochhaus weiterbauen', text: 'Der Entwurf nutzt die lange leerstehenden oberen Etagen für die Bibliothek und ergänzt den Turm um Lesesaal und Dachgarten.' },
      { titel: 'Getrennte Wege im selben Haus', text: 'Besucherinnen und Besucher gelangen vom öffentlichen Eingang nach oben. Die Wohngeschosse behalten ihre eigene Erschließung.' },
    ],
    bild: { datei: 'literaturhochhaus.webp', breite: 1233, hoehe: 800, alt: 'Stadtperspektive von Frankfurt mit dem Hochhaus am Main', beschriftung: 'Einordnung in die Frankfurter Skyline' },
    konzeptbilder: [
      { datei: 'literaturhochhaus-konzept.webp', breite: 2200, hoehe: 957, alt: 'Drei Axonometrien zeigen die öffentlichen Nutzungen, die bestehenden Wohngeschosse und die getrennte Erschließung', beschriftung: 'Nutzungen und Erschließung' },
      { datei: 'literaturhochhaus-lageplan.webp', breite: 2100, hoehe: 993, alt: 'Lageplan mit Schwesternhochhaus, Literaturhaus, Hospital und Mainufer', beschriftung: 'Lage am Mainufer' },
    ],
    praesentation: {
      titel: 'Vom Mainufer zum Dachgarten',
      lage: 'Das Schwesternhochhaus steht zwischen dem Hospital zum Heiligen Geist und dem Frankfurter Literaturhaus. Wie können seine obersten Geschosse zu einem öffentlichen Ort für Literatur werden?',
      paare: [
        {
          bild: { datei: 'literaturhochhaus-ufer.webp', breite: 989, hoehe: 1799, alt: 'Schwarz-weiße Entwurfsperspektive vom Mainufer mit der neuen oberen Gebäudekrone', beschriftung: 'Blick vom Mainufer auf das Literaturhochhaus' },
          plaene: [{ datei: 'literaturhochhaus-treppenschnitt.webp', breite: 1543, hoehe: 2410, alt: 'Schnitt durch das Hochhaus mit den getrennten Treppenkernen für Wohnen und öffentliche Bereiche', beschriftung: 'Schnitt durch die Treppenkerne' }],
        },
        {
          bild: { datei: 'literaturhochhaus-dachgarten-perspektive.webp', breite: 1950, hoehe: 1529, alt: 'Blick vom begrünten Dachgarten über Frankfurt mit Sitzgelegenheiten und gerahmter Skyline', beschriftung: 'Blick aus dem Dachgarten' },
          plaene: [{ datei: 'literaturhochhaus-perspektivschnitt.webp', breite: 2399, hoehe: 2097, alt: 'Perspektivschnitt durch den Dachgarten, den Lesesaal und die Bibliothek über den bestehenden Wohngeschossen', beschriftung: 'Perspektivschnitt der oberen Geschosse' }],
        },
      ],
      weiterePlaeneOffen: true,
      weiterePlaene: [
        { datei: 'literaturhochhaus-erdgeschoss.webp', breite: 1700, hoehe: 1180, alt: 'Erdgeschossgrundriss mit den Erschließungskernen und dem öffentlichen Eingang', beschriftung: 'Erdgeschoss und Eingang' },
        { datei: 'literaturhochhaus-regelgeschoss.webp', breite: 1850, hoehe: 1175, alt: 'Grundriss des dritten Obergeschosses mit Wohnungen und zwei Treppenkernen', beschriftung: 'Regelgeschoss Wohnen' },
        { datei: 'literaturhochhaus-bibliothek-final.webp', breite: 1749, hoehe: 1190, alt: 'Grundriss eines Bibliotheksgeschosses mit Regalen, Leseplätzen und runder Treppe', beschriftung: 'Bibliotheksgeschoss' },
        { datei: 'literaturhochhaus-dachgarten.webp', breite: 1749, hoehe: 1190, alt: 'Grundriss des Dachgartens mit Bepflanzung, Sitzplätzen und den beiden Treppenkernen', beschriftung: 'Dachgarten' },
      ],
      modellfotos: [
        { datei: 'literaturhochhaus-modell.webp', breite: 1599, hoehe: 1410, alt: 'Modellfoto der geöffneten oberen Geschosse und des Dachgartens über dem bestehenden Wohnturm', beschriftung: 'Modell der oberen Geschosse' },
      ],
    },
  },
  {
    id: 'werk-01',
    titel: 'Werk 01',
    untertitel: 'Production Gate Graz',
    art: 'Studioentwurf',
    jahr: '2021',
    ort: 'Graz',
    hochschule: 'Technische Universität Graz',
    gruppe: 'Entwurfsstudien',
    team: 'mit Johannes Grymer',
    spaltenraster: true,
    text: 'Der Entwurf kombiniert eine Halle für produzierendes Gewerbe mit einem Turm für kleinteiligere Nutzungen. Gemeinsame Erschließung und geteilte Räume verbinden beide Teile.',
    vertiefung: ['In der Halle sind unter anderem Holz- und Metallwerkstätten vorgesehen. Der Turm ergänzt kleinere Einheiten und gemeinschaftliche Angebote. Der Gebäudeschnitt zeigt den Übergang zwischen beiden. Die Konstruktionszeichnungen erklären das modulare Holztragwerk mit Brettsperrholzdecken und einem Kern aus Stahlbeton.'],
    konzept: [
      { titel: 'Produktion braucht verschiedene Maßstäbe', text: 'Große Werkstätten und kleinere Betriebe stellen unterschiedliche Anforderungen an Fläche, Höhe und Zugang.' },
      { titel: 'Halle und Turm verbinden', text: 'Ein gemeinsamer Kern ordnet die Erschließung und verbindet die beiden Gebäudeteile.' },
    ],
    bild: { datei: 'werk-01-turm.webp', breite: 1670, hoehe: 1346, alt: 'Perspektive von unten auf die Turmspitze mit sichtbarem Fassadenraster', beschriftung: 'Blick auf die Turmspitze' },
    vorschau: { datei: 'werk-01.webp', breite: 1600, hoehe: 1600, alt: 'Außenperspektive des mehrgeschossigen Werkstattgebäudes in Graz' },
    konzeptbilder: [
      { datei: 'werk-01-nutzungen.webp', breite: 1549, hoehe: 954, alt: 'Axonometrie mit industriellem Gewerbe in der Halle, kleinen Betrieben im Turm und gemeinsamer Erschließung', beschriftung: 'Nutzungen in Halle und Turm' },
      { datei: 'werk-01-lageplan.webp', breite: 2000, hoehe: 951, alt: 'Lageplan mit Halle und Turm an der Grazer Straße', beschriftung: 'Lageplan in Graz' },
    ],
    praesentation: {
      titel: 'Halle und Turm',
      paare: [{
        bild: { datei: 'werk-01-strassenblick.webp', breite: 1325, hoehe: 1450, alt: 'Blick von der Straße auf den Turm mit sichtbarem Fassadenraster zwischen Bestandsgebäuden', beschriftung: 'Blick von der Straße' },
        plaene: [{ datei: 'werk-01-erdgeschoss.webp', breite: 2249, hoehe: 996, alt: 'Erdgeschoss mit Werkstattflächen, Anlieferung und Straßenanschluss', beschriftung: 'Erdgeschoss im Umfeld' }],
      }],
      leitplaene: [
        { datei: 'werk-01-schnitt.webp', breite: 2249, hoehe: 1138, alt: 'Gebäudeschnitt durch die niedrige Halle, den Zwischenraum und den Turm', beschriftung: 'Schnitt durch Halle und Turm', kopfraum: true },
      ],
      weiterePlaeneOffen: true,
      weiterePlaene: [
        { datei: 'werk-01-obergeschoss.webp', breite: 1950, hoehe: 605, alt: 'Zweites Obergeschoss mit Werkstatt und verbindendem Übergang zum Turm', beschriftung: 'Zweites Obergeschoss' },
      ],
      abschluss: {
        titel: 'Holztragwerk',
        bilder: [
          { datei: 'werk-01-tragwerk.webp', breite: 642, hoehe: 1700, alt: 'Aufgelöste Isometrie der übereinanderliegenden Geschosse und Holzstützen', beschriftung: 'Geschossweiser Aufbau des Tragwerks' },
          { datei: 'werk-01-holzverbindung.webp', breite: 605, hoehe: 1450, alt: 'Aufgelöster Knoten mit Holzstützen, Träger und Stahlverbinder', beschriftung: 'Anschluss zwischen Stütze und Träger' },
        ],
      },
    },
  },
  {
    id: 'az-all',
    titel: 'A.Z. ALL',
    untertitel: 'Architekturzeichensaal für alle',
    art: 'Ausführungsplanung',
    jahr: '2021',
    ort: 'Graz',
    hochschule: 'Technische Universität Graz',
    gruppe: 'Entwurfsstudien',
    team: 'mit Manuel Breksler und Daniel Gradwohl',
    text: 'Die Arbeit vertieft den Entwurf eines Architekturzeichensaals bis zur Ausführungsplanung. Das Fassadenmodell zeigt, wie die Konstruktion und der Aufbau der Gebäudehülle zusammenkommen.',
    vertiefung: ['Die Arbeit wechselt vom Maßstab des Gebäudes zu dem eines einzelnen Fassadenfelds. Modell, Ansicht und Schnitt zeigen dieselbe Stelle aus unterschiedlichen Blickwinkeln. So lässt sich ablesen, wie Fenster, Bekleidung und die dahinterliegende Konstruktion zueinander liegen.'],
    konzept: [
      { titel: 'Ein Saal zum Arbeiten', text: 'Der Zeichensaal ist als Werkstatt für Studierende gedacht. Zeichnen, Modellbauen und gemeinsames Arbeiten teilen sich den Raum.' },
      { titel: 'Vom Grundriss zum Anschluss', text: 'Die Ausführungsplanung führt vom Grundriss zu den Anschlüssen von Dachrand, Fenster und Sockel.' },
    ],
    bild: { datei: 'az-all.webp', breite: 587, hoehe: 1390, alt: 'Fassadenmodell aus Holz mit sichtbaren Schichten und Fensteröffnung', beschriftung: 'Modell des Fassadenaufbaus' },
    konzeptbilder: [
      { datei: 'az-all-lageplan.webp', breite: 2000, hoehe: 953, alt: 'Lageplan mit markiertem Baufeld und den angrenzenden Grundstücken', beschriftung: 'Grundstück im Lageplan' },
      { datei: 'az-all-erdgeschoss.webp', breite: 2199, hoehe: 2002, alt: 'Ausführungsgrundriss des Erdgeschosses mit Zeichensaal und Nebenräumen', beschriftung: 'Ausführungsgrundriss Erdgeschoss' },
    ],
    praesentation: {
      titel: 'Die Fassade im Modell und im Schnitt',
      kompakt: true,
      paare: [{
        bild: { datei: 'az-all-modell-ausschnitt.webp', breite: 854, hoehe: 1250, alt: 'Ausschnitt des Fassadenmodells mit Holzlamellen und seitlich sichtbaren Bauteilschichten', beschriftung: 'Fensterzone am Fassadenmodell' },
        plaene: [{ datei: 'az-all-fassade.webp', breite: 1336, hoehe: 2032, alt: 'Fassadenansicht und detaillierte Schnitte mit der Lage der Fensteröffnung', beschriftung: 'Fassadenansicht und Schnitte' }],
      }],
      weiterePlaeneOffen: true,
      weiterePlaene: [
        { datei: 'az-all-attika.webp', breite: 1187, hoehe: 1449, alt: 'Detailschnitt durch Dachaufbau und Attika', beschriftung: 'Attika' },
        { datei: 'az-all-fenster.webp', breite: 654, hoehe: 1450, alt: 'Schnitt mit oberem und unterem Fensteranschluss in der Holzfassade', beschriftung: 'Fensteranschlüsse' },
        { datei: 'az-all-sockel.webp', breite: 802, hoehe: 1449, alt: 'Detailschnitt am Übergang von der Fassade zum Sockel und zur Außenfläche', beschriftung: 'Sockelanschluss' },
      ],
    },
  },
  {
    id: 'schraege-sache',
    titel: 'Schräge Sache',
    untertitel: 'Cut up City',
    art: 'Städtebau',
    jahr: '2020',
    ort: 'München-Giesing',
    hochschule: 'Technische Universität München',
    gruppe: 'Entwurfsstudien',
    team: 'mit Karolin Schneider, Anais Brox und Jannes Scherzer',
    text: 'Die Studie setzt an einer städtebaulichen Schnittstelle in Giesing an. Eine diagonale Verbindung verknüpft bestehende Wege mit neuen Höfen und öffentlichen Freiräumen.',
    vertiefung: ['Der Lageplan unterscheidet den öffentlichen Weg, die Innenhöfe und die angrenzenden Freiflächen. Die Grünperspektive zeigt einen Teil dieses Netzes auf Augenhöhe und macht den Übergang von der Bewegung durch das Quartier zum Aufenthalt sichtbar.'],
    konzept: [
      { titel: 'Ein Quartier an der Schnittstelle', text: 'Unterschiedliche Stadtstrukturen treffen in Giesing aufeinander. Die Studie setzt an ihren Übergängen an.' },
      { titel: 'Eine Diagonale als Verbindung', text: 'Der neue Weg bindet Höfe, Grünflächen und öffentliche Plätze an das vorhandene Wegenetz an.' },
    ],
    bild: { datei: 'schraege-sache.webp', breite: 1480, hoehe: 680, alt: 'Entwurfsvisualisierung mit Grünfläche und neuen Wohnbauten', beschriftung: 'Perspektive im öffentlichen Freiraum' },
    konzeptbilder: [
      { datei: 'schraege-sache-schwarzplan.webp', breite: 1549, hoehe: 1495, alt: 'Schwarzplan mit dem hervorgehobenen Entwurfsgebiet in Giesing', beschriftung: 'Das Entwurfsgebiet in Giesing' },
      { datei: 'schraege-sache-diagonale.webp', breite: 1100, hoehe: 777, alt: 'Rote Weglinie zwischen zwei Anschlusspunkten quer über das Entwurfsgebiet', beschriftung: 'Die diagonale Fuß- und Radverbindung' },
    ],
    praesentation: {
      lage: 'Das Gebiet liegt zwischen Gewerbe an der S-Bahn, einer Realschule und bestehenden Wohngebieten. Die Studie untersucht, wie ein durchgehender Fuß- und Radweg diese Teile des Quartiers verbinden kann.',
      titel: 'Park, Quartiersplatz und Höfe',
      kompakt: true,
      paare: [{
        bild: { datei: 'schraege-sache-axo.webp', breite: 776, hoehe: 422, alt: 'Vogelperspektive auf Neubauten, Quartierspark und die angrenzende Bebauung', beschriftung: 'Blick über das Quartier' },
        plaene: [
          { datei: 'schraege-sache-erdgeschoss.webp', breite: 2349, hoehe: 1615, alt: 'Erdgeschoss im Quartier mit Park, öffentlichem Platz, Höfen und diagonaler Passage', beschriftung: 'Lageplan mit Erdgeschossen' },
          { datei: 'schraege-sache-schnitt.webp', breite: 2150, hoehe: 452, alt: 'Schnitt vom bestehenden Wohngebiet über den Park bis zu den Neubauten an der Ständlerstraße', beschriftung: 'Schnitt Nord–Süd' },
        ],
      }],
      modellfotos: [{ datei: 'schraege-sache-modell.webp', breite: 1649, hoehe: 1103, alt: 'Modellfoto mit dunklen Neubauten, hellen Bestandsgebäuden und Baumreihen entlang der Wege', beschriftung: 'Das Quartier im Modell' }],
    },
  },
  {
    id: 'grande-tour',
    titel: 'Grande Tour',
    untertitel: 'Zeichenreise in Umbrien',
    art: 'Zeichenstudie',
    jahr: '2019',
    ort: 'Perugia, Italien',
    hochschule: 'Technische Universität München',
    gruppe: 'Modelle & Zeichnungen',
    text: 'Die Zeichnungen halten Räume, Gebäude und Geländesprünge in der Altstadt von Perugia fest.',
    vertiefung: ['In der Gasse bestimmen Fassaden und Stufen den Blick. Die Arkadenstudie hält die Wiederholung der Bögen und das Verhältnis zum Turm fest. Eine kleine Lageskizze ergänzt die Platzperspektive und zeigt, wie die Wege aufeinander treffen.'],
    konzept: [
      { titel: 'Den Ort beobachten', text: 'Die Altstadt am Hang ist der Gegenstand der Zeichenstudie. Im Fokus stehen die Übergänge zwischen Gebäude und Straße.' },
      { titel: 'Räumliche Beziehungen festhalten', text: 'Die Zeichnungen machen Höhenwechsel, Enge und Öffnungen im Straßenraum sichtbar.' },
    ],
    bild: { datei: 'grande-tour-gasse.webp', breite: 1059, hoehe: 1450, alt: 'Handzeichnung einer schmalen Gasse mit Stufen zwischen historischen Gebäuden', beschriftung: 'Gasse am Hang' },
    vorschau: { datei: 'grande-tour.webp', breite: 959, hoehe: 1301, alt: 'Handzeichnungen von Gebäuden und Straßenräumen in Perugia' },
    plantitel: 'Zeichnungen aus Perugia',
    plaene: [
      { datei: 'grande-tour-arkaden.webp', breite: 1449, hoehe: 1183, alt: 'Zeichnung einer Arkadenreihe mit einem Turm hinter dem Hof', beschriftung: 'Hof mit Arkaden und Turm' },
      { datei: 'grande-tour-platz.webp', breite: 1450, hoehe: 1371, alt: 'Perspektive eines Platzes mit ansteigender Straße und ergänzender Lageskizze', beschriftung: 'Platzperspektive mit Lageskizze' },
    ],
  },
  {
    id: 'faltstern',
    titel: 'Faltstern',
    untertitel: 'Materialstudie mit transparentem Papier',
    art: 'Materialstudie',
    jahr: '2018/19',
    hochschule: 'Technische Universität München',
    gruppe: 'Modelle & Zeichnungen',
    team: 'mit Mudar Alsaid und Raphael Braham',
    text: 'Die Materialstudie untersucht, wie gefaltete und überlagerte Schichten aus transparentem Papier das Licht verändern.',
    vertiefung: ['Aus dem Papierband wird erst eine Schlaufe, dann ein Knoten und schließlich ein flaches Fünfeck. Sechzehn gefaltete Elemente bilden den räumlichen Stern. Wo sich die Teile überlagern, zeichnen sich die Schichten im Licht unterschiedlich deutlich ab.'],
    konzept: [
      { titel: 'Das Papierband falten', text: 'Die Materialfotos zeigen drei Schritte vom gebogenen Streifen bis zum flachen Fünfeck.' },
      { titel: 'Die Elemente zusammenfügen', text: 'Beim Zusammenfügen entsteht eine räumliche Figur mit Öffnungen und überlagerten Papierflächen.' },
    ],
    bild: { datei: 'faltstern.webp', breite: 791, hoehe: 1405, alt: 'Zwei helle Papierfaltsterne vor schwarzem Hintergrund', beschriftung: 'Fotografie der Faltmodelle' },
    konzeptbilder: [
      { datei: 'faltstern-schlaufe.webp', breite: 790, hoehe: 763, alt: 'Gebogener Papierstreifen als offene Schlaufe', beschriftung: 'Schlaufe' },
      { datei: 'faltstern-knoten.webp', breite: 789, hoehe: 766, alt: 'Papierstreifen mit lockerem Knoten und sichtbarer Überlagerung', beschriftung: 'Knoten' },
      { datei: 'faltstern-fuenfeck.webp', breite: 789, hoehe: 763, alt: 'Flach gefalteter Papierknoten in der Form eines Fünfecks', beschriftung: 'Flaches Fünfeck' },
    ],
    galerietitel: 'Faltstern im Licht',
    galerie: [{ datei: 'faltstern-licht.webp', breite: 1100, hoehe: 782, alt: 'Detailaufnahme mit hellen Papierflächen, dunklen Zwischenräumen und Schatten an den Faltkanten', beschriftung: 'Überlagerungen und Faltkanten am Modell' }],
  },
  {
    id: 'berufsprojekt',
    titel: 'Berufsprojekt',
    art: 'Projektvorlage',
    gruppe: 'Realisiert',
    sichtbar: false,
    vorlage: true,
  },
];
