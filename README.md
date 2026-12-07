# Architekturportfolio

Öffne `index.html` im Browser für die Startseite. Die Projektübersicht, Kontaktseite und Detailseiten funktionieren auch direkt aus dem entpackten Ordner. Dafür brauchst du keine Installation.

## Rezept für eine Projektseite

1. **Einstieg.** Wähle eine Ansicht, die die Eigenart des Projekts auf einen Blick zeigt. Ergänze einen kurzen Absatz mit Ort und Aufgabe.
2. **Idee & Konzept.** Formuliere die zentrale Frage und die wichtigste Entwurfsentscheidung. Wähle zwei oder drei Darstellungen, die diese Entscheidung erklären, etwa Piktogramm, Axonometrie und einen Lageplan. Bei ausreichend Platz stehen sie nebeneinander. Auf schmalen Bildschirmen kündigt die Galerie rechts die nächste Darstellung an.
3. **Bilder & Pläne.** Stelle zwei oder drei Visualisierungen den Plänen gegenüber, die denselben Raum oder dieselbe Entwurfsentscheidung erklären. Auf breiten Bildschirmen teilen sich Bild und Plan eine Zeile. Auf dem Handy folgt der Plan direkt auf das Bild. Zusätzliche Grundrisse, Schnitte und Details kommen als kleinere Vorschauen in den aufklappbaren Bereich.
4. **Abschluss.** Wähle ein letztes Bild, das die Arbeit abrundet, etwa ein Modellfoto, ein gebautes Detail oder einen Blick auf die Ausführung.

## Inhalte pflegen

- `werkzeuge/projekte.mjs` enthält die Projektliste, die Auswahl für die Startseite und die Einstellung für den Lebenslauf.
- `assets/bilder/` enthält die Bilder für die Website. Lege neue Webbilder hier ab und gib den Dateinamen mit einem kurzen Alternativtext im jeweiligen Projekt an.
- `styles.css` steuert Layout und Typografie. Instrument Sans liegt als lokale Schriftdatei samt [Lizenz](assets/schrift/OFL.txt) bei.

Jede Projektseite verwendet `bild` als Einstieg. `text` ist der kurze Erklärungstext. In `vertiefung` stehen die Absätze, die beim Aufklappen erscheinen. `konzept` enthält kurze Schritte mit `titel` und `text`. Lege Pläne, Schnitte und Studienzeichnungen unter `plaene` ab und weitere Perspektiven oder Modellfotos unter `galerie`. Die Planbilder lassen sich in voller Webauflösung öffnen.

Bei der Pinakothek enthält `praesentation.lage` die Fragestellung für den Konzeptteil. Setze die Abfolge der Galerie in `konzeptbilder`. In `praesentation.paare` ordnest du jeder Visualisierung die passenden Pläne zu. `weiterePlaene` erscheinen beim Aufklappen. `modellfotos` schließt das Projekt ab.

Die Kulturgarage zeigt eine Alternative für den direkten Vergleich. Mit `umschaltbar: true` und einem `zustand` pro Bild-Plan-Paar werden die Varianten per Umschalter an derselben Stelle angezeigt. `weiterePlaeneOffen: true` zeigt die ergänzenden Pläne dauerhaft an.

Der Eintrag `berufsprojekt` in `werkzeuge/projekte.mjs` ist die Vorlage für den Bereich **Berufspraxis**. Ergänze den Titel, `art`, `jahr` und bei Bedarf `buero`, `ort` oder `team`. `beitrag` beschreibt deine eigenen Aufgaben. Entferne `vorlage: true`, wenn die zusätzlichen Platzhalter für Beitrag und ergänzende Bilder ausgeblendet werden sollen.

Weitere Berufsprojekte kannst du aus diesem Eintrag anlegen. Vergib eine eigene `id`, zum Beispiel `umbau-atelier`, und behalte `gruppe: 'Berufspraxis'` bei. Wenn ein Projekt bereits online war, behalte seine `id` bei, damit bestehende Links weiter funktionieren.

Wenn du einen Lebenslauf ergänzen möchtest, lege die freigegebene PDF-Datei zum Beispiel unter `assets/dateien/lebenslauf.pdf` ab und setze `kontakt.lebenslauf` in `werkzeuge/projekte.mjs` auf diesen relativen Pfad.

Nach Inhaltsänderungen erzeugst du mit Node.js die HTML-Dateien neu. Führe diesen Befehl im Ordner `Website` aus.

```powershell
node werkzeuge/erstellen.mjs
```

## Für GitHub Pages

Der Ordner `Website` enthält die statischen Dateien. Für eine Veröffentlichung übernimmst du dessen Inhalt ins GitHub-Repository. Prüfe bei Teamarbeiten, welche Texte, Bilder und Namensnennungen öffentlich gezeigt werden dürfen. Die Quelldateien im Ordner `Grundlagen Projekte` liegen außerhalb der Website.
