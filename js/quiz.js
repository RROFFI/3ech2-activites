/* =====================================================================
   Moteur de quiz : deux modes (entraînement / défi), vies, série, chrono,
   meilleur score mémorisé dans le navigateur.
   ===================================================================== */
const Quiz = (() => {
  const CLE = 'tecto-activites-v1';
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  const ecrire = (d) => { try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) { /* stockage indisponible */ } };
  const record = (cle) => lire()[cle] || {};
  const etoilesDe = (pct) => (pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0);

  const ICONES = {
    coeur: '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" fill="#E0475B"/></svg>',
    flamme: '<svg viewBox="0 0 24 24"><path d="M12 2c1 3.5 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.4 1.1-3.9 2.3-5 .2 1.6.9 2.7 2 3.2C10.3 8.6 10.6 5 12 2z" fill="currentColor"/></svg>',
    etoile: (plein) => '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.9 6.2 20.1l1.4-6.4L2.7 9.3l6.5-.7z" fill="' + (plein ? '#E9B95E' : 'none') + '" stroke="' + (plein ? '#C9952F' : '#9AAAB2') + '" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    tranquille: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 19V5M4 5h11l-2 4 2 4H4"/></svg>',
    eclair: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="currentColor"/></svg>'
  };
  const etoiles = (n) => '<span class="etoiles" aria-label="' + n + ' étoile' + (n > 1 ? 's' : '') + ' sur 3">' + [1, 2, 3].map((i) => ICONES.etoile(i <= n)).join('') + '</span>';

  const melange = (t) => { const a = t.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const echap = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/« /g, '« ').replace(/ ([»:;?!])/g, ' $1');
  const normaliser = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’'`\-]/g, ' ').replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\b(le|la|les|l|un|une|des|du|de|d)\b/g, ' ').replace(/\s+/g, ' ').trim();
  function distance(a, b) {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  const accepte = (saisie, reponses) => {
    const s = normaliser(saisie); if (!s) return false;
    return reponses.some((r) => { const c = normaliser(r); const tol = c.length >= 10 ? 2 : c.length >= 5 ? 1 : 0; return s === c || distance(s, c) <= tol; });
  };
  const BRAVO = ['Bien joué !', 'Exact !', 'Bravo !', 'C’est ça !', 'Parfait !'];
  const OUPS = ['Pas tout à fait.', 'Raté, mais retiens bien la réponse.', 'Presque…'];
  const pioche = (t) => t[Math.floor(Math.random() * t.length)];

  /* hote : élément ; o : { titre, banque, nb, cle, liensFin: [{ href, texte }] } */
  function monter(hote, o) {
    let mode = (record(o.cle).dernierMode) || 'entrainement';
    let partie = null, chrono = null;

    function depart() {
      arreterChrono();
      const r = record(o.cle);
      const nb = Math.min(o.nb, o.banque.length);
      hote.innerHTML = '<div class="quiz quiz-depart">' +
        '<p class="intro-panneau" style="margin:0">' + nb + ' questions tirées au hasard parmi ' + o.banque.length + '. Chaque partie est différente : rejoue autant que tu veux.</p>' +
        '<div class="modes" role="group" aria-label="Choisir un mode">' +
          '<button type="button" class="mode" data-mode="entrainement"><b>' + ICONES.tranquille + 'Entraînement</b><span>Sans chrono. Une explication après chaque question.</span></button>' +
          '<button type="button" class="mode" data-mode="defi"><b>' + ICONES.eclair + 'Défi</b><span>20 secondes par question, 3 vies, et des points bonus si tu enchaînes les bonnes réponses.</span></button>' +
        '</div>' +
        '<p class="record-ligne"></p>' +
        '<div><button type="button" class="bouton lancer">Lancer le quiz</button></div></div>';
      const majModes = () => {
        hote.querySelectorAll('.mode').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
        const m = r[mode];
        hote.querySelector('.record-ligne').innerHTML = m ? 'Ton record en mode ' + (mode === 'defi' ? 'défi' : 'entraînement') + ' : <b>' + m.score + ' points</b> ' + etoiles(etoilesDe(m.pct)) : 'Pas encore de record dans ce mode.';
      };
      hote.querySelectorAll('.mode').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; majModes(); }));
      hote.querySelector('.lancer').addEventListener('click', lancer);
      majModes();
    }

    function lancer() {
      const d = lire(); d[o.cle] = Object.assign(d[o.cle] || {}, { dernierMode: mode }); ecrire(d);
      partie = { qs: melange(o.banque).slice(0, Math.min(o.nb, o.banque.length)), i: 0, score: 0, justes: 0, serie: 0, vies: 3, res: [], defi: mode === 'defi' };
      question();
    }

    function hud() {
      const p = partie;
      const barres = p.qs.map((_, k) => '<i class="' + (k < p.res.length ? (p.res[k].ok ? 'ok' : 'ko') : k === p.i ? 'ici' : '') + '"></i>').join('');
      const vies = p.defi ? '<span class="vies" aria-label="' + p.vies + ' vie' + (p.vies > 1 ? 's' : '') + '">' + [1, 2, 3].map((k) => '<span class="' + (k > p.vies ? 'perdue' : '') + '">' + ICONES.coeur + '</span>').join('') + '</span>' : '';
      return '<div class="hud"><div class="progression" aria-hidden="true">' + barres + '</div>' +
        '<div class="hud-gauche"><span class="score" aria-live="polite">' + p.score + '<small>points</small></span>' + vies +
        '<span class="serie"' + (p.serie >= 2 ? '' : ' hidden') + '>' + ICONES.flamme + 'Série de ' + p.serie + '</span></div>' +
        (p.defi ? '<div class="chrono"><svg viewBox="0 0 54 54"><circle class="fond" cx="27" cy="27" r="23" fill="none" stroke-width="5"/><circle class="arc" cx="27" cy="27" r="23" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="144.5" stroke-dashoffset="0"/></svg><span></span></div>' : '<span class="record-ligne">Question ' + (p.i + 1) + ' sur ' + p.qs.length + '</span>') +
        '</div>';
    }

    function question() {
      const p = partie, q = p.qs[p.i];
      const type = q.t === 'vf' ? 'Vrai ou faux ?' : q.t === 'mot' ? 'Écris le mot' : q.img ? 'Lis le schéma' : 'Choisis la bonne réponse';
      let zone = '';
      if (q.t === 'qcm') {
        q._ordre = melange(q.o.map((t, k) => ({ t, ok: k === 0 })));
        zone = '<div class="choix">' + q._ordre.map((c, k) => '<button type="button" class="rep" data-k="' + k + '"><span class="lettre">' + 'ABCD'[k] + '</span><span>' + echap(c.t) + '</span></button>').join('') + '</div>';
      } else if (q.t === 'vf') {
        zone = '<div class="choix vf"><button type="button" class="rep" data-v="1">Vrai</button><button type="button" class="rep" data-v="0">Faux</button></div>';
      } else {
        zone = '<form class="saisie" autocomplete="off"><input type="text" aria-label="Ta réponse" placeholder="Ta réponse…" spellcheck="false" autocapitalize="off"><button class="bouton" type="submit">Valider</button></form><p class="aide-saisie">Une petite faute d’orthographe est acceptée.</p>';
      }
      hote.innerHTML = '<div class="quiz">' + hud() + '<div class="carte-q"><p class="type">' + type + '</p><h3>' + echap(q.q) + '</h3>' +
        (q.img ? '<figure><img src="' + q.img + '" alt="Schéma de la question"></figure>' : '') + zone + '<div class="zone-retour" aria-live="polite"></div></div></div>';
      hote.querySelectorAll('.rep').forEach((b) => b.addEventListener('click', () => {
        if (q.t === 'qcm') repondre(q._ordre[+b.dataset.k].ok, b); else repondre((b.dataset.v === '1') === q.a, b);
      }));
      const f = hote.querySelector('.saisie');
      if (f) { f.addEventListener('submit', (e) => { e.preventDefault(); const v = f.querySelector('input').value; if (!v.trim()) return; repondre(accepte(v, q.a), f.querySelector('input')); }); if (p.i > 0 || o.focus) f.querySelector('input').focus({ preventScroll: true }); }
      if (p.defi) demarrerChrono(q.t === 'mot' ? 30 : 20);
      if (p.i > 0) hote.querySelector('.carte-q').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    function demarrerChrono(total) {
      arreterChrono();
      const fin = Date.now() + total * 1000, el = hote.querySelector('.chrono'), arc = el.querySelector('.arc'), txt = el.querySelector('span');
      const tic = () => {
        const reste = Math.max(0, (fin - Date.now()) / 1000);
        partie.reste = reste;
        arc.setAttribute('stroke-dashoffset', String(144.5 * (1 - reste / total)));
        txt.textContent = Math.ceil(reste);
        el.classList.toggle('urgent', reste <= 5);
        if (reste <= 0) { arreterChrono(); repondre(false, null, true); }
      };
      tic(); chrono = setInterval(tic, 200);
    }
    function arreterChrono() { if (chrono) { clearInterval(chrono); chrono = null; } }

    function repondre(ok, el, tempsEcoule) {
      const p = partie, q = p.qs[p.i];
      if (p.res.length > p.i) return;
      arreterChrono();
      let gain = 0;
      if (ok) {
        p.justes++; p.serie++;
        const mult = p.serie >= 5 ? 2 : p.serie >= 3 ? 1.5 : 1;
        gain = Math.round((100 + (p.defi ? Math.round((p.reste || 0) * 5) : 0)) * (p.defi ? mult : 1));
        p.score += gain;
      } else { p.serie = 0; if (p.defi) p.vies--; }
      p.res.push({ ok, q });
      // corrections visuelles
      const bonne = q.t === 'qcm' ? q.o[0] : q.t === 'vf' ? (q.a ? 'Vrai' : 'Faux') : q.a[0];
      hote.querySelectorAll('.rep').forEach((b) => {
        b.disabled = true;
        const juste = q.t === 'qcm' ? q._ordre[+b.dataset.k].ok : (b.dataset.v === '1') === q.a;
        if (juste) b.classList.add('juste');
      });
      if (el && !ok) el.classList.add('fausse');
      if (el && el.tagName === 'INPUT') { el.disabled = true; el.classList.add(ok ? 'juste' : 'fausse'); hote.querySelector('.saisie button').disabled = true; }
      const carte = hote.querySelector('.carte-q');
      carte.classList.remove('secoue', 'rebond'); void carte.offsetWidth; carte.classList.add(ok ? 'rebond' : 'secoue');
      const derniere = p.i === p.qs.length - 1 || (p.defi && p.vies <= 0);
      const motBonne = q.t === 'mot' ? '<p>Réponse attendue : <b>' + echap(bonne.charAt(0).toUpperCase() + bonne.slice(1)) + '</b>.</p>' : (!ok ? '<p>La bonne réponse : <b>' + echap(bonne) + '</b>.</p>' : '');
      hote.querySelector('.zone-retour').innerHTML = '<div class="retour-q ' + (ok ? 'ok' : 'ko') + '"><b>' + (ok ? pioche(BRAVO) : tempsEcoule ? 'Temps écoulé !' : pioche(OUPS)) +
        (ok ? ' <span class="points">+' + gain + '</span>' : '') + '</b>' + motBonne + '<p>' + echap(q.x) + '</p></div>' +
        '<div class="suite"><button type="button" class="bouton suivant">' + (derniere ? (p.defi && p.vies <= 0 && p.i < p.qs.length - 1 ? 'Plus de vies : voir mon score' : 'Voir mon score') : 'Question suivante') + '</button></div>';
      // mise à jour du HUD sans tout redessiner
      const tmp = document.createElement('div'); tmp.innerHTML = hud(); const ancien = hote.querySelector('.hud'); ancien.replaceWith(tmp.firstChild);
      if (p.defi) { const ch = hote.querySelector('.chrono'); if (ch) ch.style.visibility = 'hidden'; }
      const bt = hote.querySelector('.suivant');
      bt.addEventListener('click', () => { if (derniere) fin(); else { p.i++; question(); } });
      bt.focus({ preventScroll: true });
      bt.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    function fin() {
      const p = partie, n = p.qs.length, pct = Math.round(100 * p.justes / n), et = etoilesDe(pct);
      const d = lire(), r = d[o.cle] = d[o.cle] || {}, avant = r[mode];
      const nouveau = !avant || p.score > avant.score;
      if (nouveau) r[mode] = { score: p.score, pct };
      ecrire(d);
      const phrase = et === 3 ? 'Prêt pour l’interro !' : et === 2 ? 'Très bien ! Encore un petit effort.' : et === 1 ? 'C’est un début : relis les tips et rejoue.' : 'Relis la correction et les tips, puis rejoue.';
      const ratees = p.res.filter((x) => !x.ok);
      const nonJouees = n - p.res.length;
      hote.innerHTML = '<div class="quiz fin"><div class="fin-tete"><div class="confettis"></div>' + etoiles(et) +
        '<div class="grand">' + p.justes + '/' + n + '</div><p><b style="color:#fff">' + p.score + ' points</b>' + (p.defi ? ' en mode défi' : '') + (nonJouees > 0 ? ' (' + nonJouees + ' question' + (nonJouees > 1 ? 's' : '') + ' non jouée' + (nonJouees > 1 ? 's' : '') + ' : plus de vies)' : '') + '</p>' +
        '<p>' + phrase + '</p>' + (nouveau && p.score > 0 ? '<p class="nouveau">Nouveau record !</p>' : '') + '</div>' +
        (ratees.length ? '<div class="bilan-q"><h3>À revoir</h3><ol>' + ratees.map((x) => {
          const q = x.q, b = q.t === 'qcm' ? q.o[0] : q.t === 'vf' ? (q.a ? 'Vrai' : 'Faux') : q.a[0];
          return '<li><b>' + echap(q.q) + '</b><p>Réponse : <span class="bonne">' + echap(b) + '</span>. ' + echap(q.x) + '</p></li>';
        }).join('') + '</ol></div>' : '<div class="bilan-q"><h3>Aucune erreur</h3><p style="margin:0">Toutes tes réponses sont justes. Essaie le mode défi pour battre ton record.</p></div>') +
        '<div class="boutons"><button type="button" class="bouton rejouer">Rejouer</button><button type="button" class="bouton second changer">Changer de mode</button>' +
        (o.liensFin || []).map((l) => '<a class="bouton second" href="' + l.href + '">' + echap(l.texte) + '</a>').join('') + '</div></div>';
      hote.querySelector('.rejouer').addEventListener('click', lancer);
      hote.querySelector('.changer').addEventListener('click', depart);
      if (et === 3) confettis(hote.querySelector('.confettis'));
      hote.querySelector('.fin-tete').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      if (o.apres) o.apres();
    }

    function confettis(zone) {
      const cols = ['#E8572A', '#E9B95E', '#45CFC1', '#FFFFFF', '#E0475B'];
      for (let k = 0; k < 40; k++) {
        const i = document.createElement('i');
        i.style.left = Math.random() * 100 + '%'; i.style.background = cols[k % cols.length];
        i.style.animationDelay = (Math.random() * 0.6) + 's'; zone.appendChild(i);
      }
    }

    // raccourcis clavier : A-D ou 1-4 pour répondre, Entrée pour continuer
    const clavier = (e) => {
      if (!hote.isConnected) { document.removeEventListener('keydown', clavier); arreterChrono(); return; }
      if (!partie || e.target.tagName === 'INPUT' || e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.key.toUpperCase(), idx = 'ABCD'.indexOf(k) >= 0 ? 'ABCD'.indexOf(k) : '1234'.indexOf(k);
      const reps = hote.querySelectorAll('.rep:not([disabled])');
      if (idx >= 0 && reps[idx]) { e.preventDefault(); reps[idx].click(); }
      if (e.key === 'v' || e.key === 'V') { const b = hote.querySelector('.rep[data-v="1"]:not([disabled])'); if (b) b.click(); }
      if (e.key === 'f' || e.key === 'F') { const b = hote.querySelector('.rep[data-v="0"]:not([disabled])'); if (b) b.click(); }
    };
    document.addEventListener('keydown', clavier);
    depart();
    return { arreter: arreterChrono };
  }

  return { monter, record, etoilesDe, etoiles };
})();
