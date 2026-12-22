{
const A = window.A;
const { esc, $, $$, icon, ring, fx } = A.ui;
const E = A.E;
const catName = id => (A.CATS.find(c => c.id === id) || {}).n || id;
const pathOrder = () => {
  const ids = A.UNITS.flatMap(u => u.f);
  return [...new Set([...ids, ...A.FORMULAS.map(f => f.id)])];
};
A.pathOrder = pathOrder;

const status = id => A.dueList().includes(id) ? '<span class="tag hot">à réviser</span>' : A.learned(id) ? '<span class="tag cy">apprise</span>' : '<span class="tag">à apprendre</span>';

A.route('formules', el => {
  const st = A.libState || (A.libState = { q: '', cat: '', all: false });
  const ess = A.essentialOrder();
  const got = ess.filter(A.learned).length;
  const nx = A.nextFormula();
  el.innerHTML = '<div class="head"><div><h1>Formules</h1><p>Commence par les ' + ess.length + ' formules essentielles. Chacune s’apprend en trois petites étapes : la découvrir, voir un exemple, puis répondre à trois questions, sans rien taper.</p></div>' + (nx ? '<a class="btn" href="#formule-' + nx + '">Apprendre la suivante</a>' : '') + '</div>' +
    '<div class="seg big2" id="fall"><button type="button" data-a="0" class="' + (st.all ? '' : 'on') + '">Les essentielles · ' + got + '/' + ess.length + ' apprises</button><button type="button" data-a="1" class="' + (st.all ? 'on' : '') + '">Toutes les formules (' + A.FORMULAS.length + ')</button></div>' +
    '<div id="fopts"></div><div class="grid fgrid" id="fgrid"></div>';
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const tileOf = f => '<a class="tile fcard" href="#formule-' + f.id + '"><div class="meta">' + status(f.id) + '</div><div class="fx">' + f.html + '</div><h3>' + esc(f.name) + '</h3><p>' + esc(f.use) + '</p></a>';
  const draw = () => {
    if (!st.all) { $('#fgrid', el).innerHTML = ess.map(id => tileOf(A.FX[id])).join(''); return; }
    const q = norm(st.q);
    const list = A.FORMULAS.filter(f => (!st.cat || f.cat === st.cat) && (!q || norm(f.name + ' ' + f.use + ' ' + f.plain + ' ' + catName(f.cat)).includes(q)));
    $('#fgrid', el).innerHTML = list.length ? list.map(tileOf).join('') : '<p class="mute">Aucune formule ne correspond.</p>';
  };
  const opts = () => {
    $('#fopts', el).innerHTML = st.all ? '<div class="panel flat" style="margin-top:14px"><input id="fsearch" type="search" placeholder="Rechercher : poussée, Mach, Isp…" style="width:100%" value="' + esc(st.q) + '"><div class="seg" id="fcats" style="margin-top:12px"><button type="button" data-c="" class="' + (st.cat ? '' : 'on') + '">Tous les domaines</button>' + A.CATS.map(c => '<button type="button" data-c="' + c.id + '" class="' + (st.cat === c.id ? 'on' : '') + '">' + c.n + '</button>').join('') + '</div></div>' : '';
    if (!st.all) return;
    $('#fsearch', el).addEventListener('input', e => {
      st.q = e.target.value;
      if (st.q && st.cat) { st.cat = ''; $$('#fcats button', el).forEach(x => x.classList.toggle('on', !x.dataset.c)); }
      draw();
    });
    $('#fcats', el).addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      st.cat = b.dataset.c;
      $$('#fcats button', el).forEach(x => x.classList.toggle('on', x === b));
      draw();
    });
  };
  $('#fall', el).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    st.all = b.dataset.a === '1';
    $$('#fall button', el).forEach(x => x.classList.toggle('on', x === b));
    opts();
    draw();
  });
  opts();
  draw();
});

A.usesHtml = (id, cls) => {
  const u = (A.USES && A.USES[id]) || [];
  return u.length ? '<ul class="uses' + (cls ? ' ' + cls : '') + '">' + u.map(([t, x]) => '<li><b>' + t + '</b>' + x + '</li>').join('') + '</ul>' : '';
};

