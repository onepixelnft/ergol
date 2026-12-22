{
const A = window.A;
const { esc, $, $$, fx } = A.ui;
const E = A.E;
const strip = h => String(h || '').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<sub>(.*?)<\/sub>/g, '$1').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const nrm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const KEYS = [
  ['thrust', ['poussee', 'mdot', 'debit et vitesse']], ['isp', ['impulsion specifique', 'isp']], ['tsiolkovsky', ['tsiolkovski', 'tsiolkovsky', 'delta v', 'dv', 'equation de la fusee', 'equation des fusees']],
  ['impulse', ['impulsion totale', 'integrale de la poussee']], ['newton', ['newton', 'principe fondamental', 'f = ma', 'f=ma']], ['weight', ['poids']],
  ['kinetic', ['cinetique']], ['potential', ['potentielle']], ['twr', ['poussee/poids', 'poussee sur poids', 'twr']], ['rocketacc', ['acceleration de la fusee', 'acceleration d une fusee']],
  ['drag', ['trainee']], ['mach', ['mach']], ['sound', ['vitesse du son']], ['density', ['masse volumique', 'densite']], ['pressure', ['pression']],
  ['idealgas', ['gaz parfait']], ['bernoulli', ['bernoulli']], ['continuity', ['continuite']], ['reynolds', ['reynolds']], ['vcirc', ['vitesse orbitale', 'orbite circulaire']],
  ['vesc', ['liberation']], ['period', ['periode', 'kepler']], ['visviva', ['vis-viva', 'vis viva']], ['isentropic', ['isentropique', 'detente']], ['velocity', ['v = v0 + at', 'vitesse finale']],
  ['position', ['position']], ['torricelli', ['torricelli', 'distance de freinage']], ['gravitation', ['gravitation']], ['heat', ['chaleur']], ['firstlaw', ['premier principe']]
];
function findFormula(text) {
  const t = nrm(text);
  for (const f of A.FORMULAS) if (t.includes(nrm(f.name))) return f;
  for (const [id, ks] of KEYS) if (ks.some(k => t.includes(k))) return A.FX[id];
  return null;
}

function calcCheck(text) {
  const out = [];
  const re = /([0-9][0-9\s.,×x*\/+\-^()e²³√πln]*?)\s*=\s*(−?-?[0-9][0-9\s.,]*(?:\s*[×x*]\s*10\s*\^\s*-?\d+)?)/g;
  let m;
  while ((m = re.exec(text))) {
    const lhs = m[1].trim(), rhs = m[2].trim();
    if (!/[×x*\/+\-^²³√]/.test(lhs)) continue;
    try {
      const a = E.parseNum(lhs), b = E.parseNum(rhs);
      out.push({ lhs, rhs, a, b, ok: E.relErr(a, b) < 0.005 });
    } catch (e) {}
  }
  return out;
}

const ways = ['sens', 'doubles', 'unites', 'exemple', 'erreurs', 'avance'];
const counter = {};
function explain(f, forceNext) {
  const n = counter[f.id] = (counter[f.id] ?? -1) + 1;
  const w = ways[n % ways.length];
  const head = '<b>' + esc(f.name) + '</b> : ' + fx(f.html) + '<br>';
  if (w === 'sens') return head + f.sens + '<br><br>En une phrase : ' + f.use;
  if (w === 'doubles') {
    const v = A.F.variations(f);
    return head + 'Voyons-la comme une « machine » : que se passe-t-il si on double chaque entrée ?<ul>' + v.map(x => '<li>' + fx(f.S(x.k)) + ' ×2 → ' + fx(f.S(f.lhs)) + ' ' + x.txt + '</li>').join('') + '</ul>Retenir ces effets, c’est déjà retenir la forme de la formule.';
  }
  if (w === 'unites') {
    let d = '';
    try { d = E.dimStr(E.dim(f.rhs, A.F.denv(f))); } catch (e) {}
    return head + 'Par les unités : ' + f.inputs.map(k => fx(f.S(k)) + ' en ' + esc(f.vd[k].u)).join(', ') + '. En combinant, on obtient <b>' + d + '</b>, l’unité de ' + fx(f.S(f.lhs)) + ' (' + esc(f.vd[f.lhs].u) + '). Si un jour tu hésites sur la forme, vérifie que les unités tombent juste.';
  }
  if (w === 'exemple') return head + (A.usesHtml(f.id) ? 'Dans la vraie vie, on s’en sert par exemple ici :' + A.usesHtml(f.id, 'one') + 'Et le calcul pas à pas :' : 'Avec un exemple concret :') + A.F.stepsHtml(A.F.solution(f, f.lhs, f.ex));
  if (w === 'erreurs') return head + 'Les pièges classiques :<ul>' + f.err.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  return head + 'Pour aller plus loin : ' + ({
    thrust: 'la poussée découle de la conservation de la quantité de mouvement : en dt, la masse ṁ·dt quitte la fusée à vₑ, emportant ṁ·dt·vₑ de quantité de mouvement. La force est la dérivée de cette quantité : F = ṁ·vₑ. Le terme (pₑ − pₐ)·Aₑ apparaît quand on intègre les pressions sur toute la surface du moteur.',
    tsiolkovsky: 'on écrit m·dv = −vₑ·dm, on sépare les variables (dv = −vₑ·dm/m) et on intègre : Δv = vₑ·ln(m₀/m_f). Le logarithme vient de l’intégrale de 1/m : chaque kilo éjecté accélère une masse de plus en plus petite.',
    isp: 'Isp·g₀ = vₑ : c’est la vitesse d’éjection effective exprimée en secondes. Elle dépend surtout de √(T_c/M) des gaz de combustion et du rapport de détente de la tuyère.'
  }[f.id] || 'cette relation se vérifie par l’analyse dimensionnelle et se retrouve à partir des principes de conservation (masse, quantité de mouvement, énergie). Demande « exemple » ou « exercice » pour la pratiquer.');
}

