/* =========================================================
   PICKD – Startseite: der gezeichnete Automat und die Wünsche
   Suche, Filter, Karte, Liste, GPS, Automaten-Ansicht und
   Produktdetails stehen in kunde.js, die Zeichnungen in
   zeichnungen.js.
   ========================================================= */
(function () {
  const S = window.PICKD;
  const el = id => document.getElementById(id);
  let ort = S.alleAutomaten()[0].id;

  /* Kopfzeile: Sprungmarken führen immer zum Abschnitt auf der Startseite */
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('nav a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const springen = () => document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: ruhig.matches ? 'auto' : 'smooth' });
    if (/^#\/automat\//.test(location.hash)) {
      window.addEventListener('hashchange', springen, { once: true });
      location.hash = '#/';
    } else springen();
  }));
  document.querySelector('.marke').addEventListener('click', () => { S.startPosition = 0; window.scrollTo(0, 0); });

  function automat() {
    el('automat-bild').innerHTML = S.automatBild(ort) +
      `<a class="alle" href="#/automat/${ort}">Alle ${S.sortiment(ort).length} Produkte ansehen</a>`;
  }
  el('ort-wahl').innerHTML = S.alleAutomaten().map(a => `<option value="${a.id}">${S.esc(a.name)}</option>`).join('');
  el('ort-wahl').addEventListener('change', e => { ort = e.target.value; zeichnen(); });
  el('automat-bild').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const fach = e.target.closest('[data-produkt]');
    if (fach) { e.preventDefault(); fach.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  document.querySelectorAll('[data-guckt]').forEach(x => { x.innerHTML = S.guckt; });

  /* Wünsche */
  function wuensche() {
    el('wunsch-ort').textContent = S.automat(ort).name;
    el('wunsch-start').innerHTML = S.wunschZeilen(S.wuensche(ort).slice(0, 4));
  }
  el('wunsch-formular').addEventListener('submit', e => {
    e.preventDefault();
    if (S.wunschHinzufuegen(ort, el('wunsch-text').value)) el('wunsch-text').value = '';
  });

  function zeichnen() { automat(); wuensche(); }
  window.addEventListener('pickd-update', zeichnen);
  zeichnen();
})();
