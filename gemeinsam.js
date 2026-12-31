/* =========================================================
   PICKD – Bausteine, die Kunden- und Betreiberseite teilen
   ========================================================= */
(function () {
  const S = window.PICKD;

  /* Text sicher in HTML einsetzen (wichtig für Nutzereingaben) */
  S.esc = function (text) {
    return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  };

  /* Logo, Name und Slogan aus config.js in die Kopfzeile setzen */
  S.kopfEinrichten = function () {
    document.querySelectorAll('[data-logo]').forEach(img => { img.src = S.config.logo; img.alt = S.config.firmenname + ' Logo'; });
    document.querySelectorAll('[data-logo-hell]').forEach(img => { img.src = S.config.logoAufHell; img.alt = S.config.firmenname + ' Logo'; });
    // Schriftzug wie im Logo: letzter Buchstabe + Punkt in der Akzentfarbe ("PICKD.")
    const name = S.config.firmenname;
    document.querySelectorAll('[data-firmenname]').forEach(el => {
      el.innerHTML = S.esc(name.slice(0, -1)) + `<span class="marke-akzent">${S.esc(name.slice(-1))}.</span>`;
      if (!S.config.nameNebenLogo) el.classList.add('versteckt');
    });
    document.querySelectorAll('[data-slogan]').forEach(el => { el.textContent = S.config.slogan; });
    document.title = document.title.replace('PICKD', S.config.firmenname);
  };

  /* Produktbild: falls in data.js ein "bild" eingetragen ist, wird es
     verwendet, sonst das Emoji als Platzhalter */
  /* Icons: einfarbige Linien, übernehmen die Schriftfarbe und -größe.
     Aus Lucide (lucide.dev, ISC-Lizenz, Copyright Lucide Icons and Contributors) */
  const ICONS = {
    schule: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    gym: '<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',
    bahnhof: '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
    einkaufszentrum: '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
    Snack: '<path d="M16.847 5.847 20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1-1 1h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153"/><path d="M18.21 5.43c-1.71.69-5.07 1.07-6.71 1.07.46 1.38.91 2.74.61 4.88a.88.88 0 0 1-.73.74c-1.78.28-3.54-.17-4.88-.62 0 1.64-.38 5-1.07 6.71-.21.52-.82.55-1.17.12A10 10 0 0 1 18.33 4.26c.43.35.4.97-.12 1.17"/><path d="M4.93 4.93 3 3a.7.7 0 0 1 0-1"/>',
    Gekühlt: '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
    Getränk: '<path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z"/><path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"/>',
    route: '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/>',
    stern: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
    daumen: '<path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88"/><path d="M7 10v12"/>',
    // Riegel: selbst gezeichnet, im selben Strich-Stil
    Riegel: '<rect x="5" y="8" width="14" height="8" rx="1"/><path d="M5 8 2 6.5V10l1 2-1 2v3.5L5 16"/><path d="m19 8 3-1.5V10l-1 2 1 2v3.5L19 16"/><path d="M9 12h6"/>'
  };
  S.icon = function (name, klasse) {
    return `<svg class="icon ${klasse || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  };

  /* Produktfoto (bild in data.js) oder Icon der Kategorie */
  S.produktBild = function (p) {
    return p.bild
      ? `<div class="produkt-bild"><img src="${S.esc(p.bild)}" alt=""></div>`
      : `<div class="produkt-bild" aria-hidden="true">${S.icon(p.kategorie)}</div>`;
  };

  // Kopf der Produkt-Karte: wichtigster Nährwert pro Packung (ohne Nährwerte: Foto oder Icon)
  S.kernwertHtml = function (p) {
    const n = p.naehrwerte;
    if (!n) return S.produktBild(p);
    const f = p.portion / 100;
    const [wert, text] = p.kategorie === 'Getränk' ? [S.zahl(n.zucker * f, 1) + ' g', 'Zucker']
      : p.kategorie === 'Snack' ? [String(Math.round(n.kcal * f)), 'kcal']
        : [S.zahl(n.eiweiss * f, 1) + ' g', 'Eiweiß'];
    const hinweis = p.geprueft ? '' : ' <span title="Richtwert" aria-hidden="true">⚠\uFE0E</span><span class="sr-only">(Richtwert)</span>';
    return `<div class="kernwert"><b>${wert}</b><span>${text}${hinweis}</span></div>`;
  };

  S.labelsHtml = function (p) {
    const angebot = p.angebot ? '<span class="label angebot">Angebot</span>' : '';
    return `<div class="labels">${angebot}${S.labels(p).map(l => `<span class="label ${l.key}">${l.text}</span>`).join('')}</div>`;
  };

  /* Preis mit Angebot (alter Preis durchgestrichen) und Pfand-Hinweis */
  S.preisHtml = function (p) {
    if (p.preis == null) return '<span class="preis-block"><span class="preis folgt">Preis folgt</span></span>';
    return `<span class="preis-block">` +
      (p.angebot ? `<s class="preis-alt" aria-label="statt ${S.euro(p.normalPreis)}">${S.euro(p.normalPreis)}</s>` : '') +
      `<span class="preis ${p.angebot ? 'angebot' : ''}">${S.euro(p.preis)}</span>` +
      (p.pfand ? `<span class="pfand">+ ${S.euro(p.pfand)} Pfand</span>` : '') +
      `</span>`;
  };

  S.statusHtml = function (anzahl) {
    const st = S.status(anzahl);
    return `<span class="status ${st}">${S.statusText(st)}</span>`;
  };

  S.portionText = function (p) {
    return p.einheit === 'ml' ? S.zahl(p.portion / 1000, 2) + ' l' : p.portion + ' g';
  };

  S.FILTER = [
    { key: 'protein', text: 'High Protein' },
    { key: 'zuckerfrei', text: 'Zuckerfrei' },
    { key: 'vegan', text: 'Vegan' },
    { key: 'gekuehlt', text: 'Gekühlt' }
  ];
})();
