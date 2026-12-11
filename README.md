# Architekturportfolio

Öffne `index.html` im Browser für die Startseite. Die Projektübersicht, Kontaktseite und Detailseiten funktionieren auch direkt aus dem entpackten Ordner. Dafür brauchst du keine Installation.

## Auf dem HP mit Codex weiterarbeiten

1. Klone das Portfolio auf dem HP mit `git clone https://github.com/kayofaerber/portfolio-vorschau.git`. So kannst du deine Änderungen später zwischen beiden Rechnern abgleichen. Für eine einfache Kopie verwende auf GitHub **Code → Download ZIP** und entpacke den Ordner. Auf GitHub liegen die Website-Dateien direkt im Ordner `portfolio-vorschau`.
2. Öffne diesen Ordner in der ChatGPT-Desktop-App und starte darin einen Codex-Chat. Wenn du die separate Datei `Portfolio-Website.zip` verwendest, öffne stattdessen den entpackten Unterordner `Website`. Wähle den Ordner, in dem `index.html` und `werkzeuge` liegen. [Anleitung zur Desktop-App](https://learn.chatgpt.com/docs/app#quickstart)
3. Öffne `index.html` für die lokale Vorschau. Beschreibe im Codex-Chat die gewünschte Änderung und lass danach die Vorschau neu erzeugen. Dafür braucht der Rechner Node.js.

### Ein neues Projekt anlegen

Im Codex-Chat kannst du schreiben:

> Lege „Umbau Atelier“ als Projektentwurf für den Bereich Realisiert an und zeige mir die lokale Vorschau.

Du kannst das Projekt auch selbst im Terminal des Website-Ordners anlegen.

```powershell
node werkzeuge/projekt-anlegen.mjs "Umbau Atelier" Realisiert
```

Für eine Studie setze am Ende `Entwurfsstudien`. Der Befehl erzeugt für dieses Beispiel `werkzeuge/eigene-projekte/umbau-atelier.json`. Neue Projekte erscheinen zuerst in der lokalen Entwurfsübersicht `entwuerfe/_uebersicht.html`. Du kannst die Vorlage auch von Hand kopieren. Lege [projekt-vorlage.json](werkzeuge/projekt-vorlage.json) unter `werkzeuge/eigene-projekte/` mit einem eigenen Dateinamen ab, etwa `umbau-atelier.json`, und baue die Seite neu. Der Dateiname bestimmt die Adresse des Projekts.

### Projekte ein- oder ausblenden

Starte `node werkzeuge/raster-editor.mjs` und öffne im Editor **Projektsichtbarkeit**. Dort siehst du alle lokalen Projekte mit Vorschau und den Schaltflächen **Einblenden** und **Ausblenden**. Die Option gilt für die Startseite, die Projektübersicht und die Adresse der Detailseite. Ausgeblendete Seiten bleiben lokal unter `entwuerfe/` erreichbar.

Für die veröffentlichte Website melde dich auf GitHub an und öffne [Projekte veröffentlichen](https://github.com/kayofaerber/portfolio-vorschau/actions/workflows/portfolio-pages.yml). Wähle **Run workflow**, das Projekt und **einblenden** oder **ausblenden**. Starte den Lauf und warte, bis er abgeschlossen ist. Die [Online-Statusliste](https://github.com/kayofaerber/portfolio-vorschau/blob/main/werkzeuge/projektsichtbarkeit.json) zeigt die gespeicherte Einstellung je Projekt.

`werkzeuge/projektsichtbarkeit.json` hat Vorrang vor dem Wert `sichtbar` in der Projektdatei. Ohne Eintrag gilt die Einstellung im Projekt. Die automatisch erzeugte Website übernimmt nur sichtbare Seiten und die von ihnen verwendeten Dateien.

### Die Website als Ganzes bearbeiten

Bitte Codex um die gewünschte Änderung, zum Beispiel „Mach die Abstände auf der Startseite etwas kleiner und zeige mir die lokale Vorschau.“ Hier findest du die passenden Dateien.

| Was du ändern möchtest | Datei oder Ordner |
| --- | --- |
| Dein neu angelegtes Projekt | `werkzeuge/eigene-projekte/<projektname>.json` |
| Bestehende Projekte, Startseitenauswahl und Lebenslauf | `werkzeuge/projekte.mjs` |
| Schrift und Layout der gesamten Website | `styles.css` |
| Layout der Projektseiten | `projektdetail.css` |
| Aufbau von Startseite, Übersicht, Kontakt und Projektseiten | `werkzeuge/erstellen.mjs` |
| Bilder und Pläne | `assets/bilder/` |

Änderungen in deinem Ordner kannst du zuerst lokal prüfen. Der öffentliche Link übernimmt sie, sobald du die geprüften Änderungen nach GitHub auf `main` überträgst. Bei einem geklonten Ordner hole vor der Arbeit am zweiten Rechner den aktuellen GitHub-Stand ab.

### Raster und Bildausschnitte bearbeiten

Starte im Website-Ordner `node werkzeuge/raster-editor.mjs` und öffne `http://127.0.0.1:4177/` in Edge oder Chrome. Wähle eine Projektseite und klicke auf eine Darstellung. Im Modus **Rahmen** verschiebst du das ganze Feld mit der blauen Lasche in der Mitte oder gibst seine Startspalte ein. Ziehe die Seitenkanten für die Breite und die obere oder untere Kante für die Höhe. **Einrasten** richtet die Kanten an den Rasterspalten und an benachbarten Bildhöhen aus. Über **Reihenfolge** verschiebst du Darstellungen in ihrer Gruppe oder Bild-Plan-Paare als gemeinsame Zeilen. Im Modus **Bild** änderst du die Größe des Motivs im festen Rahmen. **Strg+Z** nimmt die letzte Bearbeitung zurück. **Lokal speichern** schreibt die Einstellungen in `assets/raster-anpassungen.css`.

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

Für einen anderen Abschluss kannst du wie bei L25 `praesentation.abschluss` mit `titel` und `bilder` anlegen. Grande Tour verwendet `plantitel` für die Zeichnungen. Faltstern verwendet `konzeptbilder` für die Faltfolge und `galerietitel` für das Abschlussbild in `galerie`.

Die Kulturgarage zeigt eine Alternative für den direkten Vergleich. Mit `umschaltbar: true` und einem `zustand` pro Bild-Plan-Paar werden die Varianten per Umschalter an derselben Stelle angezeigt. `weiterePlaeneOffen: true` zeigt die ergänzenden Pläne dauerhaft an.

Der Eintrag `berufsprojekt` in `werkzeuge/projekte.mjs` ist eine ausgeblendete Vorlage für den Bereich **Realisiert**. Ergänze den Titel, `art`, `jahr` und bei Bedarf `buero`, `ort` oder `team`. `beitrag` beschreibt deine eigenen Aufgaben. Entferne `vorlage: true`, wenn die zusätzlichen Platzhalter für Beitrag und ergänzende Bilder ausgeblendet werden sollen.

Für neue Einträge aus der JSON-Vorlage gilt der Dateiname als Projekt-ID. Wenn ein Projekt bereits online war, behalte seine ID bei, damit bestehende Links weiter funktionieren.

Wenn du einen Lebenslauf ergänzen möchtest, lege die freigegebene PDF-Datei zum Beispiel unter `assets/dateien/lebenslauf.pdf` ab und setze `kontakt.lebenslauf` in `werkzeuge/projekte.mjs` auf diesen relativen Pfad.

Nach Inhaltsänderungen erzeugst du mit Node.js die HTML-Dateien neu. Führe diesen Befehl im Ordner mit `index.html` aus.

```powershell
node werkzeuge/erstellen.mjs
```

## Für GitHub Pages

GitHub Actions erzeugt und veröffentlicht die sichtbaren Seiten bei Änderungen auf `main`. Die Ordner `entwuerfe/` und `_site/` sind in `.gitignore` eingetragen. Halte die JSON-Dateien und Bilder unfertiger Projekte lokal, da Dateien im öffentlichen GitHub-Repository direkt abrufbar sind. Die Quelldateien im Ordner `Grundlagen Projekte` liegen außerhalb der Website.
