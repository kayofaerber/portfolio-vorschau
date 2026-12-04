# Portfolio-Vorschau

Das Portfolio zeigt einen ersten Entwurf für Architektur und digitale Planung. Es besteht aus HTML, CSS und Bildern und lässt sich direkt im Browser öffnen.

[Veröffentlichte Vorschau öffnen](https://kayofaerber.github.io/portfolio-vorschau/)

## Auf einem anderen Rechner weiterarbeiten

Mit Git kannst du den aktuellen Stand herunterladen und später wieder veröffentlichen. Führe diesen Befehl im Terminal in deinem gewünschten Projektordner aus.

```powershell
git clone https://github.com/kayofaerber/portfolio-vorschau.git
```

Öffne anschließend den Ordner `portfolio-vorschau` als Projekt in deinem Editor oder in Codex. Für die lokale Vorschau öffnest du `index.html` im Browser und lädst die Seite nach Änderungen neu. Für die Vorschau brauchst du keine weiteren Programme oder Pakete.

Wenn du den Entwurf zunächst nur ansehen oder lokal bearbeiten willst, kannst du auch [die ZIP-Datei herunterladen](https://github.com/kayofaerber/portfolio-vorschau/archive/refs/heads/main.zip) und entpacken. Eine ZIP-Kopie ist unabhängig vom Repository. Für regelmäßige Änderungen an der veröffentlichten Website nutze den Git-Klon.

## Eigene Inhalte einsetzen

| Datei oder Abschnitt | Inhalt |
| --- | --- |
| `index.html` | Name und Einstieg, Projekte mit aufklappbaren Details, Profil und Kontakt. |
| `styles.css` | Farben, Schrift, Abstände und Layout für Desktop und Smartphone. |
| `bilder/` | Projektbilder. Passe in `index.html` die Dateipfade und Bildbeschreibungen an deine Bilder an. |

- Ersetze die gekennzeichneten Beispielprojekte durch deine eigenen Projekttitel, Bilder und eine kurze Beschreibung deines Beitrags.
- Ergänze deinen Namen und ersetze den Beispieltext im Abschnitt `Profil`.
- Trage deine öffentliche Kontaktadresse in den `mailto:`-Link im Abschnitt `Kontakt` ein. Entferne danach den Platzhalterhinweis mit `id="email-note"` und den zugehörigen Verweis `aria-describedby="email-note"` am Link.

## Änderungen veröffentlichen

Die Testseite wird per GitHub Pages aus dem Stammverzeichnis des Branches `main` veröffentlicht. Prüfe deine Änderungen zuerst lokal. Wenn du sie online stellen möchtest, committe sie und pushe sie auf `main`. Verwende `git pull --ff-only` vor Beginn einer neuen Bearbeitungsrunde, um zwischen Rechnern den aktuellen Stand abzurufen.

Den Status der Veröffentlichung findest du im Repository unter [Actions](https://github.com/kayofaerber/portfolio-vorschau/actions). Nach einem erfolgreichen Lauf kannst du die neue Version unter demselben Vorschau-Link öffnen.