function revision() {
  const s = A.st;
  const due = A.dueList();
  const hard = Object.keys(s.srs).filter(id => A.FX[id] && A.difficulty(id) > 0).sort((a, b) => A.difficulty(b) - A.difficulty(a)).slice(0, 4);
  const nx = A.nextStep();
  const errMods = {};
  s.errs.slice(0, 40).forEach(e => { errMods[e.mod] = (errMods[e.mod] || 0) + 1; });
  const worst = Object.entries(errMods).sort((a, b) => b[1] - a[1])[0];
  let h = 'Voici ce que je te propose, d’après tes résultats :<ol>';
  if (due.length) h += '<li><a href="#cartes">Réviser ' + due.length + ' formule(s) dues</a> : la répétition espacée n’est efficace que si on révise au bon moment.</li>';
  if (hard.length) h += '<li>Retravailler tes formules les plus fragiles : ' + hard.map(id => '<a href="#formule-' + id + '">' + esc(A.FX[id].name) + '</a>').join(', ') + '.</li>';
  if (worst) h += '<li>Tu fais le plus d’erreurs en <b>' + esc(worst[0]) + '</b> (' + worst[1] + ' récentes) : refais une série courte dans ce module.</li>';
  h += '<li>Avancer dans ton parcours : <a href="' + nx.href + '">' + esc(nx.label) + '</a>.</li></ol>';
  if (!due.length && !hard.length && !s.errs.length) h = 'Tu n’as pas encore assez de résultats pour que je repère des lacunes. Commence par <a href="' + nx.href + '">' + esc(nx.label) + '</a>, puis reviens me voir.';
  return h;
}

function weakest() {
  const ids = Object.keys(A.st.srs).filter(id => A.FX[id]);
  if (!ids.length) return A.FX[A.UNITS[A.st.profile.start || 0].f[0] || 'thrust'];
  return A.FX[ids.sort((a, b) => A.mastery(a) - A.mastery(b))[0]];
}

