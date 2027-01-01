/* =========================================================
   PICKD – Kunden-Seite
   Karte · Automaten-Ansicht · Filter · Suche · Favoriten ·
   nächster Automat (GPS) · Produktdetails · Wünsche
   ========================================================= */
(function () {
  const S = window.PICKD;
  const KATEGORIEN = ['Riegel', 'Snack', 'Gekühlt', 'Getränk'];
  const KATEGORIE_TITEL = { Riegel: 'Riegel', Snack: 'Snacks', Gekühlt: 'Gekühlt', Getränk: 'Getränke' };

  let aktiveFilter = [];
  let suche = '';
  let standort = null; // [breite, länge], wenn die Kundin/der Kunde den Standort freigibt
  let aktuellerAutomat = null;
  let karte = null;
  const marker = {};

  S.kopfEinrichten();

  /* ---------- Zählen: was ist in einem Automaten verfügbar? ---------- */
  function zaehle(automatId) {
    const z = { ok: 0, fast: 0, leer: 0, passend: 0 };
    S.sortiment(automatId).forEach(id => {
      const n = S.bestand(automatId, id);
      z[S.status(n)]++;
      if (n > 0 && passt(S.produkt(id))) z.passend++;
    });
    return z;
  }

  /* ---------- Passt ein Produkt zu Filtern, Favoriten und Suche? ---------- */
  function normalisieren(text) {
    return text.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  }
  function sucheTrifft(p) {
    if (!suche) return true;
    const text = normalisieren(p.name + ' ' + p.kategorie + ' ' + KATEGORIE_TITEL[p.kategorie]);
    return normalisieren(suche).split(/\s+/).filter(Boolean).every(wort => text.includes(wort));
  }
  function passt(p) {
    const labelFilter = aktiveFilter.filter(f => f !== 'favorit' && f !== 'angebot');
    return S.passtZuFiltern(p, labelFilter) &&
      (!aktiveFilter.includes('favorit') || S.istFavorit(p.id)) &&
      (!aktiveFilter.includes('angebot') || p.angebot) &&
      sucheTrifft(p);
  }
  function filterAktiv() { return aktiveFilter.length > 0 || suche !== ''; }

  /* ---------- Filter ---------- */
  function filterZeichnen() {
    document.querySelectorAll('[data-filterleiste]').forEach(leiste => {
      leiste.innerHTML = S.FILTER.concat({ key: 'angebot', text: 'Angebote' }, { key: 'favorit', text: 'Favoriten' }).map(f =>
        `<button class="chip" data-filter="${f.key}" aria-pressed="${aktiveFilter.includes(f.key)}">${f.text}</button>`
      ).join('') + (aktiveFilter.length ? '<button class="chip chip-leeren" data-filter-leeren>Filter löschen</button>' : '');
    });
  }
  document.addEventListener('click', e => {
    const chip = e.target.closest('[data-filter]');
    if (chip) {
      const key = chip.dataset.filter;
      aktiveFilter = aktiveFilter.includes(key) ? aktiveFilter.filter(k => k !== key) : aktiveFilter.concat(key);
      allesNeuZeichnen();
    }
    if (e.target.closest('[data-filter-leeren]')) { aktiveFilter = []; allesNeuZeichnen(); }
  });

  /* ---------- Suche ---------- */
  // Startseite und Automaten-Ansicht haben je ein Suchfeld, beide zeigen dasselbe
  const suchfelder = document.querySelectorAll('[data-suche]');
  suchfelder.forEach(feld => feld.addEventListener('input', () => {
    suche = feld.value.trim();
    suchfelder.forEach(f => { if (f !== feld) f.value = feld.value; });
    allesNeuZeichnen();
  }));

  /* ---------- Karte ---------- */
  function karteStarten() {
    if (typeof L === 'undefined') {
      document.getElementById('karte').innerHTML = '<div class="leer-hinweis">Karte konnte nicht geladen werden (keine Internetverbindung?).</div>';
      return;
    }
    karte = L.map('karte', { scrollWheelZoom: true }).setView(S.config.karte.zentrum, S.config.karte.zoom);
    const kacheln = L.tileLayer(S.config.karte.kacheln, { maxZoom: 19, attribution: S.config.karte.quelle }).addTo(karte);
    // Falls die Kartenbilder blockiert werden (z.B. Datei per Doppelklick geöffnet), auf Ersatz-Karte wechseln
    let fehler = 0;
    kacheln.on('tileerror', () => {
      if (++fehler !== 3 || !S.config.karte.ersatzKacheln) return;
      karte.removeLayer(kacheln);
      L.tileLayer(S.config.karte.ersatzKacheln, { maxZoom: 19, attribution: S.config.karte.ersatzQuelle }).addTo(karte);
    });

    S.alleAutomaten().forEach(a => {
      marker[a.id] = L.marker(a.koordinaten, { icon: pinIcon(a), title: a.name, riseOnHover: true })
        .addTo(karte)
        .bindTooltip(a.name, { direction: 'top', offset: [0, -48] })
        .on('click', () => { location.hash = '#/automat/' + a.id; });
    });
  }

  // Ausschnitt so wählen, dass alle Automaten sichtbar sind – erst wenn die Karte sichtbar ist
  let karteEingepasst = false;
  function karteEinpassen() {
    if (!karte || !document.getElementById('karte').offsetWidth) return;
    karte.invalidateSize();
    if (!karteEingepasst) {
      karte.fitBounds(S.alleAutomaten().map(a => a.koordinaten), { padding: [40, 40] });
      karteEingepasst = true;
    }
  }

  function pinIcon(a) {
    const z = zaehle(a.id);
    const zahl = filterAktiv() ? z.passend : z.ok + z.fast;
    const gedimmt = filterAktiv() && !z.passend;
    return L.divIcon({
      className: 'pin-huelle',
      html: `<div class="pin ${gedimmt ? 'gedimmt' : ''}"><b>${zahl}</b></div>`,
      iconSize: [44, 44], iconAnchor: [22, 50]
    });
  }

  function karteAktualisieren() {
    if (!karte) return;
    S.alleAutomaten().forEach(a => marker[a.id] && marker[a.id].setIcon(pinIcon(a)));
  }

  /* ---------- Liste neben der Karte ---------- */
  function listeZeichnen() {
    const aktiv = filterAktiv();
    const automaten = S.alleAutomaten().map(a => ({ a, z: zaehle(a.id), km: standort ? entfernungKm(standort, a.koordinaten) : null }));
    // Mit Standort: nach Entfernung sortieren (passende zuerst), sonst nach Anzahl passender Produkte
    if (standort) automaten.sort((x, y) => (aktiv ? (y.z.passend > 0) - (x.z.passend > 0) : 0) || x.km - y.km);
    else if (aktiv) automaten.sort((x, y) => y.z.passend - x.z.passend);
    const naechster = standort && automaten.find(x => !aktiv || x.z.passend);
    document.getElementById('liste-titel').textContent = aktiv
      ? 'Automaten mit passenden Produkten' : 'Alle Automaten (' + automaten.length + ')';

    const keinTreffer = aktiv && automaten.every(x => !x.z.passend);
    const keinTrefferText = suche
      ? `Gerade hat kein Automat „${S.esc(suche)}“${aktiveFilter.length ? ' passend zu deinen Filtern' : ''} vorrätig.`
      : 'Gerade gibt es kein Produkt, das zu <strong>allen</strong> gewählten Filtern passt. Probier weniger Filter.';
    document.getElementById('automaten-liste').innerHTML = (keinTreffer
      ? `<p class="leer-hinweis">${keinTrefferText}</p>` : '') +
      automaten.map(({ a, z, km }) => {
      const typ = S.typen[a.typ];
      const gedimmt = aktiv && !z.passend;
      const istNaechster = naechster && naechster.a.id === a.id;
      const entfernung = km != null ? `<span class="entfernung">${istNaechster ? 'Am nächsten · ' : ''}${entfernungText(km)}</span> · ` : '';
      const zeile = aktiv
        ? `<div class="ampel"><span><i class="punkt ${z.passend ? 'ok' : 'leer'}"></i>${z.passend} passende${z.passend === 1 ? 's' : ''} Produkt${z.passend === 1 ? '' : 'e'} verfügbar</span></div>`
        : `<div class="ampel"><span><i class="punkt ok"></i>${z.ok} verfügbar</span>${z.fast ? `<span><i class="punkt fast"></i>${z.fast} fast leer</span>` : ''}${z.leer ? `<span><i class="punkt leer"></i>${z.leer} ausverkauft</span>` : ''}</div>`;
      return `<a class="automat-karte ${gedimmt ? 'gedimmt' : ''}" href="#/automat/${a.id}">
        <div><div class="titel">${S.esc(a.name)}</div><div class="info">${entfernung}${typ.name} · ${S.esc(a.adresse)}</div>${zeile}</div>
        <div class="auslage">${auslage(a.id)}</div></a>`;
    }).join('');
  }

  // Ein paar Snacks, die dort gerade da sind (passend zu Suche und Filter):
  // aus jeder Kategorie eines, Besonderheiten des Standorts zuerst
  const selten = id => S.alleAutomaten().filter(a => S.sortiment(a.id).includes(id)).length;
  function auslage(automatId) {
    const da = S.sortiment(automatId).filter(id => S.bestand(automatId, id) > 0).map(S.produkt).filter(passt);
    const stapel = ['Gekühlt', 'Riegel', 'Getränk', 'Snack'].map(k => da.filter(p => p.kategorie === k).sort((x, y) => selten(x.id) - selten(y.id)));
    const wahl = [];
    while (wahl.length < 4 && stapel.some(s => s.length)) stapel.forEach(s => s.length && wahl.push(s.shift()));
    return S.auslage(wahl.slice(0, 4));
  }

  /* ---------- Nächster Automat (Standort per GPS) ---------- */
  function entfernungKm(von, nach) {
    const rad = x => x * Math.PI / 180;
    const dLat = rad(nach[0] - von[0]), dLon = rad(nach[1] - von[1]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(von[0])) * Math.cos(rad(nach[0])) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
  }
  function entfernungText(km) {
    return km < 1 ? Math.round(km * 1000 / 10) * 10 + ' m' : S.zahl(km, 1) + ' km';
  }

  let standortMarker = null;
  const standortKnopf = document.getElementById('standort-knopf');
  const standortHinweis = document.getElementById('standort-hinweis');
  function hinweis(text) {
    standortHinweis.textContent = text;
    standortHinweis.classList.toggle('versteckt', !text);
  }
  standortKnopf.addEventListener('click', () => {
    if (!navigator.geolocation) { hinweis('Dein Browser kann den Standort leider nicht bestimmen.'); return; }
    standortKnopf.disabled = true;
    hinweis('Standort wird bestimmt …');
    navigator.geolocation.getCurrentPosition(pos => {
      standortKnopf.disabled = false;
      standort = [pos.coords.latitude, pos.coords.longitude];
      hinweis('');
      listeZeichnen();
      if (karte) {
        if (standortMarker) standortMarker.setLatLng(standort);
        else standortMarker = L.marker(standort, {
          icon: L.divIcon({ className: 'pin-huelle', html: '<div class="ich-punkt"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }),
          title: 'Dein Standort', zIndexOffset: 1000
        }).addTo(karte).bindTooltip('Du bist hier');
        // Ausschnitt: eigener Standort + nächster (passender) Automat
        const aktiv = filterAktiv();
        const ziel = S.alleAutomaten()
          .filter(a => !aktiv || zaehle(a.id).passend)
          .sort((x, y) => entfernungKm(standort, x.koordinaten) - entfernungKm(standort, y.koordinaten))[0];
        if (ziel) karte.fitBounds([standort, ziel.koordinaten], { padding: [60, 60], maxZoom: 16 });
        else karte.setView(standort, 14);
      }
    }, fehler => {
      standortKnopf.disabled = false;
      hinweis(fehler.code === 1
        ? 'Standort nicht freigegeben. Erlaube den Zugriff im Browser, um den nächsten Automaten zu sehen.'
        : 'Standort konnte nicht bestimmt werden. Bitte später nochmal versuchen.');
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  });

  /* ---------- Automaten-Ansicht ---------- */
  const ortText = t => S.esc(t).replace(/St\. /g, 'St.\u00a0'); // „St. Pölten“ nicht umbrechen
  function automatZeichnen() {
    const a = S.automat(aktuellerAutomat);
    if (!a) { location.hash = '#/'; return; }
    const z = zaehle(a.id);
    const route = `https://www.google.com/maps/dir/?api=1&destination=${a.koordinaten[0]},${a.koordinaten[1]}`;
    document.title = a.name + ' – ' + S.config.firmenname;

    document.getElementById('automat-kopf').innerHTML = `
      <a class="link" href="#/">Alle Automaten</a>
      <h1>${ortText(a.name)}</h1>
      <p>${S.typen[a.typ].name} · ${ortText(a.adresse)}</p>
      <p>${S.esc(a.beschreibung || '')}</p>
      <div class="ampel"><span><i class="punkt ok"></i>${z.ok} verfügbar</span><span><i class="punkt fast"></i>${z.fast} fast leer</span><span><i class="punkt leer"></i>${z.leer} ausverkauft</span></div>
      <a class="link" href="${route}" target="_blank" rel="noopener">Route anzeigen</a>`;

    // Ein Regal pro Kategorie, verfügbare Produkte zuerst
    const produkte = S.sortiment(a.id).map(id => S.produkt(id)).filter(passt);
    let html = '';
    KATEGORIEN.forEach(kat => {
      const liste = produkte.filter(p => p.kategorie === kat)
        .sort((x, y) => (S.bestand(a.id, y.id) > 0) - (S.bestand(a.id, x.id) > 0) || x.name.localeCompare(y.name));
      if (!liste.length) return;
      html += `<h2 class="regal-titel">${KATEGORIE_TITEL[kat]}</h2><div class="regal">` +
        liste.map(p => {
          const n = S.bestand(a.id, p.id);
          const info = [S.portionText(p)].concat(S.labels(p).map(l => l.text), S.istFavorit(p.id) ? 'Favorit' : []).join(' · ');
          return `<button class="produkt-karte ${n ? '' : 'leer'}" data-produkt="${p.id}">
            <span class="stand">${n ? S.produktBild(p) : S.leeresFach}</span>
            <span class="schiene">${S.preisHtml(Object.assign({}, p, { pfand: null }))}</span>
            <span class="daten"><span class="name">${S.esc(p.name)}</span>
              <span class="info">${info}${p.pfand && p.preis != null ? `<br>+ ${S.euro(p.pfand)} Pfand` : ''}</span>
              ${S.statusHtml(n)}</span>
          </button>`;
        }).join('') + '</div>';
    });
    document.getElementById('automat-produkte').innerHTML = html ||
      `<p class="leer-hinweis">Kein Produkt in diesem Automaten passt zu ${suche ? 'deiner Suche' + (aktiveFilter.length ? ' und deinen Filtern' : '') : 'deinen Filtern'}.</p>`;

    wuenscheZeichnen(a);
  }

  /* ---------- Produktwünsche ---------- */
  function wuenscheZeichnen(a) {
    document.getElementById('automat-wuensche').innerHTML = `
      <div><h2>Produkt wünschen</h2><p>Was fehlt dir hier?</p></div>
      <div>
        <form class="wunsch-formular" id="wunsch-form">
          <input id="wunsch-eingabe" aria-label="Produktwunsch" maxlength="60" placeholder="Dein Wunsch" autocomplete="off" required>
          <button type="submit">Wünschen</button>
        </form>
        <ul class="wunsch-liste">${S.wunschZeilen(S.wuensche(a.id))}</ul>
      </div>`;
    document.getElementById('wunsch-form').addEventListener('submit', e => {
      e.preventDefault();
      const eingabe = document.getElementById('wunsch-eingabe');
      if (S.wunschHinzufuegen(a.id, eingabe.value)) eingabe.value = '';
    });
  }
  document.addEventListener('click', e => {
    const like = e.target.closest('[data-like]');
    if (like) S.wunschLiken(like.dataset.like);
  });

  /* ---------- Produkt-Details ---------- */
  function produktOeffnen(id) {
    const p = S.produkt(id);
    const n = p.naehrwerte;
    const faktor = p.portion / 100;
    const einheit100 = p.einheit === 'ml' ? '100\u00a0ml' : '100\u00a0g';
    const zeilen = n ? [
      ['Energie', n.kcal, 'kcal', true], ['Fett', n.fett, 'g'], ['Kohlenhydrate', n.kohlenhydrate, 'g'],
      ['davon Zucker', n.zucker, 'g'], ['Eiweiß', n.eiweiss, 'g', true], ['Salz', n.salz, 'g']
    ] : [];
    const hier = aktuellerAutomat ? S.bestand(aktuellerAutomat, id) : null;
    const andere = S.alleAutomaten().filter(a => a.id !== aktuellerAutomat && S.sortiment(a.id).includes(id));

    document.getElementById('produkt-detail').innerHTML = `
      <div class="stand">${S.produktBild(p)}</div>
      <div class="schiene">${S.preisHtml(p)}</div>
      <div class="detail-text">
      <h2>${S.esc(p.name)}</h2>
      <div class="info"><span>${S.portionText(p)}</span>${hier != null ? S.statusHtml(hier) + (hier ? `<span>noch ${hier} Stück hier</span>` : '') : ''}</div>
      ${S.labelsHtml(p)}
      <button class="favorit-knopf" data-favorit="${p.id}" aria-pressed="${S.istFavorit(id)}">${S.istFavorit(id) ? 'Favorit entfernen' : 'Als Favorit merken'}</button>
      <h3>Nährwerte</h3>
      ${n ? `<table class="tabelle">
        <thead><tr><th><span class="sr-only">Nährwert</span></th><th class="zahl">pro ${einheit100}</th><th class="zahl">pro Packung (${S.portionText(p)})</th></tr></thead>
        <tbody>${zeilen.map(([name, wert, e, hervor]) => `
          <tr class="${hervor ? 'hervor' : ''}"><td>${name}</td><td class="zahl">${S.zahl(wert)} ${e}</td><td class="zahl">${S.zahl(wert * faktor)} ${e}</td></tr>`).join('')}
        </tbody>
      </table>
      <p class="quelle ${p.geprueft ? '' : 'ungeprueft'}">Quelle: ${S.esc(p.quelle)}${p.geprueft ? '' : ' (Richtwert)'}</p>`
      : `<p class="nw-folgen">Nährwerte folgen – das Produkt ist neu im Sortiment.${p.highProteinLautHersteller ? ' „High Protein“ laut Hersteller.' : ''}</p>`}
      ${andere.length ? `<h3>${aktuellerAutomat ? 'Auch erhältlich in' : 'Erhältlich in'}</h3>
        <ul class="verfuegbar-liste">${andere.map(a => `
          <li><a href="#/automat/${a.id}" data-dialog-schliessen><span>${S.esc(a.name)}</span> ${S.statusHtml(S.bestand(a.id, id))}</a></li>`).join('')}
        </ul>` : ''}
      </div>`;
    const dialog = document.getElementById('produkt-dialog');
    if (!dialog.open) dialog.showModal();
  }
  document.addEventListener('click', e => {
    const karteBtn = e.target.closest('[data-produkt]');
    if (karteBtn) produktOeffnen(karteBtn.dataset.produkt);
    const favoritBtn = e.target.closest('[data-favorit]');
    if (favoritBtn) {
      S.favoritUmschalten(favoritBtn.dataset.favorit); // löst pickd-update aus -> Seite wird neu gezeichnet
      produktOeffnen(favoritBtn.dataset.favorit);
    }
    if (e.target.closest('[data-dialog-schliessen]')) document.getElementById('produkt-dialog').close();
  });
  // Klick neben den Dialog schließt ihn
  document.getElementById('produkt-dialog').addEventListener('click', e => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  });

  /* ---------- Navigation (#/ und #/automat/id) ---------- */
  const startTitel = document.title;
  S.startPosition = 0; // wo man auf der Startseite war, damit „Alle Automaten“ dorthin zurückführt
  function route() {
    if (!aktuellerAutomat) S.startPosition = window.scrollY;
    const teile = location.hash.replace(/^#\/?/, '').split('/');
    const istAutomat = teile[0] === 'automat' && teile[1];
    aktuellerAutomat = istAutomat ? teile[1] : null;
    document.getElementById('ansicht-karte').classList.toggle('versteckt', !!istAutomat);
    document.getElementById('ansicht-automat').classList.toggle('versteckt', !istAutomat);
    allesNeuZeichnen();
    if (!istAutomat) { document.title = startTitel; setTimeout(karteEinpassen, 0); }
    window.scrollTo(0, istAutomat ? 0 : S.startPosition);
  }

  function allesNeuZeichnen() {
    filterZeichnen();
    if (aktuellerAutomat) automatZeichnen();
    else { listeZeichnen(); karteAktualisieren(); }
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('pickd-update', allesNeuZeichnen); // z.B. Betreiber hat nachgefüllt

  karteStarten();
  route();
})();
