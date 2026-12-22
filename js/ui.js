{
const A = window.A;
const E = A.E;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = h => '<span class="fx">' + h + '</span>';

function toast(msg, kind = '') {
  const box = $('#toasts');
  if (!box) return;
  const t = document.createElement('div');
  t.className = 'toast ' + kind;
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.classList.add('out'), 3200);
  setTimeout(() => t.remove(), 3800);
}

const IC = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  path: 'M4 20c2-8 6-12 16-16M6 18a2 2 0 1 0 0.01 0M18 6a2 2 0 1 0 0.01 0M12 11a2 2 0 1 0 0.01 0',
  sigma: 'M18 4H6l7 8-7 8h12',
  cards: 'M7 4h11a1 1 0 0 1 1 1v13M4 7h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  eq: 'M4 9h7M4 15h7M15 7l5 10M20 7l-5 10',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  engine: 'M8 3h8v5l-2 3 4 9H6l4-9-2-3z',
  fn: 'M5 20c3 0 3-16 7-16M3 12h9M14 14l6 6M20 14l-6 6',
  thermo: 'M10 13V5a2 2 0 1 1 4 0v8a4 4 0 1 1-4 0z',
  check: 'M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11',
  orbit: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 12c0-3 4-5 9-5s9 2 9 5-4 5-9 5-9-2-9-5z',
  chat: 'M4 5h16v11H9l-5 4z',
  stats: 'M5 20V10M12 20V4M19 20v-7',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .3-1.3-1.3L17 5l-3-1-1 2h-2L10 4 7 5l.3 2L6 8.3 4 8l-1 3 2 1v0l-2 1 1 3 2-.3 1.3 1.3L7 19l3 1 1-2h2l1 2 3-1-.3-2 1.3-1.3 2 .3 1-3z',
  flame: 'M12 22c4 0 7-3 7-7 0-5-5-7-5-13-3 2-6 6-6 9-1-1-2-2-2-4-2 2-1 5-1 8 0 4 3 7 7 7z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  star: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
  play: 'M7 5l12 7-12 7z',
  pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
  reset: 'M4 12a8 8 0 1 0 3-6.2M4 4v4h4',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16',
  install: 'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14'
};
const icon = (n, c = '') => '<svg class="ic ' + c + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>';

function ring(pct, size = 44, label) {
  const r = size / 2 - 4, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
  return '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" class="rb"/><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" class="rf" stroke-dasharray="' + (c * p) + ' ' + c + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' + (label !== undefined ? '<text x="50%" y="50%" dy=".35em" text-anchor="middle">' + esc(label) + '</text>' : '') + '</svg>';
}

function bars(rows, opt = {}) {
  const max = opt.max || Math.max(1, ...rows.map(r => r.v));
  return '<div class="bars">' + rows.map(r => '<div class="br"><span class="bl">' + r.l + '</span><span class="bt"><i style="width:' + (100 * r.v / max).toFixed(1) + '%"' + (r.c ? ' class="' + r.c + '"' : '') + '></i></span><span class="bv">' + (r.t ?? E.fmt(r.v, 3)) + '</span></div>').join('') + '</div>';
}

function cssColor(name, el = document.body) {
  if (!String(name).startsWith('--')) return name;
  return getComputedStyle(el).getPropertyValue(name).trim() || '#46d9ec';
}

function niceTicks(lo, hi, n = 5) {
  if (!(hi > lo)) hi = lo + 1;
  const span = hi - lo, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0) || mag * 10;
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toPrecision(10));
  return out;
}