function local(text, ctx) {
  const t = nrm(text);
  const f = findFormula(text) || (ctx && ctx.f) || (ctx && ctx.q && ctx.q.tag && A.FX[ctx.q.tag.fid]);
  const checks = calcCheck(text);
  if (checks.length && !/explique|pourquoi/.test(t)) {
    return { html: 'Je vérifie tes calculs :<ul>' + checks.map(c => '<li>' + esc(c.lhs) + ' = ' + esc(c.rhs) + ' : ' + (c.ok ? '<b style="color:var(--cy)">juste</b>' : '<b class="warn">faux</b>, cela vaut ' + E.fmt(c.a, 5)) + '</li>').join('') + '</ul>' + (checks.some(c => !c.ok) ? 'Refais l’étape fausse en posant séparément les puissances de 10, puis les mantisses. Vérifie aussi les unités : tout en SI avant de calculer.' : 'Tout est cohérent. Pense à vérifier que l’unité finale est la bonne.') };
  }
  if (/indice|aide|bloque|coince/.test(t)) {
    if (ctx && ctx.q && ctx.q.hints && ctx.q.hints.length) {
      ctx.h = (ctx.h || 0) + 1;
      const i = Math.min(ctx.h, ctx.q.hints.length) - 1;
      return { html: 'Indice ' + (i + 1) + ' : ' + ctx.q.hints[i] + (i < ctx.q.hints.length - 1 ? '<br><span class="mute">Redemande un indice si tu restes bloqué.</span>' : '') };
    }
    if (ctx && ctx.q && ctx.q.kind === 'expr' && ctx.q.f) {
      const sv = A.F.solve(ctx.q.f, ctx.q.t);
      ctx.h = (ctx.h || 0) + 1;
      const st = sv && sv.steps[Math.min(ctx.h, sv.steps.length) - 1];
      return { html: st ? 'Indice : ' + E.stepText(st.d, ctx.q.f.S) : 'Regarde comment l’inconnue est reliée au reste : multipliée, divisée, au carré… et défais ces opérations une à une.' };
    }
    if (f) return { html: 'Pour une formule comme ' + fx(f.html) + ' : écris d’abord les données avec leurs unités SI, repère l’inconnue, isole-la en faisant la même opération des deux côtés, et seulement ensuite remplace par les nombres.' };
    return { html: 'Dis-moi sur quoi tu bloques : la formule à utiliser, l’isolement de l’inconnue ou le calcul lui-même ? Tu peux aussi coller ton calcul, par exemple « 250 × 3000 = 750000 ».' };
  }
  if (/exercice|entrain|question|teste|interroge/.test(t)) {
    const ff = f || weakest();
    const lvl = A.st.rank + 1;
    const q = lvl >= 3 && Math.random() < 0.5 ? A.G.fisolate(ff) : A.G.fcompute(ff);
    return { html: 'Voici un exercice adapté à ton niveau (' + A.RANKS[A.st.rank] + ') sur <a href="#formule-' + ff.id + '">' + esc(ff.name) + '</a>. Prends le temps, et demande un indice si besoin.', q };
  }
  if (/revis|lacune|faible|progres|quoi faire|que faire|programme/.test(t)) return { html: revision() };
  if (/niveau|rang/.test(t)) {
    const L = A.level();
    return { html: 'Tu es au rang <b>' + A.RANKS[A.st.rank] + '</b>, niveau ' + L.lvl + ' (' + A.st.xp + ' XP). ' + (A.st.rank < 3 ? 'Le rang ' + A.RANKS[A.st.rank + 1] + ' s’ouvre au niveau ' + A.RANK_LVL[A.st.rank + 1] + ' avec un <a href="#examen-rang">examen de validation</a> (80 %).' : 'Tu es au sommet : entretiens tes formules avec les révisions.') };
  }
  if (f) return { html: explain(f), f };
  if (ctx && ctx.problem) return { html: 'Pour « ' + esc(ctx.problem.t) + ' », la démarche est toujours la même : lister les données en SI, choisir la formule qui relie ce que tu connais à ce que tu cherches, isoler, calculer, vérifier l’ordre de grandeur. Étapes du corrigé :<ol>' + ctx.problem.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' };
  return { html: 'Je peux : expliquer une formule de plusieurs façons (« explique la poussée »), donner des indices sans la réponse (« un indice »), générer un exercice (« donne-moi un exercice sur Tsiolkovski »), vérifier tes calculs (« 250 × 3000 = 750000 ») et te dire quoi réviser (« que dois-je réviser ? »).' };
}

function profileText() {
  const s = A.st;
  const hard = Object.keys(s.srs).filter(id => A.FX[id] && A.difficulty(id) > 0).sort((a, b) => A.difficulty(b) - A.difficulty(a)).slice(0, 5).map(id => A.FX[id].name);
  const errs = s.errs.slice(0, 5).map(e => '- ' + e.q + ' (réponse de l’élève : ' + (e.your || '—') + ', attendu : ' + e.right + ')');
  const lv = ['débutant', 'collège', 'lycée', 'supérieur'];
  return 'Profil de l’élève : rang ' + A.RANKS[s.rank] + ', niveau ' + A.level().lvl + ', niveau déclaré en maths : ' + lv[s.profile.math || 0] + ', en physique : ' + lv[s.profile.phys || 0] + '.\nFormules difficiles : ' + (hard.join(', ') || 'aucune repérée') + '.\nErreurs récentes :\n' + (errs.join('\n') || 'aucune') + '\n';
}
function ctxText(ctx) {
  if (!ctx) return '';
  if (ctx.f) return '\nContexte : l’élève consulte la formule « ' + ctx.f.name + ' » : ' + ctx.f.plain + ' (' + ctx.f.keys.map(k => ctx.f.I(k) + ' = ' + strip(ctx.f.vd[k].n) + ' en ' + ctx.f.vd[k].u).join(' ; ') + ').\n';
  if (ctx.q) return '\nContexte : l’élève vient de répondre à cette question : « ' + strip(ctx.q.html) + ' ». Sa réponse : « ' + (ctx.res ? ctx.res.given : '') + ' » (' + (ctx.res && ctx.res.ok ? 'juste' : 'fausse') + '). Réponse attendue : ' + strip(A.ui.answerHtml(ctx.q)) + '. Corrigé : ' + strip(ctx.q.explain).slice(0, 900) + '\n';
  if (ctx.problem) return '\nContexte : problème « ' + ctx.problem.t + ' » : ' + ctx.problem.ctx + '\nÉtapes corrigées : ' + ctx.problem.steps.join(' | ') + '\n';
  return '';
}
const RULES = 'Tu es le professeur intégré d’Ergol, une école en ligne de propulsion spatiale pour un élève francophone qui vise un niveau avancé.\nRègles :\n- Parle simplement, en français, en tutoyant, comme un professeur patient ; va jusqu’à des explications scientifiques avancées si l’élève le demande.\n- Si l’élève demande un indice, donne UN seul indice progressif, jamais la réponse finale.\n- Si l’élève propose un raisonnement ou un calcul, vérifie chaque étape, recalcule les valeurs et désigne précisément l’erreur (calcul, unité, signe, formule).\n- Si l’élève demande un exercice, invente-en un avec des valeurs numériques adaptées à son niveau et ne donne pas la solution avant sa réponse.\n- Adapte la difficulté au profil ci-dessous et propose des révisions ciblées sur ses lacunes.\n- Cadre éducatif : n’indique aucun plan de fabrication, dimensionnement ni paramètre opérationnel permettant de construire un moteur-fusée réel ; reste sur la physique et les ordres de grandeur publics.\n- Écris les formules en texte simple (F = ṁ·vₑ, Δv = vₑ·ln(m₀/m_f)), sans LaTeX. Réponds en moins de 220 mots sauf demande contraire.\n';

A.route('prof', el => {
  const T = A.tutor || (A.tutor = { msgs: [], mode: 'auto', sample: undefined });
  const ctx = A.tutorContext ? { ...A.tutorContext } : T.ctx || null;
  T.ctx = ctx;
  A.tutorContext = null;
  const ctxLabel = ctx ? (ctx.f ? 'Formule : ' + ctx.f.name : ctx.q ? 'Question : ' + strip(ctx.q.html).slice(0, 80) + '…' : ctx.problem ? 'Problème : ' + ctx.problem.t : '') : '';
  el.innerHTML = '<div class="chat"><div class="head"><div><h1>Professeur</h1><p id="tstat">Professeur intégré : explications, indices, exercices, vérification de calculs et conseils de révision.</p></div><div class="seg" id="tmode" hidden><button type="button" data-v="auto" class="' + (T.mode === 'auto' ? 'on' : '') + '">Claude</button><button type="button" data-v="local" class="' + (T.mode === 'local' ? 'on' : '') + '">Intégré</button></div></div>' +
    (ctx ? '<div class="panel flat" style="margin:0"><span class="mute">Sujet en cours</span><br><b>' + esc(ctxLabel) + '</b> <button class="btn ghost sm" id="clr" type="button">Oublier</button></div>' : '') +
    '<div class="quick" id="quick">' + [['Explique-moi cette formule autrement', 'Explique autrement'], ['Donne-moi un indice', 'Un indice'], ['Donne-moi un exercice', 'Nouvel exercice'], ['Que dois-je réviser ?', 'Quoi réviser'], ['Explique la poussée', 'La poussée'], ['Explique l’équation de Tsiolkovski', 'Tsiolkovski'], ['Où en est mon niveau ?', 'Mon niveau']].map(([q, l]) => '<button type="button" class="chip" data-q="' + esc(q) + '">' + l + '</button>').join('') + '</div>' +
    '<div class="msgs" id="msgs"></div><form class="composer" id="comp"><textarea id="tin" placeholder="Pose ta question, ou colle ton calcul : 250 × 3000 = 750000"></textarea><button class="btn" type="submit">Envoyer</button></form></div>';
  const box = $('#msgs', el);
  const add = (who, html, q) => {
    const d = document.createElement('div');
    d.className = 'm ' + who;
    d.innerHTML = '<small>' + (who === 'u' ? 'Toi' : 'Professeur') + '</small><div class="mb">' + html + '</div>';
    box.appendChild(d);
    if (q) {
      const qd = document.createElement('div');
      qd.className = 'panel';
      qd.style.marginTop = '10px';
      d.appendChild(qd);
      T.ctx = { q };
      A.Q.render(qd, q, { focus: false, ask: false, onDone: r => { T.ctx = { q, res: r }; } });
    }
    d.scrollIntoView({ block: 'end', behavior: 'smooth' });
    return d;
  };
  T.msgs.forEach(m => add(m.who, m.html));
  if (!T.msgs.length) add('t', 'Bonjour ! Je suis ton professeur. Pose-moi une question sur une formule, demande un indice ou un exercice, ou colle un calcul pour que je le vérifie.' + (ctx ? '<br><br>Je vois que tu travailles sur : <b>' + esc(ctxLabel) + '</b>. Que veux-tu savoir ?' : ''));
  const clr = $('#clr', el);
  if (clr) clr.addEventListener('click', () => { T.ctx = null; A.render(); });

  const useClaude = () => T.sample && T.mode === 'auto';
  const setStat = () => {
    $('#tstat', el).textContent = useClaude() ? 'Professeur Claude : explications sur mesure, correction de raisonnements, exercices générés à la demande. Le professeur intégré prend le relais hors connexion.' : 'Professeur intégré : explications, indices, exercices, vérification de calculs et conseils de révision.';
    $('#tmode', el).hidden = !T.sample;
  };
  if (T.sample === undefined && window.claude && window.claude.use) {
    window.claude.use('sample').then(s => { T.sample = s || null; if (document.body.contains(el)) setStat(); }).catch(() => { T.sample = null; });
  }
  setStat();
  $('#tmode', el).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    T.mode = b.dataset.v;
    $$('#tmode button', el).forEach(x => x.classList.toggle('on', x === b));
    setStat();
  });

  let busy = false, ctl = null;
  A.onLeave(() => { if (ctl) ctl.abort(); });
  const send = async text => {
    text = text.trim();
    if (!text || busy) return;
    A.st.cnt.tutor = (A.st.cnt.tutor || 0) + 1;
    A.checkBadges();
    A.save();
    add('u', esc(text));
    T.msgs.push({ who: 'u', html: esc(text), raw: text });
    const lw = nrm(text);
    const wantsEx = /exercice|entrain|interroge/.test(lw) && !useClaude();
    if (!useClaude() || wantsEx) {
      const r = local(text, T.ctx);
      if (r.f) T.ctx = { f: r.f };
      add('t', r.html, r.q);
      T.msgs.push({ who: 't', html: r.html });
      return;
    }
    busy = true;
    const d = add('t', '<span class="mute">Réflexion…</span>');
    const mb = $('.mb', d);
    const hist = T.msgs.filter(m => m.raw || m.txt).slice(-12).map(m => ({ role: m.who === 'u' ? 'user' : 'assistant', content: m.raw || m.txt }));
    while (hist.length && hist[0].role !== 'user') hist.shift();
    if (hist.length) hist[0] = { role: 'user', content: RULES + '\n' + profileText() + ctxText(T.ctx) + '\nMessage de l’élève :\n' + hist[0].content };
    ctl = new AbortController();
    const fmtT = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    try {
      const r = await T.sample(hist, { modelTier: 'default', cache: false, signal: ctl.signal, onText: ({ text: tx }) => { mb.innerHTML = fmtT(tx); } });
      mb.innerHTML = fmtT(r.text);
      T.msgs.push({ who: 't', html: fmtT(r.text), txt: r.text });
    } catch (e) {
      const code = e && e.code;
      if (code === 'not_granted') { T.sample = null; setStat(); }
      const r = local(text, T.ctx);
      mb.innerHTML = (code === 'rate_limited' ? '<span class="mute">Claude est très sollicité ; voici la réponse du professeur intégré.</span><br>' : code === 'not_granted' ? '' : '<span class="mute">Connexion à Claude impossible ; le professeur intégré répond.</span><br>') + r.html;
      T.msgs.push({ who: 't', html: mb.innerHTML });
      if (r.q) add('t', 'À toi :', r.q);
    }
    busy = false;
    ctl = null;
  };
  $('#comp', el).addEventListener('submit', e => { e.preventDefault(); const v = $('#tin', el).value; $('#tin', el).value = ''; send(v); });
  $('#tin', el).addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#comp', el).requestSubmit(); } });
  $('#quick', el).addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) send(b.dataset.q); });
});
A.tutorLocal = local;
}
