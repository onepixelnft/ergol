{
const A = window.A = window.A || {};

const FN = {
  sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp,
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  asin: Math.asin, acos: Math.acos, atan: Math.atan, abs: Math.abs
};
const CONST = { pi: Math.PI, e: Math.E };
const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', 'ₑ': 'e', 'ₐ': 'a', 'ₚ': 'p', 'ₜ': 't', 'ₓ': 'x', 'ᵧ': 'y' };

function norm(s) {
  return String(s).normalize('NFC')
    .replace(/[₀₁₂₃ₑₐₚₜₓᵧ]/g, c => SUBS[c])
    .replace(/(\d)\s*[xX×]\s*10\s*\^/g, '$1*10^')
    .replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/[−–—]/g, '-')
    .replace(/([⁻⁺]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, sg, d) => '^(' + (sg === '⁻' ? '-' : '') + [...d].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + ')')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/½/g, '(1/2)')
    .replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/ṁ/g, 'mdot')
    .replace(/ρ/g, 'rho').replace(/γ/g, 'gamma').replace(/μ/g, 'mu').replace(/θ/g, 'theta')
    .replace(/η/g, 'eta').replace(/ε/g, 'eps').replace(/Δ/g, 'd').replace(/λ/g, 'k').replace(/Ψ/g, 'TWR')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/(\d)[ \u202f\u00a0]+(?=\d{3}(?!\d))/g, '$1')
    .replace(/_/g, '').replace(/\*\*/g, '^');
}

