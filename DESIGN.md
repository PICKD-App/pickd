# PICKD – Design-Regeln

Wie PICKD aussieht und warum. Gilt für Kunden-Seite und Betreiber-Bereich.
Produkt, Zielgruppen und Ton stehen in `PRODUCT.md`. **Farben und Schrift nur in `theme.css` ändern**,
die Farben der Zeichnungen in `zeichnungen.js`.

## Haltung
Oben laut, darunter ruhig. Jede Seite beginnt mit einer limettgrünen Fläche und einer großen Überschrift,
danach kommt ein einfacher weißer Aufbau mit viel Platz. Leben bringen die **eigenen Zeichnungen**
(Automat und Snacks), nicht Effekte. Auf den ersten Blick muss klar sein: Was ist drin, was kostet es?

## Farben (`theme.css`)
| Rolle | Token | Wert | Wofür |
|---|---|---|---|
| Tinte | `--tinte` | `#24102e` | Schrift, Rahmen, Regalbretter, Balken in Diagrammen |
| Limette | `--lime` | `#c6f46b` | Kopf jeder Seite, Fuß, gewählter Filter, Angebote |
| Rot | `--rot` | `#ff5436` | der Automat, der wichtigste Knopf, „heute“ im Diagramm |
| Lila | `--lila`, `--lila-hell` | `#cbb5ff`, `#efe8ff` | Wünsche, ruhige Flächen |
| Leise | `--leise` | `#6a5d73` | Zusatzinfos |
| Ampel | `--ok`, `--fast`, `--leer` | grün, orange, leerer Kreis | immer mit Wort daneben |

Auf Limette und Rot steht immer Tinte, nie Weiß. Limette nie als Schrift auf Weiß, nur auf Tinte.

## Schrift
Gabarito, Überschriften 900 und eng gesetzt, Text 500 mit 18 px (Betreiber 17 px), nichts unter 12 px außer
den Zahlen im 14-Tage-Diagramm am Handy. Überschriften sagen kurz, was kommt („Automaten finden“).

## Bausteine
| Baustein | Regel |
|---|---|
| **Automat** (Startseite) | Zeigt Bestand und Preise des gewählten Standorts. Leeres Fach = Spirale und „leer“. Antippen öffnet das Produkt. |
| **Regal** (Automaten-Ansicht) | Eine Reihe pro Kategorie: gezeichneter Snack, dunkle Preisschiene, darunter Name, Menge, Eigenschaften, Ampel. |
| **Preis** | Weiß auf der Schiene, Angebot in Limette mit altem Preis durchgestrichen. Pfand extra, nie im Preis. |
| **Automatenliste** | Name, Adresse, Ampel, dazu Snacks, die dort gerade da sind und zu Suche und Filter passen. |
| **Karten-Pins** | Kleine rote Automaten, im Fenster die Zahl der verfügbaren Produkte. Gedimmt = kein Treffer. |
| **Filter** | Reiner Text, gewählt = Limette hinterlegt. |
| **Produkt-Detail** | Snack auf der Schiene, darunter Nährwerte pro 100 g/ml und pro Packung. Ungeprüfte Werte mit ⚠ und „(Richtwert)“. |
| **Betreiber** | Registerkarten, große Kennzahlen ohne Kästen, Tabellen mit Linien, einfache Balken. |

## Zustände, an die immer gedacht wird
- **Leer / kein Treffer:** kurzer Satz, warum nichts da ist.
- **Karte lädt nicht:** Hinweis statt leerer Fläche, Ersatz-Kartenbilder.
- **Standort:** „wird bestimmt …“, „nicht freigegeben“ mit Erklärung.
- **Tastatur:** sichtbarer roter Rahmen. **Weniger Bewegung:** Einstellung am Gerät wird beachtet.

## Nicht tun
- Keine Kästen mit Icons, keine Emojis, keine Schatten und Verläufe.
- Keine Markenlogos oder Produktfotos nachbauen. Die Packungen sind eigene, vereinfachte Zeichnungen.
- Nicht mehrere laute Farbflächen hintereinander, die große Überschrift gehört nur nach oben.
- Ampel nicht nur über Farbe, ⚠ bei Richtwerten nie entfernen.
