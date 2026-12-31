/* =========================================================
   PICKD – neue Startseite (Entwurf)
   Suche, Filter, Karte, Liste, GPS und Produktdetails kommen
   unverändert aus kunde.js. Hier: Automat, Nährwerte, Wünsche.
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

  /* Nährwerte am Beispiel eines geprüften Produkts */
  const p = S.produkt('risbellis'), f = p.portion / 100, n = p.naehrwerte;
  el('drin-bild').innerHTML = S.figur('risbellis', '', 'zeigt');
  el('drin-werte').innerHTML = [['Energie', S.zahl(n.kcal * f), 'kcal'], ['Eiweiß', S.zahl(n.eiweiss * f), 'g'], ['Zucker', S.zahl(n.zucker * f), 'g'], ['Fett', S.zahl(n.fett * f), 'g']]
    .map(([t, w, e]) => `<div><dt>${t}</dt><dd>${w} ${e}</dd></div>`).join('') +
    `<button type="button" data-produkt="${p.id}">${S.esc(p.name)}, ${S.portionText(p)}: alles ansehen</button>`;

  /* Wünsche */
  el('wunsch-bild').innerHTML = S.figur('wunsch', '', 'zeigt');
  function wuensche() {
    el('wunsch-ort').textContent = S.automat(ort).name;
    el('wunsch-start').innerHTML = S.wuensche(ort).slice(0, 4).map(w => `<li><span>${S.esc(w.text)}</span>
      <button type="button" data-like="${w.id}" aria-pressed="${S.wunschGeliked(w.id)}" aria-label="Will ich auch: ${S.esc(w.text)}, ${w.likes} Stimmen">${w.likes}</button></li>`).join('') ||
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
