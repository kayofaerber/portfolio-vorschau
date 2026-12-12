function plan(datei, breite, hoehe, beschriftung, alt) {
  return { datei: `l25-${datei}.webp`, breite, hoehe, beschriftung, alt };
}

function foto(datei, breite, hoehe, beschriftung, alt) {
  return { ...plan(datei, breite, hoehe, beschriftung, alt), foto: true };
}

export const l25Blaetter = [
  {
    id: 'entwurf',
    titel: 'Entwurf',
    text: 'Ein Wohnhaus für die Ligsalzstraße im Münchner Westend. Der Entwurf ergänzt die Häuserzeile und führt von einem öffentlichen Buchladen über den gemeinsamen Hof bis in die Wohnungen.',
    bild: foto('strasse', 1093, 1640, 'Das Wohnhaus an der Ligsalzstraße', 'Straßenperspektive des neuen Wohnhauses zwischen den Nachbargebäuden'),
    abschnitte: [
      {
        id: 'lageplaene', kurz: 'Westend', titel: 'Eine Baulücke im Westend',
        text: [
          'Die Ligsalzstraße liegt in einem dicht bebauten Blockrand. Das Grundstück grenzt im Süden an eine Brandwand. An seiner Nordseite bleibt Platz für die Durchfahrt und den Abstand zum Nachbarhaus.',
          'Der Neubau übernimmt die Fassadenflucht und orientiert sich in seiner Tiefe am südlichen Nachbargebäude. Ein Teil des Grundstücks bleibt unbebaut und wird zum begrünten Hof.',
        ],
        medien: [
          plan('lage-westend', 2028, 1632, 'Lage im Westend', 'Lageplan mit der Ligsalzstraße und den umliegenden Baublöcken'),
          plan('westend-axo', 2250, 1632, 'Der Neubau im Blockrand', 'Axonometrie mit dem Wohnhaus in der Lücke zwischen den Nachbargebäuden'),
        ],
      },
      {
        id: 'konzept', kurz: 'Straßenfassade', titel: 'Die Häuserzeile weiterbauen',
        text: [
          'Die Westfassade greift den Rhythmus der benachbarten Gebäude auf. Ein höheres Erdgeschoss bildet den Sockel. Über ihm gliedern Gesimse die drei Regelgeschosse, und vier Fenster je Etage setzen die Ordnung der Straße fort.',
          'Die Traufe führt die Dachkante der Nachbarhäuser weiter. Das ausgebaute Krüppelwalmdach mit Gauben nimmt eine im Westend verbreitete Dachform auf.',
        ],
        medien: [
          plan('strassenansicht', 2406, 1314, 'Straßenansicht · West', 'Westfassade mit abgesetzter Sockelzone, Gesimsen und Dachgauben zwischen den Nachbarhäusern'),
        ],
      },
      {
        id: 'plaene', kurz: 'Erdgeschoss', titel: 'Buchladen und Hauseingang',
        text: [
          'Der Buchladen aus dem früheren Gebäude bekommt wieder einen Platz an der Straße. Große Fenster öffnen die Gewerbeeinheit zum Gehweg. Lager und Nebenräume liegen weiter innen.',
          'Für die Bewohner führt die nördliche Durchfahrt an der Ladeneinheit vorbei zum Hof. Dort markiert der leicht vorspringende Treppenhauskörper den Hauseingang. Fahrrad- und Müllraum liegen in der Nähe.',
        ],
        medien: [
          foto('innen', 1184, 1440, 'Buchladen an der Ligsalzstraße', 'Bücherregale, ein langer Tisch und eine sichtbare Holzbalkendecke im Buchladen'),
          plan('erdgeschoss', 1600, 2120, 'Erdgeschoss mit Buchladen und Hof', 'Grundriss mit Ladeneinheit zur Straße, seitlicher Durchfahrt und Freiraum im Blockinneren'),
        ],
      },
      {
        id: 'hof', kurz: 'Hof', titel: 'Ein gemeinsamer Raum im Block',
        text: [
          'Der Hof vermittelt zwischen dem Hauseingang und dem privaten Wohnen. Ein Kiesweg führt zur gemeinschaftlichen Terrasse im rückwärtigen Teil des Grundstücks. Der dort angeordnete Gemeinschaftsraum kann für Treffen und Feste genutzt werden.',
          'Die Ostfassade öffnet sich mit Balkonen zum Grün. Der hervortretende Treppenhauskörper fasst die Balkone seitlich und macht den Eingang vom Hof aus erkennbar.',
        ],
        medien: [
          foto('hof', 1080, 1440, 'Hof mit Bäumen und Balkonen', 'Blick durch den begrünten Hof auf Hauseingang und Balkone'),
          plan('hofansicht', 2406, 1290, 'Hofansicht · Ost', 'Hoffassade mit Balkonen, Treppenhaus und angrenzender Bebauung'),
        ],
      },
      {
        id: 'wohnen', kurz: 'Wohnungen', titel: 'Zwei Wohnungen pro Etage',
        text: [
          'Das zentrale Treppenhaus erschließt zwei gespiegelte Wohnungen je Geschoss. Ihre Räume reichen von der Straße im Westen bis zum Hof im Osten. Der Grundriss bekommt so auf beiden Seiten Tageslicht.',
          'Ein Verteilerflur erschließt Schlafzimmer, Arbeits- oder Kinderzimmer und Bad. Die Wohnküche liegt zum Hof und öffnet sich zu einem tiefen Balkon. Die Küchenzeile liegt am Badkern, wodurch die Installationswege kurz bleiben.',
        ],
        medien: [
          foto('wohnung', 1384, 2112, 'Wohnküche mit sichtbarer Holzbalkendecke', 'Wohnung mit Esstisch, Holzdecke und Blick in die angrenzenden Räume'),
          foto('blick-zum-hof', 1026, 1596, 'Blick durch die Wohnung zum Hof', 'Innenperspektive mit sichtbaren Holzbalken und Blick durch die Öffnung ins Hofgrün'),
        ],
      },
      {
        id: 'grundrisse', kurz: 'Grundrisse', titel: 'Regelgeschoss und Dachgeschoss',
        text: [
          'Im Regelgeschoss sind die beiden Wohnungszugänge und die zentralen Nebenräume am Treppenhaus gebündelt. Die Wohnräume öffnen sich zu den beiden Fassaden.',
          'Das Dachgeschoss behält die Erschließung und die Anordnung der beiden Wohnungen bei. Dachschrägen und Gauben verändern die Zuschnitte. Beide Pläne zeigen denselben Ausschnitt, sodass Treppenhaus und Außenwände direkt vergleichbar sind.',
        ],
        medien: [
          plan('grundriss-regel', 1184, 1168, 'Regelgeschoss', 'Zwei durchgesteckte Wohnungen mit gemeinsamem Treppenhaus und hofseitigen Balkonen'),
          plan('grundriss-dach', 1184, 1168, 'Dachgeschoss', 'Zwei Wohnungen im ausgebauten Dachgeschoss, im selben Ausschnitt wie das Regelgeschoss'),
        ],
      },
      {
        id: 'schnitt', kurz: 'Schnitt', titel: 'Das Haus im Schnitt',
        text: [
          'Im Gebäudeschnitt lassen sich Sockel, Wohnungen und Dach als zusammenhängender Aufbau lesen. Das höhere Erdgeschoss bietet Platz für den Buchladen. Darüber wiederholen sich die Wohngeschosse, während der Dachraum unter dem Krüppelwalm seine eigene Geometrie erhält.',
          'Die Nutzungsaxonometrien zeigen, wie der öffentliche Laden, der gemeinsame Erschließungskern, die Gemeinschaftsräume und die privaten Wohnungen verteilt sind.',
        ],
        medien: [
          plan('gebaeudeschnitt', 2400, 1600, 'Gebäudeschnitt', 'Schnitt durch den Buchladen und die darüberliegenden Wohnungen'),
          plan('nutzungen', 1353, 1549, 'Nutzungsverteilung im Haus', 'Axonometrien der Wohnungen, Erschließung, Gemeinschaftsräume und Gewerbeeinheit'),
        ],
      },
      {
        id: 'modellfotos', kurz: 'Modell', titel: 'Straße und Hof im Modell',
        text: [
          'Im Modell lässt sich das Verhältnis zur Nachbarbebauung von beiden Seiten lesen. Zur Straße schließt das Haus die Zeile. Zum Blockinneren zeigen die Balkone und der Hof eine offenere Seite des Entwurfs.',
        ],
        medien: [
          foto('modell-strasse', 1448, 1712, 'Modell von der Straßenseite', 'Modell des Neubaus in der bestehenden Häuserzeile'),
          foto('modell-hof', 1424, 1712, 'Modell von der Hofseite', 'Rückseite des Modells mit Balkonen und Bäumen im Hof'),
        ],
      },
    ],
  },
  {
    id: 'konstruktion',
    titel: 'Konstruktion',
    text: 'Vom Fundament bis zum Fensterdetail. Das Holzskelett trägt, der Brettsperrholzkern steift aus und vorgefertigte Hanfkalk-Elemente schließen das Haus nach außen ab.',
    bild: plan('tragwerk-axo', 1688, 2184, 'Das Holztragwerk im Blockrand', 'Axonometrie des Holzskeletts mit Geschossdecken und Dachtragwerk'),
    abschnitte: [
      {
        id: 'bauabfolge', kurz: 'Bauabfolge', titel: 'Vier Schritte bis zur Gebäudehülle',
        text: ['Die Bauabfolge trennt die Arbeiten am Rohbau von der Montage der Gebäudehülle. Der zuerst errichtete Kern stabilisiert die Konstruktion auch während der Montage des Holztragwerks.'],
        punkte: [
          'Fundament und Untergeschoss aus Beton leiten die Lasten in den Baugrund.',
          'Der Treppenhauskern aus Brettsperrholz stellt die erste aussteifende Struktur her.',
          'Stützen, Träger und Geschossdecken bilden das Holztragwerk um den Kern.',
          'Vorgefertigte Hanfkalk-Elemente werden außen an das Tragwerk angesetzt.',
        ],
        medien: [plan('konstruktion', 1605, 1650, 'Keller, Kern, Tragwerk und Hülle', 'Vier Axonometrien zur konstruktiven Reihenfolge vom Keller bis zur Fassade')],
      },
      {
        id: 'tragwerk', kurz: 'Tragwerk', titel: 'Tragwerk und Aussteifung',
        text: [
          'Die Stützen und Träger bilden das konstruktive Raster des Wohnhauses. Die Geschossdecken spannen zwischen den Trägern. Der Brettsperrholzkern und zusätzliche Diagonalen an den kurzen Gebäudeseiten sichern das räumliche Gefüge.',
          'Der Schnitt zeigt die wiederkehrenden Auflager der Decken, den Übergang in den Betonsockel und den Abschluss des Tragwerks im Dach.',
        ],
        medien: [plan('konstruktionsschnitt', 1784, 1968, 'Schnitt durch das Tragwerk', 'Konstruktionsschnitt mit Untergeschoss, Holzbalkendecken und Dach')],
      },
      {
        id: 'vorfertigung', kurz: 'Vorfertigung', titel: 'Ein Fassadenelement entsteht',
        text: [
          'Eine Blähglasplatte aus Altglas steift den Holzrahmen aus und dient als verlorene Schalung. Die Hanfkalkmischung wird im Liegen eingebracht. Nach dem Trocknen erhält das Element einen aufgerauten Kalkhaftputz als Grundlage für die späteren Putzschichten.',
          'Die Öffnungen für Fenster und Türen sind bereits in den Rahmen angelegt. Das Elementraster folgt der Fassadengliederung und macht die Varianten der Bauteile sichtbar.',
        ],
        medien: [
          plan('fertigteil', 1608, 1408, 'Herstellung des Hanfkalk-Fertigteils', 'Vier Schritte vom Verfüllen des Rahmens bis zum einbaufertigen Fassadenelement'),
          plan('fassadenelemente', 1568, 2176, 'Elemente der Gebäudehülle', 'Übersicht der Wandfelder mit unterschiedlichen Fenster- und Türöffnungen'),
        ],
      },
      {
        id: 'wandaufbau', kurz: 'Außenwand', titel: 'Die Wand von innen nach außen',
        text: ['Lehmputz und Lehmbauplatten bilden die innere Oberfläche. Es folgen die Blähglasplatte und der mit Hanfkalk gefüllte Holzrahmen. Außen übernehmen Kalkhaftputz, Grundputz und Münchner Rauputz den Witterungsschutz.'],
        punkte: [
          'Die Zeichnung setzt für den Wandaufbau eine Gesamtdicke von 40 cm an.',
          'Die vorgefertigte Hülle wird geschossweise montiert und am Holzskelett befestigt.',
        ],
        medien: [plan('wandaufbau', 2099, 1360, 'Materialschichten der Außenwand', 'Schnitt und aufgelöste Axonometrie der Außenwand mit Hanfkalk, Holzrahmen und Putzschichten')],
      },
      {
        id: 'decken', kurz: 'Decken', titel: 'Holzbalken und Lehmdeckensteine',
        text: [
          'Lehmdeckensteine füllen die Felder zwischen den sichtbaren Holzbalken aus und bringen Masse in die Konstruktion. Oberhalb der Steine folgen Ausgleichsschüttung und Holzfaser-Trittschalldämmung.',
          'Der Lehmtrockenestrich nimmt die Fußbodenheizung auf. Die Axonometrie zeigt, wie die tragenden Balken, die Ausfachung und der begehbare Boden übereinanderliegen.',
        ],
        medien: [plan('deckenaufbau', 1408, 1064, 'Aufbau der Holz-Lehm-Decke', 'Axonometrie mit Holzbalken, Lehmdeckensteinen und den Schichten des Bodens')],
      },
      {
        id: 'fenster', kurz: 'Fensterdetails', titel: 'Fenster, Laibung und Geschossanschluss',
        text: [
          'Das Holzfenster wird in die vorbereitete Öffnung des Fassadenelements eingesetzt. Der Detailschnitt zeigt die Lage von Fensterrahmen und Verglasung zur Außenwand sowie den Anschluss an die Geschossdecke.',
          'Sturz, Laibung und Brüstung greifen dieselbe Materiallogik der Hülle auf. Der Fensteranschluss macht sichtbar, wie tief die Öffnung in der Hanfkalkwand liegt.',
        ],
        medien: [plan('fensterdetail', 1488, 2168, 'Fensterdetail mit Ansicht und Schnitten', 'Ansicht und Schnitte durch Rahmen, Sturz, Brüstung und Geschossanschluss')],
      },
      {
        id: 'wetterschutz', kurz: 'Wetterschutz', titel: 'Gesims, Tropfkante und Sockel',
        text: [
          'Die Gurtgesimse gliedern die Fassade und führen Regenwasser von der Wand ab. Geformte Putzprofile, Abtropfbleche und nach außen geneigte Flächen bilden zusammen den konstruktiven Wetterschutz.',
          'Der vertikale Fassadenschnitt bringt diese Anschlüsse in einen Zusammenhang. Er zeigt die Übergänge an Dach, Fenstern und Geschossdecken sowie die Ausbildung der unteren Wandzone.',
        ],
        medien: [plan('fassadenschnitt', 619, 1950, 'Vertikaler Fassadenschnitt', 'Schnitt mit Wandaufbau, Fensteranschlüssen und den Übergängen zwischen den Geschossen')],
      },
    ],
  },
  {
    id: 'materialrecherche',
    titel: 'Materialrecherche',
    text: 'Die Recherche folgt dem Hanf vom Feld bis zum Fassadenbauteil. Exkursionen, Werkstattversuche und ein Prototyp verbinden die Materialeigenschaften mit den Entscheidungen des Entwurfs.',
    bild: foto('nutzhanf', 2382, 1626, 'Nutzhanf, Stängel und Schäben', 'Hanf auf dem Feld, Bestandteile des Stängels und lose Hanfschäben'),
    abschnitte: [
      {
        id: 'anbau', kurz: 'Anbau', titel: 'Der Rohstoff auf dem Feld',
        text: [
          'Die Exkursion im Studio Hemp Lands begann auf einem Hanffeld in Niederbayern. Dort ging es um Anbau, Ernte und die Frage, welche Teile der Pflanze für welche Anwendungen genutzt werden.',
          'Für Hanfkalk sind die Schäben wichtig. Sie stammen aus dem holzigen Teil des Stängels, der bei der Verarbeitung von den Fasern getrennt wird. Erst durch diese Trennung steht der Zuschlag in einer für den Baustoff passenden Form zur Verfügung.',
        ],
        medien: [foto('hanfanbau-exkursion', 1416, 2160, 'Exkursion zum Hanfanbau', 'Fotos vom Besuch eines Hanffelds in Niederbayern')],
      },
      {
        id: 'verarbeitung', kurz: 'Verarbeitung', titel: 'Vom Rohstoff zum Baustoff bei Rottal Hanf',
        text: [
          'Bei Rottal Hanf wurde sichtbar, wie eng der Anbau mit Abnahme und Verarbeitung verbunden ist. Der Besuch zeigte Muster aus Hanffasern und Schäben sowie Anwendungen für Platten und andere Bauteile.',
          'Für die Planung ist die Verfügbarkeit ebenso wichtig wie die Materialeigenschaft. Ernte, Aufbereitung und Abnahme müssen zusammenpassen, damit der Rohstoff in einer verlässlichen Qualität zur Verfügung steht.',
        ],
        medien: [foto('rottal-hanf', 1044, 1596, 'Verarbeitung und Materialmuster bei Rottal Hanf', 'Besichtigung bei Rottal Hanf mit Mustern von Platten und anderen Hanfprodukten')],
      },
      {
        id: 'hanfkalk', kurz: 'Hanfkalk', titel: 'Eine dämmende Füllung für das Holztragwerk',
        text: [
          'Hanfkalk verbindet Schäben mit einem mineralischen Bindemittel. In der Arbeit übernimmt das Material vor allem die Dämmung und den Raumabschluss. Ein eigenes Holztragwerk leitet die Gebäudelasten ab.',
          'Die Materialstärke prägt die Architektur. Tiefe Laibungen und die plastische Fassadenoberfläche machen die Wand als räumliches Bauteil ablesbar.',
        ],
        medien: [foto('hanfkalksteine', 1044, 1596, 'Hanfkalksteine und ihre Oberflächenstruktur', 'Detail einer Wand aus Hanfkalksteinen mit erkennbaren Schäben')],
      },
      {
        id: 'bestand', kurz: 'Bauen im Bestand', titel: 'Nachträgliche Dämmung in Salling',
        text: [
          'In Salling bei Taching am See wurde ein Bauernhaus besichtigt, dessen Natursteinwände mit Hanfkalksteinen von außen nachgedämmt wurden. Die Steine wurden vor die Bestandswand gesetzt und mit kalkgebundenem Mörtel vermauert.',
          'Die Sanierung zeigt, welche Fragen sich an den Übergängen stellen. Die Verbindung zur vorhandenen Bausubstanz und die Ausbildung von Fensteröffnungen verlangten angepasste handwerkliche Details.',
        ],
        medien: [foto('salling', 1044, 1596, 'Bauernhaus in Salling', 'Besichtigung der Sanierung mit Hanfkalksteinen und Details an den Fensteröffnungen')],
      },
      {
        id: 'werkstatt', kurz: 'Werkstatt', titel: 'Hanfkalk im Workshop verarbeiten',
        text: [
          'In der 1:1-Werkstatt wurden mit DuraHemp Hanfkalkmischungen verarbeitet, Schalungen befüllt und vorgefertigte Steine bearbeitet. Die Arbeit am Material machte Konsistenz, Gewicht und Formstabilität unmittelbar erfahrbar.',
          'Die Zeit zwischen Einbringen, Trocknen und Weiterbearbeiten beeinflusst den Bauablauf. Diese Beobachtung floss in die Entscheidung ein, die Wandelemente für L25 vorzufertigen.',
        ],
        medien: [foto('hanfkalk-workshop', 1044, 1596, 'Materialworkshop in der 1:1-Werkstatt', 'Hanfkalk beim Anmischen und Einbringen in Formen während des Workshops')],
      },
      {
        id: 'kalkputz', kurz: 'Kalkputz', titel: 'Kalk und die reparierbare Fassade',
        text: [
          'Der Kalkkreislauf erklärt die Schritte vom Kalkstein über Brennen und Löschen bis zum Abbinden. Für die Fassade ist die Rolle des Putzes als erneuerbare Schutzschicht entscheidend.',
          'Putzprofile und Oberflächenstrukturen bestimmen auch den Wasserablauf. Das Detail des Münchner Rauputzes und die horizontalen Gesimse verbinden diese handwerklichen Beobachtungen mit dem Entwurf der Straßenfassade.',
        ],
        medien: [
          plan('kalk-kreislauf', 1416, 1344, 'Kalkkreislauf', 'Schema vom Kalkstein über Brennen und Löschen bis zum Abbinden'),
          foto('putzoberflaechen', 1400, 2152, 'Profilierte Putzoberfläche', 'Nahaufnahme von Stufen und Kanten in einer profilierten Putzoberfläche'),
        ],
      },
      {
        id: 'musterplatten', kurz: 'Putzproben', titel: 'Drei Putzaufbauten im Vergleich',
        text: ['Gemeinsam mit Teilnehmenden des Meisterkurses der Bauinnung München wurden Musterplatten auf Hanfkalk hergestellt. Beim Auftragen und Strukturieren ließ sich beobachten, wie der unebene Untergrund, die Feuchtigkeit und die Bearbeitungszeit das Ergebnis beeinflussen.'],
        punkte: [
          'Kalkhaftputz und Kalkgrundputz mit Besenstrich.',
          'Kalkhaftputz mit Jute-Armierung und gefilzter Oberfläche.',
          'Eine glatte Lehmputzoberfläche als Variante für innen.',
        ],
        medien: [foto('musterplatten', 1408, 2152, 'Arbeit an den Musterplatten', 'Herstellung von Fassadenmusterplatten in der Werkstatt der Bauinnung')],
      },
      {
        id: 'abschluss', kurz: 'Prototyp', titel: 'Die Fassade im gebauten Ausschnitt',
        text: [
          'Am Fassadenprototyp kommen Holzrahmen, Hanfkalkfüllung und Putz zusammen. Eine offene Kante zeigt die Schichten hinter der fertigen Oberfläche. Der Prototyp macht das Verhältnis von Wandstärke, Oberfläche und Gesims im Maßstab des Bauteils nachvollziehbar.',
          'Aus den Werkstattversuchen ergeben sich konkrete Entwurfsentscheidungen. Die Oberfläche bleibt leicht strukturiert, und die Ausbildung von Sockel, Fensteranschlüssen und Tropfkanten gehört von Anfang an zum Fassadenentwurf.',
        ],
        medien: [
          foto('prototyp-werkstatt', 1408, 2152, 'Herstellung des Fassadenprototyps', 'Werkstattfotos vom Rahmenbau bis zum fertigen Fassadenmuster'),
          foto('prototyp-fassade', 1416, 2152, 'Fassadenprototyp mit sichtbaren Schichten', 'Fertiger Prototyp mit offen sichtbarer Hanfkalkfüllung und profiliertem Putz'),
        ],
      },
    ],
  },
];
