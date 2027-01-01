/* =========================================================
   PICKD – Daten: Produkte und Automaten
   Produkte: aus der Produkttabelle (Luis Till), Nährwerte von
   Hersteller-/Händlerseiten. Bei "geprueft: false" ist der Wert
   ein Richt- oder Schätzwert und sollte noch kontrolliert werden.

   Nährwerte immer pro 100 g bzw. 100 ml angeben.
   Getränke in Plastikflasche oder Dose: "pfand: 0.25" eintragen
   (Einwegpfand Österreich). Der Preis bleibt OHNE Pfand, wie in der
   Produkttabelle. Getränkekartons (z.B. Vita Coco, Tetra Pak) haben keinen Pfand.
   Labels "High Protein" und "Zuckerfrei" werden automatisch
   berechnet (siehe config.js), "vegan" wird hier eingetragen.

   Noch unbekannte Werte: preis/einkauf: null = "Preis folgt",
   naehrwerte: null = "Nährwerte folgen". Solange Nährwerte fehlen, gilt
   "High Protein" nur mit highProteinLautHersteller: true (steht so auf der
   Packung bzw. im Produktnamen).
   ========================================================= */

window.PICKD_PRODUKTE = [
  {
    id: 'rawbite', name: 'Rawbite Riegel Cacao', kategorie: 'Riegel', emoji: '🍫',
    portion: 50, einheit: 'g', preis: 2.30, einkauf: 1.20, ust: 0.10,
    lieferant: 'Rawbite / Metro', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 443, fett: 24, kohlenhydrate: 41, zucker: 38, eiweiss: 11, salz: 0.01 },
    quelle: 'REWE-Produktseite (Herstellerangabe Rawbite)', geprueft: true
  },
  {
    id: 'more-bar', name: 'MORE Protein Riegel', kategorie: 'Riegel', emoji: '💪',
    portion: 50, einheit: 'g', preis: 2.20, einkauf: 1.15, ust: 0.10,
    lieferant: 'More Nutrition / Metro', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 356, fett: 13, kohlenhydrate: 35, zucker: 4, eiweiss: 37, salz: 0.5 },
    quelle: 'dm.de (Sorte Milky Candy Cream)', geprueft: true
  },
  {
    id: 'esn-bar', name: 'ESN Designer Bar', kategorie: 'Riegel', emoji: '🏋️',
    portion: 45, einheit: 'g', preis: 2.50, einkauf: 1.40, ust: 0.10,
    lieferant: 'ESN (B2B-Anfrage)', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 389, fett: 19.1, kohlenhydrate: 29.8, zucker: 3.3, eiweiss: 31.6, salz: 0.22 },
    quelle: 'DocMorris/medpex (Herstellerangabe ESN)', geprueft: true
  },
  {
    id: 'nussmix', name: 'Seeberger Nuss-Mix', kategorie: 'Snack', emoji: '🥜',
    portion: 40, einheit: 'g', preis: 1.90, einkauf: 0.85, ust: 0.10,
    lieferant: 'Metro / Transgourmet', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 637, fett: 54, kohlenhydrate: 11, zucker: 4.8, eiweiss: 24, salz: 0.82 },
    quelle: 'REWE (Seeberger Edel-Nuss-Mix geröstet & gesalzen)', geprueft: true
  },
  {
    id: 'fruechtemix', name: 'Seeberger Trockenfrüchte-Mix', kategorie: 'Snack', emoji: '🍇',
    portion: 50, einheit: 'g', preis: 1.90, einkauf: 0.90, ust: 0.10,
    lieferant: 'Metro / Transgourmet', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 269, fett: 0.7, kohlenhydrate: 58, zucker: 44, eiweiss: 2.4, salz: 0.04 },
    quelle: 'Seeberger Früchte-Mix 200 g laut fddb/buffcoach – 50-g-Sorte noch festlegen', geprueft: false
  },
  {
    id: 'riceup', name: 'Rice Up Reiswaffeln Schoko', kategorie: 'Snack', emoji: '🍘',
    portion: 60, einheit: 'g', preis: 1.60, einkauf: 0.70, ust: 0.10,
    lieferant: 'Metro / Transgourmet', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 478, fett: 22, kohlenhydrate: 58, zucker: 20, eiweiss: 7.8, salz: 0.25 },
    quelle: 'RiceUP! Zartbitter 90 g laut Hersteller – 60-g-Packung noch prüfen', geprueft: false
  },
  {
    id: 'skyr-natur', name: 'Ehrmann Skyr Natur', kategorie: 'Gekühlt', emoji: '🥣',
    portion: 250, einheit: 'g', preis: 2.00, einkauf: 0.95, ust: 0.10,
    lieferant: 'Metro / Transgourmet', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 51, fett: 0.1, kohlenhydrate: 3.6, zucker: 3.6, eiweiss: 9, salz: 0.1 },
    quelle: 'REWE (Ehrmann High Protein Skyr Natural)', geprueft: true
  },
  {
    id: 'voeslauer-still', name: 'Vöslauer still', kategorie: 'Getränk', emoji: '💧',
    portion: 500, einheit: 'ml', preis: 1.50, einkauf: 0.42, ust: 0.20, pfand: 0.25,
    lieferant: 'Getränkegroßhandel', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 0, fett: 0, kohlenhydrate: 0, zucker: 0, eiweiss: 0, salz: 0 },
    quelle: 'Mineralwasser (keine Nährwerte)', geprueft: true
  },
  {
    id: 'voeslauer-prickelnd', name: 'Vöslauer prickelnd', kategorie: 'Getränk', emoji: '🫧',
    portion: 500, einheit: 'ml', preis: 1.50, einkauf: 0.42, ust: 0.20, pfand: 0.25,
    lieferant: 'Getränkegroßhandel', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 0, fett: 0, kohlenhydrate: 0, zucker: 0, eiweiss: 0, salz: 0 },
    quelle: 'Mineralwasser (keine Nährwerte)', geprueft: true
  },
  {
    id: 'roemerquelle', name: 'Römerquelle Emotion zuckerfrei', kategorie: 'Getränk', emoji: '🍋',
    portion: 500, einheit: 'ml', preis: 1.90, einkauf: 0.60, ust: 0.20, pfand: 0.25,
    lieferant: 'Getränkegroßhandel', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 1, fett: 0, kohlenhydrate: 0, zucker: 0, eiweiss: 0, salz: 0 },
    quelle: 'eurogast Datenblatt (Sorte Zitrone-Limette)', geprueft: true
  },
  {
    id: 'coke-zero', name: 'Coca-Cola Zero Dose', kategorie: 'Getränk', emoji: '🥤',
    portion: 330, einheit: 'ml', preis: 1.90, einkauf: 0.62, ust: 0.20, pfand: 0.25,
    lieferant: 'Getränkegroßhandel / Metro', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 0.2, fett: 0, kohlenhydrate: 0, zucker: 0, eiweiss: 0, salz: 0.02 },
    quelle: 'Eurogast-Datenblatt & REWE (Herstellerangabe Coca-Cola)', geprueft: true
  },
  {
    id: 'redbull-sf', name: 'Red Bull Sugarfree', kategorie: 'Getränk', emoji: '⚡',
    portion: 250, einheit: 'ml', preis: 2.20, einkauf: 1.00, ust: 0.20, pfand: 0.25,
    lieferant: 'Getränkegroßhandel / Metro', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 3, fett: 0, kohlenhydrate: 0, zucker: 0, eiweiss: 0, salz: 0.1 },
    quelle: 'dm.at (Herstellerangabe Red Bull Sugarfree 250 ml)', geprueft: true
  },
  {
    id: 'vitacoco', name: 'Vita Coco Kokoswasser', kategorie: 'Getränk', emoji: '🥥',
    portion: 330, einheit: 'ml', preis: 2.40, einkauf: 1.25, ust: 0.20,
    lieferant: 'Metro / Transgourmet', vegan: true, gekuehlt: false,
    naehrwerte: { kcal: 18, fett: 0, kohlenhydrate: 5, zucker: 5, eiweiss: 0, salz: 0.04 },
    quelle: 'REWE (Vita Coco Kokoswasser)', geprueft: true
  },
  {
    id: 'monster-ultra', name: 'Monster Ultra White', kategorie: 'Getränk', emoji: '🔋',
    portion: 500, einheit: 'ml', preis: 2.20, einkauf: 1.00, ust: 0.20, pfand: 0.25,
    lieferant: 'Getränkegroßhandel / Metro', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 2, fett: 0, kohlenhydrate: 0.9, zucker: 0, eiweiss: 0, salz: 0.2 },
    quelle: 'REWE (Monster Energy Ultra White)', geprueft: true
  },
  {
    id: 'risbellis', name: 'Risbellis Honig', kategorie: 'Snack', emoji: '🍯',
    portion: 40, einheit: 'g', preis: 1.50, einkauf: 0.60, ust: 0.10,
    lieferant: 'Metro / Transgourmet', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 405, fett: 1.5, kohlenhydrate: 89, zucker: 17, eiweiss: 7.5, salz: 0.01 },
    quelle: 'reis-fit.de (Herstellerangabe)', geprueft: true
  },
  {
    id: 'skyr-heidelbeere', name: 'Ehrmann Skyr Heidelbeere', kategorie: 'Gekühlt', emoji: '🫐',
    portion: 400, einheit: 'g', preis: 2.30, einkauf: 1.20, ust: 0.10,
    lieferant: 'Metro / Transgourmet', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 78, fett: 0.2, kohlenhydrate: 11, zucker: 10, eiweiss: 8, salz: 0.1 },
    quelle: 'fddb (Ehrmann Skyr Heidelbeere 400) – Variante High Protein hat nur 3 g Zucker, Packung prüfen', geprueft: false
  },
  {
    id: 'sandwich-lachs', name: 'Sandwich Lachs, Salat, Ei', kategorie: 'Gekühlt', emoji: '🥪',
    portion: 180, einheit: 'g', preis: 3.50, einkauf: 1.90, ust: 0.10,
    lieferant: 'Frischeanbieter / Bäckerei', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 220, fett: 10, kohlenhydrate: 22, zucker: 3, eiweiss: 11, salz: 1.2 },
    quelle: 'Schätzwert – hängt vom Bäcker ab', geprueft: false
  },

  /* ---------- Neu laut Team-Liste (17.11.2026): Preis, Einkauf und Nährwerte folgen ---------- */
  {
    id: 'risbellis-apfel', name: 'Risbellis Apfel', kategorie: 'Snack', emoji: '🍏',
    portion: 40, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 400, fett: 1.4, kohlenhydrate: 91, zucker: 26, eiweiss: 6.4, salz: 0.01 },
    quelle: 'reis-fit.de (Herstellerangabe, Sorte Apfel & Zimt)', geprueft: true
  },
  {
    id: 'rice-krispies', name: 'Kellogg\'s Rice Krispies', kategorie: 'Snack', emoji: '🍚',
    portion: 40, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 384, fett: 1.5, kohlenhydrate: 85, zucker: 8, eiweiss: 7, salz: 1.1 },
    quelle: 'wikifit (keine Herstellerangabe für Österreich gefunden)', geprueft: false
  },
  {
    id: 'barebells', name: 'Barebells Proteinriegel', kategorie: 'Riegel', emoji: '🍫',
    portion: 55, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 346, fett: 12, kohlenhydrate: 31, zucker: 2.5, eiweiss: 37, salz: 0.19 },
    quelle: 'barebells.co.uk (Herstellerangabe, Sorte Cookies & Cream)', geprueft: true
  },
  {
    id: 'power-system-joghurt', name: 'Power System Proteinriegel Joghurt', kategorie: 'Riegel', emoji: '🥛',
    portion: 35, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: false,
    naehrwerte: { kcal: 440, fett: 18, kohlenhydrate: 54, zucker: 45, eiweiss: 13, salz: 0.37 },
    quelle: 'power-system-shop.com/worldofsweets (Energy Bar Joghurt-Müsli 35 g)', geprueft: true
  },
  {
    id: 'isostar-hp', name: 'Isostar High Protein Riegel', kategorie: 'Riegel', emoji: '🏃',
    portion: 35, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: false, highProteinLautHersteller: true,
    naehrwerte: { kcal: 385, fett: 10, kohlenhydrate: 50, zucker: 38, eiweiss: 25, salz: 0.55 },
    quelle: 'Transgourmet Österreich (Sorte Haselnuss)', geprueft: true
  },
  {
    id: 'babybel-hp', name: 'Mini Babybel High Protein', kategorie: 'Snack', emoji: '🧀',
    portion: 140, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 240, fett: 15.5, kohlenhydrate: 0, zucker: 0, eiweiss: 26, salz: 1.7 },
    quelle: 'babybel.co.uk – deutsche Händler nennen teils 208 kcal, Packung prüfen', geprueft: false
  },
  {
    id: 'salanettis-hp', name: 'Sorger Salanettis High Protein', kategorie: 'Snack', emoji: '🥓',
    portion: 75, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: false, highProteinLautHersteller: true,
    naehrwerte: { kcal: 432, fett: 30, kohlenhydrate: 0.5, zucker: 0.5, eiweiss: 38, salz: 5.1 },
    quelle: 'sorger.co.at (Herstellerangabe)', geprueft: true
  },
  {
    id: 'milsani-kaese-hp', name: 'Milsani High Protein Käsescheiben', kategorie: 'Gekühlt', emoji: '🧀',
    portion: 150, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 256, fett: 13, kohlenhydrate: 0, zucker: 0, eiweiss: 33, salz: 3.5 },
    quelle: 'Open Food Facts Österreich (Nutzer-Datenbank)', geprueft: false
  },
  {
    id: 'cottage-cheese', name: 'Alpengut Cottage Cheese Leicht', kategorie: 'Gekühlt', emoji: '🥣',
    portion: 250, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 70, fett: 0.5, kohlenhydrate: 4.3, zucker: 4.3, eiweiss: 12, salz: 0.7 },
    quelle: 'fddb (Nutzer-Datenbank) – Zucker nicht angegeben, höchstens 4,3 g', geprueft: false
  },
  {
    id: 'ehrmann-pudding-hp', name: 'Ehrmann High Protein Pudding Schoko', kategorie: 'Gekühlt', emoji: '🍮',
    portion: 200, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 76, fett: 1.5, kohlenhydrate: 5.5, zucker: 4, eiweiss: 10, salz: 0.12 },
    quelle: 'spar.at', geprueft: true
  },
  {
    id: 'noem-skyr-vanille', name: 'nöm PRO Protein Skyr Vanille', kategorie: 'Gekühlt', emoji: '🥄',
    portion: 200, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 55, fett: 0.5, kohlenhydrate: 3.3, zucker: 2.7, eiweiss: 10, salz: 0.1 },
    quelle: 'noem.at (500-g-Becher) – gurkerl.at nennt 9 g Eiweiß, Packung prüfen', geprueft: false
  },
  {
    id: 'milbona-drink-vanille', name: 'Milbona High-Protein Drink Vanille', kategorie: 'Getränk', emoji: '🥛',
    portion: 350, einheit: 'ml', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 61, fett: 0.2, kohlenhydrate: 4.9, zucker: 4.9, eiweiss: 10, salz: 0.11 },
    quelle: 'fddb/Open Food Facts (Nutzer-Datenbanken)', geprueft: false
  },
  {
    id: 'noem-drink-erdbeere', name: 'nöm PRO Proteindrink Skyr Erdbeere', kategorie: 'Getränk', emoji: '🍓',
    portion: 250, einheit: 'ml', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 53, fett: 0.5, kohlenhydrate: 4.2, zucker: 3.6, eiweiss: 8, salz: 0.1 },
    quelle: 'shop.billa.at', geprueft: true
  },
  {
    id: 'milsani-pudding-hp', name: 'Milsani High Protein Pudding Schoko', kategorie: 'Gekühlt', emoji: '🍫',
    portion: 200, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 80, fett: 1.6, kohlenhydrate: 6.4, zucker: 4.8, eiweiss: 10, salz: 0.1 },
    quelle: 'aldi-sued.de', geprueft: true
  },
  {
    id: 'milbona-pudding-hp', name: 'Milbona High-Protein Pudding Vanille', kategorie: 'Gekühlt', emoji: '🍮',
    portion: 200, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 75, fett: 1.5, kohlenhydrate: 5.2, zucker: 4, eiweiss: 10, salz: 0.1 },
    quelle: 'wikifit/supermarktcheck (Nutzer-Datenbanken)', geprueft: false
  },
  {
    id: 'milsani-topfen', name: 'Milsani Protein Topfencreme Erdbeere', kategorie: 'Gekühlt', emoji: '🍓',
    portion: 235, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 65, fett: 1.2, kohlenhydrate: 4.7, zucker: 4.3, eiweiss: 8.7, salz: 0.12 },
    quelle: 'AK Salzburg, Protein-Erhebung 2026', geprueft: true
  },
  {
    id: 'spar-joghurt-hp', name: 'Spar High Protein Joghurt Natur', kategorie: 'Gekühlt', emoji: '🥛',
    portion: 200, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 51, fett: 0.1, kohlenhydrate: 4, zucker: 4, eiweiss: 8.6, salz: 0.1 },
    quelle: 'fddb (Nutzer-Datenbank)', geprueft: false
  },
  {
    id: 'milbona-milchreis-hp', name: 'Milbona High-Protein Milchreis', kategorie: 'Gekühlt', emoji: '🍚',
    portion: 200, einheit: 'g', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 93, fett: 2.3, kohlenhydrate: 10.4, zucker: 3.6, eiweiss: 7.7, salz: 0.3 },
    quelle: 'Open Food Facts (Nutzer-Datenbank, Sorte Klassik)', geprueft: false
  },
  {
    id: 'noem-pro35-banane', name: 'nöm PRO 35 Proteingetränk Banane', kategorie: 'Getränk', emoji: '🍌',
    portion: 350, einheit: 'ml', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 63, fett: 0.5, kohlenhydrate: 5.6, zucker: 5.1, eiweiss: 10, salz: 0.11 },
    quelle: 'noem.at (Herstellerangabe)', geprueft: true
  },
  {
    id: 'schaerdinger-kakao', name: 'Schärdinger Protein Traum Kakao', kategorie: 'Getränk', emoji: '🥤',
    portion: 330, einheit: 'ml', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true,
    naehrwerte: { kcal: 54, fett: 1.6, kohlenhydrate: 4.9, zucker: 4.7, eiweiss: 4.7, salz: 0.21 },
    quelle: 'schaerdinger.at (Herstellerangabe)', geprueft: true
  },
  {
    id: 'emmi-latte-hp', name: 'Emmi High Protein Latte Kaffee', kategorie: 'Getränk', emoji: '☕',
    portion: 230, einheit: 'ml', preis: null, einkauf: null, ust: 0.10,
    lieferant: 'offen', vegan: false, gekuehlt: true, highProteinLautHersteller: true,
    naehrwerte: { kcal: 55, fett: 0.9, kohlenhydrate: 3.9, zucker: 3.4, eiweiss: 7.7, salz: 0.07 },
    quelle: 'rewe.de/supervalu.ie – Transgourmet Österreich weicht leicht ab, Packung prüfen', geprueft: false
  }
];

