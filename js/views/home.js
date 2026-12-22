{
const A = window.A;
const { esc, $, $$, icon, ring, bars, fx, toast } = A.ui;
const E = A.E;

A.drawTop = () => {
  const L = A.level(), s = A.st, d = A.today(), g = s.settings;
  const dp = g.focus ? Math.min(1, (Math.min(1, d.xp / g.goal) + Math.min(1, d.cards / g.cards)) / 2) : Math.min(1, (Math.min(1, d.xp / g.goal) + Math.min(1, d.cards / g.cards) + Math.min(1, d.ex / g.ex)) / 3);
  const got = A.FORMULAS.filter(f => A.learned(f.id)).length;
  $('#lvbox').innerHTML = ring(L.pct, 40, L.lvl) + '<span class="lvt"><b>' + (g.focus ? got + '/' + A.FORMULAS.length + ' formules' : A.RANKS[s.rank]) + '</b><span class="xpbar"><i style="width:' + (L.pct * 100).toFixed(1) + '%"></i></span><span class="mute" style="font-size:12px">' + s.xp + ' XP · niveau ' + L.lvl + '</span></span>';
  $('#streak').innerHTML = icon('flame') + A.streakNow() + ' j';
  $('#streak').title = 'Série de jours consécutifs (record : ' + s.streak.best + ')';
  $('#daily').innerHTML = ring(dp, 26) + 'Objectifs ' + Math.round(dp * 100) + ' %';
};

A.route('bienvenue', (el, step) => {
  const st = A.onbState || (A.onbState = { math: null, phys: null, answers: [], i: 0 });
  if (A.st.settings.focus && (!step || step === '0')) {
    const first = A.nextFormula() || A.essentialOrder()[0];
    el.innerHTML = '<div class="onb"><h1>Apprends les formules de la propulsion spatiale par cœur</h1>' +
      '<p class="lead">Une formule à la fois : tu la découvres, tu vois à quoi elle sert dans la vraie vie, puis tu réponds à trois questions en touchant la bonne réponse. Ensuite, elle revient dans tes révisions juste avant que tu l’oublies.</p>' +
      '<div class="feat"><div><b>' + A.ESSENTIAL.length + ' formules essentielles</b><span>On commence par la poussée, l’Isp, Newton et Tsiolkovski.</span></div>' +
      '<div><b>' + A.FORMULAS.length + ' formules en tout</b><span>Propulsion, mécanique, aérodynamique, thermodynamique, orbites, chimie des ergols.</span></div>' +
      '<div><b>Rien à taper</b><span>Tu touches la bonne réponse. Quelques minutes de révision par jour suffisent.</span></div>' +
      '<div><b>Programmer les données de vol</b><span>Un labo pour écrire pas à pas les programmes qui traitent et envoient les mesures d’une fusée.</span></div></div>' +
      '<div class="row"><button class="btn" id="startf" type="button">Apprendre ma première formule</button></div></div>';
    $('#startf', el).addEventListener('click', () => { A.st.onb = true; A.save(); A.go('#formule-' + first); });
    return;
  }
  if (!step || step === '0') {
    el.innerHTML = `<div class="onb">
<h1>Apprends la propulsion spatiale, formule après formule</h1>
<p class="lead">Ergol est une école interactive : tu apprends les formules par cœur, tu comprends ce qu’elles signifient, tu calcules vite et tu résous de vrais problèmes de fusée, du décollage jusqu’à l’orbite.</p>
<div class="feat">
<div><b>89 formules</b><span>Sens physique, unités, exemple résolu, erreurs fréquentes et exercice pour chacune.</span></div>
<div><b>Mémorisation espacée</b><span>Sept types de flashcards ; les formules difficiles reviennent plus souvent.</span></div>
<div><b>Calcul et manipulation</b><span>Défis chronométrés, isolement des inconnues avec indices progressifs.</span></div>
<div><b>Simuler</b><span>Expériences interactives, schéma de moteur, et un labo pour apprendre à coder tes propres simulations.</span></div>
</div>
<p>Trois minutes pour commencer : deux questions sur ton niveau, puis un petit test de positionnement de 12 questions. Ensuite, ton parcours est construit.</p>
<div class="row"><a class="btn" href="#bienvenue-1">Commencer</a></div></div>`;
    return;
  }
  if (step === '1') {
    const opts = [
      ['0', 'Je débute', 'Les fractions et les équations me posent problème.'],
      ['1', 'Bases du collège', 'Je sais faire des calculs simples et résoudre une équation du premier degré.'],
      ['2', 'Niveau lycée', 'Puissances, fonctions, un peu de logarithmes et de dérivées.'],
      ['3', 'Études supérieures', 'Dérivées, intégrales et vecteurs me sont familiers.']
    ];
    const physo = [
      ['0', 'Aucune base', 'Je ne connais pas encore les lois de Newton.'],
      ['1', 'Notions', 'Je connais F = ma et la différence entre masse et poids.'],
      ['2', 'Niveau lycée', 'Énergie, mouvement, un peu de mécanique.'],
      ['3', 'Avancé', 'Thermodynamique, mécanique des fluides ou orbitale.']
    ];
    const ch = (name, list) => '<div class="choices" data-k="' + name + '">' + list.map(([v, t, d]) => '<button type="button" data-v="' + v + '" class="' + (String(st[name]) === v ? 'on' : '') + '"><b>' + t + '</b><span>' + d + '</span></button>').join('') + '</div>';
    el.innerHTML = '<div class="onb"><p class="mute">Étape 1 sur 3</p><h2>Ton niveau en mathématiques</h2>' + ch('math', opts) + '<h2 style="margin-top:24px">Ton niveau en physique</h2>' + ch('phys', physo) + '<div class="row" style="margin-top:20px"><button class="btn" id="go" type="button">Passer le test de positionnement</button></div><p class="warn" id="w"></p></div>';
    $$('.choices', el).forEach(c => c.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      st[c.dataset.k] = +b.dataset.v;
      $$('button', c).forEach(x => x.classList.toggle('on', x === b));
    }));
    $('#go', el).addEventListener('click', () => {
      if (st.math === null || st.phys === null) { $('#w', el).textContent = 'Choisis une réponse dans chaque liste.'; return; }
      st.qs = A.G.placement();
      st.i = 0;
      st.answers = [];
      A.go('#bienvenue-2');
    });
    return;
  }
  if (step === '2') {
    if (!st.qs) { A.go('#bienvenue-1'); return; }
    const n = st.qs.length;
    el.innerHTML = '<div class="onb"><p class="mute">Étape 2 sur 3 · question <span id="qi"></span> sur ' + n + '</p><div class="prog"><i id="pg"></i></div><div class="panel" id="qz"></div><p class="mute">Pas de panique si tu ne sais pas : clique sur « Passer ». Ce test sert seulement à adapter ton parcours.</p></div>';
    const show = () => {
      $('#qi', el).textContent = st.i + 1;
      $('#pg', el).style.width = (100 * st.i / n) + '%';
      A.Q.render($('#qz', el), st.qs[st.i], {
        defer: true, record: false, skip: true, ask: false,
        onDone: r => {
          st.answers[st.i] = r.ok;
          st.i++;
          if (st.i < n) show(); else A.go('#bienvenue-3');
        }
      });
    };
    show();
    return;
  }
  if (step === '3') {
    if (!st.qs) { A.go('#bienvenue-1'); return; }
    const sk = k => { const idx = st.qs.map((q, i) => (q.skill.startsWith(k) ? i : -1)).filter(i => i >= 0); return idx.filter(i => st.answers[i]).length / idx.length; };
    const m = sk('math'), p = sk('phys');
    const total = st.answers.filter(Boolean).length;
    const mathGood = m >= 0.75 && st.math >= 2;
    const diff = Math.max(1, Math.min(3, Math.round(1 + m * 2 * (st.math + 1) / 4)));
    const start = mathGood ? 1 : 0;
    A.st.profile = { math: st.math, phys: st.phys, placement: { m, p, total, n: st.qs.length, at: Date.now() }, start, diff };
    const plan = A.UNITS.map((u, i) => '<li' + (i < start ? ' class="mute"' : '') + '>' + esc(u.n) + (i < start ? ' (déjà maîtrisé : révision rapide conseillée)' : i === start ? ' : on commence ici' : '') + '</li>').join('');
    el.innerHTML = '<div class="onb"><p class="mute">Étape 3 sur 3</p><h2>Ton parcours est prêt</h2>' +
      '<div class="kpis panel"><div class="kpi"><b>' + total + '/' + st.qs.length + '</b><span>au test</span></div><div class="kpi"><b>' + Math.round(m * 100) + ' %</b><span>en mathématiques</span></div><div class="kpi"><b>' + Math.round(p * 100) + ' %</b><span>en physique</span></div><div class="kpi"><b>' + A.LEVELS[diff - 1] + '</b><span>niveau de calcul mental</span></div></div>' +
      '<div class="panel"><h3>Ton plan de vol</h3><p class="mute">Tu commences au rang Débutant. On part des bases de la mécanique, puis les formules de propulsion, jusqu’à la tuyère et l’orbite.</p><ol>' + plan + '</ol></div>' +
      '<div class="panel"><h3>Objectif quotidien</h3><div class="seg" id="goal">' + [[30, 'Tranquille · 30 XP'], [50, 'Régulier · 50 XP'], [100, 'Intensif · 100 XP']].map(([v, l]) => '<button type="button" data-v="' + v + '" class="' + (A.st.settings.goal === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div></div>' +
      '<div class="row"><button class="btn" id="fin" type="button">Lancer mon parcours</button></div></div>';
    $('#goal', el).addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      A.st.settings.goal = +b.dataset.v;
      $$('#goal button', el).forEach(x => x.classList.toggle('on', x === b));
    });
    $('#fin', el).addEventListener('click', () => {
      A.st.onb = true;
      A.award(20, 'parcours', null);
      A.onbState = null;
      A.go('#tableau');
    });
  }
});

