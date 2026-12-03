/* =====================================================================
   Application : accueil, pages d'activité (fiche, correction, quiz, tips),
   grand quiz, quiz de rappels, feuille de route.
   Adresses : #accueil, #activite-3, #activite-3-correction, #activite-3-quiz,
   #activite-3-tips, #quiz-chapitre, #quiz-rappels, #feuille-de-route
   ===================================================================== */
(() => {
  const main = document.getElementById('contenu');
  const $ = (s, r = document) => r.querySelector(s);
  const echap = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/« /g, '« ').replace(/ ([»:;?!])/g, ' $1');
  /* mise en forme légère des conseils : **gras**, retours à la ligne, listes « 1. » */
  const mise = (t) => {
    const lignes = echap(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').split('\n');
    if (lignes.every((l) => /^\d+\.\s/.test(l))) return '<ol>' + lignes.map((l) => '<li>' + l.replace(/^\d+\.\s/, '') + '</li>').join('') + '</ol>';
    const debut = lignes.findIndex((l) => /^\d+\.\s/.test(l));
    if (debut >= 0) {
      const fin = lignes.length - [...lignes].reverse().findIndex((l) => /^\d+\.\s/.test(l));
      return lignes.slice(0, debut).map((l) => '<p>' + l + '</p>').join('') + '<ol>' + lignes.slice(debut, fin).map((l) => '<li>' + l.replace(/^\d+\.\s/, '') + '</li>').join('') + '</ol>' + lignes.slice(fin).map((l) => '<p>' + l + '</p>').join('');
    }
    return lignes.map((l) => '<p>' + l + '</p>').join('');
  };

  const IC = {
    fiche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    correction: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.9M12 17.2h.01"/></svg>',
    tips: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg>',
    externe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    telecharger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',
    gauche: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>'
  };
  const IC_CONSEIL = {
    savoir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
    methode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    piege: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5h.01"/></svg>',
    memo: IC.tips,
    interro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    chiffres: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/></svg>',
    carte: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
    calcul: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>',
    graphique: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><path d="M7 15l4-5 3 3 5-6"/></svg>',
    volcans: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l6-10h6l6 10z"/><path d="M10 6l1 2M14 6l-1 2M12 3v3"/></svg>',
    chapitre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18"/></svg>'
  };
  const pagesDe = (pdf) => pdf.replace('docs/', 'pages/').replace('.pdf', '');

  /* ------------------------- la coupe de l'accueil ------------------------- */
  function coupeUne() {
    const st = (n, x, y, lx, ly, anc) => {
      const a = ACTIVITES[n - 1];
      return '<a class="station" href="#activite-' + n + '" aria-label="Activité ' + n + ' : ' + echap(a.court) + '"><circle class="halo" cx="' + x + '" cy="' + y + '" r="25"/><circle class="pastille" cx="' + x + '" cy="' + y + '" r="18" fill="' + a.couleur + '"/><text x="' + x + '" y="' + (y + 7.5) + '" text-anchor="middle">' + n + '</text><text class="etiq" x="' + lx + '" y="' + ly + '" text-anchor="' + (anc || 'middle') + '">' + echap(a.court) + '</text></a>';
    };
    const etoile = (x, y, s = 1) => '<path d="M' + x + ' ' + (y - 6 * s) + 'l' + 1.8 * s + ' ' + 4 * s + ' ' + 4.2 * s + ' .4-' + 3.2 * s + ' ' + 2.8 * s + ' 1 ' + 4.2 * s + '-' + 3.8 * s + '-' + 2.3 * s + '-' + 3.8 * s + ' ' + 2.3 * s + ' 1-' + 4.2 * s + '-' + 3.2 * s + '-' + 2.8 * s + ' ' + 4.2 * s + '-.4z" fill="#FFE07A"/>';
    return '<svg viewBox="0 0 1200 330" role="img" aria-label="Coupe imaginaire de la Terre réunissant les cinq activités : une dorsale, la lithosphère et l’asthénosphère, une fosse où une plaque plonge, des séismes et des volcans, et une chaîne de montagnes née d’une collision.">' +
      '<defs><linearGradient id="asth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A3A28"/><stop offset="1" stop-color="#3B1D1A"/></linearGradient>' +
      '<radialGradient id="lueur"><stop offset="0" stop-color="#FF7A3C" stop-opacity=".95"/><stop offset="1" stop-color="#FF7A3C" stop-opacity="0"/></radialGradient></defs>' +
      // asthénosphère
      '<rect x="0" y="150" width="1200" height="180" fill="url(#asth)"/>' +
      // océan
      '<path d="M0 88 H690 V140 H0 Z" fill="#1E4A63"/>' +
      // lithosphère océanique (gauche, avec dorsale) jusqu'à la fosse
      '<path d="M0 132 C90 132 140 128 180 112 L190 112 L196 122 L204 122 L210 112 L220 112 C260 128 320 132 640 132 C668 132 684 140 700 150 L760 205 L840 300 L812 318 L736 222 L676 172 C650 156 630 152 600 152 L0 152 Z" fill="#5E7A8C"/>' +
      '<path d="M0 132 C90 132 140 128 180 112 L190 112 L196 122 L204 122 L210 112 L220 112 C260 128 320 132 640 132 C668 132 684 140 700 150 L760 205 L840 300" fill="none" stroke="#9FB6C3" stroke-width="1.5"/>' +
      // remontée de magma sous la dorsale
      '<ellipse cx="200" cy="168" rx="60" ry="34" fill="url(#lueur)"/><rect x="198" y="122" width="4" height="34" fill="#FF7A3C"/>' +
      // continent asiatique (plaque chevauchante) + volcan
      '<path d="M690 88 L700 84 L760 78 L800 70 L826 46 L838 44 L852 66 L900 78 L960 80 L1200 80 L1200 160 L940 160 L860 158 L780 182 L728 150 C716 142 704 136 690 132 Z" fill="#C7AE82"/>' +
      '<path d="M826 46 L838 44 L852 66" fill="none" stroke="#7A5C3A" stroke-width="2"/><path d="M832 44 C828 30 846 26 842 12" fill="none" stroke="#A9B4BA" stroke-width="5" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M836 52 L840 132" stroke="#FF7A3C" stroke-width="4"/><ellipse cx="840" cy="176" rx="34" ry="22" fill="url(#lueur)"/>' +
      // chaîne de montagnes de collision à droite
      '<path d="M960 80 L1000 56 L1020 64 L1046 30 L1066 52 L1088 22 L1110 50 L1130 40 L1160 70 L1200 74 L1200 80 Z" fill="#B49A6E"/>' +
      '<path d="M1000 160 C1040 200 1100 210 1160 172 L1200 168 L1200 160 Z" fill="#B49A6E"/>' +
      // repère de 100 km (lithosphère)
      '<path d="M352 132 h-8 v20 h8" fill="none" stroke="#EDF2F1" stroke-width="2"/>' +
      // séismes le long de la plaque qui plonge, au rift et sous les montagnes
      etoile(706, 158) + etoile(736, 186, .9) + etoile(770, 222, .9) + etoile(800, 262, .9) + etoile(204, 128, .8) + etoile(1060, 120, .8) + etoile(1110, 140, .8) +
      // légendes discrètes
      '<text x="22" y="114" fill="#9FC3D6" font-size="15" font-style="italic">océan</text>' +
      '<text x="22" y="182" fill="#E7B597" font-size="14">asthénosphère</text>' +
      '<text x="22" y="147" fill="#DDE7EC" font-size="13">lithosphère</text>' +
      // stations
      st(3, 200, 86, 200, 52) + st(2, 330, 142, 330, 196) + st(1, 640, 104, 600, 74) + st(4, 790, 250, 862, 268, 'start') + st(5, 1088, 112, 1088, 196) +
      '</svg>';
  }

  /* ------------------------------- accueil ------------------------------- */
  function accueil() {
    document.title = 'La tectonique des plaques : activités, corrections et quiz';
    main.innerHTML = '<section class="une"><div class="enveloppe"><div class="une-texte">' +
      '<h1>La tectonique des plaques</h1>' +
      '<p>Chaque activité du chapitre, avec sa correction, un quiz pour préparer l’interro et les conseils pour réussir.</p>' +
      '</div></div><div class="coupe-une">' + coupeUne() + '</div></section>' +
      '<section class="bloc"><div class="enveloppe"><h2>Les cinq activités</h2><p class="chapo">Elles se suivent : chacune s’appuie sur la précédente. Touche une activité pour l’ouvrir.</p><ol class="liste">' +
      ACTIVITES.map(ligneActivite).join('') + '</ol></div></section>' +
      '<section class="bloc" style="padding-top:0"><div class="enveloppe"><h2>Avant le contrôle</h2><p class="chapo">Pour réviser tout le chapitre d’un coup.</p><div class="duo">' +
      '<a class="tuile sombre" href="#quiz-chapitre"><h3>Le grand quiz du chapitre</h3><p>15 questions mélangées sur les cinq activités, en mode entraînement ou défi.</p><span class="fleche">Jouer</span></a>' +
      '<a class="tuile" href="#quiz-rappels"><h3>Les rappels de 5e et de 4e</h3><p>Éruptions, séismes, roches rigides : ce qu’il faut savoir avant de commencer.</p><span class="fleche">Jouer</span></a>' +
      '<a class="tuile" href="#feuille-de-route"><h3>La feuille de route</h3><p>Ce que je dois savoir et savoir faire à la fin du chapitre.</p><span class="fleche">Ouvrir</span></a>' +
      (SITE_ENTRAINEMENT ? '<a class="tuile" href="' + SITE_ENTRAINEMENT + '"><h3>Le site d’entraînement</h3><p>Cartes, animations, exercices et contrôle blanc.</p><span class="fleche">Ouvrir</span></a>' : '') +
      '</div></div></section>';
  }
  function ligneActivite(a) {
    const r = Quiz.record('act-' + a.n), best = [r.entrainement, r.defi].filter(Boolean).sort((x, y) => y.pct - x.pct)[0];
    return '<li class="ligne" style="--acc:' + a.couleur + '"><div class="num" aria-hidden="true">' + a.n + '</div><div class="corps">' +
      '<p class="court">Activité ' + a.n + ' : ' + echap(a.court) + '</p><h3><a href="#activite-' + a.n + '">' + echap(a.titre) + '</a></h3><p class="resume">' + echap(a.resume) + '</p>' +
      '<div class="actions"><a class="action" href="#activite-' + a.n + '">' + IC.fiche + 'Activité</a><a class="action" href="#activite-' + a.n + '-correction">' + IC.correction + 'Correction</a>' +
      '<a class="action" href="#activite-' + a.n + '-quiz">' + IC.quiz + 'Quiz</a><a class="action" href="#activite-' + a.n + '-tips">' + IC.tips + 'Tips</a></div></div>' +
      '<div class="record">' + (best ? Quiz.etoiles(Quiz.etoilesDe(best.pct)) + '<span>meilleur quiz : ' + best.pct + ' %</span>' : '<span>quiz pas encore fait</span>') + '</div></li>';
  }

  /* --------------------------- visionneuse --------------------------- */
  function docHTML(titre, sousTitre, d, nomFichier) {
    const base = pagesDe(d.pdf);
    return '<section class="doc"><div class="doc-tete"><div><h2>' + echap(titre) + '</h2>' + (sousTitre ? '<p>' + echap(sousTitre) + '</p>' : '') + '</div>' +
      '<a class="telecharger" href="' + d.pdf + '" download="' + nomFichier + '">' + IC.telecharger + 'Télécharger le PDF</a></div><div class="pages">' +
      Array.from({ length: d.pages }, (_, k) => '<figure class="page"><button type="button" data-src="' + base + '-' + (k + 1) + '.webp" data-titre="' + echap(titre) + ', page ' + (k + 1) + '" aria-label="Agrandir la page ' + (k + 1) + '"><img loading="lazy" decoding="async" width="1158" height="1638" src="' + base + '-' + (k + 1) + '.webp" alt="' + echap(titre) + ', page ' + (k + 1) + '"></button><figcaption>page ' + (k + 1) + '/' + d.pages + '</figcaption></figure>').join('') +
      '</div></section>';
  }
  const vis = $('.visionneuse');
  let retourFocus = null;
  function ouvrirVis(src, titre) {
    retourFocus = document.activeElement;
    $('img', vis).src = src; $('img', vis).alt = titre; $('.vis-titre', vis).textContent = titre;
    vis.classList.remove('zoom'); $('.vis-zoom', vis).textContent = 'Agrandir';
    vis.hidden = false; document.body.style.overflow = 'hidden'; $('.vis-fermer', vis).focus();
  }
  function fermerVis() { vis.hidden = true; document.body.style.overflow = ''; if (retourFocus) retourFocus.focus(); }
  $('.vis-fermer', vis).addEventListener('click', fermerVis);
  $('.vis-zoom', vis).addEventListener('click', () => { const z = vis.classList.toggle('zoom'); $('.vis-zoom', vis).textContent = z ? 'Réduire' : 'Agrandir'; });
  vis.addEventListener('click', (e) => { if (e.target.classList.contains('vis-cadre')) fermerVis(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !vis.hidden) fermerVis(); });
  main.addEventListener('click', (e) => { const b = e.target.closest('.page button'); if (b) ouvrirVis(b.dataset.src, b.dataset.titre); });

  /* --------------------------- page d'activité --------------------------- */
  const ONGLETS = [['', 'Activité', 'fiche'], ['-correction', 'Correction', 'correction'], ['-quiz', 'Quiz', 'quiz'], ['-tips', 'Tips', 'tips']];
  const vues = {};
  function activite(n, onglet) {
    const a = ACTIVITES[n - 1];
    document.title = 'Activité ' + n + ' : ' + a.court + ' | La tectonique des plaques';
    main.innerHTML = '<div style="--acc:' + a.couleur + '"><section class="bandeau" style="--acc:' + a.couleur + '"><div class="enveloppe">' +
      '<a class="retour" href="#accueil">' + IC.gauche + 'Toutes les activités</a>' +
      '<div class="bandeau-grille"><div class="gros-num" aria-hidden="true">' + n + '</div><div><p class="sur">Activité ' + n + ' sur 5 : ' + echap(a.court) + '</p><h1>' + echap(a.titre) + '</h1></div></div></div></section>' +
      '<div class="onglets-zone"><div class="enveloppe"><nav class="onglets" aria-label="Contenu de l’activité">' +
      ONGLETS.map(([s, t, ic]) => '<a class="onglet" href="#activite-' + n + s + '"' + ((onglet || '') === s.slice(1) ? ' aria-current="page"' : '') + '>' + IC[ic] + t + '</a>').join('') +
      '</nav></div></div><section class="panneau"><div class="enveloppe" id="panneau"></div></section></div>';
    const p = $('#panneau');
    if (!onglet) {
      p.innerHTML = (a.outil ? '<div class="outil"><p>Cette activité se fait avec <b>' + echap(a.outil.nom) + '</b>. Sur la tablette, pas besoin de scanner le QR-code : ouvre-le directement.</p>' +
        '<a class="telecharger" href="' + a.outil.url + '" target="_blank" rel="noopener">' + IC.externe + 'Ouvrir ' + echap(a.outil.nom) + '</a></div>' : '') +
        '<p class="intro-panneau">Touche une page pour l’agrandir. Le PDF est prêt à imprimer en A4.</p>' +
        docHTML('La fiche d’activité', a.docs.activite.pages + ' pages', a.docs.activite, 'Tectonique_activite_' + n + '.pdf') +
        (a.docs.annexe ? docHTML(a.docs.annexe.titre, 'À imprimer pour la modélisation', a.docs.annexe, 'Tectonique_activite_' + n + '_feuilles.pdf') : '') +
        docHTML('La fiche bilan', 'Le schéma bilan et le texte à compléter', a.docs.bilan, 'Tectonique_bilan_' + n + '.pdf');
    } else if (onglet === 'correction') {
      const vue = vues['c' + n];
      const montrer = () => {
        vues['c' + n] = true;
        p.innerHTML = '<p class="intro-panneau">Corrige au stylo vert. Tes phrases peuvent être différentes : ce qui compte, ce sont les idées et les mots en vert.</p>' +
          docHTML('La correction', 'Les réponses, puis le bilan corrigé', a.docs.correction, 'Tectonique_correction_' + n + '.pdf');
      };
      if (vue) montrer();
      else {
        p.innerHTML = '<div class="verrou"><h2>Tu as fini l’activité ?</h2><p>La correction sert à vérifier ton travail, pas à le remplacer. Cherche d’abord seul : c’est comme ça qu’on retient.</p>' +
          '<div class="boutons"><button type="button" class="bouton montrer">J’ai fini, je veux corriger</button><a class="bouton second" href="#activite-' + n + '">Revoir l’activité</a></div></div>';
        $('.montrer', p).addEventListener('click', montrer);
      }
    } else if (onglet === 'quiz') {
      p.innerHTML = '<h2>Le quiz de l’activité ' + n + '</h2><div id="zone-quiz"></div>';
      Quiz.monter($('#zone-quiz'), { titre: a.court, banque: a.quiz, nb: 10, cle: 'act-' + n,
        liensFin: [{ href: '#activite-' + n + '-tips', texte: 'Voir les tips' }].concat(n < 5 ? [{ href: '#activite-' + (n + 1), texte: 'Activité suivante' }] : [{ href: '#quiz-chapitre', texte: 'Grand quiz du chapitre' }]) });
    } else if (onglet === 'tips') {
      p.innerHTML = '<h2>Les tips pour réussir</h2><p class="intro-panneau">Ce qu’il faut retenir, les méthodes à appliquer et les pièges à éviter. Essaie de répondre à la question d’interro avant de regarder la réponse modèle.</p><div class="conseils">' +
        a.tips.map((t) => '<article class="conseil ' + t.k + '"><div class="conseil-tete"><span class="ic">' + (IC_CONSEIL[t.k] || IC.tips) + '</span><h3>' + echap(t.t) + '</h3></div>' +
          (t.q ? '<p class="q-type">' + echap(t.q) + '</p><details><summary>Voir la réponse modèle</summary>' + mise(t.c) + '</details>' : mise(t.c)) + '</article>').join('') +
        '</div><div class="boutons" style="margin-top:1.4rem"><a class="bouton" href="#activite-' + n + '-quiz">Tester mes connaissances</a></div>';
    }
  }

  /* --------------------------- pages simples --------------------------- */
  function pageSimple(titre, sur, couleur, contenu) {
    main.innerHTML = '<div style="--acc:' + couleur + '"><section class="bandeau" style="--acc:' + couleur + '"><div class="enveloppe"><a class="retour" href="#accueil">' + IC.gauche + 'Toutes les activités</a>' +
      '<p class="sur">' + echap(sur) + '</p><h1>' + echap(titre) + '</h1></div></section><section class="panneau"><div class="enveloppe" id="panneau">' + contenu + '</div></section></div>';
    return $('#panneau');
  }
  function quizChapitre() {
    document.title = 'Le grand quiz du chapitre | La tectonique des plaques';
    const p = pageSimple('Le grand quiz du chapitre', 'Les cinq activités mélangées', '#15364B', '<div id="zone-quiz"></div>');
    const banque = ACTIVITES.flatMap((a) => a.quiz.map((q) => Object.assign({}, q, { x: q.x + ' (activité ' + a.n + ')' })));
    Quiz.monter($('#zone-quiz', p), { titre: 'Chapitre', banque, nb: 15, cle: 'chapitre', liensFin: [{ href: '#accueil', texte: 'Toutes les activités' }] });
  }
  function quizRappels() {
    document.title = 'Les rappels de 5e et de 4e | La tectonique des plaques';
    const p = pageSimple('Les rappels de 5e et de 4e', 'Avant de commencer le chapitre', '#B9411A', '<div id="zone-quiz"></div>');
    Quiz.monter($('#zone-quiz', p), { titre: 'Rappels', banque: QUIZ_RAPPELS, nb: 10, cle: 'rappels', liensFin: [{ href: '#activite-1', texte: 'Commencer l’activité 1' }] });
  }
  function feuilleRoute() {
    document.title = 'La feuille de route | La tectonique des plaques';
    pageSimple('La feuille de route', 'Le chapitre en un coup d’œil', '#15364B', docHTML('La feuille de route du chapitre', '2 pages', { pdf: 'docs/feuille-de-route.pdf', pages: 2 }, 'Tectonique_feuille_de_route.pdf'));
  }

  /* ------------------------------- routeur ------------------------------- */
  function route() {
    const h = location.hash.replace(/^#/, '');
    let m;
    if ((m = h.match(/^activite-([1-5])(?:-(correction|quiz|tips))?$/))) activite(+m[1], m[2]);
    else if (h === 'quiz-chapitre') quizChapitre();
    else if (h === 'quiz-rappels') quizRappels();
    else if (h === 'feuille-de-route') feuilleRoute();
    else accueil();
    document.querySelectorAll('.nav a').forEach((a) => {
      const cible = a.getAttribute('href').slice(1);
      a.toggleAttribute('aria-current', cible === h || (cible === 'accueil' && (!h || h === 'accueil')));
      if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'page');
    });
    const act = (x) => (x || '').match(/^activite-(\d)/);
    const garderPosition = !!(act(h) && act(route.precedent) && act(h)[1] === act(route.precedent)[1]);
    if (!garderPosition) window.scrollTo(0, 0);
    else { const z = document.querySelector('.onglets-zone'); if (z && window.scrollY > z.offsetTop) window.scrollTo(0, z.offsetTop - 56); }
    if (h && !garderPosition) main.focus({ preventScroll: true });
    route.precedent = h;
  }
  window.addEventListener('hashchange', route);
  route();
})();
