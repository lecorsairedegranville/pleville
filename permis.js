/* Le code du bateau — entraînement au permis plaisance option côtière (Pleville.com)
   Questions originales, rédigées d'après la réglementation (RIPAM, balisage AISM région A, division 240). */
(function () {
  var THEMES = [
    { k: 'balisage', n: 'Balisage', ic: '🔴', img: '1504753589908-be0eabcdec46', cr: 'Louisa C.' },
    { k: 'route', n: 'Règles de route', ic: '🧭', img: '1543140313-318677635120', cr: 'Mikael Stenberg' },
    { k: 'feux', n: 'Feux et signaux', ic: '🚨', img: '1581408773622-e2bb68f24344', cr: 'Louis Renaudineau' },
    { k: 'securite', n: 'Sécurité à bord', ic: '🦺', img: '1561133408-d9a7658e6e2b', cr: 'Vincent Ghilione' },
    { k: 'meteo', n: 'Météo marine', ic: '🌬️', img: '1494956831732-08e8610c13ce', cr: 'Sasha / Make Stories Studio' },
    { k: 'secours', n: 'VHF et secours', ic: '📻', img: '1758910069133-e58e7d5a98b8', cr: 'Jonathan Borba' },
    { k: 'marees', n: 'Marées et navigation', ic: '🌊', img: '1524946274118-e7680e33ccc5', cr: 'Reinis Birznieks' },
    { k: 'regles', n: 'Permis et environnement', ic: '🐬', img: '1597276103002-1eaf7eef4e4e', cr: 'Bruno Soares' }
  ];
  var Q = [
    // BALISAGE (région A : Europe)
    ['balisage', 'En entrant au port, de quel côté laissez-vous cette marque ?', ['À bâbord (à gauche)', 'À tribord (à droite)', 'Indifféremment'], 'Région A : en rentrant au port, le rouge cylindrique est laissé à bâbord.', 'babord'],
    ['balisage', 'En entrant au port, cette marque verte et conique se laisse…', ['À tribord (à droite)', 'À bâbord (à gauche)', 'Derrière soi'], 'Vert et conique = tribord en entrant au port (région A).', 'tribord'],
    ['balisage', 'Quelle est cette marque, et où passer ?', ['Cardinale Nord : passer au nord', 'Cardinale Sud : passer au sud', 'Danger isolé : passer à distance'], 'Deux cônes pointes en haut, noir au-dessus du jaune : cardinale Nord. Les eaux saines sont au nord.', 'cardN'],
    ['balisage', 'Cette marque cardinale indique des eaux saines…', ['Au sud', 'Au nord', 'À l\'est'], 'Deux cônes pointes en bas, jaune dessus et noir dessous : cardinale Sud.', 'cardS'],
    ['balisage', 'Deux cônes opposés par la base, noir-jaune-noir : c\'est la cardinale…', ['Est', 'Ouest', 'Nord'], 'Astuce : la forme rappelle un « E » d\'œuf. Passez à l\'est de la marque.', 'cardE'],
    ['balisage', 'Que signale cette marque noire à bandes rouges surmontée de deux boules noires ?', ['Un danger isolé, entouré d\'eaux saines', 'Une zone de baignade', 'L\'entrée d\'un chenal'], 'On peut passer tout autour, à bonne distance.', 'danger'],
    ['balisage', 'Bandes verticales rouges et blanches, une boule rouge : que signifie cette marque ?', ['Eaux saines : atterrissage ou milieu de chenal', 'Danger isolé', 'Zone militaire'], 'La marque d\'eaux saines indique qu\'on peut passer de tous côtés.', 'saines'],
    ['balisage', 'Une marque jaune avec une croix jaune en X est…', ['Une marque spéciale (zone particulière)', 'Une cardinale Ouest', 'Une bouée de détresse'], 'Elle signale une zone ou une configuration particulière : câble, mouillage, zone de ski nautique…', 'speciale'],
    // RÈGLES DE ROUTE (RIPAM)
    ['route', 'Vous rattrapez un autre bateau. Qui doit s\'écarter ?', ['Vous, le rattrapant', 'Le bateau rattrapé', 'Le plus gros des deux'], 'Règle 13 : tout navire qui en rattrape un autre doit s\'en écarter.'],
    ['route', 'Deux bateaux à moteur se croisent. Qui s\'écarte ?', ['Celui qui voit l\'autre sur son tribord', 'Celui qui voit l\'autre sur son bâbord', 'Le plus rapide'], 'Règle 15 : « qui voit rouge s\'écarte ».'],
    ['route', 'Deux bateaux à moteur arrivent face à face. Que fait chacun ?', ['Il vient sur tribord', 'Il vient sur bâbord', 'Il s\'arrête'], 'Règle 14 : chacun dévie vers la droite et ils se croisent bâbord contre bâbord.'],
    ['route', 'Votre bateau à moteur croise un voilier qui navigue à la voile. En règle générale…', ['Vous vous écartez du voilier', 'Le voilier s\'écarte', 'Personne ne s\'écarte'], 'Règle 18, sauf si le voilier vous rattrape ou dans un chenal étroit où vous êtes gêné par votre tirant d\'eau.'],
    ['route', 'Dans un chenal étroit, de quel côté naviguez-vous ?', ['Le plus près possible du bord tribord', 'Au milieu', 'Côté bâbord'], 'Règle 9 : on tient sa droite, comme sur la route.'],
    ['route', 'Deux voiliers reçoivent le vent de bords différents. Qui s\'écarte ?', ['Celui qui a le vent sur bâbord (bâbord amures)', 'Celui qui a le vent sur tribord', 'Le plus petit'], 'Règle 12 : bâbord amures s\'écarte de tribord amures.'],
    ['route', 'Un chalutier en action de pêche croise votre route. Qui s\'écarte ?', ['Vous', 'Le chalutier', 'Celui qui va le plus vite'], 'Un navire en action de pêche est gêné dans sa manœuvre : les bateaux de plaisance s\'en écartent.'],
    ['route', 'À quoi voit-on un risque d\'abordage ?', ['Le relèvement de l\'autre bateau ne change pas et la distance diminue', 'L\'autre bateau change de cap', 'L\'autre bateau ralentit'], 'Un relèvement constant qui se rapproche = collision probable : il faut agir tôt et franchement.'],
    // FEUX ET SIGNAUX
    ['feux', 'La nuit, quelle couleur a le feu de côté tribord ?', ['Vert', 'Rouge', 'Blanc'], 'Tribord vert, bâbord rouge, poupe blanc.'],
    ['feux', 'Vous voyez un feu rouge seul devant vous la nuit. Vous voyez…', ['Le côté bâbord d\'un bateau', 'L\'arrière d\'un bateau', 'Un bateau au mouillage'], 'Le rouge est à bâbord : ce bateau vous montre son flanc gauche.'],
    ['feux', 'Un bateau au mouillage, la nuit, montre…', ['Un feu blanc visible sur tout l\'horizon', 'Un feu rouge et un feu vert', 'Un feu jaune clignotant'], 'Le jour, il hisse une boule noire.'],
    ['feux', 'Deux feux rouges superposés désignent un navire…', ['Non maître de sa manœuvre', 'En pêche', 'Au mouillage'], 'Le jour : deux boules noires superposées. On s\'en écarte largement.'],
    ['feux', 'Que signifie un son bref d\'un navire en vue ?', ['« Je viens sur tribord »', '« Je viens sur bâbord »', '« Je bats en arrière »'], 'Deux sons brefs : je viens sur bâbord. Trois sons brefs : je bats en arrière.'],
    ['feux', 'Cinq sons brefs ou plus signifient…', ['« Je doute de vos intentions »', '« Je suis en détresse »', '« Bonjour »'], 'Signal de doute ou d\'avertissement (règle 34).'],
    ['feux', 'Un voilier qui navigue à la voile, la nuit, ne porte pas…', ['De feu de tête de mât blanc', 'De feux de côté', 'De feu de poupe'], 'Le feu de tête de mât blanc est celui des navires à moteur faisant route.'],
    ['feux', 'Feu vert au-dessus d\'un feu blanc : c\'est…', ['Un chalutier en pêche', 'Un pilote', 'Un remorqueur'], 'Moyen mnémotechnique : « vert sur blanc, chalutier ».'],
    // SÉCURITÉ (division 240)
    ['securite', 'Jusqu\'à quelle distance d\'un abri l\'armement « basique » suffit-il ?', ['Moins de 2 milles', '6 milles', '60 milles'], 'Division 240 : basique < 2 milles, côtier de 2 à 6, semi-hauturier de 6 à 60.'],
    ['securite', 'Entre 2 et 6 milles d\'un abri, il faut l\'armement…', ['Côtier', 'Basique', 'Hauturier'], 'La dotation côtière complète la dotation basique.'],
    ['securite', 'À partir de quelle zone la bouée couronne ou fer à cheval est-elle obligatoire ?', ['Dès l\'armement côtier (2 à 6 milles)', 'Seulement au-delà de 60 milles', 'Jamais'], 'C\'est le dispositif de repérage et d\'assistance pour une personne tombée à l\'eau.'],
    ['securite', 'Quelle flottabilité minimale pour les gilets jusqu\'à 2 milles d\'un abri ?', ['50 newtons', '10 newtons', '275 newtons'], 'Puis 100 N entre 2 et 6 milles.'],
    ['securite', 'Au-delà de 6 milles d\'un abri, quel armement faut-il ?', ['Semi-hauturier', 'Basique', 'Aucun'], 'Et il faut aussi l\'extension hauturière du permis.'],
    ['securite', 'Avant de partir, que faut-il absolument faire ?', ['Consulter la météo et prévenir un proche de son programme', 'Remplir le réservoir à ras bord seulement', 'Rien de particulier'], 'Un proche qui connaît votre itinéraire et votre heure de retour peut donner l\'alerte.'],
    ['securite', 'Vous faites le plein d\'essence. Que faites-vous ?', ['Moteur arrêté, sans fumer, puis on aère avant de redémarrer', 'Moteur au ralenti pour gagner du temps', 'Avec les passagers à bord, moteur en marche'], 'Les vapeurs d\'essence sont plus lourdes que l\'air et s\'accumulent dans les fonds.'],
    ['securite', 'Un équipier tombe à l\'eau. Le premier réflexe ?', ['Crier « un homme à la mer », lancer la bouée et ne plus le quitter des yeux', 'Accélérer pour aller chercher de l\'aide', 'Plonger immédiatement'], 'Désignez un équipier qui le montre du bras en permanence, puis revenez à faible vitesse.'],
    // MÉTÉO
    ['meteo', 'Sur l\'échelle de Beaufort, force 7 correspond à…', ['Grand frais', 'Brise légère', 'Ouragan'], 'C\'est à partir de force 7 qu\'un bulletin météo spécial (BMS) côte est diffusé.'],
    ['meteo', 'Force 12 sur l\'échelle de Beaufort, c\'est…', ['L\'ouragan', 'Le calme plat', 'Une jolie brise'], 'L\'échelle va de 0 (calme) à 12 (ouragan).'],
    ['meteo', 'Le baromètre baisse rapidement. Cela annonce le plus souvent…', ['Une dégradation du temps', 'Une amélioration durable', 'Rien du tout'], 'Une chute rapide de la pression annonce souvent du vent fort.'],
    ['meteo', 'Par beau temps d\'été, l\'après-midi, la brise thermique souffle généralement…', ['De la mer vers la terre', 'De la terre vers la mer', 'Parallèlement à la côte'], 'La terre chauffe plus vite que la mer : l\'air marin vient la remplacer.'],
    ['meteo', 'Le bulletin météo « côte » couvre en général une bande de…', ['20 milles au large', '200 milles', '2 milles'], 'Au-delà, on consulte le bulletin « large ».'],
    ['meteo', 'Un BMS (bulletin météorologique spécial) vous signale un coup de vent. Que faites-vous ?', ['Je reste au port ou je rentre à l\'abri', 'Je sors vite avant qu\'il arrive', 'Je l\'ignore'], 'Le BMS est diffusé pour les vents forts : on adapte sa sortie.'],
    ['meteo', 'Le brouillard tombe. Vous…', ['Réduisez votre vitesse et émettez les signaux sonores de brume', 'Accélérez pour sortir du banc', 'Coupez vos feux'], 'Navire à moteur faisant route : un son prolongé au moins toutes les deux minutes.'],
    ['meteo', 'Vent contre courant, la mer devient…', ['Plus courte et plus creuse', 'Parfaitement plate', 'Toujours plus calme'], 'Les vagues se raccourcissent et se creusent : prudence dans les raz et les passes.'],
    // VHF ET SECOURS
    ['secours', 'Quel canal VHF est réservé à la veille et à la détresse ?', ['Le canal 16', 'Le canal 9', 'Le canal 72'], 'On y lance l\'appel, puis on dégage vers un canal de travail.'],
    ['secours', 'Quel numéro de téléphone appeler en cas d\'urgence en mer ?', ['Le 196', 'Le 17', 'Le 3615'], 'Le 196 joint directement le CROSS, gratuit depuis un téléphone.'],
    ['secours', 'Le message « MAYDAY » signifie…', ['Détresse : danger grave et imminent', 'Urgence sans danger immédiat', 'Information météo'], 'PAN PAN = urgence ; SÉCURITÉ = information importante pour la navigation.'],
    ['secours', 'Que veut dire CROSS ?', ['Centre régional opérationnel de surveillance et de sauvetage', 'Comité des régates', 'Club de croisière'], 'Les CROSS coordonnent le sauvetage en mer sur les côtes françaises.'],
    ['secours', 'Le message « PAN PAN » annonce…', ['Une urgence (panne grave, blessé) sans danger immédiat', 'Une détresse', 'La fin d\'une communication'], 'Le PAN PAN passe avant tout autre message, sauf le MAYDAY.'],
    ['secours', 'Une fusée rouge à parachute, la nuit, est…', ['Un signal de détresse', 'Un feu d\'artifice autorisé', 'Un signal d\'arrivée au port'], 'Seules les vraies détresses justifient son usage.'],
    ['secours', 'Que doit d\'abord contenir un appel de détresse ?', ['Le nom du bateau, sa position et la nature de la détresse', 'Le prénom du skipper seulement', 'La météo du jour'], 'Puis le nombre de personnes à bord et l\'aide demandée.'],
    ['secours', 'Vous entendez un MAYDAY. Que faites-vous ?', ['Je garde le silence radio et je me tiens prêt à aider', 'Je réponds aussitôt pour bavarder', 'Je change de canal'], 'Silence sur le 16 : le CROSS coordonne.'],
    // MARÉES ET NAVIGATION
    ['marees', 'Combien de mètres dans un mille marin ?', ['1 852 m', '1 000 m', '1 609 m'], '1 609 m, c\'est le mille terrestre anglais.'],
    ['marees', 'Un nœud, c\'est…', ['Un mille par heure', 'Un kilomètre par heure', 'Un mètre par seconde'], 'Soit 1,852 km/h.'],
    ['marees', 'Selon la règle des douzièmes, pendant la 3ᵉ heure de marée, la mer monte de…', ['3/12 du marnage', '1/12', '6/12'], 'La série est 1, 2, 3, 3, 2, 1 : la mer monte surtout à mi-marée.'],
    ['marees', 'Le marnage, c\'est…', ['La différence de hauteur entre pleine mer et basse mer', 'La vitesse du courant', 'La profondeur au port'], 'Il varie avec le coefficient de marée.'],
    ['marees', 'Les marées de vives-eaux ont lieu…', ['Autour de la pleine et de la nouvelle lune', 'Aux quartiers de lune', 'Seulement en été'], 'Lune et Soleil sont alors alignés : grands coefficients.'],
    ['marees', 'Les coefficients de marée vont de…', ['20 à 120', '0 à 10', '100 à 1 000'], 'Autour de 100 et plus, ce sont les grandes marées.'],
    ['marees', 'Environ combien de temps sépare deux pleines mers successives ?', ['12 h 25 environ', '24 h', '6 h'], 'D\'où un décalage d\'environ 50 minutes d\'un jour à l\'autre.'],
    ['marees', 'Sur une carte marine, une minute de latitude vaut…', ['Un mille', 'Un kilomètre', 'Dix milles'], 'C\'est pour cela qu\'on mesure les distances sur l\'échelle des latitudes.'],
    // PERMIS ET ENVIRONNEMENT
    ['regles', 'Dans la bande des 300 mètres du rivage, la vitesse est limitée à…', ['5 nœuds', '15 nœuds', '30 nœuds'], 'Même sans bouées jaunes pour la matérialiser.'],
    ['regles', 'Le permis est obligatoire à partir de quelle puissance de moteur ?', ['Plus de 6 CV (4,5 kW)', 'Plus de 50 CV', 'Dès 1 CV'], 'Pour un bateau de plaisance à moteur.'],
    ['regles', 'L\'option côtière permet de naviguer jusqu\'à…', ['6 milles d\'un abri', '60 milles d\'un abri', 'Sans limite'], 'Au-delà, il faut l\'extension hauturière.'],
    ['regles', 'L\'examen théorique de l\'option côtière comporte…', ['40 questions, 5 fautes au plus', '20 questions, 0 faute', '100 questions'], 'Exactement le format de nos examens blancs.'],
    ['regles', 'À partir de quel âge peut-on passer le permis option côtière ?', ['16 ans', '18 ans', '12 ans'], 'Entre 14 et 16 ans, la barre est possible sous conditions, en club.'],
    ['regles', 'Où jeter l\'ancre en Méditerranée pour protéger la posidonie ?', ['Sur le sable, ou sur une bouée de mouillage', 'En plein herbier', 'N\'importe où'], 'Les ancres arrachent les herbiers, qui repoussent très lentement.'],
    ['regles', 'Vos déchets plastiques, en mer…', ['Je les rapporte à terre', 'Je les jette loin de la côte', 'Je les brûle à bord'], 'Rien ne se jette à la mer : tout revient à terre, au tri.'],
    ['regles', 'Vous croisez des dauphins. Vous…', ['Ralentissez, gardez vos distances et ne les poursuivez pas', 'Foncez pour les suivre', 'Leur jetez à manger'], 'On les laisse décider de s\'approcher : jamais de poursuite.']
  ];

  /* ---------- Bouées dessinées (région A) ---------- */
  function cone(cx, y, up, c) { return up ? '<polygon points="' + (cx - 11) + ',' + (y + 16) + ' ' + (cx + 11) + ',' + (y + 16) + ' ' + cx + ',' + y + '" fill="' + c + '"/>' : '<polygon points="' + (cx - 11) + ',' + y + ' ' + (cx + 11) + ',' + y + ' ' + cx + ',' + (y + 16) + '" fill="' + c + '"/>'; }
  function body(bands) { // bandes horizontales du haut vers le bas
    var h = 70 / bands.length, s = '<defs><clipPath id="bc"><path d="M44 70 L76 70 L84 140 L36 140 Z"/></clipPath></defs><g clip-path="url(#bc)">';
    bands.forEach(function (c, i) { s += '<rect x="30" y="' + (70 + i * h) + '" width="60" height="' + (h + .5) + '" fill="' + c + '"/>'; });
    return s + '</g><path d="M44 70 L76 70 L84 140 L36 140 Z" fill="none" stroke="#1d2b33" stroke-width="1.5"/><rect x="57" y="40" width="6" height="30" fill="#1d2b33"/>';
  }
  var B = '#1b1b1b', Y = '#f5c518', R = '#d7263d', G = '#1e9e4a', W = '#ffffff';
  function buoy(t) {
    var top = '', bod = '';
    if (t === 'babord') { bod = '<rect x="40" y="72" width="40" height="68" rx="3" fill="' + R + '" stroke="#1d2b33" stroke-width="1.5"/><rect x="57" y="44" width="6" height="28" fill="#1d2b33"/>'; top = '<rect x="49" y="22" width="22" height="22" fill="' + R + '"/>'; }
    else if (t === 'tribord') { bod = '<polygon points="60,70 86,140 34,140" fill="' + G + '" stroke="#1d2b33" stroke-width="1.5"/><rect x="57" y="44" width="6" height="28" fill="#1d2b33"/>'; top = cone(60, 26, true, G); }
    else if (t === 'cardN') { bod = body([B, Y]); top = cone(60, 6, true, B) + cone(60, 24, true, B); }
    else if (t === 'cardS') { bod = body([Y, B]); top = cone(60, 6, false, B) + cone(60, 24, false, B); }
    else if (t === 'cardE') { bod = body([B, Y, B]); top = cone(60, 6, true, B) + cone(60, 23, false, B); }
    else if (t === 'cardO') { bod = body([Y, B, Y]); top = cone(60, 6, false, B) + cone(60, 23, true, B); }
    else if (t === 'danger') { bod = body([B, R, B]); top = '<circle cx="60" cy="14" r="8" fill="' + B + '"/><circle cx="60" cy="32" r="8" fill="' + B + '"/>'; }
    else if (t === 'saines') {
      bod = '<defs><clipPath id="bs"><path d="M44 70 L76 70 L84 140 L36 140 Z"/></clipPath></defs><g clip-path="url(#bs)">';
      for (var i = 0; i < 6; i++) bod += '<rect x="' + (30 + i * 10) + '" y="70" width="10" height="70" fill="' + (i % 2 ? W : R) + '"/>';
      bod += '</g><path d="M44 70 L76 70 L84 140 L36 140 Z" fill="none" stroke="#1d2b33" stroke-width="1.5"/><rect x="57" y="40" width="6" height="30" fill="#1d2b33"/>'; top = '<circle cx="60" cy="30" r="10" fill="' + R + '"/>';
    }
    else if (t === 'speciale') { bod = body([Y]); top = '<path d="M50 20 L70 40 M70 20 L50 40" stroke="' + Y + '" stroke-width="6" stroke-linecap="round"/>'; }
    return '<svg viewBox="0 0 120 170" class="buoy" role="img" aria-label="Marque de balisage"><rect width="120" height="170" fill="#dff4f8"/>' + top + bod +
      '<path d="M0 138 Q15 132 30 138 T60 138 T90 138 T120 138 V170 H0 Z" fill="#3aa0c0" opacity=".85"/></svg>';
  }

  /* ---------- État et progression ---------- */
  function load() { try { return JSON.parse(localStorage.getItem('pv-permis') || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem('pv-permis', JSON.stringify(o)); } catch (e) {} }
  var ST = load(); ST.th = ST.th || {}; ST.ex = ST.ex || [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function photo(id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 800) + '&q=70'; }
  var $ = function (id) { return document.getElementById(id); };

  function drawThemes() {
    $('themes').innerHTML = THEMES.map(function (t) {
      var best = ST.th[t.k] || 0, n = Q.filter(function (q) { return q[0] === t.k; }).length, stars = best >= n ? '⭐⭐⭐' : best >= n - 2 ? '⭐⭐☆' : best >= n / 2 ? '⭐☆☆' : '☆☆☆';
      return '<button type="button" class="th" data-k="' + t.k + '" style="background-image:linear-gradient(180deg,rgba(19,138,155,.05),rgba(8,80,95,.88)),url(' + photo(t.img, 600) + ')">' +
        '<span class="th-ic">' + t.ic + '</span><b>' + t.n + '</b><span class="th-s">' + stars + ' <small>' + best + '/' + n + '</small></span><span class="th-go">S\'entraîner →</span></button>';
    }).join('');
    document.querySelectorAll('.th').forEach(function (b) { b.onclick = function () { start('theme', b.dataset.k); }; });
    var tot = 0, max = 0; THEMES.forEach(function (t) { tot += ST.th[t.k] || 0; max += Q.filter(function (q) { return q[0] === t.k; }).length; });
    var exOk = ST.ex.filter(function (e) { return e <= 5; }).length;
    $('prog').innerHTML = '<div><strong>' + Math.round(tot / max * 100) + ' %</strong><span>du programme maîtrisé</span></div><div><strong>' + ST.ex.length + '</strong><span>examen' + (ST.ex.length > 1 ? 's' : '') + ' blanc' + (ST.ex.length > 1 ? 's' : '') + ' passé' + (ST.ex.length > 1 ? 's' : '') + '</span></div><div><strong>' + exOk + '</strong><span>réussi' + (exOk > 1 ? 's' : '') + ' (5 fautes au plus)</span></div>' +
      '<div><strong>' + (ST.ex.length ? Math.min.apply(null, ST.ex) : '–') + '</strong><span>meilleur score (fautes)</span></div>';
  }

  var S;
  function start(mode, k) {
    var pool = mode === 'theme' ? Q.filter(function (q) { return q[0] === k; }) : shuffle(Q).slice(0, 40);
    S = { mode: mode, k: k, list: shuffle(pool), i: 0, bad: 0, ans: [] };
    var t = THEMES.filter(function (x) { return x.k === k; })[0];
    $('play-title').textContent = mode === 'theme' ? t.ic + ' ' + t.n : '🎓 Examen blanc · 40 questions';
    $('play').hidden = false; $('play').scrollIntoView({ behavior: 'smooth', block: 'start' }); ask();
  }
  function ask() {
    var q = S.list[S.i], opts = shuffle(q[2].map(function (t, k) { return { t: t, ok: k === 0 }; }));
    $('p-n').textContent = 'Question ' + (S.i + 1) + ' / ' + S.list.length + (S.mode === 'exam' ? ' · ' + S.bad + ' faute' + (S.bad > 1 ? 's' : '') : '');
    $('p-bar').style.width = (S.i / S.list.length * 100) + '%';
    $('p-img').innerHTML = q[4] ? buoy(q[4]) : '';
    $('p-q').textContent = q[1]; $('p-f').hidden = true; $('p-next').hidden = true;
    $('p-o').innerHTML = opts.map(function (o) { return '<button type="button" data-ok="' + (o.ok ? 1 : 0) + '">' + esc(o.t) + '</button>'; }).join('');
    $('p-o').querySelectorAll('button').forEach(function (b) {
      b.onclick = function () {
        var ok = b.dataset.ok === '1'; if (!ok) S.bad++;
        S.ans.push({ q: q, ok: ok, pick: b.textContent });
        if (S.mode === 'theme') {
          $('p-o').querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
          if (!ok) b.classList.add('ko');
          $('p-f').innerHTML = '<b>' + (ok ? '✅ Bien vu !' : '⚓ Pas tout à fait…') + '</b> ' + esc(q[3]); $('p-f').hidden = false; $('p-next').hidden = false;
        } else { next(); }
      };
    });
  }
  function next() { S.i++; if (S.i < S.list.length) ask(); else end(); }
  $('p-next') && ($('p-next').onclick = next);
  function end() {
    var good = S.list.length - S.bad;
    $('p-bar').style.width = '100%';
    if (S.mode === 'theme') { ST.th[S.k] = Math.max(ST.th[S.k] || 0, good); }
    else { ST.ex.push(S.bad); if (ST.ex.length > 30) ST.ex = ST.ex.slice(-30); }
    save(ST); drawThemes();
    var pass = S.bad <= 5;
    var head = S.mode === 'exam' ? (pass ? '🎉 Reçu ! ' + S.bad + ' faute' + (S.bad > 1 ? 's' : '') + ' sur 40 : vous seriez admis à l\'examen.' : '🌊 ' + S.bad + ' fautes : il en faut 5 au plus. Encore quelques bords d\'entraînement !')
      : (S.bad === 0 ? '🎉 Sans faute ! Thème maîtrisé.' : '⛵ ' + good + ' / ' + S.list.length + ' : relisez les corrections et retentez.');
    var errs = S.ans.filter(function (a) { return !a.ok; });
    $('p-img').innerHTML = ''; $('p-n').textContent = 'Résultat';
    $('p-q').textContent = head;
    $('p-o').innerHTML = (errs.length ? '<div class="p-corr"><b>Vos erreurs, corrigées :</b>' + errs.map(function (a) { return '<p>❌ ' + esc(a.q[1]) + '<br>✅ <b>' + esc(a.q[2][0]) + '</b> — ' + esc(a.q[3]) + '</p>'; }).join('') + '</div>' : '') +
      '<div class="actions"><button type="button" class="btn" id="p-again">🔁 Recommencer</button><button type="button" class="btn ghost dark" id="p-exam">🎓 Examen blanc</button></div>';
    $('p-again').onclick = function () { start(S.mode, S.k); };
    $('p-exam').onclick = function () { start('exam'); };
    if (pass && S.mode === 'exam') confetti();
  }
  function confetti() {
    var c = document.createElement('div'); c.className = 'rc-burst'; c.style.cssText = 'position:fixed;left:50%;top:40%'; document.body.appendChild(c);
    for (var k = 0; k < 30; k++) { var s = document.createElement('i'); s.textContent = ['⚓', '⛵', '⭐', '🎉'][k % 4]; s.style.setProperty('--x', (Math.random() * 500 - 250) + 'px'); s.style.setProperty('--y', (-Math.random() * 300 - 40) + 'px'); c.appendChild(s); }
    setTimeout(function () { c.remove(); }, 1600);
  }
  // galerie des marques
  var g = $('bouees'); if (g) g.innerHTML = [['babord', 'Latérale bâbord', 'rouge, cylindrique'], ['tribord', 'Latérale tribord', 'verte, conique'], ['cardN', 'Cardinale Nord', 'passer au nord'], ['cardE', 'Cardinale Est', 'passer à l\'est'], ['cardS', 'Cardinale Sud', 'passer au sud'], ['cardO', 'Cardinale Ouest', 'passer à l\'ouest'], ['danger', 'Danger isolé', 'passer à distance'], ['saines', 'Eaux saines', 'passage libre'], ['speciale', 'Marque spéciale', 'zone particulière']]
    .map(function (b) { return '<figure class="bq">' + buoy(b[0]) + '<figcaption><b>' + b[1] + '</b>' + b[2] + '</figcaption></figure>'; }).join('');
  var ex = $('go-exam'); if (ex) ex.onclick = function () { start('exam'); };
  var nb = $('nb-q'); if (nb) nb.textContent = Q.length;
  drawThemes();
})();
