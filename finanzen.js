/* =========================================================
   PICKD – Finanzplan Pilotautomat Schule
   Werte aus "PICKD_Finanzplan_mit_Umfrage.xlsx" (Blatt "Annahmen" und
   "Sortiment Schule"). Ändert sich der Plan, hier die Zahlen anpassen.
   Alle Beträge netto. Preise und Einkauf stehen hier beim Sortiment, so wie
   in der Excel-Datei – unabhängig vom aktuellen Website-Sortiment (data.js).
   offen: true = in der Excel-Datei gelb markiert (noch offen / prüfen)
   ========================================================= */
window.PICKD_FINANZPLAN = {
  quelle: 'PICKD_Finanzplan_mit_Umfrage.xlsx',

  // Verkäufe pro Schultag, aus der Umfrage abgeleitet (167 Antworten, rund 55 Käufe pro Schultag): 50 % / 75 % / 100 % davon
  szenarien: [
    { name: 'Pessimistisch', verkaeufeProTag: 27 },
    { name: 'Realistisch', verkaeufeProTag: 41 },
    { name: 'Optimistisch', verkaeufeProTag: 55 }
  ],
  gewaehltesSzenario: 1, // 0 = pessimistisch, 1 = realistisch, 2 = optimistisch (für den Liquiditätsplan)

  // Schultage pro Monat (Sep–Aug). Vereinfachung: 180 Tage gleichmäßig, Sommer = 0
  monate: ['Sep', 'Okt', 'Nov', 'Dez', 'Jän', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug'],
  schultage: [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 0, 0],

  // Gründungskosten (einmalig)
  gruendung: [
    { name: 'Automat Zitzmann AZ500', betrag: 6499, abschreibbar: true, herkunft: 'Anbieterpreis netto (Automaten und Technik)' },
    { name: 'Kartenleser / Telemetrie (falls nicht inkl.)', betrag: 0, abschreibbar: true, offen: true, herkunft: 'Angebot einholen' },
    { name: 'Erste Warenfüllung', betrag: 1000, lager: true, herkunft: 'Team-Schätzung' },
    { name: 'Transport und Aufstellung', betrag: 400, herkunft: 'Team-Schätzung' },
    { name: 'Branding und Beschriftung', betrag: 300, herkunft: 'Team-Schätzung' },
    { name: 'Website und Werbung zum Start', betrag: 200, herkunft: 'Team-Schätzung' }
  ],
  nutzungsdauerJahre: 5, // mit Lehrkraft (RW) abklären

  // Laufende Kosten pro Monat
  fixkosten: [
    { name: 'Standortmiete (fix)', betrag: 0, herkunft: 'keine fixe Miete, dafür Umsatzbeteiligung' },
    { name: 'Strom und Internet', betrag: 50 },
    { name: 'Wartung und Reparaturen', betrag: 75 },
    { name: 'Fahrtkosten fürs Nachfüllen', betrag: 50, herkunft: 'Team füllt selbst nach' },
    { name: 'Versicherung und Verwaltung', betrag: 75 },
    { name: 'Werbung und Sonstiges', betrag: 50 }
  ],
  umsatzbeteiligung: 0.1, // Anteil vom Nettoumsatz für die Schule (0,1 = 10 %), noch verhandeln
  startkapital: 9000,     // laut Businessplan 7.6/7.7 (in der Excel-Datei steht 0), Herkunft im Team entscheiden

  // Startsortiment im Schul-Automaten laut Businessplan und Excel.
  // Preis = Verkauf brutto, einkauf = netto. Gewichtung = Nennungen in der Umfrage je Produktgruppe,
  // gleich verteilt auf die Produkte der Gruppe. 0 = nicht im Automaten
  sortiment: [
    { id: 'rawbite', name: 'Rawbite Riegel', ust: 0.1, einkauf: 1.2, preis: 2.3, gewicht: 94 / 3 },
    { id: 'more-bar', name: 'MORE Protein Riegel 50 g', ust: 0.1, einkauf: 1.15, preis: 2.2, gewicht: 94 / 3 },
    { id: 'esn-bar', name: 'ESN Designer Bar 45 g', ust: 0.1, einkauf: 1.4, preis: 2.5, gewicht: 94 / 3 },
    { id: 'bueno-white', name: 'Kinder Bueno White 39 g', ust: 0.1, einkauf: 0.85, preis: 1.6, gewicht: 0, hinweis: 'am 17.11. aus dem Sortiment genommen' },
    { id: 'nussmix', name: 'Seeberger Nuss-Mix 40 g', ust: 0.1, einkauf: 0.85, preis: 1.9, gewicht: 63 / 2 },
    { id: 'fruechtemix', name: 'Seeberger Trockenfrüchte-Mix 50 g', ust: 0.1, einkauf: 0.9, preis: 1.9, gewicht: 63 / 2 },
    { id: 'riceup', name: 'Rice Up Reiswaffeln Schoko 60 g', ust: 0.1, einkauf: 0.7, preis: 1.6, gewicht: 86 / 2 },
    { id: 'skyr-natur', name: 'Ehrmann Skyr Natur 250 g', ust: 0.1, einkauf: 0.95, preis: 2, gewicht: 55 / 2 },
    { id: 'soletti', name: 'Soletti Salzbrezeln 40 g', ust: 0.1, einkauf: 0.55, preis: 1.2, gewicht: 0, hinweis: 'am 17.11. aus dem Sortiment genommen' },
    { id: 'voeslauer-still', name: 'Vöslauer still 0,5 L', ust: 0.2, einkauf: 0.42, preis: 1.5, gewicht: 32 / 2 },
    { id: 'voeslauer-prickelnd', name: 'Vöslauer prickelnd 0,5 L', ust: 0.2, einkauf: 0.42, preis: 1.5, gewicht: 32 / 2 },
    { id: 'roemerquelle', name: 'Römerquelle Emotion zuckerfrei 0,5 L', ust: 0.2, einkauf: 0.6, preis: 1.9, gewicht: 79 / 2 },
    { id: 'coke-zero', name: 'Coca-Cola Zero 0,33 L Dose', ust: 0.2, einkauf: 0.62, preis: 1.9, gewicht: 79 / 2 },
    { id: 'redbull-sf', name: 'Red Bull Sugarfree Cherry 0,25 L Dose', ust: 0.2, einkauf: 1, preis: 2.2, gewicht: 0, hinweis: 'Energydrink – Leitlinie Schulbuffet (Sozialministerium) rät für Schulen ab' },
    { id: 'vitacoco', name: 'Vita Coco Kokoswasser 330 ml', ust: 0.2, einkauf: 1.25, preis: 2.4, gewicht: 0, hinweis: 'in der Umfrage nicht abgefragt' },
    { id: 'monster-ultra', name: 'Monster Ultra White 0,5 L', ust: 0.2, einkauf: 1, preis: 2.2, gewicht: 0, hinweis: 'Energydrink – Leitlinie Schulbuffet (Sozialministerium) rät für Schulen ab' },
    { id: 'risbellis', name: 'Risbellis Honig', ust: 0.1, einkauf: 0.6, preis: 1.5, gewicht: 86 / 2 },
    { id: 'skyr-heidelbeere', name: 'Ehrmann Skyr Heidelbeere 400 g', ust: 0.1, einkauf: 1.2, preis: 2.3, gewicht: 55 / 2 },
    { id: 'sandwich-lachs', name: 'Sandwich Lachs, Salat, Ei', ust: 0.1, einkauf: 1.9, preis: 3.5, gewicht: 0, hinweis: 'Frischware: Kühlkette/Ablaufdatum – erst nach der Pilotphase' }
  ],

  offenePunkte: [
    'Kartenleser / Telemetrie: Angebot einholen (falls nicht im Automatenpreis)',
    'Umsatzbeteiligung (10 %) mit der Schule verhandeln',
    'Startkapital von 9.000 €: Woher kommt das Geld?',
    'Nutzungsdauer des Automaten (5 Jahre) mit der RW-Lehrkraft abklären',
    'Schultage mit dem Schulkalender NÖ genauer machen',
    'Umsatzsteuer für Skyr prüfen (10 % oder 4,9 %)'
  ]
};

/* Rechnet den Finanzplan genau wie die Excel-Datei.
   plan: PICKD_FINANZPLAN (oder eine geänderte Kopie) */
window.PICKD_FINANZEN_RECHNEN = function (plan) {
  const summe = arr => arr.reduce((s, x) => s + x, 0);

  // Ø-Werte pro Verkauf, gewichtet ("Sortiment Schule")
  let gewSumme = 0, netto = 0, einkauf = 0;
  plan.sortiment.forEach(s => {
    if (!s.gewicht) return;
    gewSumme += s.gewicht;
    netto += s.preis / (1 + s.ust) * s.gewicht;
    einkauf += s.einkauf * s.gewicht;
  });
  const oNetto = gewSumme ? netto / gewSumme : 0;
  const oEinkauf = gewSumme ? einkauf / gewSumme : 0;
  const oDB = oNetto - oEinkauf;

  // Annahmen
  const schultage = summe(plan.schultage);
  const gruendung = summe(plan.gruendung.map(g => g.betrag));
  const abschreibbar = summe(plan.gruendung.filter(g => g.abschreibbar).map(g => g.betrag));
  const startkosten = summe(plan.gruendung.filter(g => !g.abschreibbar && !g.lager).map(g => g.betrag));
  const abschreibung = plan.nutzungsdauerJahre > 0 ? abschreibbar / plan.nutzungsdauerJahre : 0;
  const fixMonat = summe(plan.fixkosten.map(f => f.betrag));
  const beteiligung = plan.umsatzbeteiligung || 0;

  // "Szenarien Jahr 1"
  const szenarien = plan.szenarien.map(sz => {
    const verkaeufe = sz.verkaeufeProTag * schultage;
    const umsatz = verkaeufe * oNetto;
    const ware = verkaeufe * oEinkauf;
    const db = umsatz - ware;
    const anteilSchule = umsatz * beteiligung;
    const vorAbschreibung = db - anteilSchule - fixMonat * 12 - startkosten;
    return {
      name: sz.name, proTag: sz.verkaeufeProTag, verkaeufe, umsatz, ware, db, anteilSchule,
      fix: fixMonat * 12, startkosten, vorAbschreibung, abschreibung, ergebnis: vorAbschreibung - abschreibung
    };
  });

  // Break-even: nötige Verkäufe pro Schultag (laufend, inkl. Abschreibung, ohne Startkosten)
  const dbNachBeteiligung = oNetto * (1 - beteiligung) - oEinkauf;
  const breakEven = dbNachBeteiligung > 0 && schultage > 0
    ? (fixMonat * 12 + abschreibung) / (dbNachBeteiligung * schultage) : Infinity;

  // "Liquidität Jahr 1" für das gewählte Szenario
  const proTag = plan.szenarien[plan.gewaehltesSzenario].verkaeufeProTag;
  let konto = plan.startkapital || 0;
  const monate = plan.monate.map((m, i) => {
    const verkaeufe = plan.schultage[i] * proTag;
    const ein = verkaeufe * oNetto;
    const aus = {
      gruendung: i === 0 ? gruendung : 0,
      ware: verkaeufe * oEinkauf,
      beteiligung: ein * beteiligung,
      fix: fixMonat
    };
    const anfang = konto;
    konto = anfang + ein - aus.gruendung - aus.ware - aus.beteiligung - aus.fix;
    return { monat: m, schultage: plan.schultage[i], verkaeufe, anfang, ein, aus, ende: konto };
  });
  const tiefststand = Math.min(...monate.map(m => m.ende));

  return {
    oNetto, oEinkauf, oDB, oDBProzent: oNetto ? oDB / oNetto : 0,
    schultage, gruendung, abschreibbar, startkosten, abschreibung, fixMonat, beteiligung,
    szenarien, breakEven, monate, tiefststand, startkapitalNoetig: Math.max(0, (plan.startkapital || 0) - tiefststand)
  };
};
