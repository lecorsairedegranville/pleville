/* L'escale-quiz : apprendre en s'amusant, page après page */
(function () {
  var box = document.querySelector('.reco'); if (!box) return;
  var data; try { data = JSON.parse(box.querySelector('.reco-data').textContent); } catch (e) { return; }
  var key = box.dataset.key;
  var GRADES = [[0, 'Mousse', '🧒'], [5, 'Matelot', '⚓'], [15, 'Gabier', '🪢'], [35, "Maître d'équipage", '🧭'], [70, 'Capitaine Historien', '🎖️']];
  var BRAVO = ['Bien vu, moussaillon !', 'Dans le mille !', 'Pare à virer… et c\'est gagné !', 'Vous avez le pied marin !', 'Bordée réussie !'];
  var OUPS = ['Raté… mais maintenant, vous savez !', 'Coup de vent ! Voici la bonne réponse :', 'Pas grave : même Pléville a commencé mousse.', 'Presque ! Retenez celle-là, elle vaut de l\'or :'];
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function load() { try { var o = JSON.parse(localStorage.getItem('pv-etoiles') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem('pv-etoiles', JSON.stringify(o)); } catch (e) {} }
  function total(o) { var t = 0; for (var k in o) t += o[k]; return t; }
  function grade(t) { var g = GRADES[0], n = null; for (var i = 0; i < GRADES.length; i++) { if (t >= GRADES[i][0]) { g = GRADES[i]; n = GRADES[i + 1] || null; } } return { g: g, n: n }; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var stage = box.querySelector('.reco-stage'), boat = box.querySelector('.reco-boat'), stars = box.querySelector('.reco-stars'), seal = box.querySelector('.reco-seal'), rank = box.querySelector('.reco-rank');
  function showRank(flash) {
    var o = load(), t = total(o), r = grade(t);
    rank.innerHTML = '<span class="rk-ic">' + r.g[2] + '</span><span><b>' + r.g[1] + '</b> · ' + t + ' ⭐' +
      (r.n ? '<small>encore ' + (r.n[0] - t) + ' ⭐ pour devenir ' + r.n[1] + '</small>' : '<small>le plus haut grade de bord !</small>') + '</span>';
    if (flash) { rank.classList.remove('flash'); void rank.offsetWidth; rank.classList.add('flash'); }
    seal.classList.toggle('won', (o[key] || 0) >= data.length);
  }
  var i, good, learned;
  function start() {
    i = 0; good = 0; learned = null; stars.textContent = '☆☆☆'.slice(0, data.length);
    boat.style.left = '0%'; ask();
  }
  function ask() {
    var q = data[i], opts = shuffle(q.c.map(function (t, k) { return { t: t, ok: k === 0 }; }));
    stage.innerHTML = '<div class="rc-card"><span class="rc-n">Escale ' + (i + 1) + ' / ' + data.length + '</span><p class="rc-q">' + esc(q.q) + '</p><div class="rc-o">' +
      opts.map(function (o) { return '<button type="button" data-ok="' + (o.ok ? 1 : 0) + '">' + esc(o.t) + '</button>'; }).join('') + '</div><div class="rc-f" hidden></div></div>';
    stage.querySelectorAll('.rc-o button').forEach(function (b) {
      b.onclick = function () {
        var ok = b.dataset.ok === '1';
        stage.querySelectorAll('.rc-o button').forEach(function (x) { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
        if (!ok) { b.classList.add('ko'); if (!learned) learned = q; } else good++;
        var s = ''; for (var k = 0; k < data.length; k++) s += k < good ? '⭐' : '☆'; stars.textContent = s;
        boat.style.left = ((i + 1) / data.length * 100) + '%';
        var f = stage.querySelector('.rc-f');
        f.innerHTML = '<b>' + (ok ? rnd(BRAVO) : rnd(OUPS)) + '</b> ' + esc(q.e) +
          '<div><button type="button" class="rc-next">' + (i < data.length - 1 ? 'Cap sur l\'escale suivante →' : 'Arriver au port 🏝️') + '</button></div>';
        f.hidden = false; f.querySelector('.rc-next').onclick = function () { i++; i < data.length ? ask() : finish(); };
      };
    });
  }
  function finish() {
    var o = load(), before = o[key] || 0, gainedNow = Math.max(0, good - before);
    if (good > before) { o[key] = good; save(o); }
    var t = total(o), r = grade(t), wasGrade = grade(t - gainedNow).g[1];
    var fact = learned || data[Math.floor(Math.random() * data.length)];
    var head = good === data.length ? '🎉 Escale parfaite ! Le sceau de l\'École navale est pour vous.' : good === 0 ? '🌊 Grosse mer aujourd\'hui… mais vous rentrez au port avec 3 nouvelles histoires !' : '⛵ Bien navigué ! ' + good + ' étoile' + (good > 1 ? 's' : '') + ' de mer dans la cale.';
    var promo = r.g[1] !== wasGrade ? '<p class="rc-promo">🎖️ Promotion ! Vous passez <b>' + r.g[1] + '</b>.</p>' : '';
    var defi = 'Je parie que tu ne sais pas : ' + fact.q + ' 😏 La réponse sur Pleville.com';
    stage.innerHTML = '<div class="rc-card rc-end"><p class="rc-head">' + head + '</p>' + promo +
      '<div class="rc-table"><span>🍽️ À raconter ce soir à table</span><p>« ' + esc(fact.q) + ' » <b>' + esc(fact.c[0]) + '.</b> ' + esc(fact.e) + '</p></div>' +
      '<div class="rc-act"><button type="button" class="rc-defi">🎯 Défier un proche</button><button type="button" class="rc-again">🔁 Rejouer</button><a href="/ecole-navale">🎓 Ça vous plaît ? L\'École navale, c\'est pareil… en plus grand</a></div><p class="rc-ok" hidden></p></div>';
    stage.querySelector('.rc-again').onclick = start;
    stage.querySelector('.rc-defi').onclick = function () {
      var url = location.href.split('#')[0], ok = stage.querySelector('.rc-ok');
      if (navigator.share) { navigator.share({ title: 'Défi de marin', text: defi, url: url }).catch(function () {}); }
      else { try { navigator.clipboard.writeText(defi + ' ' + url).then(function () { ok.textContent = '✅ Défi copié : collez-le dans un message à qui vous voulez !'; ok.hidden = false; }); } catch (e) {} }
    };
    if (good === data.length) { seal.classList.remove('stamp'); void seal.offsetWidth; seal.classList.add('stamp'); burst(); }
    showRank(gainedNow > 0);
  }
  function burst() {
    var c = document.createElement('div'); c.className = 'rc-burst'; box.appendChild(c);
    for (var k = 0; k < 28; k++) { var s = document.createElement('i'); s.textContent = ['⭐', '⚓', '🌊', '✨'][k % 4]; s.style.setProperty('--x', (Math.random() * 360 - 180) + 'px'); s.style.setProperty('--y', (-Math.random() * 220 - 40) + 'px'); s.style.animationDelay = (Math.random() * .2) + 's'; c.appendChild(s); }
    setTimeout(function () { c.remove(); }, 1600);
  }
  seal.onclick = function () { box.querySelector('.reco-play').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  showRank(false); start();
})();
