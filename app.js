(function () {
  'use strict';
  var CERTS = window.PREUVE_CERTS || [];
  var SEED = window.PREUVE_SEED || {};
  var KEY = 'preuve-certifs-v1';
  var state = loadState();
  var ui = { tab: 'dashboard', filter: 'all', query: '', oppCat: 'all' };
  var toastTimer = null;
  var VEILLE = window.PREUVE_VEILLE || [];
  var AGENDA = window.PREUVE_AGENDA || [];
  var OPPS = window.PREUVE_OPPORTUNITES || [];
  var ECO = window.PREUVE_ECOSYSTEME || { comptes: [], reseaux: [] };
  var MAJ = window.PREUVE_MAJ || '';

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function todayLocal() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function monthYear(iso) {
    if (!iso) return 'date à préciser';
    var d = new Date(iso + 'T12:00:00');
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  }
  function dateFr(iso) {
    if (!iso) return 'date non renseignée';
    var d = new Date(iso + 'T12:00:00');
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
  function blankItem() { return { done: false, date: '', proof: '', note: '' }; }

  function loadState() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    var s = null;
    if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } }
    var fresh = !s || s.v !== 1 || !s.items;
    if (fresh) s = { v: 1, items: {} };
    CERTS.forEach(function (c) {
      if (!s.items[c.id]) s.items[c.id] = blankItem();
    });
    if (fresh) {
      Object.keys(SEED).forEach(function (id) {
        if (s.items[id]) Object.assign(s.items[id], clone(SEED[id]));
      });
    }
    return s;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { toast('Stockage local indisponible : la progression ne sera pas conservée.'); }
  }
  function doneCerts() { return CERTS.filter(function (c) { return state.items[c.id] && state.items[c.id].done; }); }
  function proofCount() { return doneCerts().filter(function (c) { return !!safeUrl(state.items[c.id].proof); }).length; }

  function nextCert() {
    var core = CERTS.filter(function (c) { return c.group === 'priorite' && !state.items[c.id].done; });
    core.sort(function (a, b) { return (a.minutes || 9999) - (b.minutes || 9999); });
    if (core.length) return core[0];
    var intl = CERTS.filter(function (c) { return c.group === 'international' && !state.items[c.id].done; });
    intl.sort(function (a, b) { return (a.minutes || 99999) - (b.minutes || 99999) || a.order - b.order; });
    return intl[0] || null;
  }

  function toast(msg) {
    var el = $('toast'); if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function renderTabs() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      var active = b.dataset.tab === ui.tab;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.page'), function (p) {
      p.classList.toggle('active', p.id === 'page-' + ui.tab);
    });
  }

  function renderHeader() {
    var done = doneCerts().length, total = CERTS.length;
    $('heroNum').textContent = done + ' / ' + total;
    $('heroProgress').style.width = (total ? Math.round(done / total * 100) : 0) + '%';
    $('heroNote').textContent = done + ' confirmé' + (done > 1 ? 's' : '') + ' · ' + (total - done) + ' à faire ou à confirmer';
    $('topCount').textContent = total + ' parcours · 1 seul dossier';
    $('tabParcoursCount').textContent = total;
    $('tabDoneCount').textContent = done;
  }

  function renderStats() {
    var done = doneCerts();
    var core = CERTS.filter(function (c) { return c.group === 'priorite'; });
    var intl = CERTS.filter(function (c) { return c.group === 'international'; });
    var uni = CERTS.filter(function (c) { return c.group === 'universite'; });
    var coreDone = core.filter(function (c) { return state.items[c.id].done; }).length;
    var intlDone = intl.filter(function (c) { return state.items[c.id].done; }).length;
    var uniDone = uni.filter(function (c) { return state.items[c.id].done; }).length;
    var stats = [
      { b: done.length + ' / ' + CERTS.length, s: 'parcours confirmés' },
      { b: coreDone + ' / ' + core.length, s: 'priorité IA' },
      { b: intlDone + ' / ' + intl.length, s: 'parcours internationaux' },
      { b: uniDone + ' / ' + uni.length, s: 'diplômes gratuits' },
      { b: proofCount() + ' / ' + done.length, s: 'preuves avec lien' }
    ];
    $('dashStats').innerHTML = stats.map(function (x) {
      return '<div class="stat"><b>' + esc(x.b) + '</b><span>' + esc(x.s) + '</span></div>';
    }).join('');
  }

  function renderNext() {
    var c = nextCert();
    var mount = $('nextMount');
    if (!c) {
      mount.innerHTML = '<div class="panel next"><p class="eyebrow">Bravo</p><h3>Tous les parcours recensés sont confirmés.</h3><p>Tu peux maintenant vérifier les liens de preuve et publier ton dossier.</p><button class="btn primary" data-action="tab" data-tab="assemblage">Ouvrir mon dossier</button></div>';
      return;
    }
    var isCore = c.group === 'priorite';
    mount.innerHTML = '<div class="panel next"><p class="eyebrow">' + (isCore ? 'Prochain maillon · priorité IA' : 'Prochain maillon · international') + '</p>' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<div class="next-meta"><span class="tag">' + esc(c.org) + '</span><span class="tag wait">' + esc(c.duration) + '</span><span class="tag">' + esc(c.credential) + '</span></div>' +
      '<p>' + esc(c.why) + '</p>' +
      '<div class="actions"><a class="btn primary" href="' + esc(safeUrl(c.url)) + '" target="_blank" rel="noopener noreferrer">Ouvrir le parcours ↗</a><button class="btn ghost" type="button" data-action="toggle" data-id="' + esc(c.id) + '">Je l’ai terminé</button></div></div>';
  }

  function renderRoadmap() {
    var core = CERTS.filter(function (c) { return c.group === 'priorite'; });
    var remaining = core.filter(function (c) { return !state.items[c.id].done; }).sort(function (a, b) { return (a.minutes || 99999) - (b.minutes || 99999); });
    if (!remaining.length) { $('roadmap').innerHTML = '<div class="step"><div class="n">✓</div><div><b>Priorité IA terminée</b><span>Passe aux parcours internationaux.</span></div></div>'; return; }
    $('roadmap').innerHTML = remaining.slice(0, 5).map(function (c, i) {
      return '<div class="step"><div class="n">' + (i + 1) + '</div><div><b>' + esc(c.title) + '</b><span>' + esc(c.org) + '</span></div><div class="min">' + esc(c.duration) + '</div></div>';
    }).join('');
  }
  function updateFilters() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-action="filter"]'), function (b) { b.classList.toggle('active', b.dataset.filter === ui.filter); });
  }

  function cardHTML(c) {
    var e = state.items[c.id];
    var status = e.done ? '<span class="status done">✓ Confirmé</span>' : '<span class="status todo">Non confirmé</span>';
    var proof = '';
    if (e.done) {
      var bad = e.proof && !safeUrl(e.proof);
      var hint = e.proof ? (bad ? 'Le lien doit commencer par https:// ou http://.' : 'Lien de preuve ajouté : il sera repris dans ton dossier.') : 'Ajoute le lien vérifiable de ton badge lorsqu’il arrive par e-mail.';
      proof = '<div class="proofbox">' +
        '<div class="proofrow"><div><label for="date-' + esc(c.id) + '">Date de fin</label><input class="field" id="date-' + esc(c.id) + '" type="date" data-field="date" data-id="' + esc(c.id) + '" value="' + esc(e.date || '') + '"></div>' +
        '<div><label for="proof-' + esc(c.id) + '">URL de vérification</label><input class="field" id="proof-' + esc(c.id) + '" type="url" inputmode="url" placeholder="https://…" data-field="proof" data-id="' + esc(c.id) + '" value="' + esc(e.proof || '') + '"></div></div>' +
        '<div><label for="note-' + esc(c.id) + '">Note / organisme émetteur</label><input class="field" id="note-' + esc(c.id) + '" type="text" placeholder="Ex. badge reçu par e-mail" data-field="note" data-id="' + esc(c.id) + '" value="' + esc(e.note || '') + '"></div>' +
        '<div class="hint' + (bad ? ' bad' : '') + '">' + esc(hint) + '</div></div>';
    }
    return '<article class="cert' + (e.done ? ' done' : '') + '" id="cert-' + esc(c.id) + '">' +
      '<div class="cert-top"><div><div class="org">' + esc(c.org) + '</div><h3>' + esc(c.title) + '</h3></div>' + status + '</div>' +
      '<p class="why">' + esc(c.why) + '</p>' +
      '<div class="meta"><span class="tag">' + esc(c.duration) + '</span><span class="tag">' + esc(c.credential) + '</span></div>' +
      '<div class="bottom"><a class="btn small ghost" href="' + esc(safeUrl(c.url)) + '" target="_blank" rel="noopener noreferrer">Ouvrir le parcours ↗</a>' +
      '<button class="btn small ' + (e.done ? 'ghost' : 'primary') + '" type="button" data-action="toggle" data-id="' + esc(c.id) + '">' + (e.done ? 'Annuler la confirmation' : 'Je l’ai terminé') + '</button></div>' + proof + '</article>';
  }

  function filteredCerts() {
    var q = (ui.query || '').trim().toLowerCase();
    return CERTS.filter(function (c) {
      if (ui.filter === 'priorite' && c.group !== 'priorite') return false;
      if (ui.filter === 'international' && c.group !== 'international') return false;
      if (ui.filter === 'universite' && c.group !== 'universite') return false;
      if (ui.filter === 'todo' && state.items[c.id].done) return false;
      if (!q) return true;
      return [c.title, c.org, c.credential, c.why, c.group].join(' ').toLowerCase().indexOf(q) !== -1;
    }).sort(function (a, b) { return a.order - b.order; });
  }
  function renderCertGrid() {
    var list = filteredCerts();
    $('certCount').textContent = list.length + ' parcours affiché' + (list.length > 1 ? 's' : '');
    $('certGrid').innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="empty">Aucun parcours ne correspond à ce filtre.<br>Essaie « Toutes » ou change la recherche.</div>';
  }

  function buildSummary() {
    var done = doneCerts();
    if (!done.length) return 'Aucun parcours confirmé pour le moment.\n\nCoche « Je l’ai terminé » sur un parcours, ajoute la date et le lien de preuve : le résumé se construira ici.';
    var lines = ['Formation continue — badges et certificats de complétion', ''];
    done.forEach(function (c) {
      var e = state.items[c.id];
      lines.push('• ' + c.credential + ' — ' + c.org + ', ' + c.title + ' (' + monthYear(e.date) + ').');
      if (safeUrl(e.proof)) lines.push('  Preuve : ' + e.proof);
    });
    lines.push('', 'Ces éléments sont des badges, attestations ou certificats de complétion. Ce ne sont pas des certifications professionnelles réglementées ni des diplômes.');
    return lines.join('\n');
  }

  function renderAssembly() {
    var done = doneCerts();
    $('doneCount').textContent = done.length + ' confirmé' + (done.length > 1 ? 's' : '');
    $('proofList').innerHTML = done.length ? done.map(function (c) {
      var e = state.items[c.id];
      var proof = safeUrl(e.proof) ? '<a href="' + esc(e.proof) + '" target="_blank" rel="noopener noreferrer">Ouvrir la preuve ↗</a>' : '<span class="tag warn">Lien à ajouter</span>';
      return '<div class="proof-item"><b>' + esc(c.title) + '</b><span>' + esc(c.org) + ' · ' + esc(c.credential) + ' · ' + esc(dateFr(e.date)) + '</span><br>' + proof + (e.note ? '<div class="muted" style="font-size:11px;margin-top:5px">' + esc(e.note) + '</div>' : '') + '</div>';
    }).join('') : '<div class="empty">Aucune preuve pour l’instant.</div>';
    $('summaryText').textContent = buildSummary();
    renderPrintSheet();
  }

  function renderPrintSheet() {
    var done = doneCerts();
    var date = new Date().toLocaleDateString('fr-FR');
    var body = done.length ? done.map(function (c) {
      var e = state.items[c.id];
      return '<div class="print-entry"><b>' + esc(c.title) + ' — ' + esc(c.org) + '</b>' + esc(c.credential) + ' · terminé le ' + esc(dateFr(e.date)) + (safeUrl(e.proof) ? '<br>Preuve : ' + esc(e.proof) : '<br>Lien de preuve non renseigné') + (e.note ? '<br>Note : ' + esc(e.note) : '') + '</div>';
    }).join('') : '<p>Aucune preuve confirmée.</p>';
    $('printSheet').innerHTML = '<div class="print-title">Dossier de preuves — David Endene</div><div class="print-sub">Extrait PREUVE le ' + esc(date) + ' · ' + done.length + ' parcours confirmé' + (done.length > 1 ? 's' : '') + '</div>' + body + '<p class="print-note">Ces badges, attestations ou certificats de complétion ne sont pas des diplômes ni des certifications professionnelles réglementées.</p>';
  }


  // ----- PREUVE v0.2 : agenda, opportunités, écosystème, veille -----
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  function dateShort(iso) {
    if (!iso) return '—';
    var p = String(iso).split('-');
    if (p.length < 3) return iso;
    return Number(p[2]) + ' ' + (MOIS[parseInt(p[1], 10) - 1] || '') + ' ' + p[0];
  }
  function daysLeft(iso) {
    if (!iso) return null;
    var t = new Date(iso + 'T23:59:59').getTime();
    if (isNaN(t)) return null;
    return Math.ceil((t - Date.now()) / 86400000);
  }
  function countdown(iso) {
    var d = daysLeft(iso);
    if (d === null) return '';
    if (d < 0) return 'date passée';
    if (d === 0) return 'aujourd’hui';
    return 'dans ' + d + ' jour' + (d > 1 ? 's' : '');
  }

  function renderAgenda() {
    var mount = $('agendaList'); if (!mount) return;
    var list = AGENDA.slice().sort(function (x, y) { return String(x.date).localeCompare(String(y.date)); });
    mount.innerHTML = list.map(function (e) {
      return '<article class="ev">' +
        '<div class="ev-date"><b>' + esc(dateShort(e.date)) + '</b><span>' + esc(countdown(e.date)) + '</span></div>' +
        '<div class="ev-body"><div class="ev-top"><h3>' + esc(e.title) + '</h3><span class="tag">' + esc(e.mode) + '</span></div>' +
        '<div class="muted" style="font-size:12px;margin:2px 0 8px">' + esc(e.org) + '</div>' +
        '<div class="ev-meta"><span class="tag ok">' + esc(e.price) + '</span><span class="tag">' + esc(e.lang) + '</span><span class="tag">' + esc(e.time) + '</span></div>' +
        '<p class="why">' + esc(e.why) + '</p>' +
        '<div class="actions"><a class="btn small ghost" href="' + esc(safeUrl(e.url)) + '" target="_blank" rel="noopener noreferrer">S’inscrire / voir ↗</a></div></div></article>';
    }).join('');
  }

  function oppCats() {
    var out = ['all'];
    OPPS.forEach(function (o) { if (out.indexOf(o.cat) === -1) out.push(o.cat); });
    return out;
  }
  function renderOppFilters() {
    var mount = $('oppFilters'); if (!mount) return;
    mount.innerHTML = oppCats().map(function (c) {
      return '<button class="filter' + (ui.oppCat === c ? ' active' : '') + '" data-action="oppcat" data-cat="' + esc(c) + '">' + esc(c === 'all' ? 'Toutes' : c) + '</button>';
    }).join('');
  }
  function renderOpps() {
    var mount = $('oppList'); if (!mount) return;
    var list = OPPS.filter(function (o) { return ui.oppCat === 'all' || o.cat === ui.oppCat; });
    mount.innerHTML = list.length ? list.map(function (o) {
      var cd = o.deadline ? countdown(o.deadline) : '';
      return '<article class="ev">' +
        '<div class="ev-date"><b>' + esc(o.deadline ? dateShort(o.deadline) : 'Sans date') + '</b><span>' + esc(cd || 'à ton rythme') + '</span></div>' +
        '<div class="ev-body"><div class="ev-top"><h3>' + esc(o.title) + '</h3><span class="tag">' + esc(o.cat) + '</span></div>' +
        '<div class="muted" style="font-size:12px;margin:2px 0 8px">' + esc(o.org) + '</div>' +
        '<div class="ev-meta"><span class="tag ok">' + esc(o.gain) + '</span></div>' +
        '<p class="why">' + esc(o.detail) + '</p>' +
        '<p class="why" style="color:#9fe8d0"><b>Pour toi :</b> ' + esc(o.why) + '</p>' +
        '<div class="actions"><a class="btn small ghost" href="' + esc(safeUrl(o.url)) + '" target="_blank" rel="noopener noreferrer">Ouvrir la source ↗</a></div></div></article>';
    }).join('') : '<div class="empty">Aucune opportunité dans cette catégorie.</div>';
  }

  function renderEco() {
    var c = $('ecoComptes');
    if (c) {
      c.innerHTML = (ECO.comptes || []).map(function (x) {
        return '<div class="eco-item"><b>' + esc(x.name) + '</b><span class="st">' + esc(x.statut) + '</span>' +
          '<div class="muted" style="font-size:12px">' + (x.compte && x.compte !== '—' ? esc(x.compte) + ' · ' : '') + esc(x.use) + '</div></div>';
      }).join('');
    }
    var r = $('ecoReseaux');
    if (r) {
      r.innerHTML = (ECO.reseaux || []).map(function (x) {
        return '<article class="ev"><div class="ev-date"><b>Réseau</b><span>lien direct</span></div>' +
          '<div class="ev-body"><div class="ev-top"><h3>' + esc(x.name) + '</h3></div>' +
          '<p class="why">' + esc(x.detail) + '</p>' +
          '<p class="why" style="color:#9fe8d0"><b>Pour toi :</b> ' + esc(x.why) + '</p>' +
          '<div class="actions"><a class="btn small ghost" href="' + esc(safeUrl(x.url)) + '" target="_blank" rel="noopener noreferrer">Ouvrir ↗</a></div></div></article>';
      }).join('');
    }
  }

  function renderVeille() {
    var mount = $('veilleList'); if (!mount) return;
    mount.innerHTML = VEILLE.map(function (v) {
      return '<article class="ev"><div class="ev-date"><b>' + esc(dateShort(v.date)) + '</b><span>' + esc(v.cat) + '</span></div>' +
        '<div class="ev-body"><div class="ev-top"><h3>' + esc(v.title) + '</h3><span class="tag">' + esc(v.cat) + '</span></div>' +
        '<p class="why">' + esc(v.detail) + '</p>' +
        '<p class="why" style="color:#9fe8d0"><b>Pour toi :</b> ' + esc(v.use) + '</p>' +
        '<div class="actions"><a class="btn small ghost" href="' + esc(safeUrl(v.url)) + '" target="_blank" rel="noopener noreferrer">Source ↗</a></div></div></article>';
    }).join('');
  }

  function renderCounts() {
    if ($('tabAgendaCount')) $('tabAgendaCount').textContent = AGENDA.length;
    if ($('tabOppsCount')) $('tabOppsCount').textContent = OPPS.length;
    if ($('tabVeilleCount')) $('tabVeilleCount').textContent = VEILLE.length;
    if ($('majTag') && MAJ) $('majTag').textContent = 'v0.2 · ' + MAJ;
  }

  function renderAll() {
    renderHeader(); renderStats(); renderNext(); renderRoadmap(); updateFilters(); renderCertGrid(); renderAssembly(); renderTabs();
    renderAgenda(); renderOppFilters(); renderOpps(); renderEco(); renderVeille(); renderCounts();
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('Résumé copié.'); }, function () { fallbackCopy(text); });
    } else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Résumé copié.'); } catch (e) { toast('Copie impossible : sélectionne le texte manuellement.'); }
    document.body.removeChild(ta);
  }
  function downloadBlob(blob, filename) {
    var a = document.createElement('a'); var url = URL.createObjectURL(blob);
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  function exportJson() {
    downloadBlob(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), 'PREUVE-dossier-' + todayLocal() + '.json');
    toast('Dossier JSON exporté.');
  }
  function importJson(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var obj = JSON.parse(String(reader.result || ''));
        if (!obj || obj.v !== 1 || !obj.items) throw new Error('format');
        CERTS.forEach(function (c) {
          var src = obj.items[c.id] || {};
          state.items[c.id] = { done: !!src.done, date: String(src.date || ''), proof: String(src.proof || ''), note: String(src.note || '') };
        });
        save(); renderAll(); toast('Dossier importé.');
      } catch (e) { toast('Fichier invalide : utilise un export JSON de PREUVE.'); }
    };
    reader.readAsText(file);
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'tab') { ui.tab = el.getAttribute('data-tab'); renderTabs(); if (ui.tab === 'assemblage') renderAssembly(); }
    else if (action === 'filter') { ui.filter = el.getAttribute('data-filter'); updateFilters(); renderCertGrid(); }
    else if (action === 'show-intl') { ui.tab = 'parcours'; ui.filter = 'international'; ui.query = ''; $('certSearch').value = ''; renderAll(); document.querySelector('.tabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (action === 'show-uni') { ui.tab = 'parcours'; ui.filter = 'universite'; ui.query = ''; $('certSearch').value = ''; renderAll(); document.querySelector('.tabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (action === 'oppcat') { ui.oppCat = el.getAttribute('data-cat'); renderOppFilters(); renderOpps(); }
    else if (action === 'toggle') {
      var id = el.getAttribute('data-id'); var item = state.items[id]; if (!item) return;
      if (item.done) { item.done = false; toast('Confirmation retirée.'); }
      else { item.done = true; if (!item.date) item.date = todayLocal(); toast('Parcours confirmé. Ajoute le lien de preuve dès que possible.'); }
      save(); renderAll();
      if (item.done) setTimeout(function () { var f = $('proof-' + id); if (f) f.focus({ preventScroll: true }); }, 80);
    }
    else if (action === 'copy') copyText(buildSummary());
    else if (action === 'download-txt') { downloadBlob(new Blob([buildSummary()], { type: 'text/plain;charset=utf-8' }), 'PREUVE-resume-' + todayLocal() + '.txt'); toast('Résumé .txt téléchargé.'); }
    else if (action === 'export') exportJson();
    else if (action === 'import') $('importFile').click();
    else if (action === 'print') { if (!doneCerts().length) { toast('Ajoute d’abord au moins une preuve confirmée.'); return; } renderPrintSheet(); window.print(); }
  });

  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.id === 'certSearch') { ui.query = el.value; renderCertGrid(); return; }
    if (el.hasAttribute && el.hasAttribute('data-field')) {
      var id = el.getAttribute('data-id'), field = el.getAttribute('data-field');
      if (state.items[id] && ['date', 'proof', 'note'].indexOf(field) !== -1) { state.items[id][field] = el.value; save(); renderAssembly(); if (field === 'proof') renderCertGridLiteHint(id); }
    }
  });
  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'importFile' && ev.target.files && ev.target.files[0]) { importJson(ev.target.files[0]); ev.target.value = ''; }
    else if (ev.target && ev.target.hasAttribute && ev.target.hasAttribute('data-field') && ev.target.getAttribute('data-field') === 'proof') { renderCertGrid(); }
  });
  function renderCertGridLiteHint(id) {
    var input = $('proof-' + id); if (!input) return;
    var box = input.closest('.proofbox'); if (!box) return;
    var hint = box.querySelector('.hint'); if (!hint) return;
    var v = input.value;
    if (!v) { hint.textContent = 'Ajoute le lien vérifiable de ton badge lorsqu’il arrive par e-mail.'; hint.classList.remove('bad'); }
    else if (!safeUrl(v)) { hint.textContent = 'Le lien doit commencer par https:// ou http://.'; hint.classList.add('bad'); }
    else { hint.textContent = 'Lien de preuve ajouté : il sera repris dans ton dossier.'; hint.classList.remove('bad'); }
  }

  renderAll();
})();
