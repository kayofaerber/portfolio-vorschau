# Architekturportfolio

Öffne `index.html` im Browser für die Startseite. Die Projektübersicht, Kontaktseite und Detailseiten funktionieren auch direkt aus dem entpackten Ordner. Dafür brauchst du keine Installation.

## Inhalte pflegen

- `werkzeuge/projekte.mjs` enthält die Projektliste, die Auswahl für die Startseite und die Einstellung für den Lebenslauf.
- `assets/bilder/` enthält die Bilder für die Website. Lege neue Webbilder hier ab und gib den Dateinamen mit einem kurzen Alternativtext im jeweiligen Projekt an.
- `styles.css` steuert Layout und Typografie. Instrument Sans liegt als lokale Schriftdatei samt [Lizenz](assets/schrift/OFL.txt) bei.

Der Eintrag `berufsprojekt` in `werkzeuge/projekte.mjs` ist die Vorlage für den Bereich **Berufspraxis**. Ergänze den Projekttitel, `art`, `jahr` und bei Bedarf `buero`, `ort` oder `team`. Verwende `bild` für das Titelbild, `galerie` für weitere Bilder und Pläne, `text` für die Projektbeschreibung und `beitrag` für deine Aufgaben. Entferne `vorlage: true`, sobald du die restlichen Platzhalter ausblenden möchtest.

Weitere Berufsprojekte kannst du aus diesem Eintrag anlegen. Vergib eine eigene `id`, zum Beispiel `umbau-atelier`, und behalte `gruppe: 'Berufspraxis'` bei. Wenn ein Projekt bereits online war, behalte seine `id` bei, damit bestehende Links weiter funktionieren.

Wenn du einen Lebenslauf ergänzen möchtest, lege die freigegebene PDF-Datei zum Beispiel unter `assets/dateien/lebenslauf.pdf` ab und setze `kontakt.lebenslauf` in `werkzeuge/projekte.mjs` auf diesen relativen Pfad.

Nach Inhaltsänderungen erzeugst du mit Node.js die HTML-Dateien neu. Führe diesen Befehl im Ordner `Website` aus.

```powershell
node werkzeuge/erstellen.mjs
```

## Für GitHub Pages

Der Ordner `Website` enthält die statischen Dateien. Für eine Veröffentlichung übernimmst du dessen Inhalt ins GitHub-Repository. Prüfe bei Teamarbeiten, welche Texte, Bilder und Namensnennungen öffentlich gezeigt werden dürfen. Die Quelldateien im Ordner `Grundlagen Projekte` liegen außerhalb der Website.
