# Testbericht – lokale Vorschau

**Stand:** 18. November 2026. Geprüft mit Node.js 24 und dem integrierten Chromium-Browser unter Windows. Die Handy- und Tabletbreiten wurden im Browser simuliert.

| Testfall | Erwartung | Beobachtung |
| --- | --- | --- |
| Startseite, Kapitel und Medien | Die Startseite und alle fünf Unterseiten liefern HTTP 200. Beide Titelbilder und das Stylesheet sind abrufbar. | Automatisierter Test bestanden. Beide Bilder waren in der Browser-Vorschau sichtbar. |
| Kennzahl wechseln | Diagramm, Tabelle, Einheit und Quellenlink entsprechen der ausgewählten Kennzahl. | Wechsel per Eingabetaste von Gesamtwerten zu Pro-Kopf-Werten und per Klick zurück. Die Tabelle zeigte für 2024 zuerst 2.19 und 8.74 Tonnen pro Person und danach 3.18 und 12.40 Milliarden Tonnen für Indien und China. Der automatisierte Test prüfte Daten, Einheit und den Pro-Kopf-Quellenlink. |
| Unbekannte Kennzahl oder Seitenadresse | Eine unbekannte Kennzahl zeigt die Standardansicht. Eine unbekannte Seite liefert HTTP 404. | Automatisierter Test bestanden. |
| Layout auf Handy und Tablet | Beide Bilder laden. Startseite, Kapitelnavigation und Vergleichstabelle passen ohne horizontales Scrollen. | Bei 375 und 768 CSS-Pixeln geprüft. Beide Bilder waren geladen und beide Seiten passten in die verfügbare Breite. Das Emissionskapitel liess sich aus der Startseitennavigation öffnen. |
| Scrollgeschichte | Alle Kapitel folgen auf der Startseite. Klickbare Links führen zu den zitierten Quellen. | Im Browser und per HTTP geprüft. Der CO₂-Wechsel zeigte die Pro-Kopf-Werte auf `/?kennzahl=pro-kopf#vergleich`. |
| Vollbildeinstieg | Die Bildfläche füllt den ersten Viewport. Der Titel erscheint nach dem ersten Scrollen. | Bei 960 × 780 CSS-Pixeln war die Bildfläche 780 Pixel hoch. Die Deckkraft des Titels war beim Einstieg 0 und nach 240 Pixeln Scrollen 1. |
| Bildtiefe und Übergang | Beide Länder bewegen sich seitlich gleich weit. Flaggen gehen schneller in die Tiefe als die Personen. Der Einstieg blendet in Schwarz aus. | Nach 240 Pixeln Scrollen lagen die horizontalen Verschiebungen bei −27.2 und +27.2 Pixeln. Pro Land verschob sich die Flagge vertikal um −85.2 Pixel und skalierte auf 91.1 Prozent. Die Personen lagen bei −34.7 Pixeln und 97.4 Prozent. Nach 600 Pixeln waren Bilder und Titel ausgeblendet. |
| Serifentext nach dem Einstieg | Die Forschungsfrage wird beim Scrollen nacheinander lesbar. | Im Browser stieg die Deckkraft von links nach rechts zeitversetzt. Beim getesteten Zwischenstand lag das erste Wort bei 1 und das letzte bei 0.87. |
| Hochzählende Statistiken | Die BIP-Pro-Kopf-Zahlen zählen beim Eintritt in den sichtbaren Bereich in ganzen US-Dollar hoch. | Der Browser zeigte Zwischenwerte während des Hochzählens. Die Zielwerte für 2025 sind 2’702 US-Dollar für Indien und 13’862 für China. |
| Wirtschaftsgeschichte und Diagramme | Die Scrollfolge führt von der Vorgeschichte über Wechselkurs, Export und Häfen zum BIP pro Kopf und den ökologischen Folgen. | Reihenfolge und vier Wirtschaftsgrafiken im Browser und per HTTP geprüft. Der CO₂-Wechsel lieferte 2.19 und 8.74 Tonnen pro Person für 2024. |
| Karten und Quellen | Die Karten rücken beim Scrollen leicht auseinander und haften auf grossen Ansichten kurz. Das Info-Symbol klappt die Quellen auf und zu. | Den wachsenden Abstand, die kurze Haftung und das Öffnen und Schliessen der Quellen in Chromium geprüft. Bei 375 CSS-Pixeln standen die Karten untereinander und die Seite passte ohne horizontalen Überlauf. |
| Diagrammanimation und Werte | Die Linien werden beim Erscheinen gezeichnet und Balken wachsen vom Nullpunkt. Das Liniendiagramm zeigt Jahr und Wert passend zur Position auf der X-Achse. | Linienanimation und Exportbalken im Anfangs- und Endzustand geprüft. Der Zeigerwechsel zeigte 8.30 für 1998 und 6.61 für 2018. Mit Ende und Pfeil links liessen sich 2025 und 2024 auswählen. |
| Exportwege, Bilder und Weltkarte | Beide Exportwege, Fotokarten und die Karte mit den vier markierten Orten sind sichtbar. | In Chromium auf dem Desktop geprüft. Die Kartenabstände wuchsen beim Scrollen von 23 auf 61 CSS-Pixel. Bei 375 CSS-Pixeln passten beide Exportabläufe und die Bildkarten ohne horizontalen Überlauf. Der HTTP-Test prüft zusätzlich alle neuen Bilddateien und den Kartendateityp. |
| Infos auf Karte und in Exportwegen | Länderflächen, Kartenmarkierungen und Symbolkreise öffnen die jeweilige Erklärung. Die Kartenbeschriftungen erscheinen bei Mauszeiger, Tastaturfokus oder Auswahl in der Handyansicht. | In Chromium erschienen über Indien der Landesname, die zwei Ortsnamen und ihre Linien. Beim Verlassen verschwanden sie wieder. Bei 375 CSS-Pixeln öffnete eine Auswahl direkt auf der Länderfläche oder Stadtmarkierung den zugehörigen Text unter der Karte. Eine erneute Auswahl derselben Markierung blendete ihn aus. Die Exportkreise Containerhafen und IT-Team reagierten auf Klick bzw. Eingabetaste. |
| Wiederholbare Scrollanimation | Verlässt ein animierter Abschnitt den Bildschirm ganz, beginnt seine Animation beim Wiedererscheinen von vorne. | Die Exportlinie war nach dem Wegscrollen wieder bei Breite null und startete beim Zurückscrollen erneut. Der BIP-Zähler für China zeigte zuerst 13’862, ausserhalb der Ansicht 0 und beim erneuten Eintritt wieder einen Zwischenwert. |
| Kleine Bildschirme | Der Einstieg bleibt bildfüllend und die Seite passt in die Breite. | Bei 375 × 812 CSS-Pixeln waren beide Bildkompositionen sichtbar und die Einstiegsfläche war 812 Pixel hoch. Bei 319, 375 und 960 Pixeln Viewportbreite entsprach die Inhaltsbreite der verfügbaren Breite. Die Einstellung für reduzierte Bewegung wurde im Code geprüft. |