function focusHome(el) {
  const s = A.st, due = A.dueList(), nx = A.nextFormula(), all = A.FORMULAS;
  const got = all.filter(f => A.learned(f.id)).length;
  const ess = A.essentialOrder(), essGot = ess.filter(A.learned).length;
  const anch = all.filter(f => { const r = s.srs[f.id]; return r && r.ok + r.ko && r.i >= 3; }).length;
  const hard = all.map(f => f.id).filter(id => A.learned(id) && s.srs[id].ko > 0 && A.mastery(id) < 60).sort((a, b) => A.difficulty(b) - A.difficulty(a)).slice(0, 5);
  const f = nx && A.FX[nx];
  const cats = A.CATS.map(c => { const l = all.filter(x => x.cat === c.id); return { c, n: l.length, k: l.filter(x => A.learned(x.id)).length }; }).filter(x => x.n);
  const pl = (n, w) => n + ' ' + w + (n > 1 ? 's' : '');
  const sec = A.LAB_PLAN.find(p => p[1].includes('l-debit'))[1];
  const isDone = id => (id.startsWith('s-') ? !!s.done.lessons[id] : !!s.done.lab[id]);
  const secDone = sec.filter(isDone).length, secNext = sec.find(id => !isDone(id));
  const secT = id => (id.startsWith('s-') ? A.LX[id].t : A.LABX[id].t);
  const prog = '<a class="panel lrow fprog" href="' + (secNext ? (secNext.startsWith('s-') ? '#lecon-' : '#labo-') + secNext : '#labo') + '">' + icon('code') +
    '<span class="t"><b>Programmer les données de vol</b><span>' + (secNext ? (secDone ? 'Suite : ' : 'Pour commencer : ') + esc(secT(secNext)) : 'Section terminée : découvre la suite du labo') + '</span></span><span class="ok">' + secDone + '/' + sec.length + '</span></a>';
  el.innerHTML = '<div class="fhome">' +
    '<div class="panel fnext">' + (f
      ? '<p class="mute">' + (essGot < ess.length ? 'Formule essentielle ' + (essGot + 1) + ' sur ' + ess.length : 'Prochaine formule à apprendre') + '</p><div class="fx big">' + f.html + '</div><h2>' + esc(f.name) + '</h2><p class="mute">' + esc(f.use) + '</p><a class="btn" href="#formule-' + f.id + '">Apprendre cette formule</a>'
      : '<h2>Toutes les formules sont apprises</h2><p class="mute">Bravo ! Continue tes révisions pour les garder en mémoire.</p>') + '</div>' +
    '<div class="panel frev">' + ring(got / all.length, 96, got + '/' + all.length) +
      '<p><b>' + pl(got, 'formule') + ' ' + (got > 1 ? 'apprises' : 'apprise') + '</b><br><span class="mute">' + anch + ' bien ancrée' + (anch > 1 ? 's' : '') + ' en mémoire</span></p>' +
      (due.length ? '<a class="btn" href="#cartes">Réviser ' + pl(due.length, 'formule') + '</a>' : '<p class="mute">Aucune révision en attente.</p>') +
      (got ? '<a class="btn ghost" href="#cartes-test">Me tester de mémoire</a>' : '') + '</div></div>' + prog +
    (hard.length ? '<div class="panel"><h3>À retravailler</h3><div class="lessons">' + hard.map(id => '<a class="lrow" href="#formule-' + id + '"><span class="t"><b>' + esc(A.FX[id].name) + '</b><span>maîtrise ' + A.mastery(id) + ' %</span></span><span class="warn">revoir</span></a>').join('') + '</div></div>' : '') +
    '<div class="panel"><h3>Les formules par domaine</h3><div class="fcats" id="fcats">' + cats.map(x => '<button type="button" class="fcat" data-c="' + x.c.id + '"><span>' + esc(x.c.n) + '</span><span class="bt"><i class="cy" style="width:' + (100 * x.k / x.n) + '%"></i></span><b>' + x.k + '/' + x.n + '</b></button>').join('') + '</div></div>';
  $('#fcats', el).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    A.libState = { q: '', cat: b.dataset.c, all: true };
    A.go('#formules');
  });
}

