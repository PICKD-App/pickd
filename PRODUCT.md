# PICKD – Produktkontext

Dauerhafte Grundlage für jede Design- und Code-Arbeit an PICKD. Erst lesen, dann gestalten.
Farben, Schrift und Formen stehen technisch in `theme.css`, Einstellungen in `config.js`.
Wie das Design im Detail aussieht (Bausteine, Zustände, Barrierefreiheit): `DESIGN.md`.

## Was PICKD ist
PICKD ist ein Schulprojekt der HAK St. Pölten (Klasse 3IK, Schuljahr 2026/27): eine geplante Firma
(PICKD GmbH) mit Snack- und Getränkeautomaten, die ein **gesundes Sortiment** haben (High Protein,
zuckerfrei, vegan). Das Sortiment ist **je Standort angepasst** (Schule, Gym, Bahnhof, Einkaufszentrum).

**Problem, das PICKD löst (Businessplan):** Viele Snackautomaten haben ein einheitliches, oft ungesundes
Sortiment. PICKD passt das Angebot an Standort und Zielgruppe an. PICKD verdient am Verkauf der Produkte,
stellt die Automaten selbst auf, befüllt und betreut sie. Start mit einem Testautomaten in Niederösterreich,
danach Ausbau in ganz Österreich.

Diese Web-App zeigt, was in welchem Automaten gerade verfügbar ist. Es gibt noch keine echten Automaten:
Bestand, Verkäufe und Wünsche werden simuliert (`store.js`). Die App muss trotzdem wie ein echtes
Produkt wirken, denn sie wird im Schulwettbewerb gezeigt.

## Für wen
| Gruppe | Situation | Was sie braucht |
|---|---|---|
| Schüler:innen und Studierende (HAK, HTL) | Pause, Handy in der Hand, wenig Zeit | Schnell sehen: Was gibt es, ist es noch da, was kostet es |
| Berufstätige (Unternehmen) | Arbeitspause | Laut Businessplan Zielgruppe, in der App gibt es aber noch keinen Unternehmens-Standort |
| Gym-Besucher:innen | vor/nach dem Training | Protein-Produkte und gekühlte Getränke finden |
| Pendler:innen (Bahnhof) | unterwegs, Eile | Nächster Automat, Verfügbarkeit, Route |
| Einkaufszentrum | spontan | Überblick, Preis, Nährwerte |
| Betreiber (Team PICKD) | am Laptop | Bestand, Nachfüllbedarf, Verkaufszahlen, Sortiment und Preise |

## Oberflächen und ihr Modus
| Oberfläche | Datei | Modus | Heißt konkret |
|---|---|---|---|
| Kunden-Seite (Karte, Automat, Produkt-Detail, Wünsche) | `index.html`, `kunde.js` | **Operate** | Mobil zuerst, mit einer Hand bedienbar, in Sekunden erfassbar. Marke zeigt sich in Details, nicht in Effekten. |
| Betreiber-Bereich (Übersicht, Bestand, Statistik, Sortiment, Finanzen) | `betreiber.html`, `betreiber.js` | **Operate** | Am Laptop, Daten schnell scannbar, klare Zahlen, Nachfüllbedarf sofort sichtbar. |
| Eventuell später: Landingpage für den Wettbewerb | – | Persuade | Noch nicht geplant. |

## Marke (aus Lucas Logo-Board, verbindlich)
- **Name:** PICKD, Schriftzug „PICKD.“ mit „D.“ in Lime
- **Slogan:** „pick what fits.“ (klein geschrieben)
- **Zeichen:** „P“ mit Blatt, limegrün mit leichtem Verlauf. Offiziell und überall eingesetzt:
  `pickd-zeichen.png` (durchsichtig, nur auf dunklen Flächen wie der Kopfzeile) und `icons/` (auf dunkelgrünem
  Quadrat, für helle Flächen, Homescreen und Favicon). Das limegrüne Zeichen nie direkt auf Weiß/Off White setzen.
- **Wortmarke:** „PICKD.“ in Weiß (auf dunkel) mit „D.“ in Lime, darunter „pick what fits.“ gesperrt.
- **Farben:** Dark Green `#172B24` (Hauptfarbe), Lime `#C6F46B` (Akzent), Off White `#F8F9F3`
  (Hintergrund), Grey `#6B6B6B` (Sekundär)