function plot(cv, cfg) {
  const dpr = window.devicePixelRatio || 1;
  const W = cv.clientWidth, H = cv.clientHeight;
  if (!W || !H) return;
  cv.width = W * dpr;
  cv.height = H * dpr;
  const c = cv.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, W, H);
  const pad = { l: 58, r: 14, t: 16, b: 34 };
  const all = cfg.series.flatMap(s => s.pts);
  if (!all.length) return;
  let x0 = cfg.x0 ?? Math.min(...all.map(p => p[0])), x1 = cfg.x1 ?? Math.max(...all.map(p => p[0]));
  let y0 = cfg.y0 ?? Math.min(0, ...all.map(p => p[1])), y1 = cfg.y1 ?? Math.max(...all.map(p => p[1]));
  if (cfg.marks) for (const m of cfg.marks) if (m.y !== undefined) y1 = Math.max(y1, m.y);
  if (y1 === y0) y1 = y0 + 1;
  y1 += (y1 - y0) * 0.06;
  if (cfg.equal) {
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    const k = Math.max((x1 - x0) / pw, (y1 - y0) / ph) * 1.04;
    const fitAxis = (lo, hi, px) => { const span = k * px; return lo >= -0.05 * (hi - lo) ? [lo, lo + span] : [(lo + hi) / 2 - span / 2, (lo + hi) / 2 + span / 2]; };
    [x0, x1] = fitAxis(x0, x1, pw);
    [y0, y1] = fitAxis(y0, y1, ph);
  }
  const X = x => pad.l + (x - x0) / (x1 - x0 || 1) * (W - pad.l - pad.r);
  const Y = y => H - pad.b - (y - y0) / (y1 - y0) * (H - pad.t - pad.b);
  const mute = cssColor('--mute'), line = cssColor('--line'), ink = cssColor('--ink');
  c.font = '12px "IBM Plex Sans", system-ui, sans-serif';
  c.strokeStyle = line;
  c.fillStyle = mute;
  c.lineWidth = 1;
  for (const t of niceTicks(y0, y1, 4)) {
    c.beginPath(); c.moveTo(pad.l, Y(t)); c.lineTo(W - pad.r, Y(t)); c.stroke();
    c.textAlign = 'right'; c.fillText(E.fmt(t, 3), pad.l - 6, Y(t) + 4);
  }
  c.textAlign = 'center';
  for (const t of niceTicks(x0, x1, Math.max(3, Math.floor(W / 110)))) c.fillText(E.fmt(t, 3), X(t), H - pad.b + 16);
  if (cfg.xl) { c.textAlign = 'right'; c.fillText(cfg.xl, W - pad.r, H - 4); }
  if (cfg.yl) { c.textAlign = 'left'; c.fillText(cfg.yl, 4, 12); }
  if (cfg.marks) for (const m of cfg.marks) {
    c.setLineDash([4, 4]);
    c.strokeStyle = m.color ? cssColor(m.color) : mute;
    c.beginPath();
    if (m.y !== undefined) { c.moveTo(pad.l, Y(m.y)); c.lineTo(W - pad.r, Y(m.y)); }
    else { c.moveTo(X(m.x), pad.t); c.lineTo(X(m.x), H - pad.b); }
    c.stroke();
    c.setLineDash([]);
    if (m.label) { c.fillStyle = m.color ? cssColor(m.color) : mute; c.textAlign = 'left'; c.fillText(m.label, m.y !== undefined ? pad.l + 6 : X(m.x) + 5, m.y !== undefined ? Y(m.y) - 5 : pad.t + 12); }
  }
  for (const s of cfg.series) {
    c.strokeStyle = cssColor(s.color || '--cy');
    c.lineWidth = s.w || 2;
    c.beginPath();
    s.pts.forEach((p, i) => (i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]))));
    c.stroke();
  }
  if (cfg.dot) {
    c.fillStyle = cssColor(cfg.dot.color || '--hot');
    c.beginPath(); c.arc(X(cfg.dot.x), Y(cfg.dot.y), 5, 0, 7); c.fill();
  }
  c.fillStyle = ink;
}