function lex(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const r = s.slice(i);
    let m;
    if ((m = r.match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i))) { out.push({ k: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
    if ((m = r.match(/^[A-Za-z][A-Za-z0-9]*/))) { out.push({ k: 'i', v: m[0] }); i += m[0].length; continue; }
    if ('+-*/^()'.includes(c)) { out.push({ k: c }); i++; continue; }
    throw new Error('Caractère non reconnu : « ' + c + ' »');
  }
  return out;
}

function parse(src) {
  const tk = lex(norm(src));
  let p = 0;
  const peek = () => tk[p];
  const take = () => tk[p++];
  const expect = k => {
    if (!tk[p] || tk[p].k !== k) throw new Error(k === ')' ? 'Parenthèse fermante manquante' : 'Expression incomplète');
    p++;
  };
  function expr() {
    let a = term();
    while (peek() && (peek().k === '+' || peek().k === '-')) {
      const o = take().k;
      a = { t: o, a, b: term() };
    }
    return a;
  }
  function term() {
    let a = unary();
    for (;;) {
      const t = peek();
      if (!t) break;
      if (t.k === '*' || t.k === '/') { take(); a = { t: t.k, a, b: unary() }; }
      else if (t.k === 'n' || t.k === 'i' || t.k === '(') a = { t: '*', a, b: unary() };
      else break;
    }
    return a;
  }
  function unary() {
    if (peek() && peek().k === '-') { take(); return { t: 'neg', a: unary() }; }
    if (peek() && peek().k === '+') { take(); return unary(); }
    return pow();
  }
  function pow() {
    const b = atom();
    if (peek() && peek().k === '^') { take(); return { t: '^', a: b, b: unary() }; }
    return b;
  }
  function atom() {
    const t = take();
    if (!t) throw new Error('Expression incomplète');
    if (t.k === 'n') return { t: 'n', v: t.v };
    if (t.k === 'i') {
      if (FN[t.v]) {
        if (peek() && peek().k === '(') { take(); const a = expr(); expect(')'); return { t: 'f', f: t.v, a }; }
        return { t: 'f', f: t.v, a: pow() };
      }
      return { t: 'v', n: t.v };
    }
    if (t.k === '(') { const a = expr(); expect(')'); return a; }
    throw new Error('Symbole inattendu : « ' + t.k + ' »');
  }
  if (!tk.length) throw new Error('Réponse vide');
  const r = expr();
  if (p < tk.length) throw new Error('Symbole inattendu : « ' + (tk[p].v ?? tk[p].k) + ' »');
  return r;
}

function ev(n, env) {
  switch (n.t) {
    case 'n': return n.v;
    case 'v': {
      if (env && n.n in env) return env[n.n];
      if (n.n in CONST) return CONST[n.n];
      const e = new Error('Variable inconnue : ' + n.n);
      e.unk = n.n;
      throw e;
    }
    case '+': return ev(n.a, env) + ev(n.b, env);
    case '-': return ev(n.a, env) - ev(n.b, env);
    case '*': return ev(n.a, env) * ev(n.b, env);
    case '/': return ev(n.a, env) / ev(n.b, env);
    case '^': return Math.pow(ev(n.a, env), ev(n.b, env));
    case 'neg': return -ev(n.a, env);
    case 'f': return FN[n.f](ev(n.a, env));
  }
  throw new Error('Nœud inconnu');
}

function walk(n, fn) {
  fn(n);
  if (n.a) walk(n.a, fn);
  if (n.b) walk(n.b, fn);
}

function vars(n) {
  const s = new Set();
  walk(n, x => { if (x.t === 'v' && !(x.n in CONST)) s.add(x.n); });
  return s;
}

function count(n, name) {
  let c = 0;
  walk(n, x => { if (x.t === 'v' && x.n === name) c++; });
  return c;
}

function map(n, fn) {
  const m = fn(n);
  if (m) return m;
  const o = { ...n };
  if (n.a) o.a = map(n.a, fn);
  if (n.b) o.b = map(n.b, fn);
  return o;
}

const Z = [0, 0, 0, 0, 0];
const deq = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
function dim(n, denv) {
  switch (n.t) {
    case 'n': return Z;
    case 'v': {
      if (denv[n.n]) return denv[n.n];
      if (n.n in CONST) return Z;
      throw new Error('Variable inconnue : ' + n.n);
    }
    case '+': case '-': {
      const a = dim(n.a, denv), b = dim(n.b, denv);
      if (!deq(a, b)) { const e = new Error('Addition de grandeurs de dimensions différentes'); e.dim = [a, b]; throw e; }
      return a;
    }
    case '*': { const a = dim(n.a, denv), b = dim(n.b, denv); return a.map((x, i) => x + b[i]); }
    case '/': { const a = dim(n.a, denv), b = dim(n.b, denv); return a.map((x, i) => x - b[i]); }
    case 'neg': return dim(n.a, denv);
    case '^': {
      const a = dim(n.a, denv);
      let k;
      try { k = ev(n.b, {}); } catch (e) { k = null; }
      if (k === null) {
        if (!deq(a, Z) || !deq(dim(n.b, denv), Z)) throw new Error('Exposant non numérique sur une grandeur dimensionnée');
        return Z;
      }
      return a.map(x => x * k);
    }
    case 'f': {
      const a = dim(n.a, denv);
      if (n.f === 'sqrt') return a.map(x => x / 2);
      if (n.f === 'abs') return a;
      if (!deq(a, Z)) { const e = new Error('La fonction ' + n.f + ' doit recevoir un nombre sans dimension'); e.dim = [a, Z]; throw e; }
      return Z;
    }
  }
  return Z;
}

const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '.': '·' };
const sup = x => String(x).split('').map(c => SUP[c] || c).join('');
const NAMED = [
  ['N', [1, 1, -2, 0, 0]], ['Pa', [1, -1, -2, 0, 0]], ['J', [1, 2, -2, 0, 0]], ['W', [1, 2, -3, 0, 0]],
  ['N·s', [1, 1, -1, 0, 0]], ['m/s', [0, 1, -1, 0, 0]], ['m/s²', [0, 1, -2, 0, 0]], ['kg/s', [1, 0, -1, 0, 0]],
  ['kg/m³', [1, -3, 0, 0, 0]], ['m³/s', [0, 3, -1, 0, 0]], ['J/(kg·K)', [0, 2, -2, -1, 0]], ['Pa·s', [1, -1, -1, 0, 0]],
  ['m³/s²', [0, 3, -2, 0, 0]], ['J/(mol·K)', [1, 2, -2, -1, -1]], ['kg/mol', [1, 0, 0, 0, -1]], ['s⁻¹', [0, 0, -1, 0, 0]],
  ['m²', [0, 2, 0, 0, 0]], ['m³', [0, 3, 0, 0, 0]], ['kg', [1, 0, 0, 0, 0]], ['m', [0, 1, 0, 0, 0]], ['s', [0, 0, 1, 0, 0]],
  ['K', [0, 0, 0, 1, 0]], ['mol', [0, 0, 0, 0, 1]], ['N·m²/kg²', [-1, 3, -2, 0, 0]]
];
const BASE = ['kg', 'm', 's', 'K', 'mol'];
function dimBase(d) {
  if (deq(d, Z)) return 'sans dimension';
  return d.map((x, i) => x ? BASE[i] + (x === 1 ? '' : sup(+x.toFixed(2))) : '').filter(Boolean).join('·');
}
function dimStr(d) {
  if (deq(d, Z)) return 'sans dimension';
  const n = NAMED.find(u => deq(u[1], d));
  const b = dimBase(d);
  return n && n[0] !== b ? n[0] + ' (' + b + ')' : b;
}
function dimName(d) {
  if (deq(d, Z)) return 'sans dimension';
  const n = NAMED.find(u => deq(u[1], d));
  return n ? n[0] : dimBase(d);
}

