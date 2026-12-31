/* =========================================================
   PICKD – neue Startseite (Entwurf)
   Suche, Filter, Karte, Liste, GPS und Produktdetails kommen
   unverändert aus kunde.js. Hier: Automat und Wünsche.
   ========================================================= */
(function () {
  const S = window.PICKD;
  const el = id => document.getElementById(id);
  let ort = S.alleAutomaten()[0].id;

  /* Automaten-Ansicht ist noch nicht umgebaut: Klicks führen zur bisherigen Seite */
  function weiter(e) {
    if (/^#\/automat\//.test(location.hash)) {
      if (e) e.stopImmediatePropagation();
      location.replace('index.html' + location.hash);
    }
  }
  window.addEventListener('hashchange', weiter);
  weiter();
  // Sprungmarken dürfen kunde.js nicht auslösen (sonst springt die Seite nach oben)
  document.querySelectorAll('nav a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  function automat() {
    el('automat-bild').innerHTML = S.automatBild(ort) +
      `<a class="alle" href="index.html#/automat/${ort}">Alle ${S.sortiment(ort).length} Produkte ansehen</a>`;
  }
  el('ort-wahl').innerHTML = S.alleAutomaten().map(a => `<option value="${a.id}">${S.esc(a.name)}</option>`).join('');
  el('ort-wahl').addEventListener('change', e => { ort = e.target.value; zeichnen(); });
  el('automat-bild').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const fach = e.target.closest('[data-produkt]');
    if (fach) { e.preventDefault(); fach.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });

  /* Liste: zeigt zu jedem Automaten ein paar Snacks, die dort gerade da sind (passend zu Suche und Filter) */
  const liste = el('automaten-liste');
  const klein = t => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  const selten = id => S.alleAutomaten().filter(a => S.sortiment(a.id).includes(id)).length;
  function auslage(id) {
    const filter = [...document.querySelectorAll('[data-filter][aria-pressed=true]')].map(b => b.dataset.filter);
    const worte = klein(el('suche').value).split(/\s+/).filter(Boolean);
    const da = S.sortiment(id).filter(x => S.bestand(id, x) > 0).map(S.produkt).filter(p =>
      S.passtZuFiltern(p, filter.filter(f => f !== 'favorit' && f !== 'angebot')) &&
      (!filter.includes('favorit') || S.istFavorit(p.id)) && (!filter.includes('angebot') || p.angebot) &&
      worte.every(w => klein(p.name + ' ' + p.kategorie).includes(w)));
    // aus jeder Kategorie eines, Besonderheiten des Standorts zuerst
    const stapel = ['Gekühlt', 'Riegel', 'Getränk', 'Snack'].map(k => da.filter(p => p.kategorie === k).sort((a, b) => selten(a.id) - selten(b.id)));
    const wahl = [];
    while (wahl.length < 4 && stapel.some(x => x.length)) stapel.forEach(x => x.length && wahl.push(x.shift()));
    return S.auslage(wahl.slice(0, 4));
  }
  function auslagen() {
    liste.querySelectorAll('.automat-karte').forEach(k => {
      if (!k.querySelector('.auslage')) k.insertAdjacentHTML('beforeend', `<div class="auslage">${auslage(k.getAttribute('href').split('/').pop())}</div>`);
    });
  }
  new MutationObserver(auslagen).observe(liste, { childList: true });
  el('guckt').innerHTML = S.guckt;

  /* Wünsche */
  function wuensche() {
    el('wunsch-ort').textContent = S.automat(ort).name;
    el('wunsch-start').innerHTML = S.wuensche(ort).slice(0, 4).map(w => `<li><span>${S.esc(w.text)}</span>
      <button type="button" data-like="${w.id}" aria-pressed="${S.wunschGeliked(w.id)}" aria-label="Will ich auch: ${S.esc(w.text)}, ${w.likes} Stimmen">${S.wunschGeliked(w.id) ? 'Dabei' : 'Will ich auch'} · ${w.likes}</button></li>`).join('') ||
      '<li><span>Noch keine Wünsche</span></li>';
  }
  el('wunsch-formular').addEventListener('submit', e => {
    e.preventDefault();
    if (S.wunschHinzufuegen(ort, el('wunsch-text').value)) el('wunsch-text').value = '';
  });

  function zeichnen() { automat(); wuensche(); }
  window.addEventListener('pickd-update', zeichnen);
  zeichnen();
})();