Die oben gemessenen Parallax-Zwischenstände stammen aus der Fassung vor der Anpassung des Scrolltempos. In der aktuellen Fassung bewegt ein Mausradimpuls von 763 CSS-Pixeln die Seite um 496 Pixel. Der Scrollweg für das Intro nimmt bei derselben Viewporthöhe von 580 auf 748 Pixel zu.

## Lokal nachvollziehen

- `node server.mjs` startet die Website unter `http://127.0.0.1:4173/`. `PORT` und `HOST` können für die spätere Bereitstellung gesetzt werden.
- `node --test server.test.mjs` führt den HTTP-Test auf einem temporären lokalen Port aus. Die Website braucht keine installierten npm-Pakete.
- `server.mjs` rendert die Seiten. `startseite.mjs` verbindet die Kapitel der Startseite. `wirtschaft.mjs` enthält die Wirtschaftsdaten, Quellen und Diagramme. `site.mjs` rendert den CO₂-Vergleich aus dem Parameter `kennzahl`. `public/bewegung.js` steuert die Scrollanimationen.

## Vor der Abgabe

- Die Texte sind Entwürfe. Das Team verfasst die endgültigen Texte gemäss Beurteilungsraster selbst und ergänzt die vollständigen Urheberangaben für die bereitgestellten Montagen.
- Die endgültige Website veröffentlichen und die öffentliche URL, direkte Kapitel-Links, Ladeverhalten, Bedienung per Touch und Tastatur sowie reduzierte Bewegung dort erneut prüfen. Die kursinternen Vorgaben von Modul 293 mit den Unterrichtsunterlagen abgleichen.
- Den Testbericht mit den Ergebnissen der veröffentlichten Version ergänzen und in die Word- und PDF-Dokumentation übernehmen. Die Gliederung dafür steht im Designleitfaden.
