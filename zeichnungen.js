/* =========================================================
   PICKD – eigene Zeichnungen (Automat und Snacks)
   Alles selbst gezeichnet, keine Fotos und keine Markenlogos.
   Jeder Snack steht mit der Mitte unten auf dem Punkt 0,0.
   ========================================================= */
(function () {
  const S = window.PICKD;
  const T = '#24102e', ROT = '#ff5436', LIME = '#c6f46b', LILA = '#cbb5ff', GELB = '#ffd147', WEISS = '#fff';
  const strich = `stroke="${T}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const wort = (t, x, y, gr, farbe, dreh) => `<text x="${x}" y="${y}" font-size="${gr}" fill="${farbe}" text-anchor="middle"${dreh ? ` transform="rotate(${dreh} ${x} ${y})"` : ''}>${t}</text>`;

  /* ---------- Packungsformen ---------- */
  const FORM = {
    riegel: (f, g, t, tf) => `<path d="M-14-57l4.7-3 4.6 3 4.7-3 4.7 3 4.6-3 4.7 3v54l-4.7 3-4.6-3-4.7 3-4.7-3-4.6 3-4.7-3z" fill="${f}" ${strich}/>
      <path d="M-12.500-50h25M-12.500-10h25" ${strich} stroke-width="1.6"/><path d="M6.500-48.500h6v37h-6z" fill="${g}"/>${wort(t, -.5, -30, t.length > 4 ? 10.500 : 13, tf, -90)}`,
    beutel: (f, g, t, tf, inhalt) => `<path d="M-19-58h38l-2 8q5 24 3 50h-40q-2-26 3-50z" fill="${f}" ${strich}/><path d="M-17-51h34" ${strich} stroke-width="1.6"/>
      ${wort(t, 0, -37, t.length > 7 ? 9 : t.length > 5 ? 10.500 : 12.500, tf)}<g transform="translate(0 -17)">${inhalt === 'waffel' ? `<path d="M0-13q5-4 8 1 6-1 6 5 5 4 0 8 0 7-7 6-4 5-8 1-7 2-8-5-6-3-3-8-2-7 5-7 2-5 7-1z" fill="${g}" ${strich} stroke-width="2"/><path d="M-5-4h.1M3-6h.1M-2 3h.1M6 2h.1" ${strich}/>`
        : `<g ${strich} stroke-width="1.8" fill="${g}"><ellipse cx="-8" cy="2" rx="6.500" ry="4.500" transform="rotate(-30 -8 2)"/><ellipse cx="6" cy="-4" rx="6.500" ry="4.500" transform="rotate(25 6 -4)"/><ellipse cx="4" cy="8" rx="6.500" ry="4.500"/></g>`}</g>`,
    becher: (f, g, t, tf) => `<path d="M-21-39l4.500 36q.4 3 3.500 3h26q3.100 0 3.500-3l4.500-36z" fill="${f}" ${strich}/><path d="M-19-22q9.500-6 19 0t19 0l-2 15h-34z" fill="${g}"/><path d="M-21-39l4.500 36q.4 3 3.500 3h26q3.100 0 3.500-3l4.500-36z" fill="none" ${strich}/>
      <path d="M-24-45h48v6h-48z" fill="${WEISS}" ${strich}/><path d="M24-44l6-5" ${strich}/>${wort(t, 0, -26, t.length > 5 ? 10 : 12.500, tf)}`,
    flasche: (f, g, t, tf) => `<path d="M-5.500-58v6q-8 5-8 14v35q0 3 3 3h21q3 0 3-3v-35q0-9-8-14v-6z" fill="${f}" ${strich}/><path d="M-7-65h14v7h-14z" fill="${g}" ${strich}/><path d="M-13.500-33h27v18h-27z" fill="${g}" ${strich}/>${wort(t, 0, -20.800, t.length > 5 ? 8 : 9.500, tf)}`,
    dose: (f, g, t, tf) => `<path d="M-10-50h20l4 6v38l-4 6h-20l-4-6v-38z" fill="${f}" ${strich}/><path d="M-14-44h28M-14-6h28" ${strich} stroke-width="1.6"/><path d="M-12.600-15q12-9 25.200 0v8h-25.200z" fill="${g}"/><path d="M-3-50q3-5 7-1" ${strich} fill="none" stroke-width="2"/>${wort(t, 0, -26, 11, tf)}`,
    karton: (f, g, t, tf) => `<path d="M-14-46l5-10h18l5 10v46h-28z" fill="${f}" ${strich}/><path d="M-14-46h28" ${strich} stroke-width="1.6"/><circle cx="0" cy="-12" r="8" fill="${g}" ${strich} stroke-width="2"/>${wort(t, 0, -30, 10.500, tf)}`,
    brot: (f, g, t, tf) => `<path d="M-25-3L20-46q4-3 5 2l1 38q0 6-6 6h-43q-5 0-2-3z" fill="${f}" ${strich}/><path d="M-13-6q5-5 9-1t9-1 9 1 6-2" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/>${wort(t, 10, -17, 10, tf)}`,
    kaese: (f, g, t, tf) => `<circle cx="0" cy="-21" r="21" fill="${f}" ${strich}/><circle cx="0" cy="-21" r="14.500" fill="${g}" ${strich} stroke-width="1.800"/>${wort(t, 0, -17, 10, tf)}`
  };

  /* ---------- Produkt -> [Form, Farbe, Zweitfarbe, Wort, Wortfarbe, Inhalt] ---------- */
  const NUSS = '#d98e4a', BRAUN = '#7a3b1f', BLAU = '#7cc4ff', ROSA = '#ff9cc8', NACHT = '#33203f';
  const WARE = {
    'rawbite': ['riegel', '#c4462b', GELB, 'RAW', WEISS], 'more-bar': ['riegel', '#8a4fd0', ROSA, 'MORE', WEISS], 'esn-bar': ['riegel', NACHT, LIME, 'ESN', WEISS],
    'barebells': ['riegel', ROSA, WEISS, 'BARE', T], 'power-system-joghurt': ['riegel', BLAU, WEISS, 'POWER', T], 'isostar-hp': ['riegel', GELB, ROT, 'ISO', T],
    'nussmix': ['beutel', GELB, NUSS, 'Nuss', T], 'fruechtemix': ['beutel', '#ff8f5a', '#a8325e', 'Frucht', T], 'salanettis-hp': ['beutel', '#a92f36', '#ff9a8a', 'Salami', WEISS],
    'riceup': ['beutel', '#5fb646', BRAUN, 'Reis', WEISS, 'waffel'], 'risbellis': ['beutel', '#ffe58a', '#fff6d8', 'Honig', T, 'waffel'], 'risbellis-apfel': ['beutel', '#b9e36a', '#fff6d8', 'Apfel', T, 'waffel'], 'rice-krispies': ['beutel', BLAU, '#ffe9b0', 'Krispies', T, 'waffel'],
    'skyr-natur': ['becher', WEISS, BLAU, 'Skyr', T], 'skyr-heidelbeere': ['becher', WEISS, '#7a62e0', 'Skyr', T], 'noem-skyr-vanille': ['becher', '#fff3c4', GELB, 'Skyr', T],
    'ehrmann-pudding-hp': ['becher', '#d9a47c', BRAUN, 'Pudding', T], 'milsani-pudding-hp': ['becher', '#e8c3a6', BRAUN, 'Pudding', T], 'milbona-pudding-hp': ['becher', '#fff3c4', GELB, 'Pudding', T],
    'milsani-topfen': ['becher', '#ffd9e8', '#ff5b7f', 'Topfen', T], 'spar-joghurt-hp': ['becher', WEISS, '#a6e3c0', 'Joghurt', T], 'milbona-milchreis-hp': ['becher', '#fff9ea', '#e8d6a8', 'Reis', T], 'cottage-cheese': ['becher', WEISS, '#9fd86b', 'Cottage', T],
    'babybel-hp': ['kaese', '#e8332c', WEISS, 'Käse', T], 'milsani-kaese-hp': ['kaese', GELB, '#fff0b0', 'Käse', T], 'sandwich-lachs': ['brot', '#f3c98b', '#ff8a70', 'Lachs', T],
    'voeslauer-still': ['flasche', '#c5ecff', '#46b8b0', 'still', T], 'voeslauer-prickelnd': ['flasche', '#c5ecff', BLAU, 'Blubb', T], 'roemerquelle': ['flasche', '#ffd0e2', '#ff6fa3', 'Frucht', T],
    'noem-drink-erdbeere': ['flasche', '#ffd0dc', '#ff5b7f', 'Skyr', T], 'milbona-drink-vanille': ['flasche', '#fff3c4', GELB, 'Vanille', T], 'noem-pro35-banane': ['flasche', '#fff09a', '#ffc933', 'Banane', T], 'schaerdinger-kakao': ['flasche', '#c98d67', '#f3d3b8', 'Kakao', T],
    'coke-zero': ['dose', '#e3202b', T, 'Cola', WEISS], 'redbull-sf': ['dose', '#b9d9ff', '#3c6fe0', 'Bull', T], 'monster-ultra': ['dose', WEISS, '#b7bcc8', 'Ultra', T], 'emmi-latte-hp': ['dose', '#e2bd95', BRAUN, 'Latte', T],
    'vitacoco': ['karton', '#8edcf2', WEISS, 'Coco', T]
  };
  const ERSATZ = { Riegel: ['riegel', LILA, LIME, '', T], Snack: ['beutel', LILA, LIME, '', T], Gekühlt: ['becher', WEISS, LILA, '', T], Getränk: ['flasche', '#c5ecff', LILA, '', T] };

  S.snack = p => { const [form, ...r] = WARE[p.id] || ERSATZ[p.kategorie]; return FORM[form](...r); };

  const spirale = `<g fill="none" stroke="#a99bb5" stroke-width="2.600"><ellipse cx="-13" cy="-15" rx="6" ry="14"/><ellipse cx="-4" cy="-15" rx="6" ry="14"/><ellipse cx="5" cy="-15" rx="6" ry="14"/><ellipse cx="14" cy="-15" rx="6" ry="14"/></g>`;

  const auge = (x, y, r, bx, by) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WEISS}" stroke="${T}" stroke-width="${r / 4.5}"/><circle class="pupille" cx="${x + bx}" cy="${y + by}" r="${r * .48}" fill="${T}"/><circle cx="${x + bx + r * .16}" cy="${y + by - r * .18}" r="${r * .14}" fill="${WEISS}"/>`;
  const schuh = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s} 1)"><path d="M-13-25h22q2 9 14 12 15 3 15 13H-15q-2-14 2-25z" fill="${WEISS}" stroke="${T}" stroke-width="4.500" stroke-linejoin="round"/><path d="M-16-1h55v8h-55z" fill="${LILA}" stroke="${T}" stroke-width="4.500" stroke-linejoin="round"/><path d="M10-18l7-5M17-14l6-6" stroke="${T}" stroke-width="3.500" stroke-linecap="round"/></g>`;

  /* ---------- Der Automat: zeigt den echten Bestand eines Standorts ---------- */
  S.automatBild = function (automatId) {
    const reihen = ['Riegel', 'Snack', 'Gekühlt', 'Getränk'];
    const alle = S.sortiment(automatId).map(S.produkt);
    const da = alle.filter(p => S.bestand(automatId, p.id) > 0).length;
    const X = 78, B = 304, H = 88, Y = 128;
    const regal = reihen.map((k, r) => {
      const unten = Y + (r + 1) * H;
      const liste = alle.filter(p => p.kategorie === k)
        .sort((a, b) => (b.preis != null) - (a.preis != null)).slice(0, 4);
      const b = B / Math.max(liste.length, 1);
      return `<path d="M${X} ${unten - 20}h${B}v20h-${B}z" fill="${T}"/>` + liste.map((p, i) => {
        const n = S.bestand(automatId, p.id), x = X + b * (i + .5);
        const preis = p.preis == null ? 'folgt' : S.euro(p.preis);
        const schild = n ? preis : 'leer';
        return `<g class="fach" data-produkt="${p.id}" role="button" tabindex="0" aria-label="${S.esc(p.name)}, ${p.preis == null ? 'Preis folgt' : S.euro(p.preis)}, ${S.statusText(S.status(n))}">
          <rect x="${x - b / 2}" y="${unten - H}" width="${b}" height="${H}" fill="transparent"/>
          <g transform="translate(${x} ${unten - 21})"><g class="ware">${n ? S.snack(p) : spirale}</g></g>
          <text x="${x}" y="${unten - 4.800}" font-size="15" text-anchor="middle" fill="${!n ? '#b7a9c2' : p.angebot ? LIME : WEISS}">${schild}</text></g>`;
      }).join('');
    }).join('');
    return `<svg viewBox="0 0 460 706" role="group" aria-label="Automat ${S.esc(S.automat(automatId).name)}: ${da} von ${alle.length} Produkten da">
      <ellipse cx="232" cy="694" rx="196" ry="11" fill="${T}" opacity=".16"/>
      <g fill="none" stroke="${T}" stroke-linecap="round"><path d="M158 590v80M296 590v80" stroke-width="15"/>
        <path d="M62 330C10 350 6 420 50 436" stroke-width="15"/><path d="M402 330c46 6 44-60 26-96" stroke-width="15"/></g>
      ${schuh(150, 688, -1)}${schuh(304, 688, 1)}
      <rect x="52" y="22" width="356" height="576" rx="40" fill="${ROT}" stroke="${T}" stroke-width="6"/>
      <path d="M382 27q21 6 23 35v496q-2 30-23 35z" fill="#d93820"/>
      <path d="M70 84V66q0-24 24-26" fill="none" stroke="#ffb3a3" stroke-width="7" stroke-linecap="round"/>
      <g class="augen">${auge(196, 66, 31, 6, 11)}${auge(264, 66, 31, 6, 11)}</g>
      <rect x="${X - 6}" y="${Y - 8}" width="${B + 12}" height="${H * 4 + 14}" rx="14" fill="#f4eeff" stroke="${T}" stroke-width="6"/>
      ${regal}
      <path d="M${X + 8} ${Y + 34}l22-30M${X + 8} ${Y + 58}l40-54" stroke="${WEISS}" stroke-width="7" stroke-linecap="round" opacity=".55" pointer-events="none"/>
      <path d="M112 510h236q12 0 10 14-8 52-62 52H164q-54 0-62-52-2-14 10-14z" fill="${T}"/>
      <path d="M150 576q4-26 40-26h80q36 0 40 26z" fill="#ff9cc8"/>
      <g transform="translate(262 556) rotate(74) scale(1.250)">${S.snack({ id: 'more-bar' })}</g>
      <g transform="translate(424 236) rotate(12)"><g transform="translate(0 6) scale(1.500)">${S.snack({ id: 'coke-zero' })}</g>
        <g fill="${WEISS}" stroke="${T}" stroke-width="4.500"><rect x="-25" y="-40" width="34" height="14" rx="7"/><rect x="-27" y="-28" width="36" height="14" rx="7"/><rect x="-25" y="-16" width="33" height="14" rx="7"/><path d="M22-34q12 6 8 24-4 16-20 14-8-2-4-12 8 0 8-14 0-10 8-12z" stroke-linejoin="round"/></g></g>
      <g transform="translate(56 438)" fill="${WEISS}" stroke="${T}" stroke-width="4.500" stroke-linejoin="round"><path d="M-14-13q12-8 22-2l12 5q7 4 2 9l3 1q5 5-1 8 2 6-5 7-14 5-27-1-14-10-6-27z"/><path d="M7 0h14M6 9h13" fill="none" stroke-width="3.500" stroke-linecap="round"/></g>
    </svg>`;
  };

  /* Ein Snack als eigenes Bild, und das leere Fach dazu */
  const bild = inhalt => `<svg viewBox="-32 -68 64 71" aria-hidden="true">${inhalt}</svg>`;
  S.snackBild = p => bild(S.snack(p));
  S.leeresFach = bild(spirale);

  /* Kleine Auslage für die Liste: ein paar Snacks nebeneinander */
  S.auslage = liste => liste.map(p => `<svg viewBox="-27 -68 54 71" aria-hidden="true">${S.snack(p)}</svg>`).join('');

  /* Der Automat schaut über den Rand (Fußzeile) */
  S.guckt = `<svg viewBox="0 0 300 128" aria-hidden="true"><path d="M36 134V62q0-46 46-46h136q46 0 46 46v72z" fill="${ROT}" stroke="${T}" stroke-width="6"/>
    <path d="M236 22q25 10 25 40v70h-25z" fill="#d93820"/><path d="M56 84V66q0-24 24-28" fill="none" stroke="#ffb3a3" stroke-width="7" stroke-linecap="round"/>
    ${auge(116, 72, 31, -9, 9)}${auge(184, 72, 31, -9, 9)}
    <g fill="${WEISS}" stroke="${T}" stroke-width="5"><rect x="8" y="106" width="17" height="34" rx="8.500"/><rect x="25" y="101" width="17" height="38" rx="8.500"/><rect x="42" y="106" width="17" height="34" rx="8.500"/><rect x="241" y="106" width="17" height="34" rx="8.500"/><rect x="258" y="101" width="17" height="38" rx="8.500"/><rect x="275" y="106" width="17" height="34" rx="8.500"/></g></svg>`;
})();