function frGroup(intStr) {
  if (intStr.length < 5) return intStr;
  return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
}
function frPlain(v) {
  const neg = v < 0;
  let s = String(Math.abs(v));
  if (s.includes('e')) s = Math.abs(v).toFixed(12).replace(/0+$/, '').replace(/\.$/, '');
  const [i, d] = s.split('.');
  return (neg ? '−' : '') + frGroup(i) + (d ? ',' + d : '');
}
function fmt(x, sig = 4) {
  if (x === null || x === undefined || !isFinite(x)) return '—';
  if (x === 0) return '0';
  const ax = Math.abs(x);
  if (ax >= 1e7 || ax < 1e-3) {
    let e = Math.floor(Math.log10(ax));
    let m = +(x / Math.pow(10, e)).toPrecision(sig);
    if (Math.abs(m) >= 10) { m /= 10; e++; }
    return frPlain(+m.toPrecision(sig)) + ' × 10' + sup(e);
  }
  return frPlain(+x.toPrecision(sig));
}
function fmtH(x, sig = 4) {
  return fmt(x, sig).replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/, (m, e) => '10<sup>' + e.split('').map(c => Object.keys(SUP).find(k => SUP[k] === c)).join('').replace('-', '−') + '</sup>');
}

function parseNum(s) {
  const ast = parse(s);
  const v = vars(ast);
  if (v.size) throw new Error('Donne un nombre (pas de variable « ' + [...v][0] + ' »)');
  const x = ev(ast, {});
  if (!isFinite(x)) throw new Error('Résultat non fini');
  return x;
}

const PR = { '+': 1, '-': 1, '*': 2, '/': 2, neg: 3, '^': 4, n: 5, v: 5, f: 5 };
const isNeg = n => n.t === 'neg' || (n.t === 'n' && n.v < 0);
const leadsNum = n => n.t === 'n' || ((n.t === '*' || n.t === '^' || n.t === '/') && leadsNum(n.a));

function H(n, S, o = {}) {
  const r = x => H(x, S, o);
  const pa = s => { const c = s.includes('class="fr"') || s.includes('class="sq"') ? 'pp pl' : 'pp'; return '<span class="' + c + '">(</span>' + s + '<span class="' + c + '">)</span>'; };
  const sub = x => o.vals && x.t === 'v' && x.n in o.vals;
  switch (n.t) {
    case 'n': return n.v < 0 ? '−' + fmtH(-n.v) : fmtH(n.v);
    case 'v': return sub(n) ? '<span class="nv">' + (o.vals[n.n] < 0 ? pa(fmtH(o.vals[n.n])) : fmtH(o.vals[n.n])) + '</span>' : (S ? S(n.n) : n.n);
    case '+': return r(n.a) + ' + ' + (isNeg(n.b) ? pa(r(n.b)) : r(n.b));
    case '-': return r(n.a) + ' − ' + (PR[n.b.t] <= 1 || isNeg(n.b) ? pa(r(n.b)) : r(n.b));
    case '*': {
      const L = PR[n.a.t] < 2 && n.a.t !== '/' ? pa(r(n.a)) : r(n.a);
      const Rr = (PR[n.b.t] < 2 && n.b.t !== '/') || isNeg(n.b) ? pa(r(n.b)) : r(n.b);
      const num = o.vals || leadsNum(n.b) || (n.a.t === '/' && n.b.t === '/');
      const half = n.a.t === '/' && n.a.a.t === 'n' && n.a.b.t === 'n' && !o.vals;
      return L + (num && !half ? ' × ' : '<span class="jx"></span>') + Rr;
    }
    case '/': return '<span class="fr"><span>' + r(n.a) + '</span><span>' + r(n.b) + '</span></span>';
    case '^': {
      const atomic = (n.a.t === 'v' && !(sub(n.a) && o.vals[n.a.n] < 0)) || (n.a.t === 'n' && n.a.v >= 0) || (n.a.t === 'f' && n.a.f !== 'exp');
      return (atomic ? r(n.a) : pa(r(n.a))) + '<sup>' + H(n.b, S, { ...o, inSup: true }) + '</sup>';
    }
    case 'neg': return '−' + (PR[n.a.t] < 3 && n.a.t !== '/' ? pa(r(n.a)) : r(n.a));
    case 'f':
      if (n.f === 'sqrt') return '<span class="sq"><span class="sqr"><svg viewBox="0 0 10 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0.6,14.5 L3,13 L6.2,23 L10,0.1" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg></span><span class="sqc">' + r(n.a) + '</span></span>';
      if (n.f === 'exp') return '<span class="fn">e</span><sup>' + H(n.a, S, { ...o, inSup: true }) + '</sup>';
      if (n.f === 'abs') return '|' + r(n.a) + '|';
      return '<span class="fn">' + n.f + '</span>' + pa(r(n.a));
  }
  return '';
}

