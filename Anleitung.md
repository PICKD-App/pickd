---
tags: [pickd, website, anleitung]
---

# PICKD Website – Anleitung

Gehört zu [[PICKD App]]. Kunden-Seite: `index.html` · Betreiber-Bereich: `betreiber.html`

## Öffnen
- `index.html` per Doppelklick im Browser öffnen (Internet nötig für Karte & Schrift).
- Betreiber-Bereich: oben rechts auf „Betreiber“. Das Demo-Passwort steht in `config.js`.
- Bestand, Verkäufe und Wünsche werden **simuliert** und im Browser gespeichert. Mit „Demo zurücksetzen“ (Betreiber → Sortiment) geht alles auf Anfang.

## Was ändere ich wo?

| Ich will … | Datei | Was genau |
|---|---|---|
| Farben / Schrift ändern | `theme.css` | Farbwerte bei `--farbe-…`, Schrift bei `--schrift` |
| Logo tauschen | `config.js` | Datei neben die anderen Dateien legen, bei `logo:` (für dunkle Kopfzeile) bzw. `logoAufHell:` (Login) den Dateinamen eintragen |
| Name / Slogan ändern | `config.js` | `firmenname`, `slogan` |
| „Fast leer“-Grenze, Fachgröße, Passwort | `config.js` | `fastLeerGrenze`, `kapazitaetProFach`, `demoPasswort` |
| Produkt hinzufügen / Preis / Nährwerte | `data.js` | Block in `PICKD_PRODUKTE` kopieren und anpassen |
| Preis oder Nährwerte eines neuen Produkts nachtragen | `data.js` | bei `preis: null` / `einkauf: null` die Zahl eintragen, bei `naehrwerte: null` die Werte pro 100 g/ml von der Packung (dann `geprueft: true`) |
| Pfand bei einem Getränk | `data.js` | beim Produkt `pfand: 0.25` (Plastikflasche/Dose). Preis bleibt ohne Pfand |
| Finanzplan-Werte ändern (Szenarien, Kosten, Gewichtung) | `finanzen.js` | Zahlen anpassen; der Tab „Finanzen“ rechnet automatisch neu. Zum Ausprobieren gehen die wichtigsten Werte auch direkt im Tab |
| Angebot starten / beenden | Betreiber → Sortiment | In der Spalte „Angebot“ einen günstigeren Preis eintragen; Feld leeren beendet es |
| Foto im Produkt-Detail statt Icon | `data.js` | beim Produkt `bild: 'name.png'` ergänzen (die Karten zeigen den Nährwert) |
| Automat / Standort hinzufügen | `data.js` | Block in `PICKD_AUTOMATEN` kopieren, Koordinaten von openstreetmap.org |
| App-Icon (Homescreen) tauschen | `icons/` | Dateien mit gleichem Namen ersetzen, dann in `index.html`, `betreiber.html` und `manifest.webmanifest` überall `?v=2` → `?v=3` |
| Sortiment eines Automaten | `data.js` | Liste `sortiment: [...]` (oder live im Betreiber-Bereich) |

Nach jeder Änderung die Seite im Browser neu laden.

## Als App auf dem Handy
- `manifest.webmanifest` + `icons/` sorgen dafür, dass PICKD nach „Zum Home-Bildschirm“ mit eigenem Icon und ohne Browser-Leiste startet.
- Pfade im Manifest (`/pickd/`) passen zu GitHub Pages unter `https://pickd-app.github.io/pickd/`.

## Aufbau (für später / echte App)
- `store.js` – Datenspeicher & Simulation. Wenn es echte Automaten gibt, wird **nur diese Datei** gegen eine echte Datenbank/Schnittstelle getauscht.
- `kunde.js` – Kunden-Seite (Karte, Automat, Filter, Suche, Favoriten, nächster Automat per GPS, Produktdetails, Wünsche)
- `betreiber.js` – Betreiber-Bereich (Übersicht, Bestand, Statistik, Sortiment, Preise & Angebote, Finanzen)
- `finanzen.js` – Finanzplan Pilotautomat Schule (Werte und Formeln aus `PICKD_Finanzplan_mit_Umfrage.xlsx`)
- `gemeinsam.js` – gemeinsame Bausteine
- `style.css`, `betreiber.css` – Layout
- `PRODUCT.md` – worum es geht, für wen, Marke und Ton · `DESIGN.md` – Design-Regeln (Farben, Schrift, Bausteine, Barrierefreiheit)

## Offene Punkte
- Logo: Kopfzeile (`pickd-zeichen.png`), Login und App-Icons zeigen jetzt das **offizielle** PICKD-Zeichen, freigestellt aus Lucas Logo. Eine Vektordatei (SVG) von Luca wäre noch schärfer.
- **Sortiment (17.11.):** 38 Produkte laut Team-Liste, jeder Automat 30. Ausnahme: Die HAK (geplanter Pilotautomat) hat seit 31.12. die 13 Produkte aus dem Businessplan. Kinder Bueno und Soletti sind raus. Bei den **21 neuen Produkten fehlen noch Preis und Einkauf** → Kunden sehen „Preis folgt“, sie werden noch nicht „verkauft“. Preise kann man auch im Betreiber-Bereich unter Sortiment eintragen (nur zum Ausprobieren, im Browser gespeichert).
- Nährwerte mit ⚠ sind Richt-/Schätzwerte (`geprueft: false` in `data.js`): an der HAK Trockenfrüchte-Mix (Sorte festlegen), Rice Up und Skyr Heidelbeere; dazu Rice Krispies, Babybel, Milsani-Käse, Cottage Cheese, nöm Skyr Vanille, Spar Joghurt, Emmi Latte, drei Milbona-Produkte und das Sandwich (hängt vom Bäcker ab). Im Web gibt es dazu nur Nutzer-Datenbanken oder widersprüchliche Angaben → **Werte von der Packung abschreiben**. Die Quelle steht bei jedem Produkt in `data.js`. Coca-Cola Zero und Red Bull sind seit 03.11. geprüft.
- „Red Bull Sugarfree Cherry“ aus der Produkttabelle als normales „Red Bull Sugarfree“ eingetragen.
- ✅ Erledigt: Produktsuche, Favoriten (im Produkt-Detail, Filter „Favoriten“) und „Nächster Automat“ per GPS.
  - Der Standort funktioniert nur über `https://` (z.B. GitHub Pages) oder `localhost`, nicht beim Öffnen per Doppelklick.
  - Favoriten werden nur im jeweiligen Browser gespeichert.
- ✅ Erledigt (03.11.): Angebote (Betreiber trägt Angebotspreis ein, Kunden sehen „Angebot“, alten Preis durchgestrichen und den Filter „Angebote“; Demo: MORE Riegel und Skyr Natur) und Pfand-Hinweis bei Getränken.
- Umfrage: ausgewertet (167 Antworten, siehe `PRODUCT.md`), wird in der App bewusst nicht gezeigt. Mockup/Handy-App-Navigation ganz am Schluss.
