{
const A = window.A;
const { esc, $, $$, icon, ring, bars, fx, toast } = A.ui;
const E = A.E;

const seg = (id, items, cur) => '<div class="seg" id="' + id + '">' + items.map(([v, l]) => '<button type="button" data-v="' + v + '" class="' + (String(cur) === String(v) ? 'on' : '') + '">' + l + '</button>').join('') + '</div>';
const bindSeg = (el, id, obj, key, num) => $('#' + id, el).addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  obj[key] = num ? +b.dataset.v : b.dataset.v;
  $$('#' + id + ' button', el).forEach(x => x.classList.toggle('on', x === b));
});
const strip = h => String(h).replace(/<\/?(sub|sup|var)>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

A.route('calcul', (el, param) => {
  const st = A.calcState || (A.calcState = { cat: 'mix', lvl: A.st.profile.diff || 1, fmt: 'n10' });
  if (param && A.MENTAL.some(m => m[0] === param)) st.cat = param;
  const setup = () => {
    const best = A.st.mental.best;
    el.innerHTML = '<div class="head"><div><h1>Calcul mental</h1><p>Sans calculatrice, le plus vite possible. Les points tiennent compte du niveau et de la rapidité. Réponds avec Entrée pour enchaîner.</p></div></div>' +
      '<div class="panel"><h3>Catégorie</h3>' + seg('mc', [['mix', 'Tout mélanger'], ...A.MENTAL], st.cat) +
      '<h3 style="margin-top:18px">Niveau</h3>' + seg('ml', A.LEVELS.map((l, i) => [i + 1, l]), st.lvl) +
      '<h3 style="margin-top:18px">Format</h3>' + seg('mf', [['n10', '10 questions'], ['n20', '20 questions'], ['t60', 'Chrono 60 s'], ['t180', 'Chrono 3 min']], st.fmt) +
      '<div class="row" style="margin-top:20px"><button class="btn" id="go" type="button">' + icon('bolt') + 'Lancer le défi</button><span class="mute" id="rec"></span></div></div>' +
      '<div class="panel flat"><h3>Astuces de calcul</h3><div class="g2"><ul><li>Multiplier par 5 : multiplie par 10 puis divise par 2.</li><li>Carré d’un nombre finissant par 5 : 35² = (3 × 4) puis 25 → 1 225.</li><li>Diviser par 0,25 : multiplier par 4.</li><li>km/h → m/s : diviser par 3,6 (72 km/h = 20 m/s).</li></ul><ul><li>Puissances de 10 : on additionne les exposants en multipliant.</li><li>g ≈ 10 m/s² pour une estimation, 9,81 pour un calcul précis.</li><li>ln 2 ≈ 0,69 ; ln 10 ≈ 2,3 ; e ≈ 2,72 ; √2 ≈ 1,41.</li><li>Pourcentage inverse : après +25 %, on divise par 1,25.</li></ul></div></div>';
    const rec = () => { const b = best[st.cat + st.lvl]; $('#rec', el).textContent = b ? 'Record dans cette catégorie et ce niveau : ' + b + ' points' : ''; };
    ['mc', 'ml', 'mf'].forEach((id, i) => { bindSeg(el, id, st, ['cat', 'lvl', 'fmt'][i], i === 1); $('#' + id, el).addEventListener('click', rec); });
    rec();
    $('#go', el).addEventListener('click', run);
  };
  const run = () => {
    const timed = st.fmt[0] === 't', N = timed ? Infinity : +st.fmt.slice(1), T = timed ? +st.fmt.slice(1) : 0;
    const log = [];
    let pts = 0, t0 = Date.now(), timer = null, over = false;
    el.innerHTML = '<div class="card3"><div class="head"><div><h2 style="margin:0">' + (st.cat === 'mix' ? 'Calcul mélangé' : A.MENTAL.find(m => m[0] === st.cat)[1]) + ' · ' + A.LEVELS[st.lvl - 1] + '</h2><p id="mi" class="mute"></p></div><div class="row"><span class="timer" id="tm"></span><button class="btn ghost sm" id="stop" type="button">Arrêter</button></div></div>' + (timed ? '' : '<div class="prog"><i id="mp"></i></div>') + '<div class="panel" id="mq"></div><div id="flash" class="mute" style="min-height:28px"></div></div>';
    const tick = () => {
      const el2 = $('#tm', el);
      if (!el2) { clearInterval(timer); return; }
      if (timed) {
        const left = Math.max(0, T - (Date.now() - t0) / 1000);
        el2.textContent = Math.ceil(left) + ' s';
        el2.classList.toggle('low', left < 10);
        if (left <= 0) end();
      } else el2.textContent = Math.floor((Date.now() - t0) / 1000) + ' s';
    };
    timer = setInterval(tick, 250);
    A.onLeave(() => clearInterval(timer));
    tick();
    const next = () => {
      if (over) return;
      if (log.length >= N) return end();
      const q = A.G.mental(st.cat, st.lvl);
      $('#mi', el).textContent = (timed ? '' : 'Question ' + (log.length + 1) + ' sur ' + N + ' · ') + pts + ' points';
      if (!timed) $('#mp', el).style.width = (100 * log.length / N) + '%';
      A.Q.render($('#mq', el), q, {
        defer: true, kind: 'ex', skip: true, ask: false,
        onDone: r => {
          if (over) return;
          const gain = r.ok ? Math.round((10 + Math.max(0, 10 - r.time)) * st.lvl) : 0;
          pts += gain;
          log.push({ q, r, gain });
          $('#flash', el).innerHTML = r.ok ? '<span style="color:var(--cy)">Juste · +' + gain + ' points (' + r.time.toFixed(1) + ' s)</span>' : '<span class="warn">Faux · réponse : ' + A.ui.answerHtml(q) + '</span>';
          next();
        }
      });
    };
    const end = () => {
      if (over) return;
      over = true;
      clearInterval(timer);
      const ok = log.filter(x => x.r.ok).length;
      const avg = log.length ? log.reduce((a, x) => a + x.r.time, 0) / log.length : 0;
      const key = st.cat + st.lvl;
      const prev = A.st.mental.best[key] || 0;
      if (pts > prev) A.st.mental.best[key] = pts;
      if (st.fmt === 't60') A.st.cnt.fastest = Math.max(A.st.cnt.fastest || 0, ok);
      A.checkBadges();
      A.save();
      el.innerHTML = '<div class="card3"><div class="panel result"><p class="mute">Défi terminé</p><div class="big">' + pts + '</div><p>points' + (pts > prev && prev ? ' · nouveau record' : '') + '</p></div>' +
        '<div class="panel kpis"><div class="kpi"><b>' + ok + '/' + log.length + '</b><span>bonnes réponses</span></div><div class="kpi"><b>' + avg.toFixed(1) + ' s</b><span>temps moyen</span></div><div class="kpi"><b>' + (A.st.mental.best[key] || 0) + '</b><span>record</span></div></div>' +
        '<div class="panel"><h3>Corrections</h3><div class="errlist">' + (log.filter(x => !x.r.ok).map(x => '<div>' + x.q.html + '<br>Ta réponse : <b>' + esc(x.r.given) + '</b> · attendu : ' + A.ui.answerHtml(x.q) + '<br><span class="mute">' + x.q.explain + '</span></div>').join('') || '<p class="mute">Aucune erreur.</p>') + '</div></div>' +
        '<div class="row"><button class="btn" id="again" type="button">Rejouer</button><button class="btn ghost" id="cfg" type="button">Changer de défi</button></div></div>';
      $('#again', el).addEventListener('click', run);
      $('#cfg', el).addEventListener('click', setup);
    };
    $('#stop', el).addEventListener('click', end);
    next();
  };
  setup();
});

const MTYPES = [['mixte', 'Mélange'], ['isoler', 'Isoler une inconnue'], ['reorg', 'Réorganiser une équation'], ['calcul', 'Remplacer et calculer'], ['unites', 'Vérifier les unités'], ['erreur', 'Détecter les erreurs']];
A.route('manip', (el, param) => {
  const st = A.manipState || (A.manipState = { type: 'isoler', lvl: 2, fid: '' });
  if (A.FX[param]) { st.fid = param; st.type = 'isoler'; }
  const setup = () => {
    const opts = A.FORMULAS.map(f => '<option value="' + f.id + '"' + (st.fid === f.id ? ' selected' : '') + '>' + esc(f.name) + '</option>').join('');
    el.innerHTML = '<div class="head"><div><h1>Manipulation des formules</h1><p>Isoler n’importe quelle variable, réorganiser, substituer, vérifier les unités et repérer les formules fausses. Les indices arrivent un par un : réfléchis avant de les ouvrir.</p></div></div>' +
      '<div class="panel"><h3>Type d’exercice</h3>' + seg('mt', MTYPES, st.type) +
      '<h3 style="margin-top:18px">Difficulté maximale des formules</h3>' + seg('mv', A.LEVELS.map((l, i) => [i + 1, l]), st.lvl) +
      '<h3 style="margin-top:18px">Formule</h3><select id="mfid" style="width:100%;max-width:520px"><option value="">Au hasard</option>' + opts + '</select>' +
      '<div class="row" style="margin-top:20px"><button class="btn" id="go" type="button">Commencer (8 exercices)</button></div></div>' +
      '<div class="panel flat"><h3>Comment taper une formule</h3><p>Utilise les noms affichés sur les boutons : <code>mdot</code> pour ṁ, <code>ve</code> pour vₑ, <code>m0</code>, <code>rho</code>, <code>gamma</code>… Opérations : <code>*</code>, <code>/</code>, <code>^</code>, <code>sqrt( )</code>, <code>ln( )</code>, <code>exp( )</code>. Exemple : <code>F/(mdot*g0)</code>. L’aperçu affiche ta formule en notation mathématique pendant que tu tapes, et la vérification teste ton expression sur des valeurs numériques : toutes les écritures équivalentes sont acceptées.</p></div>';
    bindSeg(el, 'mt', st, 'type'); bindSeg(el, 'mv', st, 'lvl', true);
    $('#mfid', el).addEventListener('change', e => { st.fid = e.target.value; });
    $('#go', el).addEventListener('click', run);
  };
  const run = () => {
    const pool = st.fid ? [A.FX[st.fid]] : A.FORMULAS.filter(f => f.lvl <= st.lvl);
    let k = 0, ok = 0;
    const N = 8;
    el.innerHTML = '<div class="card3"><div class="head"><div><h2 style="margin:0">' + MTYPES.find(t => t[0] === st.type)[1] + '</h2><p class="mute" id="mi"></p></div><button class="btn ghost sm" id="cfg" type="button">Changer</button></div><div class="prog"><i id="mp"></i></div><div class="panel" id="mq"></div></div>';
    $('#cfg', el).addEventListener('click', setup);
    const show = () => {
      if (k >= N) {
        el.innerHTML = '<div class="card3"><div class="panel result"><p class="mute">Série terminée</p><div class="big">' + ok + '/' + N + '</div></div><div class="row"><button class="btn" id="again" type="button">Nouvelle série</button><button class="btn ghost" id="cfg2" type="button">Changer d’exercice</button></div></div>';
        $('#again', el).addEventListener('click', run);
        $('#cfg2', el).addEventListener('click', setup);
        return;
      }
      $('#mi', el).textContent = 'Exercice ' + (k + 1) + ' sur ' + N + ' · ' + ok + ' réussi(s)';
      $('#mp', el).style.width = (100 * k / N) + '%';
      const type = st.type === 'mixte' ? A.rng.pick(['isoler', 'reorg', 'calcul', 'unites', 'erreur']) : st.type;
      const q = A.G.manip(type, A.rng.pick(pool));
      if (!q.mod || q.mod === 'formules') q.mod = 'manip';
      A.Q.render($('#mq', el), q, { kind: 'ex', onDone: r => { if (r.ok) ok++; }, onNext: () => { k++; show(); } });
    };
    show();
  };
  if (A.FX[param]) run(); else setup();
});

A.route('problemes', el => {
  const lv = l => '★'.repeat(l) + '<span class="mute">' + '★'.repeat(4 - l) + '</span>';
  el.innerHTML = '<div class="head"><div><h1>Exercices de physique spatiale</h1><p>' + A.PROBLEMS.length + ' problèmes réalistes, en plusieurs étapes, corrigés pas à pas. Les valeurs changent à chaque essai : tu peux refaire un problème autant de fois que tu veux.</p></div></div>' +
    A.TOPICS.map(([t, n]) => {
      const ps = A.PROBLEMS.filter(p => p.topic === t).sort((a, b) => a.lvl - b.lvl);
      if (!ps.length) return '';
      return '<h3>' + n + '</h3><div class="lessons" style="margin-bottom:18px">' + ps.map(p => '<a class="lrow" href="#probleme-' + p.id + '"><span class="t"><b>' + esc(p.t) + '</b><span>' + lv(p.lvl) + '</span></span>' + (A.st.done.problems[p.id] ? '<span class="ok">résolu ×' + A.st.done.problems[p.id] + '</span>' : '') + '</a>').join('') + '</div>';
    }).join('');
});

A.route('probleme', (el, id) => {
  const p = A.PX[id];
  if (!p) { A.go('#problemes'); return; }
  const P = p.gen(A.rng);
  const same = A.PROBLEMS;
  const i = same.indexOf(p);
  el.innerHTML = '<div class="lesson"><p class="mute" style="margin:0"><a href="#problemes">Problèmes</a> · ' + (A.TOPICS.find(t => t[0] === p.topic) || [, ''])[1] + ' · difficulté ' + p.lvl + '/4</p><h1>' + esc(p.t) + '</h1>' +
    '<div class="panel body"><p>' + P.ctx + '</p><p class="mute">Donne les résultats dans l’unité indiquée. g = 9,81 m/s² et g₀ = 9,80665 m/s² sauf mention contraire. Tolérance : 2 %.</p></div><div id="steps"></div><div id="sum"></div>' +
    '<div class="row" style="justify-content:space-between;margin-top:14px"><button class="btn ghost" id="regen" type="button">Nouvelles valeurs</button><a class="btn ghost" href="#probleme-' + same[(i + 1) % same.length].id + '">Problème suivant →</a></div></div>';
  $('#regen', el).addEventListener('click', () => A.render());
  let k = 0, ok = 0;
  const box = $('#steps', el);
  const step = () => {
    if (k >= P.steps.length) return finish();
    const s = P.steps[k];
    const f = s.f && A.FX[s.f];
    const q = {
      kind: 'num', a: s.a, tol: s.tol ?? 0.02, unit: s.u, mod: 'problemes', xp: 12 + 3 * p.lvl, tag: { fid: s.f, problem: p.id },
      html: '<p class="mute">Étape ' + (k + 1) + ' sur ' + P.steps.length + '</p><p><b>' + s.q + '</b></p>',
      hints: [f ? 'Formule utile : <a href="#formule-' + f.id + '">' + esc(f.name) + '</a> ' + fx(f.html) : 'Relis l’énoncé : toutes les données sont dedans, en unités SI.', 'Méthode détaillée : ' + s.how.replace(/=\s*[^=]*$/, '= …')],
      explain: s.how
    };
    const d = document.createElement('div');
    d.className = 'panel';
    box.appendChild(d);
    A.Q.render(d, q, {
      kind: 'ex', focus: k > 0, nextLabel: k < P.steps.length - 1 ? 'Étape suivante' : 'Voir le bilan',
      onDone: r => { if (r.ok) ok++; },
      onNext: () => { d.querySelector('[data-act=next]') && d.querySelector('[data-act=next]').remove(); k++; step(); }
    });
  };
  const finish = () => {
    const all = ok === P.steps.length;
    if (ok >= Math.ceil(P.steps.length / 2)) {
      const first = !A.st.done.problems[p.id];
      A.st.done.problems[p.id] = (A.st.done.problems[p.id] || 0) + 1;
      A.award(first ? 15 * p.lvl : 5, 'problemes', null);
    }
    $('#sum', el).innerHTML = '<div class="panel"><div class="fb ' + (all ? 'good' : 'bad') + '"><h4>' + (all ? 'Problème résolu' : ok + ' étape(s) réussie(s) sur ' + P.steps.length) + '</h4><p>Correction complète :</p><ol class="steps">' + P.steps.map(s => '<li><h5>' + s.q + '</h5><div>' + s.how + '</div></li>').join('') + '</ol><a class="btn ghost" href="#prof" id="askp">Discuter de ce problème avec le professeur</a></div></div>';
    $('#askp', el).addEventListener('click', () => { A.tutorContext = { problem: { t: p.t, ctx: strip(P.ctx), steps: P.steps.map(s => strip(s.q) + ' → ' + strip(s.how)) } }; });
  };
  step();
});

const ETYPES = [['mixte', 'Contrôle mixte', 'Formules, calculs, unités, leçons et problèmes.'], ['formules', 'Formules de mémoire', 'Réciter les formules sans aide.'], ['calcul', 'Sans calculatrice', 'Calcul mental et physique de tête.'], ['defi', 'Défi chronométré', 'Questions rapides contre la montre.'], ['chapitres', 'Problèmes multi-chapitres', 'Problèmes complets mêlant plusieurs notions.']];
A.route('examens', el => {
  const st = A.examState || (A.examState = { type: 'mixte', n: 10, lvl: Math.min(4, A.st.rank + 1), chrono: 'non' });
  const L = A.level().lvl, s = A.st;
  el.innerHTML = '<div class="head"><div><h1>Examens et défis</h1><p>À la fin : une note sur 20, chaque erreur expliquée et la liste des notions à réviser.</p></div></div>' +
    '<div class="panel"><h3>Type</h3><div class="choices g2" id="et">' + ETYPES.map(([v, t, d]) => '<button type="button" data-v="' + v + '" class="' + (st.type === v ? 'on' : '') + '"><b>' + t + '</b><span>' + d + '</span></button>').join('') + '</div>' +
    '<h3 style="margin-top:18px">Nombre de questions</h3>' + seg('en', [[10, '10'], [20, '20'], [50, '50']], st.n) +
    '<h3 style="margin-top:18px">Niveau</h3>' + seg('el', A.LEVELS.map((l, i) => [i + 1, l]), st.lvl) +
    '<h3 style="margin-top:18px">Chronomètre</h3>' + seg('ec', [['non', 'Sans'], ['30', '30 s par question'], ['60', '60 s par question']], st.chrono) +
    '<div class="row" style="margin-top:20px"><button class="btn" id="go" type="button">Commencer l’examen</button></div></div>' +
    '<div class="g2"><div class="panel"><h3>Validation de rang</h3><p>Rang actuel : <b>' + A.RANKS[s.rank] + '</b>.</p>' + (s.rank < 3 ? '<p class="mute">Examen ' + A.RANKS[s.rank + 1] + ' : 20 questions, 80 % requis, à partir du niveau ' + A.RANK_LVL[s.rank + 1] + ' (tu es niveau ' + L + ').</p><a class="btn ' + (L >= A.RANK_LVL[s.rank + 1] ? '' : 'ghost') + '" href="#examen-rang">Passer l’examen de rang</a>' : '<p>Tu as atteint le rang le plus élevé.</p>') + '</div>' +
    '<div class="panel"><h3>Contrôles d’unité</h3><div class="links">' + A.UNITS.map(u => '<a href="#examen-u-' + u.id + '" class="' + (s.done.units[u.id] ? 'done' : '') + '">' + esc(u.n) + '</a>').join('') + '</div></div></div>' +
    '<div class="panel"><h3>Historique</h3>' + (s.exams.length ? bars(s.exams.slice(0, 12).map(e => ({ l: esc(e.label), v: e.score / e.n * 100, t: (20 * e.score / e.n).toFixed(1).replace('.', ',') + '/20', c: e.score / e.n >= 0.7 ? 'cy' : 'hot' })), { max: 100 }) : '<p class="mute">Aucun examen pour l’instant.</p>') + '</div>';
  bindSeg(el, 'et', st, 'type'); bindSeg(el, 'en', st, 'n', true); bindSeg(el, 'el', st, 'lvl', true); bindSeg(el, 'ec', st, 'chrono');
  $('#go', el).addEventListener('click', () => {
    const qs = A.G.exam(st.type, st.n, { lvl: st.lvl, mlvl: st.lvl });
    const per = st.type === 'defi' ? 15 : st.chrono === 'non' ? 0 : +st.chrono;
    runExam(el, { qs, label: ETYPES.find(t => t[0] === st.type)[1] + ' · ' + st.n + ' q.', time: per * qs.length });
  });
});

A.route('examen', (el, param) => {
  const s = A.st;
  if (param === 'rang') {
    if (s.rank >= 3) { A.go('#examens'); return; }
    const need = A.RANK_LVL[s.rank + 1];
    if (A.level().lvl < need) {
      el.innerHTML = '<div class="card3"><div class="panel"><h2>Examen de rang ' + A.RANKS[s.rank + 1] + '</h2><p>Il faut atteindre le niveau ' + need + ' pour le passer (tu es niveau ' + A.level().lvl + ', ' + s.xp + ' XP sur ' + 50 * (need - 1) ** 2 + ' nécessaires).</p><p class="mute">Continue ton parcours : leçons, formules, problèmes et défis rapportent de l’XP.</p><a class="btn" href="' + A.nextStep().href + '">Continuer le parcours</a></div></div>';
      return;
    }
    const lvl = s.rank + 2;
    const qs = A.G.exam('mixte', 16, { lvl, mlvl: Math.min(4, lvl) }).concat(A.G.exam('formules', 4, { lvl }));
    runExam(el, { qs, label: 'Rang ' + A.RANKS[s.rank + 1], pass: 0.8, onPass: () => { s.rank++; toast('Nouveau rang : ' + A.RANKS[s.rank], 'lvl'); A.award(100, 'examens', null); } });
    return;
  }
  if (param.startsWith('u-')) {
    const u = A.UNITS.find(x => x.id === param.slice(2));
    if (!u) { A.go('#parcours'); return; }
    const pool = { fids: u.f.length ? u.f : null, lids: u.l, pids: u.p, lvl: 4, mlvl: 2 };
    let qs = A.G.exam('mixte', 10, pool);
    if (u.m) qs = qs.slice(0, 7).concat(u.m.flatMap(c => [A.G.mental(c, 2), A.G.mental(c, 2)])).slice(0, 10);
    runExam(el, { qs, label: 'Unité · ' + u.n, pass: 0.7, onPass: sc => { s.done.units[u.id] = Math.max(s.done.units[u.id] || 0, sc); A.award(50, 'examens', null); } });
    return;
  }
  A.go('#examens');
});

function runExam(el, cfg) {
  const { qs } = cfg;
  const res = [];
  let i = 0, over = false, timer = null;
  const t0 = Date.now();
  el.innerHTML = '<div class="card3"><div class="head"><div><h2 style="margin:0">' + esc(cfg.label) + '</h2><p class="mute" id="ei"></p></div><div class="row"><span class="timer" id="et"></span><button class="btn ghost sm" id="eq" type="button">Terminer</button></div></div><div class="prog"><i id="ep"></i></div><div class="panel" id="ebox"></div><p class="mute">Les corrections s’affichent à la fin de l’examen.</p></div>';
  if (cfg.time) {
    const tick = () => {
      const left = Math.max(0, cfg.time - (Date.now() - t0) / 1000);
      const e2 = $('#et', el);
      if (!e2) { clearInterval(timer); return; }
      e2.textContent = Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0');
      e2.classList.toggle('low', left < 20);
      if (left <= 0) end();
    };
    timer = setInterval(tick, 500);
    tick();
  }
  A.onLeave(() => clearInterval(timer));
  const show = () => {
    if (over) return;
    if (i >= qs.length) return end();
    $('#ei', el).textContent = 'Question ' + (i + 1) + ' sur ' + qs.length;
    $('#ep', el).style.width = (100 * i / qs.length) + '%';
    const q = qs[i];
    if (q.mod !== 'examens') q.origMod = q.mod;
    A.Q.render($('#ebox', el), q, { defer: true, kind: 'ex', skip: true, ask: false, onDone: r => { res[i] = r; i++; show(); } });
  };
  const end = () => {
    if (over) return;
    over = true;
    clearInterval(timer);
    qs.forEach((q, k) => { if (!res[k]) { res[k] = { ok: false, given: '(sans réponse)', q }; A.Q.record(q, res[k]); } });
    const score = res.filter(r => r.ok).length, n = qs.length, pct = score / n;
    const rec = { t: Date.now(), label: cfg.label, n, score, time: Math.round((Date.now() - t0) / 1000) };
    A.st.exams.unshift(rec);
    if (A.st.exams.length > 40) A.st.exams.length = 40;
    const passed = cfg.pass ? pct >= cfg.pass : null;
    if (passed && cfg.onPass) cfg.onPass(Math.round(pct * 100));
    A.award(score * 2, 'examens', null);
    const wrong = res.map((r, k) => ({ r, q: qs[k] })).filter(x => !x.r.ok);
    const fids = [...new Set(wrong.map(x => x.q.tag && x.q.tag.fid).filter(id => id && A.FX[id]))];
    const lids = [...new Set(wrong.map(x => x.q.tag && x.q.tag.lesson).filter(id => id && A.LX[id]))];
    const pids = [...new Set(wrong.map(x => x.q.tag && x.q.tag.problem).filter(id => id && A.PX[id]))];
    const cats = [...new Set(wrong.map(x => x.q.cat).filter(Boolean))];
    el.innerHTML = '<div class="card3"><div class="panel result"><p class="mute">' + esc(cfg.label) + '</p><div class="big">' + (20 * pct).toFixed(1).replace('.', ',') + '/20</div><p>' + score + ' bonne(s) réponse(s) sur ' + n + ' · ' + Math.floor(rec.time / 60) + ' min ' + rec.time % 60 + ' s</p>' +
      (passed === true ? '<p class="tag cy">Validé</p>' : passed === false ? '<p class="tag hot">Non validé : ' + Math.round(cfg.pass * 100) + ' % requis</p>' : '') + '</div>' +
      '<div class="panel"><h3>Notions à réviser</h3>' + (fids.length + lids.length + pids.length + cats.length ? '<div class="links">' + fids.map(id => '<a href="#formule-' + id + '">' + esc(A.FX[id].name) + '</a>').join('') + lids.map(id => '<a href="#lecon-' + id + '">' + esc(A.LX[id].t) + '</a>').join('') + pids.map(id => '<a href="#probleme-' + id + '">' + esc(A.PX[id].t) + '</a>').join('') + cats.map(c => '<a href="#calcul-' + c + '">Calcul : ' + A.MENTAL.find(m => m[0] === c)[1] + '</a>').join('') + '</div>' : '<p>Rien à signaler, bravo.</p>') + '</div>' +
      '<div class="panel"><h3>Correction détaillée</h3><div class="lessons">' + qs.map((q, k) => {
        const r = res[k];
        return '<details class="panel flat" style="margin:0"' + (r.ok ? '' : ' open') + '><summary><b>' + (k + 1) + '.</b> ' + (r.ok ? '<span style="color:var(--cy)">juste</span>' : '<span class="warn">faux</span>') + ' · ' + esc(strip(q.html).slice(0, 90)) + '</summary><div class="q" style="margin-top:10px"><div class="qp">' + q.html + '</div><p>Ta réponse : ' + (r.pick !== undefined ? q.opts[r.pick] : '<b>' + esc(r.given || '—') + '</b>') + '</p><p>Réponse attendue : ' + A.ui.answerHtml(q) + '</p>' + (q.explain ? '<div class="ex">' + q.explain + '</div>' : '') + '</div></details>';
      }).join('') + '</div></div><div class="row"><a class="btn" href="#examens">Autre examen</a><a class="btn ghost" href="#tableau">Tableau de bord</a></div></div>';
  };
  $('#eq', el).addEventListener('click', end);
  show();
}
}