function T(n, S, o = {}) {
  const r = x => T(x, S, o);
  const pa = s => '(' + s + ')';
  const sub = x => o.vals && x.t === 'v' && x.n in o.vals;
  const num = v => o.ascii ? String(+v.toPrecision(6)) : fmt(v, 6);
  switch (n.t) {
    case 'n': return n.v < 0 ? '-' + num(-n.v) : num(n.v);
    case 'v': return sub(n) ? (o.vals[n.n] < 0 ? pa(num(o.vals[n.n])) : num(o.vals[n.n])) : (S ? S(n.n) : n.n);
    case '+': return r(n.a) + ' + ' + (isNeg(n.b) ? pa(r(n.b)) : r(n.b));
    case '-': return r(n.a) + (o.ascii ? ' - ' : ' − ') + (PR[n.b.t] <= 1 || isNeg(n.b) ? pa(r(n.b)) : r(n.b));
    case '*': {
      const L = PR[n.a.t] < 2 ? pa(r(n.a)) : r(n.a);
      const Rr = PR[n.b.t] < 2 || isNeg(n.b) ? pa(r(n.b)) : r(n.b);
      return L + (o.ascii ? '*' : (o.vals || leadsNum(n.b) ? ' × ' : '·')) + Rr;
    }
    case '/': {
      const L = PR[n.a.t] < 2 ? pa(r(n.a)) : r(n.a);
      const Rr = PR[n.b.t] <= 2 ? pa(r(n.b)) : r(n.b);
      return L + '/' + Rr;
    }
    case '^': {
      const atomic = (n.a.t === 'v' && !sub(n.a)) || (n.a.t === 'n' && n.a.v >= 0) || n.a.t === 'f';
      const b = atomic ? r(n.a) : pa(r(n.a));
      if (!o.ascii && n.b.t === 'n' && (n.b.v === 2 || n.b.v === 3)) return b + (n.b.v === 2 ? '²' : '³');
      return b + '^' + (PR[n.b.t] < 5 ? pa(r(n.b)) : r(n.b));
    }
    case 'neg': return (o.ascii ? '-' : '−') + (PR[n.a.t] < 3 ? pa(r(n.a)) : r(n.a));
    case 'f':
      if (n.f === 'sqrt' && !o.ascii) return '√' + pa(r(n.a));
      return n.f + pa(r(n.a));
  }
  return '';
}

function simp(n) {
  return map(n, x => {
    if (x.t === '/' && x.a.t === '/') return simp({ t: '/', a: x.a.a, b: { t: '*', a: x.a.b, b: x.b } });
    if (x.t === 'neg' && x.a.t === 'neg') return simp(x.a.a);
    if (x.t === '^' && x.a.t === 'f' && x.a.f === 'sqrt' && x.b.t === 'n' && x.b.v === 2) return simp(x.a.a);
    if (x.t === 'f' && x.f === 'sqrt' && x.a.t === '^' && x.a.b.t === 'n' && x.a.b.v === 2) return simp(x.a.a);
    return null;
  });
}

