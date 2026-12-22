{
const A = window.A;
const E = A.E;

function compile(f) {
  const [l, r] = f.eq.split('=');
  f.lhs = l.trim();
  f.rhs = E.parse(r);
  f.inputs = [...E.vars(f.rhs)];
  f.keys = [f.lhs, ...f.inputs];
  f.vd = {};
  for (const k of f.keys) {
    const base = A.V[k];
    if (!base) throw new Error('Variable non définie ' + k + ' dans ' + f.id);
    f.vd[k] = { ...base, ...(f.v && f.v[k] || {}), k };
    if (!f.vd[k].i) f.vd[k].i = k;
  }
  f.S = k => (k === 'pi' ? 'π' : '<var>' + (f.vd[k] ? f.vd[k].h : k) + '</var>');
  f.I = k => (f.vd[k] ? f.vd[k].i : k);
  f.html = f.disp || E.H({ t: 'v', n: f.lhs }, f.S) + ' = ' + E.H(f.rhs, f.S);
  f.plain = f.I(f.lhs) + ' = ' + E.T(f.rhs, f.I, { ascii: true });
  const free = f.keys.filter(k => f.vd[k].c === undefined);
  f.targets = free.filter(k => k === f.lhs || E.count(f.rhs, k) === 1);
  if (f.tg) f.targets = f.targets.filter(k => f.tg.includes(k));
  f.dims = { l: f.vd[f.lhs].d };
  try { f.dims.r = E.dim(f.rhs, denv(f)); } catch (e) { f.dims.r = null; f.dims.err = e.message; }
  return f;
}

function denv(f) {
  const d = {};
  for (const k of f.keys) d[k] = f.vd[k].d;
  return d;
}

function consts(f) {
  const c = {};
  for (const k of f.keys) if (f.vd[k].c !== undefined) c[k] = f.vd[k].c;
  return c;
}

function sample(f, nice = false) {
  for (let tries = 0; tries < 60; tries++) {
    const env = consts(f);
    for (const k of f.inputs) {
      if (k in env) continue;
      const [lo, hi] = f.vd[k].r;
      let x = E.rlog(lo, hi);
      if (nice) x = E.sig(x, 2);
      if (f.vd[k].int) x = Math.min(hi, Math.max(lo, Math.round(x)));
      env[k] = x;
    }
    let y;
    try { y = E.ev(f.rhs, env); } catch (e) { continue; }
    if (!isFinite(y)) continue;
    if (f.vd[f.lhs].r && f.vd[f.lhs].r[0] >= 0 && y <= 0) continue;
    env[f.lhs] = y;
    return env;
  }
  const env = consts(f);
  for (const k of f.inputs) if (!(k in env)) env[k] = f.ex[k];
  env[f.lhs] = E.ev(f.rhs, env);
  return env;
}

function resolve(f, ast) {
  const all = Object.keys(f.vd);
  return E.map(ast, n => {
    if (n.t !== 'v') return null;
    if (f.vd[n.n] || n.n in E.CONST) return { t: 'v', n: n.n };
    let k = all.find(x => f.vd[x].i === n.n);
    if (!k) k = all.find(x => f.vd[x].i.toLowerCase() === n.n.toLowerCase() || x.toLowerCase() === n.n.toLowerCase());
    if (!k) {
      const e = new Error('Symbole « ' + n.n + ' » inconnu ici. Utilise : ' + all.map(x => f.vd[x].i).join(', '));
      e.unk = n.n;
      throw e;
    }
    return { t: 'v', n: k };
  });
}

function solve(f, t) {
  if (t === f.lhs) return { expr: f.rhs, steps: [] };
  const p = E.peel(f.lhs, f.rhs, t);
  return p;
}

function check(f, t, src) {
  let ast;
  try { ast = resolve(f, E.parse(src)); } catch (e) { return { ok: false, err: e.message }; }
  const vs = E.vars(ast);
  if (vs.has(t)) return { ok: false, err: 'Ton expression contient encore l’inconnue ' + f.vd[t].i + '.', ast };
  for (let i = 0; i < 8; i++) {
    const env = sample(f);
    const truth = env[t];
    const known = { ...env };
    delete known[t];
    let y;
    try { y = E.ev(ast, known); } catch (e) { return { ok: false, err: e.message, ast }; }
    if (!isFinite(y) || E.relErr(y, truth) > 2e-3) return { ok: false, ast };
  }
  return { ok: true, ast };
}

function checkRhs(f, src) {
  let ast;
  try { ast = resolve(f, E.parse(src)); } catch (e) { return { ok: false, err: e.message }; }
  if (E.vars(ast).has(f.lhs)) return { ok: false, err: 'Écris seulement le membre de droite (sans ' + f.vd[f.lhs].i + ').', ast };
  for (let i = 0; i < 8; i++) {
    const env = sample(f);
    let y;
    try { y = E.ev(ast, env); } catch (e) { return { ok: false, err: e.message, ast }; }
    if (!isFinite(y) || E.relErr(y, env[f.lhs]) > 2e-3) return { ok: false, ast };
  }
  return { ok: true, ast };
}

function eqHtml(f, L, R) {
  return '<span class="fx">' + E.H(L, f.S) + ' = ' + E.H(R, f.S) + '</span>';
}

function solution(f, t, vals) {
  const out = [];
  const sv = solve(f, t);
  const all = { ...consts(f), ...vals };
  out.push({ h: 'Formule de départ', b: '<span class="fx big">' + f.html + '</span>' });
  if (t !== f.lhs) {
    const steps = sv.steps.map(s => '<li>' + E.stepText(s.d, f.S) + '<br>' + eqHtml(f, s.R, s.L) + '</li>').join('');
    out.push({ h: 'Isoler ' + f.S(t), b: '<ol class="peel">' + steps + '</ol><p>Donc <span class="fx">' + f.S(t) + ' = ' + E.H(sv.expr, f.S) + '</span></p>' });
  }
  const res = E.ev(sv.expr, all);
  const usedConst = Object.keys(consts(f)).filter(k => E.count(sv.expr, k));
  const cnote = usedConst.length ? '<p class="mute">Constante' + (usedConst.length > 1 ? 's' : '') + ' : ' + usedConst.map(k => f.S(k) + ' = ' + E.fmtH(f.vd[k].c) + ' ' + f.vd[k].u).join(', ') + '</p>' : '';
  out.push({ h: 'Remplacer par les valeurs (unités SI)', b: '<span class="fx">' + f.S(t) + ' = ' + E.H(sv.expr, f.S, { vals: all }) + '</span>' + cnote });
  out.push({ h: 'Calculer', b: '<span class="fx big">' + f.S(t) + ' ≈ ' + E.fmtH(res) + ' ' + f.vd[t].u + '</span>' });
  let du = '';
  try {
    const d = E.dim(sv.expr, denv(f));
    const ok = E.deq(d, f.vd[t].d);
    du = (ok ? 'L’expression donne des ' : 'Attention : l’expression donne ') + '<b>' + E.dimStr(d) + '</b>' + (ok ? ', ce qui correspond bien à l’unité de ' + f.S(t) + ' (' + f.vd[t].u + ').' : ' au lieu de ' + f.vd[t].u + '.');
  } catch (e) { du = e.message; }
  out.push({ h: 'Vérifier les unités', b: du });
  return { steps: out, value: res, expr: sv.expr };
}

function stepsHtml(sol) {
  return '<ol class="steps">' + sol.steps.map(s => '<li><h5>' + s.h + '</h5><div>' + s.b + '</div></li>').join('') + '</ol>';
}

function variations(f) {
  const env = { ...consts(f), ...f.ex };
  const base = E.ev(f.rhs, env);
  const out = [];
  for (const k of f.inputs) {
    if (f.vd[k].c !== undefined) continue;
    if (!env[k]) continue;
    const e2 = { ...env, [k]: env[k] * 2 };
    const y = E.ev(f.rhs, e2);
    if (!isFinite(y) || !base) continue;
    const r = y / base;
    let txt;
    const near = v => Math.abs(r - v) < 1e-6;
    if (near(2)) txt = 'est doublé (proportionnel)';
    else if (near(4)) txt = 'est multiplié par 4 (dépend du carré)';
    else if (near(8)) txt = 'est multiplié par 8 (dépend du cube)';
    else if (near(0.5)) txt = 'est divisé par 2 (inversement proportionnel)';
    else if (near(0.25)) txt = 'est divisé par 4 (inverse du carré)';
    else if (near(Math.SQRT2)) txt = 'est multiplié par √2 ≈ 1,41 (racine carrée)';
    else if (near(Math.SQRT1_2)) txt = 'est divisé par √2 ≈ 1,41';
    else if (near(1)) txt = 'ne change pas';
    else txt = (r > 1 ? 'augmente de ' : 'diminue de ') + E.fmt(Math.abs(r - 1) * 100, 2) + ' % (ici)';
    out.push({ k, txt });
  }
  return out;
}

function niceVals(f, t) {
  const env = sample(f, true);
  const vals = {};
  for (const k of f.keys) if (k !== t && f.vd[k].c === undefined) vals[k] = k === f.lhs ? E.sig(env[k], 3) : env[k];
  return { vals, truth: env[t] };
}

function unitHtml(f, k) { return f.vd[k].u; }

A.FORMULAS.forEach(compile);
A.FX = Object.fromEntries(A.FORMULAS.map(f => [f.id, f]));
A.F = { compile, sample, resolve, solve, check, checkRhs, solution, stepsHtml, variations, niceVals, consts, denv, eqHtml, unitHtml };
}
