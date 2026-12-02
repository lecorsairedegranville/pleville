/* News Maritime + Inspection générale — lecture directe dans Supabase */
(function () {
  var SB = 'https://qcbukqknvyzzastjkinp.supabase.co/rest/v1/';
  var KEY = 'sb_publishable_m1EIVNWUOrh2irlj-rDTDQ_pYtsMpRl';
  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
  var ZONES = { france: 'France', manche: 'Manche & mer du Nord', atlantique: 'Atlantique', mediterranee: 'Méditerranée', 'outre-mer': 'Outre-mer', monde: 'Ailleurs dans le monde' };
  var NAT = { 'Actualité': '📰', 'Protection': '🛡️', 'Danger': '⚠️', 'Solution': '💡' };
  var VER = { 'vérifié': ['ok', '✅ Vérifié'], 'à vérifier': ['wait', '🔎 En vérification'], 'anomalie': ['bad', '🚩 Anomalie signalée'], 'corrigé': ['fix', '✏️ Corrigé'] };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function date(d) { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } }
  function get(path) { return fetch(SB + path, { headers: H }).then(function (r) { if (!r.ok) throw r; return r.json(); }); }

  var box = document.getElementById('news');
  if (box) {
    var zone = box.dataset.zone || '';
    var q = 'news_maritime?select=*&order=publie_le.desc,id.desc&limit=80' + (zone ? '&zone=eq.' + encodeURIComponent(zone) : '');
    var all = [], filt = '';
    get(q).then(function (d) { all = d; draw(); }).catch(function () {
      box.innerHTML = '<p class="notice">Les actualités ne se chargent pas pour le moment. Revenez dans quelques minutes.</p>';
    });
    document.querySelectorAll('.nchips button').forEach(function (b) {
      b.onclick = function () { document.querySelectorAll('.nchips button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); filt = b.dataset.f; draw(); };
    });
    function draw() {
      var list = all.filter(function (n) { return !filt || n.nature === filt || (filt === 'anomalie' && n.verification === 'anomalie'); });
      var c = document.getElementById('ncount'); if (c) c.textContent = list.length + ' article' + (list.length > 1 ? 's' : '');
      if (!list.length) { box.innerHTML = '<p class="notice">Aucun article dans cette rubrique pour le moment.</p>'; return; }
      box.innerHTML = list.map(function (n) {
        var v = VER[n.verification] || VER['à vérifier'];
        var rc = n.recoupements || [], ns = 1 + rc.length;
        return '<article id="n' + n.id + '" class="ncard nat-' + esc((n.nature || '').toLowerCase()) + '">' +
          '<div class="nmeta"><span class="nnat">' + (NAT[n.nature] || '📰') + ' ' + esc(n.nature) + '</span>' +
          (zone ? '' : '<a class="nzone" href="/news-maritime' + (n.zone === 'france' || n.zone === 'monde' ? '' : '-' + esc(n.zone)) + '">' + esc(ZONES[n.zone] || n.zone) + '</a>') +
          '<span class="nver ' + v[0] + '" title="' + esc(n.note_inspection || '') + '">' + v[1] + '</span>' +
          '<a class="nsc' + (ns >= 3 ? ' full' : '') + '" href="/le-chapitre" title="Le Chapitre exige 3 sources indépendantes">📚 ' + Math.min(ns, 3) + '/3 sources</a></div>' +
          '<h3>' + esc(n.titre) + '</h3><p class="ndate">' + date(n.publie_le) + ' · ' + esc(n.categorie) + '</p>' +
          '<p>' + esc(n.resume) + '</p>' +
          (n.lien_histoire ? '<div class="nhist"><strong>⚓ Le lien avec l\'histoire</strong><p>' + esc(n.lien_histoire) + '</p></div>' : '') +
          (n.note_inspection ? '<p class="ninsp"><strong>Note de l\'Inspection générale :</strong> ' + esc(n.note_inspection) + (n.verification === 'anomalie' ? ' <a href="/inspection-generale">Voir l\'enquête →</a>' : '') + '</p>' : '') +
          '<p class="nsrc">Source : <a href="' + esc(n.source_url) + '" target="_blank" rel="noopener">' + esc(n.source_nom || 'lire l\'article') + '</a>' +
          (rc.length ? ' · Recoupements : ' + rc.map(function (u, j) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + (j + 2) + '</a>'; }).join(', ') : '') + '</p></article>';
      }).join('');
      if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) { el.classList.add('focus'); setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 150); } }
    }
  }

  var reg = document.getElementById('enquetes');
  if (reg) {
    get('inspection_enquetes?select=*&order=gravite.asc,created_at.desc').then(function (d) {
      var rank = { forte: 0, moyenne: 1, faible: 2 }; d.sort(function (a, b) { return rank[a.gravite] - rank[b.gravite]; });
      var k = document.getElementById('ekpi'); if (k) {
        var open = d.filter(function (e) { return e.statut.indexOf('close') < 0; }).length;
        k.innerHTML = '<div><strong>' + d.length + '</strong>dossiers</div><div><strong>' + open + '</strong>en cours</div><div><strong>' + (d.length - open) + '</strong>clos</div>';
      }
      reg.innerHTML = d.length ? d.map(function (e, i) {
        return '<article class="dossier g-' + esc(e.gravite) + '"><div class="dhead"><span class="dnum">Dossier IG-' + String(e.id).padStart(3, '0') + '</span>' +
          '<span class="dzone">' + esc(ZONES[e.zone] || e.zone) + '</span><span class="dstat">' + esc(e.statut) + '</span><span class="dgrav">Gravité : ' + esc(e.gravite) + '</span></div>' +
          '<h3>' + esc(e.titre) + '</h3>' +
          (e.enqueteur ? '<p class="dsrc">🕯️ Enquête confiée à ' + esc(e.enqueteur) + '</p>' : '') +
          '<p><strong>Ce qui est affirmé :</strong> ' + esc(e.affirmation) + '</p>' +
          '<p><strong>🚩 L\'anomalie :</strong> ' + esc(e.anomalie) + '</p>' +
          (e.piste ? '<p><strong>🔎 Piste d\'enquête :</strong> ' + esc(e.piste) + '</p>' : '') +
          (e.verdict ? '<p class="verdict"><strong>⚖️ Verdict :</strong> ' + esc(e.verdict) + '</p>' : '') +
          (e.sources && e.sources.length ? '<p class="dsrc">Pièces du dossier : ' + e.sources.map(function (s, j) { return '<a href="' + esc(s) + '" target="_blank" rel="noopener">pièce ' + (j + 1) + '</a>'; }).join(' · ') + '</p>' : '') +
          '</article>';
      }).join('') : '<p class="notice">Aucun dossier ouvert.</p>';
    }).catch(function () { reg.innerHTML = '<p class="notice">Le registre ne se charge pas pour le moment.</p>'; });
  }
})();
