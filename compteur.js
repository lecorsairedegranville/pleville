/* Compteur de sobriété — mêmes données et mêmes calculs que Cap Origines (rpc compteur_sobriete) */
(function () {
  var URL = 'https://qcbukqknvyzzastjkinp.supabase.co/rest/v1/rpc/compteur_sobriete', KEY = 'sb_publishable_m1EIVNWUOrh2irlj-rDTDQ_pYtsMpRl';
  var z = document.getElementById('compteur-sobriete'); if (!z) return;
  var nf = function (x, d) { return Number(x).toLocaleString('fr-FR', { maximumFractionDigits: d || 0, minimumFractionDigits: 0 }); };
  var kwh = function (x) { return x >= 1000 ? nf(x / 1000, 2) + ' kWh' : nf(x, 0) + ' Wh'; };
  var kg = function (x) { return x >= 1000 ? nf(x / 1000, 2) + ' kg' : nf(x, 0) + ' g'; };
  function tuile(ic, t, val, eq) { return '<div class="cpt-t"><div class="cpt-l">' + ic + ' ' + t + '</div><div class="cpt-v">' + val + '</div><div class="cpt-e">' + eq + '</div></div>'; }
  function charge() {
    fetch(URL, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { if (!r.ok) throw r; return r.json(); })
      .then(function (c) {
        var eb = c.energie_wh[0], eh = c.energie_wh[1], wb = c.eau_l[0], wh = c.eau_l[1], cb = c.co2_g[0], ch = c.co2_g[1];
        var pp = function (x) { return c.pages_lues ? x / c.pages_lues : 0; };
        var f = document.getElementById('cpt-facts');
        if (f) f.innerHTML = '<div><strong>' + nf(c.pages_lues) + '</strong><span>pages d\'archives lues par la machine</span></div>' +
          '<div><strong>≈ ' + nf(ch / 3.5, 0) + ' km</strong><span>en TGV au plus : le carbone de Cap Origines</span></div>' +
          '<div><strong>' + nf(wh, 0) + ' L</strong><span>d\'eau au plus pour Cap Origines</span></div>';
        z.innerHTML = '<p>Frère Hiha a lu <b>' + nf(c.pages_lues) + ' pages</b> : ' + nf(c.pages_avant || 0) + ' pour bâtir l\'arbre et la Bible avant l\'ouverture de la cité, et ' + nf(c.pages_cite != null ? c.pages_cite : c.pages_lues) + ' depuis.</p>' +
          '<div class="cpt-g">' +
          tuile('⚡', 'Électricité', kwh(eb) + ' à ' + kwh(eh), 'au plus ' + nf(eh / 10, 0) + ' heures d\'une ampoule LED de 10 W') +
          tuile('💧', 'Eau', nf(wb, 1) + ' à ' + nf(wh, 0) + ' litres', 'au plus ' + nf(wh / 1.5, 0) + ' bouteilles d\'un litre et demi') +
          tuile('🌍', 'Carbone', kg(cb) + ' à ' + kg(ch) + ' CO₂e', 'au plus ' + nf(ch / 3.5, 0) + ' km en TGV (≈ 3,5 g par voyageur et par km)') +
          '</div><p style="font-size:.9rem;margin:12px 0 4px">Par page lue : entre ' + nf(pp(eb), 1) + ' et ' + nf(pp(eh), 0) + ' Wh, entre ' + nf(pp(wb) * 1000, 0) + ' et ' + nf(pp(wh) * 1000, 0) + ' mL d\'eau.</p>' +
          '<details style="font-size:.9rem;margin-top:8px"><summary style="cursor:pointer;font-weight:700">Comment la cité économise, et d\'où viennent ces chiffres</summary>' +
          '<ul style="margin:8px 0;padding-left:20px;line-height:1.55"><li>Les pages sont lues par lots, la nuit s\'il le faut : deux fois moins de calcul facturé, aucun ordinateur allumé pour attendre.</li><li>Les photos sont allégées avant l\'envoi, juste à la taille utile à la lecture.</li><li>Les consignes du moine ne sont envoyées qu\'une fois par lot, puis relues depuis la mémoire.</li><li>Une page déjà lue n\'est jamais relue sans raison.</li><li>La base est hébergée en Irlande, dans l\'Union européenne.</li></ul>' +
          '<p style="margin:6px 0">La fourchette est large parce que les mesures publiées le sont : la plus basse vient de Google (requête médiane de Gemini, août 2025), la plus haute de l\'analyse de cycle de vie de Mistral AI menée avec Carbone 4 et l\'ADEME (2025). Nous convertissons le texte écrit par la machine (' + nf(c.jetons_ecrits) + ' jetons) en réponses types de 400 jetons, soit ' + nf(c.reponses_equivalentes) + ' réponses. L\'équivalent en train vient du comparateur carbone de SNCF Voyageurs (TGV : 3,5 g CO₂e par voyageur et par km, fabrication et entretien des rames compris). Ces chiffres ne comptent que la lecture par la machine, le poste principal ; l\'hébergement du site n\'y est pas encore.</p></details>';
        var m = document.getElementById('cpt-maj');
        if (m) m.textContent = 'Mis à jour le ' + new Date(c.calcule_le || Date.now()).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' }) + ' · actualisé automatiquement chaque minute.';
      })
      .catch(function () { if (!z.querySelector('.cpt-g')) z.innerHTML = '<p class="notice">Le compteur ne répond pas pour le moment. Réessayez dans un instant.</p>'; });
  }
  charge(); setInterval(charge, 60000);
})();