/* Automaten: Standort, Koordinaten (OpenStreetMap) und Sortiment.
   typ: schule | gym | bahnhof | einkaufszentrum  */
window.PICKD_AUTOMATEN = [
  {
    id: 'hak', name: 'HAK St. Pölten', typ: 'schule',
    adresse: 'Bundesschulzentrum, Waldstraße, 3100 St. Pölten',
    koordinaten: [48.20731, 15.61943], gekuehlt: true,
    beschreibung: 'Geplanter Pilotautomat',
    sortiment: [
      'rawbite', 'more-bar', 'esn-bar', 'nussmix', 'fruechtemix', 'riceup', 'risbellis', 'skyr-natur',
      'skyr-heidelbeere', 'voeslauer-still', 'voeslauer-prickelnd', 'roemerquelle', 'coke-zero'
    ]
  },
  {
    id: 'htl', name: 'HTL St. Pölten', typ: 'schule',
    adresse: 'Waldstraße 3, 3100 St. Pölten',
    koordinaten: [48.20706, 15.61869], gekuehlt: true,
    beschreibung: 'Beispiel-Standort, noch nicht vereinbart',
    sortiment: [
      'rawbite', 'more-bar', 'esn-bar', 'nussmix', 'riceup', 'skyr-natur', 'voeslauer-still',
      'voeslauer-prickelnd', 'roemerquelle', 'coke-zero', 'vitacoco', 'risbellis', 'skyr-heidelbeere',
      'rice-krispies', 'barebells', 'power-system-joghurt', 'isostar-hp', 'babybel-hp', 'salanettis-hp',
      'ehrmann-pudding-hp', 'noem-skyr-vanille', 'milbona-drink-vanille', 'noem-drink-erdbeere',
      'milsani-pudding-hp', 'milbona-pudding-hp', 'milsani-topfen', 'spar-joghurt-hp',
      'milbona-milchreis-hp', 'noem-pro35-banane', 'schaerdinger-kakao'
    ]
  },
  {
    id: 'speedfit', name: 'Speedfit St. Pölten Nord', typ: 'gym',
    adresse: 'Dr.-Doch-Gasse 3, 3107 St. Pölten',
    koordinaten: [48.21940, 15.64429], gekuehlt: true,
    beschreibung: 'Beispiel-Standort, noch nicht vereinbart',
    sortiment: [
      'rawbite', 'more-bar', 'esn-bar', 'nussmix', 'skyr-natur', 'voeslauer-still', 'voeslauer-prickelnd',
      'roemerquelle', 'redbull-sf', 'vitacoco', 'monster-ultra', 'skyr-heidelbeere', 'barebells',
      'power-system-joghurt', 'isostar-hp', 'babybel-hp', 'salanettis-hp', 'milsani-kaese-hp',
      'cottage-cheese', 'ehrmann-pudding-hp', 'noem-skyr-vanille', 'milbona-drink-vanille',
      'noem-drink-erdbeere', 'milsani-pudding-hp', 'milbona-pudding-hp', 'milsani-topfen', 'spar-joghurt-hp',
      'noem-pro35-banane', 'schaerdinger-kakao', 'emmi-latte-hp'
    ]
  },
  {
    id: 'hbf', name: 'Hauptbahnhof St. Pölten', typ: 'bahnhof',
    adresse: 'Bahnhofplatz 1, 3100 St. Pölten',
    koordinaten: [48.20828, 15.62468], gekuehlt: true,
    beschreibung: 'Beispiel-Standort, noch nicht vereinbart',
    sortiment: [
      'rawbite', 'more-bar', 'esn-bar', 'nussmix', 'fruechtemix', 'riceup', 'skyr-natur', 'voeslauer-still',
      'voeslauer-prickelnd', 'roemerquelle', 'coke-zero', 'redbull-sf', 'vitacoco', 'monster-ultra',
      'risbellis', 'sandwich-lachs', 'risbellis-apfel', 'rice-krispies', 'barebells', 'power-system-joghurt',
      'isostar-hp', 'babybel-hp', 'salanettis-hp', 'ehrmann-pudding-hp', 'noem-skyr-vanille',
      'milbona-drink-vanille', 'noem-drink-erdbeere', 'noem-pro35-banane', 'schaerdinger-kakao',
      'emmi-latte-hp'
    ]
  },
  {
    id: 'ekz-sued', name: 'EKZ Süd St. Pölten', typ: 'einkaufszentrum',
    adresse: 'Rödlgasse, 3100 St. Pölten',
    koordinaten: [48.18225, 15.62086], gekuehlt: true,
    beschreibung: 'Beispiel-Standort, noch nicht vereinbart',
    sortiment: [
      'rawbite', 'more-bar', 'esn-bar', 'nussmix', 'fruechtemix', 'riceup', 'skyr-natur', 'voeslauer-still',
      'voeslauer-prickelnd', 'roemerquelle', 'coke-zero', 'vitacoco', 'risbellis', 'skyr-heidelbeere',
      'sandwich-lachs', 'risbellis-apfel', 'rice-krispies', 'barebells', 'babybel-hp', 'ehrmann-pudding-hp',
      'noem-skyr-vanille', 'milbona-drink-vanille', 'noem-drink-erdbeere', 'milsani-pudding-hp',
      'milbona-pudding-hp', 'milsani-topfen', 'spar-joghurt-hp', 'noem-pro35-banane', 'schaerdinger-kakao',
      'emmi-latte-hp'
    ]
  }
];

/* Anzeigenamen und Symbole der Standorttypen */
window.PICKD_TYPEN = {
  schule: { name: 'Schule', emoji: '🎓' },
  gym: { name: 'Fitnessstudio', emoji: '🏋️' },
  bahnhof: { name: 'Bahnhof', emoji: '🚉' },
  einkaufszentrum: { name: 'Einkaufszentrum', emoji: '🛍️' }
};