A.route('formule', (el, id) => {
  const f = A.FX[id];
  if (!f) { A.go('#formules'); return; }
  A.seen(f.id);
  const ess = A.essentialOrder();
  const k = ess.indexOf(f.id);
  el.innerHTML = '<div class="learnf"><p class="mute crumb"><a href="#formules">Formules</a> · ' + (k >= 0 ? 'essentielle ' + (k + 1) + ' sur ' + ess.length : catName(f.cat)) + '</p>' +
    '<h1>' + esc(f.name) + '</h1>' +
    '<ol class="steps3" id="s3"><li>Découvrir</li><li>Des exemples</li><li>Retenir</li></ol>' +
    '<div id="stage"></div>' +
    '<p class="more"><a href="#fiche-' + f.id + '">Fiche complète</a> <span class="mute">· erreurs fréquentes, unités, variations, exercices de calcul</span></p></div>';
  const stage = $('#stage', el);
  const mark = n => $$('#s3 li', el).forEach((li, i) => { li.className = i < n ? 'done' : i === n ? 'on' : ''; });
  const top = () => { if (el.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const unitTxt = u => (u && u !== 'sans unité' ? ' <small>en ' + esc(u) + '</small>' : ' <small>sans unité</small>');
  const s1 = () => {
    mark(0);
    stage.innerHTML = '<div class="panel"><div class="fx big">' + f.html + '</div>' +
      '<h4>À quoi elle sert</h4><p>' + f.use + '</p>' +
      '<h4>Que veut dire chaque lettre ?</h4><ul class="syms">' + f.keys.map(key => '<li>' + fx(f.S(key)) + '<span>' + f.vd[key].n + (f.vd[key].c !== undefined ? ' <small>= ' + E.fmtH(f.vd[key].c) + ' ' + esc(f.vd[key].u) + '</small>' : unitTxt(f.vd[key].u)) + '</span></li>').join('') + '</ul>' +
      '<div class="row"><button class="btn" id="go" type="button">Voir des exemples →</button></div></div>';
    $('#go', el).addEventListener('click', () => { s2(); top(); });
  };
  const s2 = () => {
    mark(1);
    const sol = A.F.solution(f, f.lhs, { ...f.ex });
    const part = re => (sol.steps.find(x => re.test(x.h)) || {}).b || '';
    const given = Object.keys(f.ex).filter(key => f.vd[key] && f.vd[key].c === undefined).map(key => '<li>' + fx(f.S(key) + ' = ' + E.fmtH(f.ex[key])) + ' ' + (f.vd[key].u === 'sans unité' ? '' : esc(f.vd[key].u)) + ' <span class="mute">(' + f.vd[key].n + ')</span></li>').join('');
    stage.innerHTML = '<div class="panel">' + (A.usesHtml(f.id) ? '<h3 style="margin-top:0">Dans la vraie vie</h3><p class="mute">Des situations réelles où l’on se sert de cette formule.</p>' + A.usesHtml(f.id) : '') + '<h3' + (A.usesHtml(f.id) ? '' : ' style="margin-top:0"') + '>Le calcul pas à pas</h3><p>On connaît :</p><ul class="vlist">' + given + '</ul>' +
      '<p>On remplace les lettres par les nombres :</p><div class="ex1">' + part(/^Remplacer/) + '</div>' +
      '<p>Et on calcule :</p><div class="ex1">' + part(/^Calculer/) + '</div>' +
      '<h4>Ce qu’il faut comprendre</h4><p>' + f.sens + '</p>' +
      '<div class="row"><button class="btn ghost" id="bk" type="button">← La formule</button><button class="btn" id="go" type="button">Je retiens →</button></div></div>';
    $('#bk', el).addEventListener('click', () => { s1(); top(); });
    $('#go', el).addEventListener('click', () => { s3(); top(); });
  };
  const s3 = () => {
    mark(2);
    const qs = [A.G.fright(f), A.G.fmeaning(f), A.G.fquick(f)].map(q => ({ ...q, tag: {}, mod: 'formules' }));
    let i = 0, ok = 0;
    stage.innerHTML = '<div class="panel"><p class="mute" id="qi" style="margin-top:0"></p><div class="prog"><i id="qp"></i></div><div id="qq"></div></div>';
    const show = () => {
      if (i >= qs.length) { end(); return; }
      $('#qi', el).textContent = 'Question ' + (i + 1) + ' sur ' + qs.length + ' · touche la bonne réponse';
      $('#qp', el).style.width = (100 * i / qs.length) + '%';
      A.Q.render($('#qq', el), qs[i], { noHints: true, onDone: r => { if (r.ok) ok++; }, onNext: () => { i++; show(); }, nextLabel: i < qs.length - 1 ? 'Question suivante' : 'Voir le résultat' });
    };
    const end = () => {
      mark(3);
      A.grade(f.id, ok === 3 ? 4 : ok === 2 ? 3 : 1);
      if (ok >= 2) A.award(10, 'formules', null);
      A.save();
      const nx = A.nextFormula(f.id);
      stage.innerHTML = '<div class="panel result1">' +
        (ok >= 2 ? '<h2>Formule apprise !</h2><p>' + ok + ' bonnes réponses sur 3. Elle reviendra dans tes révisions au bon moment, de plus en plus rarement : c’est ce qui la fixe dans ta mémoire.</p>' : '<h2>Presque !</h2><p>' + ok + ' bonne réponse sur 3. Relis la formule et son exemple : elle reviendra très vite dans tes révisions.</p>') +
        '<div class="fx big">' + f.html + '</div>' +
        '<div class="row" style="justify-content:center">' + (nx ? '<a class="btn" href="#formule-' + nx + '">Formule suivante : ' + esc(A.FX[nx].name) + ' →</a>' : '') + '<button class="btn ghost" id="again" type="button">Recommencer</button><a class="btn ghost" href="#formules">Toutes les formules</a></div></div>';
      $('#again', el).addEventListener('click', () => { s1(); top(); });
    };
    show();
  };
  s1();
});

A.route('fiche', (el, id) => {
  const f = A.FX[id];
  if (!f) { A.go('#formules'); return; }
  A.seen(f.id);
  const order = pathOrder();
  const i = order.indexOf(f.id);
  const prev = A.FX[order[(i - 1 + order.length) % order.length]], next = A.FX[order[(i + 1) % order.length]];
  const sym = f.keys.map(k => '<tr><td>' + fx(f.S(k)) + '</td><td>' + f.vd[k].n + (f.vd[k].c !== undefined ? ' = ' + E.fmtH(f.vd[k].c) : '') + '</td><td>' + esc(f.vd[k].u) + '</td></tr>').join('');
  const vars = A.F.variations(f);
  const exVals = { ...f.ex };
  const sol = A.F.solution(f, f.lhs, exVals);
  let dimTxt;
  try {
    const d = E.dim(f.rhs, A.F.denv(f));
    dimTxt = 'Membre de droite : ' + f.inputs.map(k => f.S(k) + ' [' + f.vd[k].u + ']').join(', ') + ' → <b>' + E.dimStr(d) + '</b>. Membre de gauche : ' + f.S(f.lhs) + ' en <b>' + f.vd[f.lhs].u + '</b>. ' + (E.deq(d, f.vd[f.lhs].d) ? 'Les deux côtés sont cohérents.' : '');
  } catch (e) { dimTxt = e.message; }
  const s = A.st.srs[f.id];
  el.innerHTML = '<div class="fdetail"><div class="head"><div><p class="mute" style="margin:0"><a href="#formules">Formules</a> · <a href="#formule-' + f.id + '">apprendre en 3 étapes</a> · fiche complète · niveau ' + f.lvl + '</p><h1>' + esc(f.name) + '</h1></div><div class="row">' + ring(A.mastery(f.id) / 100, 58, A.mastery(f.id) + '%') + '<span class="mute" style="font-size:14px">maîtrise' + (s && s.ok + s.ko ? '<br>' + s.ok + ' ✓ · ' + s.ko + ' ✗' : '') + '</span></div></div>' +
    '<div class="panel"><div class="fx big">' + f.html + '</div>' + (f.disp ? '<p class="mute" style="text-align:center">Forme utilisée pour les calculs : ' + fx(E.H({ t: 'v', n: f.lhs }, f.S) + ' = ' + E.H(f.rhs, f.S)) + ' · à taper : <code>' + esc(f.plain) + '</code></p>' : '<p class="mute" style="text-align:center">À taper : <code>' + esc(f.plain) + '</code></p>') + (f.note ? '<p class="mute" style="text-align:center">' + f.note + '</p>' : '') + '</div>' +
    '<div class="sect"><div class="panel"><h3>Que signifie chaque symbole ?</h3><div class="scroll"><table class="symt"><tr><th>Symbole</th><th>Signification</th><th>Unité SI</th></tr>' + sym + '</table></div></div>' +
    '<div class="panel"><h3>À quoi sert-elle ?</h3><p>' + f.use + '</p><h4>Ce qu’elle veut dire</h4><p>' + f.sens + '</p>' + (vars.length ? '<h4>Si tu doubles…</h4><ul>' + vars.map(v => '<li>' + fx(f.S(v.k)) + ' : ' + fx(f.S(f.lhs)) + ' ' + v.txt + '</li>').join('') + '</ul>' : '') + '</div></div>' +
    (A.usesHtml(f.id) ? '<div class="panel"><h3 style="margin-top:0">Exemples concrets d’utilisation</h3>' + A.usesHtml(f.id) + '</div>' : '') +
    '<div class="sect"><div class="panel"><h3>Exemple résolu pas à pas</h3><p>Données : ' + Object.keys(exVals).filter(k => f.vd[k] && f.vd[k].c === undefined).map(k => fx(f.S(k) + ' = ' + E.fmtH(exVals[k])) + ' ' + esc(f.vd[k].u)).join(' ; ') + '</p>' + A.F.stepsHtml(sol) + '</div>' +
    '<div><div class="panel"><h3>Erreurs fréquentes</h3><ul class="errs">' + f.err.map(x => '<li>' + x + '</li>').join('') + '</ul></div><div class="panel"><h3>Vérification des unités</h3><p>' + dimTxt + '</p></div>' +
    '<div class="panel flat"><h3>S’entraîner</h3><div class="row"><a class="btn ghost" href="#manip-' + f.id + '">Isoler une variable</a><a class="btn ghost" href="#cartes-' + f.id + '">Réciter la formule</a><a class="btn ghost" href="#prof" id="askf">Explique-la autrement</a></div></div></div></div>' +
    '<div class="panel"><div class="head" style="margin-bottom:8px"><h3 style="margin:0">Exercice : as-tu compris ?</h3><button class="btn ghost sm" id="newex" type="button">Nouvel exercice</button></div><div id="ex"></div></div>' +
    '<div class="row" style="justify-content:space-between"><a class="btn ghost" href="#fiche-' + prev.id + '">← ' + esc(prev.name) + '</a><a class="btn ghost" href="#fiche-' + next.id + '">' + esc(next.name) + ' →</a></div></div>';
  const ex = () => A.Q.render($('#ex', el), A.G.fcompute(f), { focus: false });
  ex();
  $('#newex', el).addEventListener('click', ex);
  $('#askf', el).addEventListener('click', () => { A.tutorContext = { f }; });
});

const MODES = [
  ['facile', 'Facile', 'Uniquement des réponses à toucher : bonne formule, sens des lettres, nom, usage.'],
  ['mix', 'Mélange', 'Tous les types de cartes au hasard.'],
  ['nom', 'Formule → nom', 'Voir la formule, retrouver son nom.'],
  ['formule', 'Nom → formule', 'Voir le nom, écrire la formule.'],
  ['variables', 'Variables → formule', 'Reconstruire la formule à partir de ses variables.'],
  ['trous', 'Cases manquantes', 'Compléter une formule.'],
  ['memoire', 'De mémoire', 'Retrouver la formule sans aucun indice, puis s’auto-évaluer.'],
  ['utilite', 'Utilité → formule', 'Associer une formule à son usage.'],
  ['unites', 'Unités', 'Retrouver l’unité de chaque variable.']
];
function card(mode, f) {
  const m = mode === 'mix' ? A.rng.pick(['nom', 'formule', 'variables', 'trous', 'memoire', 'utilite', 'unites']) : mode === 'facile' ? A.rng.pick(['bonne', 'bonne', 'sens', 'nom', 'utilite', 'memoire']) : mode;
  let q;
  if (m === 'bonne') q = A.G.fright(f);
  if (m === 'sens') q = A.G.fmeaning(f);
  if (m === 'nom') q = A.G.fname(f);
  if (m === 'formule') q = A.G.frecall(f);
  if (m === 'variables') q = A.G.frecall(f, true);
  if (m === 'trous') q = A.G.fblank(f);
  if (m === 'utilite') q = A.G.fuse(f);
  if (m === 'unites') q = A.G.funit(f);
  if (m === 'memoire') q = {
    kind: 'self', tag: { fid: f.id }, mod: 'cartes', xp: 8,
    html: '<p class="mute">Écris-la sur une feuille ou dans ta tête, puis révèle.</p><h2>' + esc(f.name) + '</h2>',
    answer: '<div class="fx big">' + f.html + '</div><ul class="vlist">' + f.keys.map(k => '<li>' + fx(f.S(k)) + ' : ' + f.vd[k].n + ' (' + f.vd[k].u + ')</li>').join('') + '</ul>'
  };
  q.mod = 'cartes';
  q.cardMode = m;
  return q;
}

A.route('cartes', (el, param) => {
  const st = A.cardState || (A.cardState = { mode: 'facile', scope: 'dues', n: 10 });
  const one = A.FX[param];
  const due = A.dueList();
  const setup = () => {
    const scopes = [['dues', 'À réviser (' + due.length + ') puis nouvelles'], ['nouvelles', 'Nouvelles formules'], ['difficiles', 'Les plus difficiles'], ['toutes', 'Toutes']].concat(A.CATS.map(c => ['cat-' + c.id, c.n]));
    const nx = A.nextFormula();
    el.innerHTML = '<div class="head"><div><h1>Réviser mes formules</h1><p>Quelques minutes par jour suffisent : chaque formule revient juste avant que tu l’oublies. Tu réponds en touchant la bonne réponse.</p></div></div>' +
      '<div class="panel revise">' + (due.length ? '<div class="big">' + due.length + '</div><p>formule' + (due.length > 1 ? 's' : '') + ' à réviser aujourd’hui</p><button class="btn" id="quick" type="button">Réviser maintenant</button>' : '<h2>Tout est à jour</h2><p>Aucune formule à réviser pour l’instant. Apprends-en une nouvelle : elle rejoindra tes révisions.</p>') +
      (nx ? '<a class="btn' + (due.length ? ' ghost' : '') + '" href="#formule-' + nx + '">Apprendre une nouvelle formule</a>' : '') + (A.FORMULAS.some(f => A.learned(f.id)) ? '<a class="btn ghost" href="#cartes-test">Me tester de mémoire</a>' : '') + '</div>' +
      '<details class="panel adv"><summary>Options avancées : types de cartes, choix des formules, nombre de cartes</summary><h3>Type de carte</h3><div class="choices g2" id="cm">' + MODES.map(([v, t, d]) => '<button type="button" data-v="' + v + '" class="' + (st.mode === v ? 'on' : '') + '"><b>' + t + '</b><span>' + d + '</span></button>').join('') + '</div>' +
      '<h3 style="margin-top:18px">Formules</h3><div class="seg" id="cs">' + scopes.map(([v, l]) => '<button type="button" data-v="' + v + '" class="' + (st.scope === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div>' +
      '<h3 style="margin-top:18px">Nombre de cartes</h3><div class="seg" id="cn">' + [5, 10, 20, 30].map(v => '<button type="button" data-v="' + v + '" class="' + (st.n === v ? 'on' : '') + '">' + v + '</button>').join('') + '</div>' +
      '<div class="row" style="margin-top:20px"><button class="btn" id="go" type="button">Commencer la séance</button></div></details>';
    const bind = (id, key, num) => $('#' + id, el).addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      st[key] = num ? +b.dataset.v : b.dataset.v;
      $$('#' + id + ' button', el).forEach(x => x.classList.toggle('on', x === b));
    });
    bind('cm', 'mode'); bind('cs', 'scope'); bind('cn', 'n', true);
    $('#go', el).addEventListener('click', () => start(pick()));
    if (due.length) $('#quick', el).addEventListener('click', () => start(A.G.shuffle(due).slice(0, 10), 'facile'));
  };
  const pick = () => {
    const order = pathOrder();
    const unseen = order.filter(id => !A.st.srs[id] || !(A.st.srs[id].ok + A.st.srs[id].ko));
    let ids;
    if (st.scope === 'dues') ids = due.length ? A.G.shuffle(due) : A.G.shuffle(order.filter(A.learned));
    else if (st.scope === 'nouvelles') ids = unseen;
    else if (st.scope === 'difficiles') ids = Object.keys(A.st.srs).filter(id => A.FX[id] && A.difficulty(id) >= 0).sort((a, b) => A.difficulty(b) - A.difficulty(a));
    else if (st.scope === 'toutes') ids = A.G.shuffle(order);
    else ids = A.G.shuffle(A.FORMULAS.filter(f => 'cat-' + f.cat === st.scope).map(f => f.id));
    if (!ids.length) ids = A.G.shuffle(order);
    return [...new Set(ids)].slice(0, st.n);
  };
  const start = (ids, forced, re) => {
    if (!ids.length) { setup(); return; }
    const mode = forced || st.mode;
    const queue = ids.map(id => ({ id, retry: false }));
    const res = [];
    let i = 0;
    el.innerHTML = '<div class="card3"><div class="head"><div><h2 style="margin:0">' + (mode === 'memoire' ? 'Test de mémoire' : 'Séance de flashcards') + '</h2><p id="cinfo"></p></div><a class="btn ghost sm" href="#cartes">Terminer</a></div><div class="prog"><i id="cp"></i></div><div class="panel" id="cq"></div></div>';
    const show = () => {
      if (i >= queue.length) return end();
      const it = queue[i], f = A.FX[it.id];
      $('#cinfo', el).textContent = 'Carte ' + (i + 1) + ' sur ' + queue.length + (it.retry ? ' · deuxième essai' : '');
      $('#cp', el).style.width = (100 * i / queue.length) + '%';
      A.Q.render($('#cq', el), card(mode, f), {
        kind: 'card',
        onDone: r => {
          res.push({ id: it.id, ok: r.ok, retry: it.retry });
          if (!r.ok && !it.retry) queue.splice(Math.min(queue.length, i + 4), 0, { id: it.id, retry: true });
          if (r.q.kind === 'self') { i++; show(); }
        },
        onNext: () => { i++; show(); }
      });
    };
    const end = () => {
      const first = res.filter(r => !r.retry), ok = first.filter(r => r.ok).length;
      el.innerHTML = '<div class="card3"><div class="panel result"><p class="mute">Séance terminée</p><div class="big">' + ok + '/' + first.length + '</div><p>du premier coup</p></div><div class="panel"><h3>Détail</h3><div class="lessons">' + first.map(r => '<a class="lrow" href="#formule-' + r.id + '"><span class="t"><b>' + esc(A.FX[r.id].name) + '</b><span>prochaine révision ' + nextTxt(r.id) + '</span></span><span class="' + (r.ok ? 'ok' : 'warn') + '">' + (r.ok ? 'réussie' : 'à revoir') + '</span></a>').join('') + '</div></div><div class="row"><button class="btn" id="again" type="button">Nouvelle séance</button><a class="btn ghost" href="#tableau">Accueil</a></div></div>';
      $('#again', el).addEventListener('click', () => start(re ? re() : forced ? A.G.shuffle(A.dueList()).slice(0, 10) : pick(), forced, re));
    };
    show();
  };
  if (one) { start([one.id], 'facile'); return; }
  if (param === 'test') {
    const pool = pathOrder().filter(A.learned);
    const re = () => A.G.shuffle(pool.length ? pool : A.essentialOrder()).slice(0, 10);
    start(re(), 'memoire', re);
    return;
  }
  setup();
});
function nextTxt(id) {
  const s = A.st.srs[id];
  if (!s) return '';
  const d = Math.round((s.due - Date.now()) / 864e5);
  return d <= 0 ? 'dans quelques minutes' : d === 1 ? 'demain' : 'dans ' + d + ' jours';
}

function lessonList(el, mod, title, desc) {
  const ls = A.LESSONS.filter(l => l.mod === mod);
  const done = ls.filter(l => A.st.done.lessons[l.id]).length;
  const lv = ['', 'Bases', 'Intermédiaire', 'Avancé'];
  el.innerHTML = '<div class="head"><div><h1>' + title + '</h1><p>' + desc + '</p></div>' + ring(done / ls.length, 64, done + '/' + ls.length) + '</div>' +
    [1, 2, 3].map(L => {
      const g = ls.filter(l => l.lvl === L);
      return g.length ? '<h3>' + lv[L] + '</h3><div class="lessons" style="margin-bottom:20px">' + g.map(l => '<a class="lrow" href="#lecon-' + l.id + '"><span class="n">' + (ls.indexOf(l) + 1) + '</span><span class="t"><b>' + esc(l.t) + '</b><span>' + esc(l.sum) + '</span></span>' + (A.st.done.lessons[l.id] ? '<span class="ok">terminée</span>' : '<span class="mute">' + l.quiz.length + ' questions</span>') + '</a>').join('') + '</div>' : '';
    }).join('');
}
A.route('maths', el => lessonList(el, 'maths', 'Mathématiques indispensables', 'Algèbre, équations, fonctions, trigonométrie, géométrie, logarithmes, exponentielles, dérivées, intégrales, vecteurs, matrices et calcul scientifique, expliqués simplement puis approfondis.'));
A.route('thermo', el => lessonList(el, 'thermo', 'Thermodynamique et mécanique des fluides', 'Température, pression, énergie, chaleur, gaz parfaits, débits, viscosité, compressibilité, chocs et écoulements supersoniques.'));

A.route('lecon', (el, id) => {
  const l = A.LX[id];
  if (!l) { A.go('#maths'); return; }
  const same = A.LESSONS.filter(x => x.mod === l.mod);
  const i = same.indexOf(l);
  const back = { maths: ['#maths', 'Mathématiques'], thermo: ['#thermo', 'Thermo et fluides'], moteur: ['#moteur', 'Moteur-fusée'], simu: ['#labo', 'Labo de programmation'] }[l.mod];
  const unit = A.UNITS.find(u => u.l.includes(l.id));
  el.innerHTML = '<div class="lesson"><p class="mute" style="margin:0"><a href="' + back[0] + '">' + back[1] + '</a> · leçon ' + (i + 1) + ' sur ' + same.length + '</p><h1>' + esc(l.t) + '</h1><p class="mute">' + esc(l.sum) + '</p>' +
    '<div class="panel body">' + l.body + '</div>' +
    (unit && unit.f.length ? '<div class="panel flat"><h4 style="margin-top:0">Formules liées</h4><div class="links">' + unit.f.map(fid => '<a href="#formule-' + fid + '">' + esc(A.FX[fid].name) + '</a>').join('') + '</div></div>' : '') +
    '<div class="panel"><h3>Vérifie ta compréhension</h3><p class="mute" id="lqi"></p><div id="lq"></div></div>' +
    '<div class="row" style="justify-content:space-between">' + (i > 0 ? '<a class="btn ghost" href="#lecon-' + same[i - 1].id + '">← ' + esc(same[i - 1].t) + '</a>' : '<span></span>') + (i < same.length - 1 ? '<a class="btn ghost" href="#lecon-' + same[i + 1].id + '">' + esc(same[i + 1].t) + ' →</a>' : '') + '</div></div>';
  let k = 0, ok = 0;
  const show = () => {
    $('#lqi', el).textContent = 'Question ' + (k + 1) + ' sur ' + l.quiz.length;
    A.Q.render($('#lq', el), A.G.lessonQ(l, k), {
      focus: false,
      nextLabel: k < l.quiz.length - 1 ? 'Question suivante' : 'Terminer la leçon',
      onDone: r => { if (r.ok) ok++; },
      onNext: () => {
        k++;
        if (k < l.quiz.length) { show(); return; }
        const first = !A.st.done.lessons[l.id];
        A.st.done.lessons[l.id] = Math.max(A.st.done.lessons[l.id] || 0, Math.round(100 * ok / l.quiz.length));
        if (first) A.award(30, l.mod, null);
        else A.save();
        $('#lqi', el).textContent = '';
        $('#lq', el).innerHTML = '<div class="fb good"><h4>Leçon terminée · ' + ok + '/' + l.quiz.length + '</h4>' + (first ? '<p>+30 XP</p>' : '') + (ok < l.quiz.length ? '<p>Relis les passages liés aux questions manquées, puis refais le quiz.</p>' : '') + '<div class="row"><button class="btn ghost" id="redo" type="button">Refaire le quiz</button>' + (i < same.length - 1 ? '<a class="btn" href="#lecon-' + same[i + 1].id + '">Leçon suivante</a>' : '<a class="btn" href="' + back[0] + '">Retour aux leçons</a>') + '</div></div>';
        $('#redo', el).addEventListener('click', () => { k = 0; ok = 0; show(); });
      }
    });
  };
  show();
});
}