function trajectory(el) {
  const W = el.clientWidth || 700, H = Math.max(320, Math.min(420, W * 0.56));
  const P = [[W * 0.07, H * 0.86], [W * 0.2, H * 0.3], [W * 0.55, H * 0.2], [W * 0.95, H * 0.22]];
  const bz = t => [0, 1].map(k => (1 - t) ** 3 * P[0][k] + 3 * (1 - t) ** 2 * t * P[1][k] + 3 * (1 - t) * t * t * P[2][k] + t ** 3 * P[3][k]);
  const nx = A.nextStep();
  const cur = nx.u ? A.UNITS.indexOf(nx.u) : A.UNITS.length;
  const short = ['Calcul', 'Forces', 'Cinématique', 'Poussée', 'Δv', 'Vol', 'Aéro', 'Énergie', 'Gaz', 'Fluides', 'Tuyère', 'Ergols', 'Données', 'Orbite', 'Simuler'];
  const n = A.UNITS.length;
  const full = W > 520;
  let nodes = '';
  A.UNITS.forEach((u, i) => {
    const ti = 0.06 + 0.9 * i / (n - 1);
    const [x, y] = bz(ti);
    const [x2, y2] = bz(Math.min(1, ti + 0.02));
    const len = Math.hypot(x2 - x, y2 - y) || 1;
    const side = i % 2 === 0 ? -1 : 1;
    let lx = (y2 - y) / len * side, ly = -(x2 - x) / len * side;
    const lw = 8 * (String(i + 1).length + (short[i] || u.n).length + 3);
    if ((lx < -0.35 && x + lx * 24 - lw < 2) || (lx > 0.35 && x + lx * 24 + lw > W - 2)) { lx = -lx; ly = -ly; }
    const done = !!A.st.done.units[u.id], here = i === cur;
    const off = here ? 26 : 20;
    const pr = A.unitProgress(u).all;
    const show = full || here || done || i === cur + 1;
    nodes += '<a href="#parcours" aria-label="' + esc(u.n) + '"><circle cx="' + x + '" cy="' + y + '" r="' + (here ? 11 : 7) + '" fill="' + (done ? 'var(--cy)' : here ? '#0b1231' : '#0b1231') + '" stroke="' + (done || here ? 'var(--cy)' : '#3a4a8a') + '" stroke-width="2"/>' +
      (!done && pr > 0.02 ? '<circle cx="' + x + '" cy="' + y + '" r="' + (here ? 11 : 7) + '" fill="none" stroke="var(--vi)" stroke-width="3" stroke-dasharray="' + (2 * Math.PI * (here ? 11 : 7) * pr) + ' 99" transform="rotate(-90 ' + x + ' ' + y + ')"/>' : '') +
      (show ? '<text class="lab' + (done || here ? '' : ' dim') + '" x="' + (x + lx * off) + '" y="' + (y + ly * off + 4) + '" text-anchor="' + (lx > 0.35 ? 'start' : lx < -0.35 ? 'end' : 'middle') + '">' + (i + 1) + ' · ' + (short[i] || u.n) + '</text>' : '') + '</a>';
  });
  const [rx, ry] = bz(0.06 + 0.9 * Math.min(cur, n - 1) / (n - 1));
  const [ax, ay] = bz(Math.min(1, 0.06 + 0.9 * Math.min(cur, n - 1) / (n - 1) + 0.01));
  const ang = Math.atan2(ay - ry, ax - rx) * 180 / Math.PI + 90;
  const earthR = W * 1.6;
  let stars = '';
  for (let i = 0; i < 46; i++) { const sx = (i * 97.13) % W, sy = (i * 53.7) % (H * 0.7); stars += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="' + (i % 5 ? 0.8 : 1.4) + '" fill="#fff" opacity="' + (0.25 + (i % 4) * 0.15) + '"/>'; }
  const d = 'M' + P[0] + ' C' + P[1] + ' ' + P[2] + ' ' + P[3];
  const progT = 0.06 + 0.9 * Math.min(cur, n - 1) / (n - 1);
  el.querySelector('svg') && el.querySelector('svg').remove();
  el.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 ' + W + ' ' + H + '" height="' + H + '" role="img" aria-label="Trajectoire de ton parcours, du sol à l’orbite">' +
    '<defs><linearGradient id="earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b7fd0"/><stop offset=".35" stop-color="#0f3a7a"/><stop offset="1" stop-color="#061a3d"/></linearGradient><radialGradient id="atm"><stop offset=".965" stop-color="#46d9ec00"/><stop offset=".985" stop-color="#46d9ec55"/><stop offset="1" stop-color="#46d9ec00"/></radialGradient><linearGradient id="trail" x1="0" x2="1"><stop offset="0" stop-color="#ff9160"/><stop offset="1" stop-color="#46d9ec"/></linearGradient></defs>' + stars +
    '<circle cx="' + W * 0.42 + '" cy="' + (H + earthR - H * 0.12) + '" r="' + (earthR * 1.03) + '" fill="url(#atm)"/>' +
    '<circle cx="' + W * 0.42 + '" cy="' + (H + earthR - H * 0.12) + '" r="' + earthR + '" fill="url(#earth)"/>' +
    '<path d="' + d + '" fill="none" stroke="#3a4a8a" stroke-width="2" stroke-dasharray="3 6"/>' +
    '<path d="' + d + '" fill="none" stroke="url(#trail)" stroke-width="3" pathLength="1" stroke-dasharray="' + progT + ' 1"/>' +
    nodes +
    '<g transform="translate(' + rx + ' ' + ry + ') rotate(' + ang + ')"><path d="M0 -20 C6 -12 6 0 5 8 L-5 8 C-6 0 -6 -12 0 -20z" fill="#e9eeff"/><path d="M-5 4 L-10 12 L-5 10z M5 4 L10 12 L5 10z" fill="#9d80ff"/><path d="M-3 9 Q0 22 3 9z" fill="#ff9160"/></g></svg>');
}