function exprBox(f, mode, t) {
  const keys = f.keys.filter(k => !(mode === 'target' && k === t) && !(mode === 'rhs' && k === f.lhs));
  const chips = keys.map(k => '<button type="button" class="chip" data-ins="' + esc(f.I(k)) + '" title="' + esc(f.vd[k].n.replace(/<[^>]+>/g, '')) + '">' + fx(f.S(k)) + '</button>').join('') +
    [['*', '×'], ['/', '÷'], ['^', 'xʸ'], ['sqrt(', '√'], ['ln(', 'ln'], ['exp(', 'eˣ'], ['(', '('], [')', ')'], ['pi', 'π']].map(([v, l]) => '<button type="button" class="chip op" data-ins="' + esc(v) + '">' + l + '</button>').join('');
  return '<div class="exprw"><input id="qin" class="expr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ex. ' + esc(f.I(f.inputs[0] || f.lhs)) + ' * …"><div class="prev" aria-live="polite"></div><div class="chips">' + chips + '</div></div>';
}

function bindExpr(root, f) {
  const inp = $('#qin', root), prev = $('.prev', root);
  const upd = () => {
    const s = inp.value.trim();
    if (!s) { prev.innerHTML = '<span class="mute">Aperçu de ta formule</span>'; return; }
    try {
      const ast = A.F.resolve(f, E.parse(s));
      prev.innerHTML = fx(E.H(ast, f.S));
    } catch (e) { prev.innerHTML = '<span class="warn">' + esc(e.message) + '</span>'; }
  };
  inp.addEventListener('input', upd);
  $$('[data-ins]', root).forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.ins, p = inp.selectionStart ?? inp.value.length;
    const before = inp.value.slice(0, p), after = inp.value.slice(inp.selectionEnd ?? p);
    const sep = /[A-Za-z0-9)]$/.test(before) && /^[A-Za-z(]/.test(v) && !['^', '*', '/', ')'].includes(v) ? '*' : '';
    inp.value = before + sep + v + after;
    inp.focus();
    const np = (before + sep + v).length;
    inp.setSelectionRange(np, np);
    upd();
  }));
  upd();
}

const PFX = { k: 1e3, M: 1e6, G: 1e9, m: 1e-3, 'µ': 1e-6, 'μ': 1e-6 };
const squash = s => String(s).replace(/[\s\u00a0\u202f]+/g, '').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/[*×∙⋅]/g, '·');
function readNum(raw, unit) {
  let s = String(raw).trim();
  const cut = Math.max(s.lastIndexOf('='), s.lastIndexOf('≈'));
  if (cut >= 0) s = s.slice(cut + 1).trim();
  s = s.replace(/^~\s*/, '');
  let k = 1;
  const u = String(unit || '').trim();
  if (u && u !== 'sans unité') {
    const cs = squash(s), cu = squash(u);
    if (cs.length > cu.length && cs.endsWith(cu)) {
      s = cs.slice(0, -cu.length);
      const p = s.slice(-1);
      if (PFX[p] && /[\d.,)]$/.test(s.slice(0, -1))) { k = PFX[p]; s = s.slice(0, -1); }
    }
  }
  let x;
  try { x = E.parseNum(s); }
  catch (e) {
    if (/^Donne un nombre/.test(e.message)) throw new Error('Écris seulement le nombre' + (u && u !== 'sans unité' ? ', l’unité (' + u + ') est déjà indiquée' : ', sans lettres') + '.');
    throw e;
  }
  return x * k;
}

function checkNum(q, raw) {
  const x = readNum(raw, q.unit);
  if (q.tol === 0) return { ok: x === q.a || (q.alt || []).includes(x), x };
  const tol = q.tol ?? 0.01;
  return { ok: E.relErr(x, q.a) <= tol || (Math.abs(q.a) < 1e-9 && Math.abs(x) < 1e-9), x };
}

function answerHtml(q) {
  if (q.kind === 'num') return fx(E.fmtH(q.a, 4)) + (q.unit ? ' ' + esc(q.unit) : '');
  if (q.kind === 'mcq') return q.opts[q.a];
  if (q.kind === 'expr') {
    const sv = q.mode === 'rhs' ? { expr: q.f.rhs } : A.F.solve(q.f, q.t);
    return fx(q.f.S(q.t) + ' = ' + E.H(sv.expr, q.f.S));
  }
  return q.answer || '';
}