- **Schrift:** Manrope, Bold für Titel, Regular für Text
- Lime ist **Akzent**, keine Flächenfarbe für Text: auf Lime steht immer Dark Green.

## Wodurch PICKD sich abhebt (Businessplan, Konkurrenzvergleich)
Konkurrenz: Selecta, Easy Vending, café+co, boxed., DGA Vending. Das sind große, allgemeine Automatenanbieter.
PICKD soll sich davon unterscheiden durch:
- gesundes Sortiment (Protein, zuckerfrei, vegan)
- **eigene App** mit Standorten, Preisen, Nährwerten und Verfügbarkeit
- Sortiment je Standort
- smarte Bestandskontrolle (rechtzeitig nachfüllen)
- faire Preise und Angebote für Schüler, Studierende und Sportler

Für das Design heißt das: PICKD soll **nicht** wie ein klassischer Verkaufsautomaten-Anbieter wirken
(nüchtern, Firmenkunden-Optik), sondern wie eine junge, moderne App. Die App selbst ist ein Verkaufsargument.

## Sprache und Ton
- Deutsch (Österreich), Du-Form, locker und kurz: „Was fehlt dir hier?“, „Will ich auch“
- Klare Wörter statt Fachbegriffe: „Fast leer“, „Ausverkauft“, „Route“
- Keine übertriebenen Gesundheitsversprechen. Labels kommen aus den Nährwerten (EU-Regeln in `config.js`), nicht aus Werbetexten.

## Produktwahrheiten, die das Design nicht verfälschen darf
- **Nährwerte:** pro 100 g/ml und pro Packung. Werte mit `geprueft: false` sind Richtwerte und werden mit ⚠ gekennzeichnet. Diese Kennzeichnung bleibt sichtbar.
- **Labels** „High Protein“ und „Zuckerfrei“ werden berechnet, „Vegan“ und „Gekühlt“ kommen aus `data.js`.
- **Verfügbarkeit** als Ampel: Verfügbar / Fast leer (weniger als 5 Stück) / Ausverkauft. Farbe nie allein, immer mit Text.
- **Demo-Hinweis** im Fuß bleibt, solange die Daten simuliert sind.
- **Preise** kommen aus der Produkttabelle (Luis Till) und sind **ohne Pfand**. Bei Getränken in Flasche oder Dose
  steht „+ 0,25 € Pfand“ klein unter dem Preis (`pfand` in `data.js`).
- **Angebote** zeigen den alten Preis durchgestrichen und das Label „Angebot“ (Lime). Ein Angebot ist immer günstiger als der normale Preis.

## Technische Grenzen
- Reines HTML/CSS/JS, **kein Build-Schritt**, keine Frameworks. Karte: Leaflet + OpenStreetMap.
- Veröffentlicht über **GitHub Pages** unter `https://pickd-app.github.io/pickd/` (Repo `PICKD-App/pickd`, Branch `main`). Alle Pfade relativ, `start_url` und `scope` im Manifest sind `/pickd/`.
- Dateien liegen flach in einem Ordner, einzige Ausnahme ist `icons/` (GitHub-Web-Upload hat früher Ordner verloren).
- Als App zum Homescreen hinzufügbar (`manifest.webmanifest`, kein Service Worker). Icon-Pfade haben `?v=2`; beim Tausch hochzählen.
- `store.js` ist die einzige Datenschicht und soll später gegen echte Automaten-Daten getauscht werden. Eine echte Handy-App ist später möglich, deshalb Logik und Darstellung getrennt halten.
- Plattform: **Web** (mobil zuerst, funktioniert auch am Desktop).

## Funktionsumfang
Sortiment (Stand 17.11.2026, Team-Liste aus dem Teams-Chat): **38 Produkte, 30 pro Automat**, je nach Standort ausgewählt.
Ausnahme seit 31.12.2026: Die HAK ist der geplante Pilotautomat und zeigt nur die **13 Produkte aus dem Businessplan**. Die anderen vier Standorte sind Beispiele
(Schulen ohne Energydrinks, Sandwich und Kaffee). Kinder Bueno und Soletti sind raus. Bei 21 neuen Produkten fehlen noch
Preis, Einkauf und Nährwerte: Die App zeigt dann „Preis folgt“ / „Nährwerte folgen“ statt erfundener Zahlen.