A.route('tableau', el => {
  if (A.st.settings.focus) { focusHome(el); return; }
  const s = A.st, L = A.level(), nx = A.nextStep(), due = A.dueList();
  const d = s.daily, g = s.settings, today = d.day === A.dayKey();
  const goal = (lab, v, t) => '<div class="goal"><span>' + lab + '</span><span class="bt"><i class="cy" style="width:' + Math.min(100, 100 * v / t) + '%"></i></span><span>' + Math.min(v, t) + '/' + t + '</span></div>';
  const big = (href, ic, t, p) => '<a class="tile big" href="' + href + '">' + icon(ic) + '<h3>' + t + '</h3><p>' + p + '</p></a>';
  el.innerHTML = '<div class="hero"><div class="panel mission"><div><p class="mute" style="margin:0">Rang ' + A.RANKS[s.rank] + ' · niveau ' + L.lvl + '</p><h1 style="margin:.15em 0 0">Mission du jour</h1></div>' +
    '<div class="next"><p class="mute">Prochaine étape' + (nx.u ? ' · ' + esc(nx.u.n) : '') + '</p><p><b>' + esc(nx.label) + '</b></p><a class="btn" href="' + nx.href + '">Continuer</a></div>' +
    '<div class="goals">' + goal('XP', today ? d.xp : 0, g.goal) + goal('Cartes', today ? d.cards : 0, g.cards) + goal('Exercices', today ? d.ex : 0, g.ex) + '</div>' +
    (due.length ? '<div class="row"><a class="btn ghost" href="#cartes">Réviser ' + due.length + ' formule' + (due.length > 1 ? 's' : '') + '</a></div>' : '') + '</div>' +
    '<div class="traj" id="traj"><div class="cap"><h2>Du pas de tir à l’orbite</h2><p>' + Object.keys(s.done.units).length + ' unité(s) validée(s) sur ' + A.UNITS.length + '</p></div></div></div>' +
    '<h2 style="margin-top:6px">Que veux-tu faire ?</h2><div class="grid hub four">' +
    big('#apprendre', 'sigma', 'Apprendre', 'Formules, cours de maths, de thermo et du moteur-fusée.') +
    big('#entrainer', 'bolt', 'S’entraîner', 'Cartes mémoire, calcul mental, problèmes et examens.') +
    big('#simuler', 'orbit', 'Simuler', 'Expériences interactives et labo pour coder tes simulations.') +
    big('#prof', 'chat', 'Demander au professeur', 'Une explication, un indice ou un exercice sur mesure.') +
    '</div>';
  const tr = $('#traj', el);
  const draw = () => trajectory(tr);
  draw();
  const ro = new ResizeObserver(() => draw());
  ro.observe(tr);
  A.onLeave(() => ro.disconnect());
});