const NUMKEYS = [['-', '−', 'moins'], ['×10^', '×10ⁿ', 'fois dix puissance'], ['/', '÷', 'divisé par'], ['^', 'xʸ', 'puissance'], ['(', '(', 'parenthèse ouvrante'], [')', ')', 'parenthèse fermante'], ['√(', '√', 'racine carrée'], ['π', 'π', 'pi']];

const Q = {};
Q.record =(q, res, kind = 'ex') => {
  const xp = res.ok ? Math.max(1, Math.round((q.xp || 5) * Math.pow(0.75, res.hints || 0))) : 1;
  A.award(xp, q.mod, res.ok, kind);
  if (q.tag && q.tag.fid && A.FX[q.tag.fid]) A.grade(q.tag.fid, res.grade ?? (res.ok ? (res.hints ? 3 : 4) : 1));
  if (!res.ok) A.logErr({ mod: q.mod || '', fid: q.tag && q.tag.fid, lesson: q.tag && q.tag.lesson, problem: q.tag && q.tag.problem, q: String(q.html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160), your: res.given ?? '', right: String(answerHtml(q)).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) });
  return xp;
};

Q.render = (el, q, o = {}) => {
  const t0 = Date.now();
  let hints = 0, done = false;
  const hint = q.hints && q.hints.length && !o.noHints;
  const unit = q.unit ? '<span class="unit">' + esc(q.unit) + '</span>' : '';
  let area = '';
  const full = !!(A.st.settings && A.st.settings.kbd);
  if (q.kind === 'num') area = '<div class="numw"><input id="qin" inputmode="' + (full ? 'text' : 'decimal') + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Ta réponse" aria-label="Ta réponse">' + unit + '</div>' +
    '<div class="numkeys">' + NUMKEYS.map(([v, l, n]) => '<button type="button" class="chip op" data-key="' + esc(v) + '" aria-label="' + n + '">' + l + '</button>').join('') + '<button type="button" class="chip kbd" data-act="kbd">' + (full ? 'Clavier 123' : 'Clavier abc') + '</button></div>' +
    '<p class="tip">Virgule ou point, 3e5 ou 3×10^5, fractions et unité acceptées.</p>';
  if (q.kind === 'expr') area = exprBox(q.f, q.mode, q.t);
  if (q.kind === 'mcq') area = '<div class="opts">' + q.opts.map((x, i) => '<button type="button" class="opt" data-i="' + i + '">' + x + '</button>').join('') + '</div>';
  if (q.kind === 'self') area = '<div class="selfw"><button type="button" class="btn ghost" data-act="reveal">Révéler la réponse</button><div class="reveal" hidden>' + q.answer + '</div></div>';
  el.innerHTML = '<div class="q"><div class="qp">' + q.html + '</div><div class="qa">' + area + '</div><div class="qh"></div><div class="msg" aria-live="polite"></div><div class="qbar">' +
    (hint ? '<button type="button" class="btn ghost" data-act="hint">Indice (0/' + q.hints.length + ')</button>' : '') +
    (q.kind === 'num' || q.kind === 'expr' ? '<button type="button" class="btn" data-act="ok">Valider</button>' : '') +
    (o.skip ? '<button type="button" class="btn ghost" data-act="skip">Passer</button>' : '') +
    '</div><div class="qf"></div></div>';
  const inp = $('#qin', el), msg = $('.msg', el);
  if (q.kind === 'expr') bindExpr(el, q.f);
  if (inp && o.focus !== false) setTimeout(() => inp.focus({ preventScroll: true }), 30);

  const finish = (ok, given, extra = {}) => {
    if (done) return;
    done = true;
    const res = { ok, given, hints, time: (Date.now() - t0) / 1000, q, ...extra };
    $$('button.opt, #qin, [data-act=ok], [data-act=hint], [data-act=skip], .chip', el).forEach(b => (b.disabled = true));
    if (o.record !== false) res.xp = Q.record(q, res, o.kind);
    if (o.defer) { o.onDone && o.onDone(res); return; }
    const f = $('.qf', el);
    f.innerHTML = '<div class="fb ' + (ok ? 'good' : 'bad') + '"><h4>' + (ok ? 'Correct' + (res.xp ? ' · +' + res.xp + ' XP' : '') : 'Pas tout à fait') + '</h4>' +
      (ok ? '' : '<p>Réponse attendue : ' + answerHtml(q) + '</p>') + (q.explain ? '<div class="ex">' + q.explain + '</div>' : '') +
      (o.onNext ? '<button type="button" class="btn" data-act="next">' + (o.nextLabel || 'Suivant') + '</button>' : '') +
      (o.ask !== false ? '<a class="btn ghost" href="#prof" data-act="ask">Demander au professeur</a>' : '') + '</div>';
    const nb = $('[data-act=next]', f);
    if (nb) { nb.addEventListener('click', () => o.onNext(res)); setTimeout(() => nb.focus({ preventScroll: true }), 30); }
    const ab = $('[data-act=ask]', f);
    if (ab) ab.addEventListener('click', () => { A.tutorContext = { q, res }; });
    o.onDone && o.onDone(res);
  };

  const submit = () => {
    if (done) return;
    const raw = inp ? inp.value.trim() : '';
    if (!raw) { msg.innerHTML = '<span class="warn">Écris une réponse.</span>'; return; }
    if (q.kind === 'num') {
      let r;
      try { r = checkNum(q, raw); } catch (e) { msg.innerHTML = '<span class="warn">' + esc(e.message) + '</span>'; return; }
      msg.textContent = '';
      finish(r.ok, raw);
    } else if (q.kind === 'expr') {
      const r = q.mode === 'rhs' ? A.F.checkRhs(q.f, raw) : A.F.check(q.f, q.t, raw);
      if (r.err) { msg.innerHTML = '<span class="warn">' + esc(r.err) + '</span>'; return; }
      msg.textContent = '';
      finish(r.ok, raw);
    }
  };
  el.querySelector('.q').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (b.classList.contains('opt')) {
      const i = +b.dataset.i;
      if (!o.defer) {
        b.classList.add(i === q.a ? 'right' : 'wrong');
        $$('.opt', el)[q.a].classList.add('right');
      } else b.classList.add('picked');
      finish(i === q.a, String(q.opts[i]).replace(/<\/?(sub|sup|var)>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), { pick: i });
    }
    if (b.dataset.key !== undefined && inp) {
      const v = b.dataset.key, p = inp.selectionStart ?? inp.value.length, pe = inp.selectionEnd ?? p;
      inp.value = inp.value.slice(0, p) + v + inp.value.slice(pe);
      inp.focus();
      inp.setSelectionRange(p + v.length, p + v.length);
      msg.textContent = '';
    }
    const act = b.dataset.act;
    if (act === 'kbd' && inp) {
      A.st.settings.kbd = !A.st.settings.kbd;
      A.save();
      inp.setAttribute('inputmode', A.st.settings.kbd ? 'text' : 'decimal');
      b.textContent = A.st.settings.kbd ? 'Clavier 123' : 'Clavier abc';
      inp.blur();
      inp.focus();
    }
    if (act === 'ok') submit();
    if (act === 'skip') finish(false, '(passé)');
    if (act === 'hint' && hints < q.hints.length) {
      $('.qh', el).insertAdjacentHTML('beforeend', '<div class="hint"><b>Indice ' + (hints + 1) + '</b> ' + q.hints[hints] + '</div>');
      hints++;
      b.textContent = 'Indice (' + hints + '/' + q.hints.length + ')';
      if (hints === q.hints.length) b.disabled = true;
    }
    if (act === 'reveal') {
      $('.reveal', el).hidden = false;
      b.remove();
      $('.selfw', el).insertAdjacentHTML('beforeend', '<div class="grades"><span class="mute">Comment l’as-tu retrouvée ?</span>' + [[1, 'Je ne savais pas'], [4, 'Je savais']].map(([g, l]) => '<button type="button" class="btn ' + (g < 3 ? 'ghost' : '') + '" data-grade="' + g + '">' + l + '</button>').join('') + '</div>');
    }
    if (b.dataset.grade) finish(+b.dataset.grade >= 3, '', { grade: +b.dataset.grade });
  });
  if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  return { finish, el };
};

