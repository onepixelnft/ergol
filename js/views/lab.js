{
const A = window.A;
const { esc, $, plot, toast, icon, ring } = A.ui;
const E = A.E;

const WORKER = [
  'const __S = {}, __L = [], __R = {};',
  'const __f = x => typeof x === "number" ? (Number.isInteger(x) ? String(x) : String(Number(x.toPrecision(6)))) : String(x);',
  'self.print = (...a) => { if (__L.length < 300) __L.push(a.map(__f).join(" ")); };',
  'self.trace = (k, x, y) => { k = String(k); const s = __S[k] || (__S[k] = []); if (s.length < 60000 && isFinite(x) && isFinite(y)) s.push([+x, +y]); };',
  'self.resultat = (k, v) => { __R[k] = v; };',
  'for (const k of ["sqrt", "exp", "log", "log10", "sin", "cos", "tan", "atan", "atan2", "abs", "min", "max", "hypot", "floor", "round", "PI", "E"]) self[k] = Math[k];',
  'onmessage = e => {',
  '  let err = null;',
  '  try { (0, eval)(e.data); } catch (x) { err = { name: x.name, msg: x.message, stack: String(x.stack || "") }; }',
  '  postMessage({ S: __S, L: __L, R: __R, err });',
  '};'
].join('\n');

let url = null;
const workerUrl = () => url || (url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' })));

function exec(code, ms = 4000) {
  return new Promise(res => {
    let w;
    try { w = new Worker(workerUrl()); }
    catch (e) { res({ S: {}, L: [], R: {}, err: { name: 'Blocage', msg: 'Ce navigateur refuse d’exécuter du code dans la page.' } }); return; }
    const to = setTimeout(() => { w.terminate(); res({ S: {}, L: [], R: {}, err: { name: 'Timeout' } }); }, ms);
    w.onmessage = e => { clearTimeout(to); w.terminate(); res(e.data); };
    w.onerror = e => { e.preventDefault(); clearTimeout(to); w.terminate(); res({ S: {}, L: [], R: {}, err: { name: 'Erreur', msg: e.message } }); };
    w.postMessage(code);
  });
}

const refs = {};
const reference = async c => refs[c.id] || (refs[c.id] = (await exec(c.sol, 8000)).R);

function explain(err) {
  if (err.name === 'Timeout') return 'Ton programme tourne depuis plus de 4 secondes : la boucle ne s’arrête sans doute jamais. Vérifie que la condition du while finit par devenir fausse, et que la variable testée change à chaque tour.';
  if (err.name === 'Blocage') return err.msg;
  const m = err.msg || '';
  const line = /<anonymous>:(\d+):\d+/.exec(err.stack || '');
  const at = line ? ' (ligne ' + line[1] + ')' : '';
  let r = /^(\S+) is not defined/.exec(m);
  if (r) return '« ' + r[1] + ' » n’existe pas' + at + '. Vérifie l’orthographe, majuscules comprises, ou déclare la variable avec let ou const.';
  if (/Assignment to constant/.test(m)) return 'Tu modifies une constante' + at + '. Déclare avec let une variable dont la valeur change.';
  r = /Identifier '(.+)' has already been declared/.exec(m);
  if (r) return 'La variable « ' + r[1] + ' » est déclarée deux fois. Retire le second let ou const.';
  if (err.name === 'SyntaxError') return 'Erreur de syntaxe : il manque sans doute une parenthèse, une accolade ou un opérateur. Message du navigateur : ' + m;
  return err.name + at + ' : ' + m;
}

const PAL = ['--cy', '--vi', '--hot', '#ffe66d', '#7cf29a'];
const colorOf = v => (v.startsWith('--') ? A.ui.cssColor(v) : v);
const thin = (pts, n = 1500) => {
  if (pts.length <= n) return pts;
  const k = Math.ceil(pts.length / n), out = [];
  for (let i = 0; i < pts.length; i += k) out.push(pts[i]);
  out.push(pts[pts.length - 1]);
  return out;
};

const isLesson = id => id.startsWith('s-');
const labDone = () => A.LAB.filter(c => A.st.done.lab[c.id]).length;

function list(el) {
  const s = A.st;
  const total = A.LAB.length, done = labDone();
  let n = 0;
  el.innerHTML = '<div class="head"><div>' + (s.settings.focus ? '' : '<p class="mute crumb"><a href="#simuler">Simuler</a></p>') + '<h1>Labo de programmation</h1><p>Ici, tu écris toi-même de petits programmes : traiter et envoyer les données de vol, simuler une chute, une fusée, une orbite ou une tuyère. Pas besoin de savoir programmer : chaque chapitre donne un programme presque complet, et tu remplaces les <code>???</code> par les bonnes lignes. Le code s’exécute dans ton navigateur. Chaque chapitre réussi te donne aussi la version Python, pour continuer sur ton ordinateur.</p></div>' + ring(done / total, 64, done + '/' + total) + '</div>' +
    A.LAB_PLAN.map(([title, ids]) => '<h3>' + esc(title) + '</h3><div class="lessons" style="margin-bottom:20px">' + ids.map(id => {
      if (isLesson(id)) {
        const l = A.LX[id];
        return '<a class="lrow" href="#lecon-' + id + '"><span class="n">' + icon('cards') + '</span><span class="t"><b>' + esc(l.t) + '</b><span>À lire · ' + esc(l.sum) + '</span></span>' + (s.done.lessons[id] ? '<span class="ok">lue</span>' : '<span class="mute">leçon</span>') + '</a>';
      }
      const c = A.LABX[id];
      n++;
      return '<a class="lrow" href="#labo-' + id + '"><span class="n">' + n + '</span><span class="t"><b>' + esc(c.t) + '</b><span>' + esc(c.sum) + '</span></span>' + (s.done.lab[id] ? '<span class="ok">réussi</span>' : '<span class="mute">à coder</span>') + '</a>';
    }).join('') + '</div>').join('');
}

function chapter(el, c) {
  const s = A.st;
  const i = A.LAB.indexOf(c);
  const prev = A.LAB[i - 1], next = A.LAB[i + 1];
  const st = { hints: 0, solArmed: false, rstArmed: false, usedSol: false, escMode: false };
  el.innerHTML = '<div class="labp"><p class="mute crumb">' + (s.settings.focus ? '' : '<a href="#simuler">Simuler</a> · ') + '<a href="#labo">Labo</a> · chapitre ' + (i + 1) + ' sur ' + A.LAB.length + '</p>' +
    '<h1>' + esc(c.t) + (s.done.lab[c.id] ? ' <span class="tag cy">réussi</span>' : '') + '</h1><p class="mute">' + esc(c.sum) + '</p>' +
    '<div class="panel body">' + c.intro + '</div>' +
    '<div class="panel task"><h3>Ta mission</h3>' + c.task + '<ol class="hints" id="hints"></ol></div>' +
    '<div class="lab"><div class="panel ed"><div class="bar"><button class="btn" id="run" type="button">' + icon('play') + 'Exécuter</button><button class="btn ghost sm" id="hint" type="button">Indice</button><button class="btn ghost sm" id="rst" type="button">Recommencer</button><button class="btn ghost sm" id="sol" type="button">Voir la solution</button></div>' +
    '<textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Éditeur de code du chapitre"></textarea>' +
    '<p class="mute kb">Ctrl + Entrée pour exécuter · Échap puis Tab pour quitter l’éditeur</p></div>' +
    '<div class="out"><div class="panel"><h4>Graphique</h4><canvas id="lplot"></canvas><div class="legend" id="leg"><span>Les courbes tracées avec trace() apparaîtront ici.</span></div></div>' +
    '<div class="panel"><h4>Console</h4><pre id="con" aria-live="polite">Clique sur « Exécuter » pour lancer ton programme.</pre></div></div></div>' +
    '<div id="verdict"></div>' +
    '<div class="panel" id="py" hidden><h3>Sur ton ordinateur, en Python</h3><p>Le même programme en Python. Installe Python et matplotlib (voir la leçon <a href="#lecon-s-python">Simuler sur ton ordinateur</a>), colle ce code dans un fichier <code>.py</code> et lance-le.</p><div class="row"><button class="btn ghost sm" id="cpy" type="button">Copier le code Python</button></div><pre class="code" id="pycode">' + esc(c.py) + '</pre></div>' +
    '<div class="row" style="justify-content:space-between;margin-top:18px">' + (prev ? '<a class="btn ghost" href="#labo-' + prev.id + '">← ' + esc(prev.t) + '</a>' : '<a class="btn ghost" href="#lecon-s-methode">← Comment un ordinateur simule une fusée</a>') + (next ? '<a class="btn ghost" href="#labo-' + next.id + '">' + esc(next.t) + ' →</a>' : '<a class="btn ghost" href="#lecon-s-python">Simuler sur ton ordinateur →</a>') + '</div></div>';

  const ta = $('#code', el), con = $('#con', el), cv = $('#lplot', el), leg = $('#leg', el), ver = $('#verdict', el);
  ta.value = s.lab.code[c.id] ?? c.code;
  const fit = () => { ta.style.height = 'auto'; ta.style.height = Math.max(380, ta.scrollHeight + 24) + 'px'; };
  fit();
  if (s.done.lab[c.id]) $('#py', el).hidden = false;
  let tm = 0;
  const keep = () => {
    if (ta.value === c.code) delete s.lab.code[c.id];
    else s.lab.code[c.id] = ta.value;
    clearTimeout(tm);
    tm = setTimeout(() => A.save(), 600);
  };
  A.onLeave(() => { clearTimeout(tm); A.save(); });
  ta.addEventListener('input', () => { keep(); fit(); });
  ta.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); go(); return; }
    if (e.key === 'Escape') { st.escMode = true; return; }
    if (e.key === 'Tab' && !st.escMode && !e.shiftKey) {
      e.preventDefault();
      ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end');
      keep();
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
      const a = ta.selectionStart;
      const ls = ta.value.lastIndexOf('\n', a - 1) + 1;
      const line = ta.value.slice(ls, a);
      const ind = /^ */.exec(line)[0] + (/[{(]\s*$/.test(line) ? '  ' : '');
      e.preventDefault();
      ta.setRangeText('\n' + ind, a, ta.selectionEnd, 'end');
      keep();
      fit();
    }
    if (e.key !== 'Tab') st.escMode = false;
  });

  let last = null;
  const draw = () => {
    if (!last) return;
    const names = Object.keys(last.S).filter(k => last.S[k].length);
    if (!names.length) {
      cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
      leg.innerHTML = '<span>Aucune courbe : utilise trace(nom, x, y) pour dessiner.</span>';
      return;
    }
    const cols = names.map((k, j) => (c.plot.colors && c.plot.colors[k]) || PAL[j % PAL.length]);
    plot(cv, { series: names.map((k, j) => ({ pts: thin(last.S[k]), color: cols[j] })), xl: c.plot.x, yl: c.plot.y, equal: c.plot.equal });
    leg.innerHTML = names.map((k, j) => '<span><i style="background:' + colorOf(cols[j]) + '"></i>' + esc(k) + '</span>').join('');
  };
  const ro = new ResizeObserver(() => draw());
  ro.observe(cv);
  A.onLeave(() => ro.disconnect());

  const verdict = (ok, html) => {
    ver.innerHTML = '<div class="panel verdict ' + (ok ? 'ok' : 'ko') + '">' + html + '</div>';
  };

  async function go() {
    const code = ta.value;
    const left = (code.match(/\?\?\?/g) || []).length;
    ver.innerHTML = '';
    if (left) {
      con.innerHTML = '<span class="er">Remplace d’abord chaque ??? par ton code : il en reste ' + left + '.</span>';
      return;
    }
    const btn = $('#run', el);
    btn.disabled = true;
    con.textContent = 'Exécution…';
    const r = await exec(code);
    btn.disabled = false;
    if (!document.body.contains(el) || !el.contains(ta)) return;
    last = r;
    con.innerHTML = (r.L.length ? esc(r.L.join('\n')) : '<span class="mute">Rien n’a été affiché avec print().</span>') + (r.err ? '\n\n<span class="er">' + esc(explain(r.err)) + '</span>' : '');
    draw();
    if (r.err) return;
    const ref = await reference(c);
    const msgs = [];
    for (const [k, tol, label, unit] of c.want) {
      const v = r.R[k], w = ref[k];
      const u = unit ? ' ' + unit : '';
      if (v === undefined) { msgs.push('Le résultat « ' + k + ' » n’a pas été transmis : garde la ligne resultat("' + k + '", …) du programme.'); continue; }
      if (typeof v !== 'number' || !isFinite(v)) { msgs.push('Le résultat pour ' + label + ' n’est pas un nombre fini (' + esc(String(v)) + ') : une division par zéro, ou une variable utilisée avant d’avoir reçu une valeur ?'); continue; }
      if (Math.abs(v - w) > tol * Math.max(Math.abs(w), 1e-9)) msgs.push('Tu obtiens ' + E.fmt(v, 5) + u + ' pour ' + label + ', on attend environ ' + E.fmt(w, 5) + u + '.');
    }
    if (!msgs.length) {
      const first = !s.done.lab[c.id];
      const xp = first ? (st.usedSol ? 10 : 40) : 0;
      if (first) { s.done.lab[c.id] = Date.now(); A.award(xp, 'labo', true, 'ex'); }
      verdict(true, '<h3>' + (first ? 'Réussi !' + (xp ? ' +' + xp + ' XP' : '') : 'Toujours juste') + '</h3>' + (st.usedSol ? '<p class="mute">Tu as utilisé la solution : relis chaque ligne, puis efface-les et réécris-les de mémoire.</p>' : '') + '<h4>À retenir</h4>' + c.learn);
      $('#py', el).hidden = false;
      A.save();
      return;
    }
    const extra = c.extra ? c.extra(r.R, ref) : null;
    verdict(false, '<h3>Pas encore</h3>' + (extra ? '<p>' + esc(extra) + '</p>' : '') + '<ul>' + msgs.map(m => '<li>' + m + '</li>').join('') + '</ul><p class="mute">Garde les valeurs de départ du programme pour que la vérification fonctionne. Besoin d’aide ? Ouvre un indice.</p>');
  }

  $('#run', el).addEventListener('click', go);
  $('#hint', el).addEventListener('click', e => {
    if (st.hints >= c.hints.length) return;
    $('#hints', el).insertAdjacentHTML('beforeend', '<li>' + esc(c.hints[st.hints]) + '</li>');
    st.hints++;
    if (st.hints >= c.hints.length) { e.target.disabled = true; e.target.textContent = 'Plus d’indice'; }
  });
  $('#rst', el).addEventListener('click', e => {
    if (!st.rstArmed) { st.rstArmed = true; e.target.textContent = 'Confirmer : effacer mon code'; return; }
    st.rstArmed = false;
    e.target.textContent = 'Recommencer';
    ta.value = c.code;
    keep();
    fit();
    toast('Code de départ rétabli');
  });
  $('#sol', el).addEventListener('click', e => {
    if (!st.solArmed) { st.solArmed = true; e.target.textContent = 'Confirmer : afficher la solution'; return; }
    st.usedSol = true;
    ta.value = c.sol;
    keep();
    fit();
    e.target.disabled = true;
    e.target.textContent = 'Solution affichée';
    $('#py', el).hidden = false;
  });
  $('#cpy', el).addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(c.py); toast('Code Python copié', 'ok'); }
    catch (x) { const r = document.createRange(); r.selectNodeContents($('#pycode', el)); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); toast('Code sélectionné : copie-le avec Ctrl + C'); }
  });
}

A.route('labo', (el, id) => {
  if (!id) { list(el); return; }
  const c = A.LABX[id];
  if (!c) { A.go('#labo'); return; }
  chapter(el, c);
});
A.labDone = labDone;
}