A.route('parcours', el => {
  const s = A.st;
  const nx = A.nextStep();
  el.innerHTML = '<div class="head"><div><h1>Mon parcours</h1><p>Treize unités, des bases de la mécanique jusqu’à l’orbite, puis la simulation sur ordinateur. Chaque unité combine formules, leçons et exercices, puis se valide par un contrôle (70 % requis).</p></div><a class="btn" href="' + nx.href + '">Étape suivante</a></div>' +
    '<div class="panel flat"><h3>Rangs</h3><p class="mute">Ton rang monte en réussissant l’examen de validation (80 % requis), accessible à partir d’un niveau d’XP minimal.</p>' +
    bars(A.RANKS.map((r, i) => ({ l: r, v: s.rank >= i ? 1 : 0, t: s.rank >= i ? 'acquis' : 'niveau ' + A.RANK_LVL[i] + ' requis', c: 'cy' })), { max: 1 }) +
    (s.rank < 3 ? '<div class="row" style="margin-top:12px"><a class="btn ' + (A.level().lvl >= A.RANK_LVL[s.rank + 1] ? '' : 'ghost') + '" href="#examen-rang">Examen de rang ' + A.RANKS[s.rank + 1] + '</a></div>' : '') + '</div>' +
    A.UNITS.map((u, i) => {
      const pr = A.unitProgress(u);
      const done = s.done.units[u.id];
      const link = (h, t, ok) => '<a href="' + h + '" class="' + (ok ? 'done' : '') + '">' + t + '</a>';
      return '<div class="panel uitem" id="u-' + u.id + '"><div class="urow"><span class="num">' + (i + 1) + '</span><div><h3>' + esc(u.n) + (done ? ' <span class="tag cy">validée · ' + done + ' %</span>' : nx.u === u ? ' <span class="tag hot">en cours</span>' : '') + '</h3><p class="mute">' + esc(u.d) + '</p>' +
        (u.f.length ? '<div class="links"><span class="mute">Formules :</span>' + u.f.map(id => link('#formule-' + id, esc(A.FX[id].name), A.mastery(id) >= 60)).join('') + '</div>' : '') +
        (u.l.length ? '<div class="links"><span class="mute">Leçons :</span>' + u.l.map(id => link('#lecon-' + id, esc(A.LX[id].t), s.done.lessons[id])).join('') + '</div>' : '') +
        (u.p.length ? '<div class="links"><span class="mute">Problèmes :</span>' + u.p.map(id => link('#probleme-' + id, esc(A.PX[id].t), s.done.problems[id])).join('') + '</div>' : '') +
        (u.s ? '<div class="links"><span class="mute">Labo :</span>' + u.s.map(id => link('#labo-' + id, esc(A.LABX[id].t), s.done.lab[id])).join('') + '</div>' : '') +
        (u.m ? '<div class="links"><span class="mute">Calcul :</span>' + u.m.map(c => link('#calcul-' + c, A.MENTAL.find(m => m[0] === c)[1], s.mental.best[c + '1'])).join('') + '</div>' : '') +
        '</div><div style="text-align:center">' + ring(pr.all, 64, Math.round(pr.all * 100) + '%') + '<br><a class="btn sm ' + (done ? 'ghost' : '') + '" href="#examen-u-' + u.id + '" style="margin-top:8px">Contrôle</a></div></div></div>';
    }).join('');
});