Fertig: Angebote, Pfand-Hinweis, Karte mit allen Automaten, Automaten-Ansicht, Produkt-Detail mit Nährwerten, Filter (High Protein,
Zuckerfrei, Vegan, Gekühlt), Produktwünsche mit Likes, Produktsuche, Favoriten, nächster Automat per GPS,
Betreiber-Login (Demo-Passwort), Übersicht, Bestand/Nachfüll-Liste, Statistik, Sortiment & Preise,
Umfrage-Ergebnisse (Tab „Umfrage“, Label „Umfrage-Favorit“ an der HAK).

Ganz am Schluss: Mockup und eventuell Handy-App.

## Umfrage-Ergebnisse (Tobias Mitterbauer)
Anonyme Online-Umfrage an der HAK/HAS St. Pölten, 1.–18.12.2026, **167 Antworten** (151 Schüler:innen, 16 Lehrkräfte und Personal).
Teilnahme war freiwillig und nur an einer Schule, die Werte gelten also nicht für Gym, Bahnhof oder Einkaufszentrum.

| Thema | Ergebnis | Was das für die App heißt |
|---|---|---|
| App nutzen | 38 % ja, 43 % vielleicht, 19 % nein | Die App ist ein Zusatz. Sie muss sofort nützlich sein, der Automat funktioniert auch ohne sie. |
| Gesunde Snacks wichtig oder sehr wichtig | zwei Drittel (Ø 3,8 von 5) | Nährwerte und Labels gut sichtbar lassen |
| Beliebteste Produkte | Proteinriegel 56 %, Reiswaffeln/Salzgebäck 51 %, Sandwiches 50 %, zuckerfreie Getränke 47 % | Filter „High Protein“ und „Zuckerfrei“ vorne |
| Preis | am häufigsten 1,50–2,00 € (Snack 50 %, Getränk 65 %) | Preis immer direkt auf der Produkt-Karte |
| Bezahlen | 79 % bargeldlos (53 % Handy, 26 % Karte) | – |
| Kaufhäufigkeit | 52 % mindestens zweimal pro Woche, 4 % nie | Grundlage für die Verkaufszahlen im Finanzplan |

## Automaten (Fabian Pendl)
Verglichen: boxed. Snackautomat basic (ab 4.740 €), TecMaschin VA-6K (3.731 €), Zitzmann AZ500 (6.499 €).
Nur der AZ500 bietet laut Anbieter Live-Bestandsüberwachung und digitale Fernüberwachung. Davon hängt ab,
ob `store.js` später echte Bestandsdaten bekommen kann.

## Finanzplan Pilotautomat Schule (Stand 31.12.2026)
Quelle: Businessplan und `PICKD_Finanzplan_mit_Umfrage.xlsx` (beide intern, nicht im Repo), im Betreiber-Bereich als Tab „Finanzen“
eingebaut (Werte in `finanzen.js`, gleiche Formeln wie die Excel-Datei). Ein Zitzmann AZ500 an einer Schule, 180 Schultage, alle Beträge netto.
- Ø Verkauf 1,72 €, Ø Einkauf 0,85 €, **Ø Gewinn je Verkauf 0,86 €**, nach 10 % Umsatzbeteiligung der Schule 0,69 € (13 Produkte, nach Umfrage gewichtet)
- Szenarien 27 / 41 / 55 Verkäufe pro Schultag → Ergebnis Jahr 1: −2.443 € / −702 € / +1.038 €
- **Break-even: rund 40 Verkäufe pro Schultag** (laufend, inkl. Abschreibung), das realistische Szenario liegt knapp darüber
- Startkapital nötig (realistisch): mindestens 8.189 €, geplant sind 9.000 €. Offen: Herkunft des Startkapitals, Umsatzbeteiligung verhandeln, Kartenleser

Für das Design heißt das: Zahlen ehrlich zeigen, auch wenn sie negativ sind. Minus in Rot, Fazit in einem Satz.

## Team
Design & Marketing: Luca Schmalek. App: Luis Till hilft Luca. Weitere Aufgaben (Markt, Technik, Umfrage,
Finanzen) liegen bei Tobias Peham, Fabian Pendl, Tobias Mitterbauer und Dominik Sparer.

## Offene Fragen
- Gibt es Apps oder Stile, an denen sich PICKD **visuell** orientieren soll? (Abgrenzung zur Konkurrenz steht oben.)
- Eine Vektordatei (SVG) des Logos von Luca wäre noch schärfer als das freigestellte PNG.
- 6 Produkte haben nur Richtwerte bei den Nährwerten (⚠) → von der Packung abschreiben.