const routes = {};
A.route = (name, fn) => { routes[name] = fn; };
let cleanup = [];
A.onLeave = fn => { cleanup.push(fn); };
A.render = () => {
  const old = cleanup;
  cleanup = [];
  old.forEach(fn => { try { fn(); } catch (e) {} });
  document.body.classList.toggle('focus', !!A.st.settings.focus);
  let h = location.hash.replace(/^#/, '');
  if (!A.st.onb && !h.startsWith('bienvenue')) h = 'bienvenue';
  if (!h) h = 'tableau';
  const i = h.indexOf('-');
  const name = i < 0 ? h : h.slice(0, i), param = i < 0 ? '' : h.slice(i + 1);
  const fn = routes[name] || routes.tableau;
  const prev = $('#view');
  const view = prev.cloneNode(false);
  prev.replaceWith(view);
  view.className = 'view v-' + name;
  try { fn(view, param); } catch (e) { console.error(e); view.innerHTML = '<div class="panel"><h2>Erreur d’affichage</h2><p>' + esc(e.message) + '</p></div>'; }
  const navName = name === 'lecon' && A.LX[param] && A.LX[param].mod === 'simu' ? 'labo' : name;
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + navName || (a.dataset.also || '').split(' ').includes(navName)));
  document.body.classList.remove('navopen');
  if (!A.keepScroll) window.scrollTo(0, 0);
  A.keepScroll = false;
  A.drawTop && A.drawTop();
};
A.go = h => { if (location.hash === h) A.render(); else location.hash = h; };