A.route('stats', el => {
  const s = A.st;
  const studied = Object.keys(s.srs).filter(id => A.FX[id]);
  const modNames = { formules: 'Formules', cartes: 'Flashcards', calcul: 'Calcul mental', manip: 'Manipulation', exercices: 'Exercices de formules', problemes: 'Problèmes', maths: 'Mathématiques', thermo: 'Thermo et fluides', moteur: 'Moteur-fusée', examens: 'Examens', labo: 'Labo de programmation', simu: 'Labo de programmation' };
  const modRows = Object.entries(s.cnt.mods).filter(([, v]) => v.ok + v.ko).map(([k, v]) => ({ l: modNames[k] || k, v: Math.round(100 * v.ok / (v.ok + v.ko)), t: Math.round(100 * v.ok / (v.ok + v.ko)) + ' % · ' + (v.ok + v.ko), c: 'cy' }));
  const days = [];
  for (let i = 29; i >= 0; i--) { const dt = new Date(); dt.setDate(dt.getDate() - i); const k = A.dayKey(dt); days.push({ k, xp: (s.hist[k] || {}).xp || 0, l: dt.getDate() }); }
  const mx = Math.max(10, ...days.map(x => x.xp));
  const hard = studied.slice().sort((a, b) => A.difficulty(b) - A.difficulty(a));
  const mastRows = A.FORMULAS.filter(f => s.srs[f.id]).sort((a, b) => A.mastery(a.id) - A.mastery(b.id));
  const fo = s.settings.focus;
  const FOB = ['first', 'f10', 'ess', 'm5', 'm25', 'm60', 'allf', 'c100', 's3', 's7', 's30', 'code1', 'codeall'];
  const badges = fo ? A.BADGES.filter(b => FOB.includes(b.id)) : A.BADGES;
  const bestRows = A.MENTAL.flatMap(([c, n]) => [1, 2, 3, 4].map(l => s.mental.best[c + l] ? { l: n + ' · ' + A.LEVELS[l - 1], v: s.mental.best[c + l], t: s.mental.best[c + l] + ' pts' } : null)).filter(Boolean);
  el.innerHTML = '<div class="head"><div><h1>Ma progression</h1><p>Tes résultats, ta maîtrise de chaque formule et les notions à retravailler.</p></div><a class="btn ghost" href="#reglages">' + icon('gear') + 'Réglages</a></div>' +
    '<div class="panel kpis"><div class="kpi"><b>' + s.xp + '</b><span>XP</span></div><div class="kpi"><b>' + A.level().lvl + '</b><span>niveau</span></div><div class="kpi"><b>' + (s.cnt.ok + s.cnt.ko) + '</b><span>réponses</span></div><div class="kpi"><b>' + (s.cnt.ok + s.cnt.ko ? Math.round(100 * s.cnt.ok / (s.cnt.ok + s.cnt.ko)) : 0) + ' %</b><span>réussite</span></div><div class="kpi"><b>' + s.cnt.cards + '</b><span>cartes révisées</span></div><div class="kpi"><b>' + Object.keys(s.done.problems).length + '</b><span>problèmes résolus</span></div><div class="kpi"><b>' + Object.keys(s.done.lessons).length + '</b><span>leçons terminées</span></div><div class="kpi"><b>' + s.streak.best + ' j</b><span>meilleure série</span></div></div>' +
    '<div class="panel"><h3>XP par jour, 30 derniers jours</h3><div class="days">' + days.map(x => '<div title="' + x.k + ' : ' + x.xp + ' XP"><i style="height:' + (100 * x.xp / mx) + '%"></i><span>' + (x.l % 5 === 0 ? x.l : '') + '</span></div>').join('') + '</div></div>' +
    '<div class="g2"><div class="panel"><h3>Réussite par module</h3>' + (modRows.length ? bars(modRows, { max: 100 }) : '<p class="mute">Pas encore de données.</p>') + '</div>' +
    '<div class="panel"><h3>Classement des formules les plus difficiles</h3>' + (hard.length ? '<ol>' + hard.slice(0, 10).map(id => '<li><a href="#formule-' + id + '">' + esc(A.FX[id].name) + '</a> <span class="mute">· ' + s.srs[id].ko + ' erreur(s), maîtrise ' + A.mastery(id) + ' %</span></li>').join('') + '</ol>' : '<p class="mute">Étudie quelques formules pour voir ce classement.</p>') + '</div></div>' +
    '<div class="panel"><h3>Maîtrise de chaque formule</h3>' + (mastRows.length ? bars(mastRows.map(f => ({ l: '<a href="#formule-' + f.id + '">' + esc(f.name) + '</a>', v: A.mastery(f.id), t: A.mastery(f.id) + ' %', c: A.mastery(f.id) < 40 ? 'hot' : 'cy' })), { max: 100 }) : '<p class="mute">Aucune formule étudiée.</p>') + '</div>' +
    '<div class="panel"><h3>Badges · ' + badges.filter(b => s.badges[b.id]).length + '/' + badges.length + '</h3><div class="badges">' + badges.map(b => '<div class="badge ' + (s.badges[b.id] ? 'got' : '') + '">' + icon('star') + '<div><b>' + esc(b.n) + '</b><span>' + esc(b.d) + '</span></div></div>').join('') + '</div></div>' +
    (fo ? '' : '<div class="g2"><div class="panel"><h3>Examens récents</h3>' + (s.exams.length ? bars(s.exams.slice(0, 10).map(e => ({ l: esc(e.label) + ' · ' + new Date(e.t).toLocaleDateString('fr-FR'), v: e.score / e.n * 100, t: e.score + '/' + e.n, c: e.score / e.n >= 0.7 ? 'cy' : 'hot' })), { max: 100 }) : '<p class="mute">Aucun examen passé.</p>') + '</div>' +
    '<div class="panel"><h3>Records de calcul mental</h3>' + (bestRows.length ? bars(bestRows) : '<p class="mute">Aucun défi terminé.</p>') + '</div></div>') +
    '<div class="panel"><h3>Mes dernières erreurs</h3>' + (s.errs.length ? '<div class="errlist">' + s.errs.slice(0, 30).map(e => '<div><span class="mute">' + new Date(e.t).toLocaleDateString('fr-FR') + ' · ' + esc(modNames[e.mod] || e.mod) + '</span><br>' + esc(e.q) + '<br>Ta réponse : <b>' + esc(e.your || '—') + '</b> · attendu : ' + esc(e.right) + (e.fid && A.FX[e.fid] ? ' · <a href="#formule-' + e.fid + '">revoir la formule</a>' : '') + (e.lesson && A.LX[e.lesson] ? ' · <a href="#lecon-' + e.lesson + '">revoir la leçon</a>' : '') + (e.problem && A.PX[e.problem] ? ' · <a href="#probleme-' + e.problem + '">refaire le problème</a>' : '') + '</div>').join('') + '</div>' : '<p class="mute">Aucune erreur enregistrée.</p>') + '</div>';
});