const INV = { sqrt: 'sq', ln: 'exp', exp: 'ln', log: 'p10', cos: 'acos', sin: 'asin', tan: 'atan', acos: 'cos', asin: 'sin', atan: 'tan' };
function peel(lhs, rhs, t) {
  if (count(rhs, t) !== 1) return null;
  let L = { t: 'v', n: lhs }, R = rhs;
  const st = [];
  const has = n => count(n, t) > 0;
  for (let k = 0; k < 30 && !(R.t === 'v' && R.n === t); k++) {
    const a = R.a, b = R.b;
    let d;
    switch (R.t) {
      case '+': if (has(a)) { L = { t: '-', a: L, b }; d = ['sub', b]; R = a; } else { L = { t: '-', a: L, b: a }; d = ['sub', a]; R = b; } break;
      case '-': if (has(a)) { L = { t: '+', a: L, b }; d = ['add', b]; R = a; } else { L = { t: '-', a, b: L }; d = ['flip', a]; R = b; } break;
      case '*': if (has(a)) { L = { t: '/', a: L, b }; d = ['div', b]; R = a; } else { L = { t: '/', a: L, b: a }; d = ['div', a]; R = b; } break;
      case '/': if (has(a)) { L = { t: '*', a: L, b }; d = ['mul', b]; R = a; } else { L = { t: '/', a, b: L }; d = ['inv', a]; R = b; } break;
      case '^':
        if (has(a)) {
          if (b.t === 'n' && b.v === 2) { L = { t: 'f', f: 'sqrt', a: L }; d = ['sqrt']; }
          else { L = { t: '^', a: L, b: { t: '/', a: { t: 'n', v: 1 }, b } }; d = ['root', b]; }
          R = a;
        } else { L = { t: '/', a: { t: 'f', f: 'ln', a: L }, b: { t: 'f', f: 'ln', a } }; d = ['logb', a]; R = b; }
        break;
      case 'neg': L = { t: 'neg', a: L }; d = ['neg']; R = a; break;
      case 'f': {
        const inv = INV[R.f];
        if (!inv) return null;
        if (inv === 'sq') L = { t: '^', a: L, b: { t: 'n', v: 2 } };
        else if (inv === 'p10') L = { t: '^', a: { t: 'n', v: 10 }, b: L };
        else L = { t: 'f', f: inv, a: L };
        d = ['fn', R.f];
        R = R.a;
        break;
      }
      default: return null;
    }
    L = simp(L);
    st.push({ d, L, R });
  }
  return { expr: L, steps: st };
}

function stepText(d, S) {
  const h = x => '<span class="fx">' + H(x, S) + '</span>';
  switch (d[0]) {
    case 'sub': return 'Soustrais ' + h(d[1]) + ' des deux côtés.';
    case 'add': return 'Ajoute ' + h(d[1]) + ' des deux côtés.';
    case 'flip': return 'Le terme qui contient l’inconnue est retranché : fais-le passer seul d’un côté (il vaut ' + h(d[1]) + ' moins l’autre côté).';
    case 'div': return 'Divise les deux côtés par ' + h(d[1]) + '.';
    case 'mul': return 'Multiplie les deux côtés par ' + h(d[1]) + '.';
    case 'inv': return 'L’inconnue est au dénominateur : fais un produit en croix (échange l’inconnue et le côté gauche).';
    case 'sqrt': return 'Prends la racine carrée des deux côtés.';
    case 'root': return 'Élève les deux côtés à la puissance 1/' + h(d[1]) + '.';
    case 'logb': return 'L’inconnue est en exposant : prends le logarithme des deux côtés.';
    case 'neg': return 'Multiplie les deux côtés par −1.';
    case 'fn': return ({
      sqrt: 'Élève les deux côtés au carré pour faire disparaître la racine.',
      ln: 'Applique l’exponentielle aux deux côtés, car e<sup>ln x</sup> = x.',
      exp: 'Prends le logarithme népérien des deux côtés, car ln(e<sup>x</sup>) = x.',
      log: 'Élève 10 à la puissance de chaque côté, car 10<sup>log x</sup> = x.',
      cos: 'Applique arccos aux deux côtés.', sin: 'Applique arcsin aux deux côtés.', tan: 'Applique arctan aux deux côtés.',
      acos: 'Applique cos aux deux côtés.', asin: 'Applique sin aux deux côtés.', atan: 'Applique tan aux deux côtés.'
    })[d[1]] || 'Applique la fonction réciproque.';
  }
  return '';
}

function sig(x, s = 2) { return x === 0 ? 0 : +x.toPrecision(s); }
function rnd(lo, hi) { return lo + Math.random() * (hi - lo); }
function rlog(lo, hi) { return lo > 0 && hi / lo > 20 ? Math.exp(rnd(Math.log(lo), Math.log(hi))) : rnd(lo, hi); }
function relErr(a, b) { const m = Math.max(Math.abs(a), Math.abs(b), 1e-12); return Math.abs(a - b) / m; }

A.E = { norm, parse, ev, vars, count, map, walk, dim, dimStr, dimName, dimBase, deq, Z, fmt, fmtH, frPlain, parseNum, H, T, peel, stepText, simp, sig, rnd, rlog, relErr, sup, CONST, FN };
}
