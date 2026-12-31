/* =========================================================
   PICKD – Umfrage-Ergebnisse (nur zusammengefasste Zahlen)
   Anonyme Online-Umfrage an der HAK/HAS St. Pölten, 1.–18.12.2026.
   Zahlen = Anzahl der Personen, Prozent rechnet die App selbst aus.
   Einzelne Antworten gehören NICHT hierher (das Repo ist öffentlich).
   ========================================================= */
window.PICKD_UMFRAGE = {
  automat: 'hak',               // nur an diesem Standort wurde gefragt
  ort: 'HAK/HAS St. Pölten',
  zeitraum: '1.–18.12.2026',
  antworten: 167,
  davon: '151 Schüler:innen, 16 Lehrkräfte und Personal',
  gesundSchnitt: 3.8,           // Wichtigkeit gesunder Snacks, 1 bis 5
  gesundWichtig: 111,           // Personen mit 4 oder 5

  // "Was würdest du am ehesten kaufen?" (Mehrfachauswahl)
  // produkte = passende Produkte in der App, leer = noch nicht im Sortiment
  // Rawbite zählt nicht zu Proteinriegel: zu wenig Eiweiß für das Label "High Protein"
  gruppen: [
    { name: 'Proteinriegel', anzahl: 94, produkte: ['more-bar', 'esn-bar'] },
    { name: 'Reiswaffeln oder Salzgebäck', anzahl: 86, produkte: ['riceup', 'risbellis'] },
    { name: 'Sandwiches oder frische Snacks', anzahl: 84, produkte: [], hinweis: 'erst nach der Testphase (Kühlkette)' },
    { name: 'Zuckerfreie Getränke', anzahl: 79, produkte: ['roemerquelle', 'coke-zero'] },
    { name: 'Nüsse oder Trockenfrüchte', anzahl: 63, produkte: ['nussmix', 'fruechtemix'] },
    { name: 'Skyr oder Joghurt', anzahl: 55, produkte: ['skyr-natur', 'skyr-heidelbeere'] },
    { name: 'Proteinshakes', anzahl: 40, produkte: [], hinweis: 'sobald Einkaufspreis und Kühlkette geklärt sind' },
    { name: 'Wasser', anzahl: 32, produkte: ['voeslauer-still', 'voeslauer-prickelnd'] }
  ],
  // Ab diesem Anteil bekommt ein Produkt das Label "Umfrage-Favorit"
  favoritAb: 0.45,

  haeufigkeit: [
    { name: 'Nie', anzahl: 6 },
    { name: '1× pro Woche', anzahl: 74 },
    { name: '2–3× pro Woche', anzahl: 75 },
    { name: '4–5× pro Woche', anzahl: 11 },
    { name: 'Mehrmals täglich', anzahl: 1 }
  ],
  bezahlen: [
    { name: 'Handy', anzahl: 89 },
    { name: 'Bankomatkarte', anzahl: 43 },
    { name: 'Bargeld', anzahl: 35 }
  ],
  app: [
    { name: 'Ja', anzahl: 63 },
    { name: 'Vielleicht', anzahl: 72 },
    { name: 'Nein', anzahl: 32 }
  ]
};