A.route('reglages', el => {
  const appTxt = () => {
    if (A.installed()) return '<p>Tu utilises la version installée d’Ergol. Elle fonctionne aussi sans connexion.</p>';
    if (!A.online) return '<p>Tu as ouvert le fichier directement depuis ton ordinateur. Pour installer Ergol comme une application, ouvre sa version en ligne (GitHub Pages).</p>';
    return (A.installPrompt ? '<p>Installe Ergol sur cet appareil : elle s’ouvre dans sa propre fenêtre, comme une application, et fonctionne sans connexion.</p><div class="row"><button class="btn" id="inst" type="button">Installer l’application</button></div>' : '<p>Ergol peut s’installer comme une application et fonctionne ensuite sans connexion.</p>') +
      '<ul class="mute"><li>Sur iPhone ou iPad (Safari) : bouton Partager, puis « Sur l’écran d’accueil ».</li><li>Sur Android (Chrome) : menu ⋮, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».</li><li>Sur ordinateur (Chrome ou Edge) : icône d’installation à droite de la barre d’adresse.</li></ul>';
  };
  const s = A.st;
  const status = { local: 'Sauvegarde dans ce navigateur', sync: 'Synchronisation en cours…', cloud: 'Sauvegardé dans ton espace Claude, sur tous tes appareils', erreur: 'Échec de la dernière synchronisation (copie locale conservée)' }[A.Remote.status];
  el.innerHTML = '<div class="head"><div><h1>Réglages</h1><p>Objectifs, sauvegarde et données.</p></div></div>' +
    '<div class="panel"><h3>Objectifs quotidiens</h3><div class="g3"><div><label for="sg">XP par jour</label><input id="sg" type="number" min="10" max="500" value="' + s.settings.goal + '"></div><div><label for="sc">Flashcards par jour</label><input id="sc" type="number" min="1" max="200" value="' + s.settings.cards + '"></div><div><label for="se">Exercices réussis par jour</label><input id="se" type="number" min="1" max="100" value="' + s.settings.ex + '"></div></div><div class="row" style="margin-top:12px"><button class="btn" id="sv" type="button">Enregistrer</button></div></div>' +
    '<div class="panel"><h3>Contenu de l’application</h3><div class="choices g2" id="mods"><button type="button" data-v="1" class="' + (s.settings.focus ? 'on' : '') + '"><b>Formules uniquement</b><span>Apprendre et réviser les formules, rien d’autre.</span></button><button type="button" data-v="0" class="' + (s.settings.focus ? '' : 'on') + '"><b>Toute l’école</b><span>Ajoute les cours, le calcul mental, les problèmes, les examens, les simulations, le labo et le professeur.</span></button></div></div>' +
    '<div class="panel"><h3>Application</h3>' + appTxt() + '</div>' +
    '<div class="panel"><h3>Sauvegarde</h3><p>' + esc(status) + (A.storageOk ? '' : ' · le stockage local est indisponible dans ce navigateur') + '.</p><p class="mute">La progression est enregistrée à chaque réponse. L’architecture sépare le stockage local et la synchronisation distante : un serveur peut remplacer l’une ou l’autre sans toucher aux modules.</p>' +
    '<div class="row"><button class="btn ghost" id="cp" type="button">Copier mes données</button><button class="btn ghost" id="onb" type="button">Refaire le test de positionnement</button></div>' +
    '<h4>Importer des données</h4><textarea id="imp" placeholder="Colle ici des données copiées depuis Ergol"></textarea><div class="row" style="margin-top:8px"><button class="btn ghost" id="im" type="button">Importer</button></div>' +
    '<h4>Réinitialiser</h4><p class="mute">Efface toute la progression : XP, badges, révisions, historique.</p><button class="btn ghost" id="rs" type="button">Tout effacer</button><p id="out" class="warn"></p></div>';
  $('#mods', el).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    s.settings.focus = b.dataset.v === '1';
    A.save();
    A.render();
    toast(s.settings.focus ? 'Mode formules uniquement' : 'Toute l’école est affichée', 'ok');
  });
  if ($('#inst', el)) $('#inst', el).addEventListener('click', async () => { if (await A.install()) A.render(); });
  $('#sv', el).addEventListener('click', () => {
    const v = (id, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+$(id, el).value || lo)));
    s.settings.goal = v('#sg', 10, 500); s.settings.cards = v('#sc', 1, 200); s.settings.ex = v('#se', 1, 100);
    A.save();
    toast('Objectifs enregistrés', 'ok');
  });
  $('#cp', el).addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(A.st)); toast('Données copiées', 'ok'); }
    catch (e) { $('#imp', el).value = JSON.stringify(A.st); $('#out', el).textContent = 'Copie automatique refusée : les données sont dans le champ ci-dessus, sélectionne-les.'; }
  });
  $('#onb', el).addEventListener('click', () => { A.st.onb = false; A.save(); A.go('#bienvenue-1'); });
  $('#im', el).addEventListener('click', () => {
    try { const o = JSON.parse($('#imp', el).value); if (!o || typeof o !== 'object' || !('xp' in o)) throw new Error(); A.importState(o); toast('Données importées', 'ok'); }
    catch (e) { $('#out', el).textContent = 'Ces données ne sont pas valides.'; }
  });
  let armed = false;
  $('#rs', el).addEventListener('click', e => {
    if (!armed) { armed = true; e.target.textContent = 'Confirmer : tout effacer'; e.target.classList.remove('ghost'); return; }
    A.resetAll();
    A.go('#bienvenue');
  });
});
}