const fitFx = () => {
  const big = [...document.querySelectorAll('#view .fx.big, #view .fcard .fx')];
  for (const n of big) {
    n.style.fontSize = '';
    for (let k = 0; k < 3; k++) {
      const w = n.clientWidth - 8;
      if (w <= 0 || n.scrollWidth <= n.clientWidth + 1) break;
      const fs = parseFloat(getComputedStyle(n).fontSize);
      const next = Math.max(12, Math.floor(fs * w / n.scrollWidth));
      if (next >= fs) break;
      n.style.fontSize = next + 'px';
    }
  }
  const inl = [...document.querySelectorAll('#view .fx')].filter(n => !big.includes(n) && !n.parentElement.closest('.fx') && (n.querySelector('.sq,.fr') || n.style.fontSize));
  inl.forEach(n => { n.style.fontSize = ''; });
  const m = inl.map(n => {
    const box = n.parentElement;
    const cs = getComputedStyle(box);
    const cw = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    return [n, n.getBoundingClientRect().width, cw, parseFloat(getComputedStyle(n).fontSize)];
  });
  for (const [n, w, cw, fs] of m) if (cw > 0 && w > cw + 1) n.style.fontSize = Math.max(11, Math.floor(fs * (cw - 4) / w)) + 'px';
};
let fitQ = 0;
const fitSoon = () => { if (!fitQ) fitQ = requestAnimationFrame(() => { fitQ = 0; fitFx(); }); };
new MutationObserver(ms => { if (ms.some(x => !(x.target.closest && x.target.closest('.readout')))) fitSoon(); }).observe(document.body, { childList: true, subtree: true });
addEventListener('resize', fitSoon);
if (document.fonts) document.fonts.ready.then(fitSoon);

A.ui = { esc, $, $$, toast, icon, ring, bars, plot, fx, cssColor, answerHtml, niceTicks };
A.Q = Q;
}
