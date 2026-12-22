{
const A = window.A;
const E = A.E;
const R = A.rng;
const fm = (x, s = 6) => E.fmt(x, s);
const fh = (x, s = 6) => E.fmtH(x, s);
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const int = R.int, pick = R.pick;
const fx = h => '<span class="fx">' + h + '</span>';
const SUPN = n => E.sup(n);
const sn = n => (n < 0 ? '−' + -n : '' + n);
const sp = n => (n < 0 ? '(−' + -n + ')' : '' + n);

function mcq(html, correct, wrong, extra = {}) {
  const opts = shuffle([correct, ...wrong.slice(0, 3)]);
  return { kind: 'mcq', html, opts, a: opts.indexOf(correct), ...extra };
}

A.MENTAL = [
  ['mul', 'Multiplications'], ['div', 'Divisions'], ['pow', 'Puissances'], ['sqrt', 'Racines carrées'],
  ['frac', 'Fractions'], ['pct', 'Pourcentages'], ['sci', 'Notation scientifique'], ['conv', 'Conversions d’unités'],
  ['mag', 'Ordres de grandeur'], ['p10', 'Puissances de 10'], ['dec', 'Nombres décimaux'], ['phys', 'Formules de physique']
];
A.LEVELS = ['Débutant', 'Intermédiaire', 'Avancé', 'Expert'];

const M = {
  mul(l) {
    const [a, b] = l === 1 ? [int(2, 9), int(2, 9)] : l === 2 ? [int(12, 99), int(3, 9)] : l === 3 ? [int(12, 99), int(12, 99)] : [int(101, 999), int(12, 99)];
    const t = Math.floor(a / 10) * 10, u = a - t;
    const ex = l === 1 ? `Table de ${a} : ${a} × ${b} = ${a * b}.` : `Décompose : ${a} × ${b} = ${t} × ${b} + ${u} × ${b} = ${t * b} + ${u * b} = ${a * b}.`;
    return { html: fx(a + ' × ' + b), a: a * b, explain: ex };
  },
  div(l) {
    const [q, b] = l === 1 ? [int(2, 9), int(2, 9)] : l === 2 ? [int(11, 40), int(3, 9)] : l === 3 ? [int(12, 99), int(11, 25)] : [int(101, 400), int(12, 60)];
    return { html: fx((q * b) + ' ÷ ' + b), a: q, explain: `${b} × ${q} = ${q * b}, donc ${q * b} ÷ ${b} = ${q}.` };
  },
  pow(l) {
    if (l === 1) { const n = int(2, 12); return { html: fx(n + '<sup>2</sup>'), a: n * n, explain: `${n} × ${n} = ${n * n}.` }; }
    if (l === 2) {
      if (Math.random() < 0.5) { const n = int(13, 25); return { html: fx(n + '<sup>2</sup>'), a: n * n, explain: `(${n - (n % 10)} + ${n % 10})² = ${(n - (n % 10)) ** 2} + 2 × ${n - (n % 10)} × ${n % 10} + ${(n % 10) ** 2} = ${n * n}.` }; }
      const n = int(2, 6); return { html: fx(n + '<sup>3</sup>'), a: n ** 3, explain: `${n} × ${n} × ${n} = ${n ** 3}.` };
    }
    if (l === 3) { const k = int(5, 12); return { html: fx('2<sup>' + k + '</sup>'), a: 2 ** k, explain: `2¹⁰ = 1 024 est un repère : 2^${k} = ${2 ** k}.` }; }
    const x = int(2, 9), k = int(2, 4);
    return { html: fx('(' + x + ' × 10<sup>' + k + '</sup>)<sup>2</sup>'), a: (x * 10 ** k) ** 2, explain: `${x}² = ${x * x} et (10^${k})² = 10^${2 * k} : ${fm((x * 10 ** k) ** 2)}.` };
  },
  sqrt(l) {
    if (l <= 2) { const n = l === 1 ? int(2, 12) : int(13, 25); return { html: fx('√' + n * n), a: n, explain: `${n} × ${n} = ${n * n}.` }; }
    if (l === 3) { const n = int(2, 9), k = int(1, 3); const v = n * n * 10 ** (2 * k); return { html: fx('√(' + fh(v) + ')'), a: n * 10 ** k, explain: `√${n * n} = ${n} et √10^${2 * k} = 10^${k} : ${fm(n * 10 ** k)}.` }; }
    const v = int(20, 999);
    return { html: fx('√' + v) + ' <span class="mute">(à 2 % près)</span>', a: Math.sqrt(v), tol: 0.02, explain: `Encadre : ${Math.floor(Math.sqrt(v))}² = ${Math.floor(Math.sqrt(v)) ** 2} ≤ ${v} < ${Math.ceil(Math.sqrt(v)) ** 2}. √${v} ≈ ${fm(Math.sqrt(v), 4)}.` };
  },
  frac(l) {
    const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
    if (l === 1) { const b = int(3, 9), a = int(1, b - 1), c = int(1, b - 1); return { html: fx(fr(a, b) + ' + ' + fr(c, b)), a: (a + c) / b, tol: 0.003, explain: `Même dénominateur : (${a} + ${c})/${b} = ${a + c}/${b} ≈ ${fm((a + c) / b, 4)}.` }; }
    if (l === 2) { const b = int(2, 6), d = int(2, 6), a = int(1, 5), c = int(1, 5); return { html: fx(fr(a, b) + ' + ' + fr(c, d)), a: a / b + c / d, tol: 0.003, explain: `Dénominateur commun ${b * d} : (${a * d} + ${c * b})/${b * d} ≈ ${fm(a / b + c / d, 4)}.` }; }
    if (l === 3) { const a = int(1, 9), b = int(2, 9), c = int(1, 9), d = int(2, 9); return { html: fx(fr(a, b) + ' × ' + fr(c, d)), a: a * c / (b * d), tol: 0.003, explain: `Numérateurs ensemble, dénominateurs ensemble : ${a * c}/${b * d} ≈ ${fm(a * c / (b * d), 4)}.` }; }
    const a = int(1, 9), b = int(2, 9), c = int(1, 9), d = int(2, 9);
    return { html: fx(fr(a, b) + ' ÷ ' + fr(c, d)), a: (a / b) / (c / d), tol: 0.003, explain: `Diviser = multiplier par l’inverse : ${a}/${b} × ${d}/${c} = ${a * d}/${b * c} ≈ ${fm(a * d / (b * c), 4)}.` };
  },
  pct(l) {
    if (l === 1) { const p = pick([10, 25, 50, 20]), y = pick([40, 80, 120, 200, 360, 1000]); return { html: p + ' % de ' + y, a: p * y / 100, explain: `${p} % = ${fm(p / 100)}. ${y} × ${fm(p / 100)} = ${fm(p * y / 100)}.` }; }
    if (l === 2) { const p = pick([5, 15, 30, 40, 75, 12]), y = pick([60, 80, 120, 240, 500, 1500]); return { html: p + ' % de ' + y, a: p * y / 100, tol: 1e-6, explain: `10 % de ${y} = ${fm(y / 10)}, puis adapte : ${p} % = ${fm(p * y / 100)}.` }; }
    if (l === 3) { const p = pick([10, 20, 25, 15, 8]), y = pick([200, 400, 3000, 7500]), up = Math.random() < 0.5; return { html: y + (up ? ' augmenté de ' : ' diminué de ') + p + ' %', a: y * (1 + (up ? p : -p) / 100), explain: `Multiplie par ${fm(1 + (up ? p : -p) / 100)} : ${fm(y * (1 + (up ? p : -p) / 100))}.` }; }
    if (Math.random() < 0.5) { const a = pick([30, 45, 60, 90, 120]), b = pick([150, 200, 240, 300, 600]); return { html: 'Quel pourcentage de ' + b + ' représente ' + a + ' ?', a: a / b * 100, tol: 0.005, unit: '%', explain: `${a}/${b} = ${fm(a / b, 4)}, soit ${fm(a / b * 100, 4)} %.` }; }
    const p = pick([20, 25, 50]), z = pick([120, 150, 300, 600]);
    return { html: 'Après une hausse de ' + p + ' %, une valeur vaut ' + z + '. Quelle était-elle ?', a: z / (1 + p / 100), tol: 0.002, explain: `On divise par ${1 + p / 100} (et non retirer ${p} %) : ${fm(z / (1 + p / 100), 4)}.` };
  },
  sci(l) {
    const a = l === 1 ? int(1, 3) : int(2, 9), b = l === 1 ? int(1, 3) : int(2, 9), m = int(-4, 8), n = int(-5, 8);
    const s = (x, e) => x + ' × 10<sup>' + (e < 0 ? '−' + -e : e) + '</sup>';
    if (l <= 2) return { html: fx('(' + s(a, m) + ') × (' + s(b, n) + ')'), a: a * b * 10 ** (m + n), tol: 1e-6, explain: `${a} × ${b} = ${a * b} et ${sn(m)} + ${sp(n)} = ${sn(m + n)} : ${fm(a * b * 10 ** (m + n))}.`, sci: true };
    if (l === 3) return { html: fx('(' + s(a * b, m) + ') ÷ (' + s(b, n) + ')'), a: a * 10 ** (m - n), tol: 1e-6, explain: `${a * b} ÷ ${b} = ${a} et ${sn(m)} − ${sp(n)} = ${sn(m - n)} : ${fm(a * 10 ** (m - n))}.`, sci: true };
    const c = int(2, 5), k = int(-3, 4);
    return { html: fx('(' + s(a, m) + ') × (' + s(b, n) + ') ÷ (' + s(c, k) + ')'), a: a * b / c * 10 ** (m + n - k), tol: 0.005, explain: `Mantisses : ${a} × ${b} / ${c} ≈ ${fm(a * b / c, 3)} ; exposants : ${sn(m)} + ${sp(n)} − ${sp(k)} = ${sn(m + n - k)}. Résultat ≈ ${fm(a * b / c * 10 ** (m + n - k), 4)}.`, sci: true };
  },
  conv(l) {
    const T = [
      [1, () => { const x = pick([1.5, 2, 3.2, 12, 42]); return ['Convertis ' + fm(x) + ' km en m', x * 1000, 'm', '1 km = 1 000 m.']; }],
      [1, () => { const x = pick([2, 7.5, 35, 900]); return ['Convertis ' + fm(x) + ' kN en N', x * 1000, 'N', '1 kN = 1 000 N.']; }],
      [1, () => { const x = pick([0.5, 2.3, 18, 550]); return ['Convertis ' + fm(x) + ' t en kg', x * 1000, 'kg', '1 t = 1 000 kg.']; }],
      [1, () => { const x = pick([2, 3.5, 8, 15]); return ['Convertis ' + fm(x) + ' min en s', x * 60, 's', '1 min = 60 s.']; }],
      [2, () => { const x = pick([36, 72, 108, 360, 900, 1800]); return ['Convertis ' + fm(x) + ' km/h en m/s', x / 3.6, 'm/s', 'Divise par 3,6 (1 000 m / 3 600 s).']; }],
      [2, () => { const x = pick([1, 2.5, 70, 200]); return ['Convertis ' + fm(x) + ' bar en Pa', x * 1e5, 'Pa', '1 bar = 10⁵ Pa.']; }],
      [2, () => { const x = pick([-183, -253, 0, 25, 100]); return ['Convertis ' + fm(x) + ' °C en K', x + 273.15, 'K', 'Ajoute 273,15.']; }],
      [2, () => { const x = pick([5, 250, 1200, 0.5]); return ['Convertis ' + fm(x) + ' L en m³', x / 1000, 'm³', '1 m³ = 1 000 L.']; }],
      [3, () => { const x = pick([5, 20, 150, 2500]); return ['Convertis ' + fm(x) + ' cm² en m²', x * 1e-4, 'm²', '1 cm² = (10⁻² m)² = 10⁻⁴ m².']; }],
      [3, () => { const x = pick([0.07, 0.81, 1.14, 7.8]); return ['Convertis ' + fm(x) + ' g/cm³ en kg/m³', x * 1000, 'kg/m³', '1 g/cm³ = 1 000 kg/m³.']; }],
      [3, () => { const x = pick([0.1, 7, 15, 25]); return ['Convertis ' + fm(x) + ' MPa en bar', x * 10, 'bar', '1 MPa = 10⁶ Pa = 10 bar.']; }],
      [3, () => { const x = pick([1.5, 2, 24, 0.25]); return ['Convertis ' + fm(x) + ' h en s', x * 3600, 's', '1 h = 3 600 s.']; }],
      [4, () => { const x = pick([7.8, 11.2, 3]); return ['Convertis ' + fm(x) + ' km/s en km/h', x * 3600, 'km/h', 'Multiplie par 3 600.']; }],
      [4, () => { const x = pick([50, 314, 1000]); return ['Convertis ' + fm(x) + ' mm² en m²', x * 1e-6, 'm²', '1 mm² = 10⁻⁶ m².']; }],
      [4, () => { const x = pick([1, 2.5, 10]); return ['Convertis ' + fm(x) + ' kWh en J', x * 3.6e6, 'J', '1 kWh = 1 000 W × 3 600 s = 3,6 × 10⁶ J.']; }],
      [4, () => { const x = pick([1, 0.5, 3]); return ['Convertis ' + fm(x) + ' atm en Pa', x * 101325, 'Pa', '1 atm = 101 325 Pa.']; }]
    ].filter(t => t[0] <= l && t[0] >= l - 1);
    const [q, a, u, ex] = pick(T)[1]();
    return { html: q, a, unit: u, tol: 0.002, explain: ex };
  },
  mag(l) {
    const n = l <= 2 ? 2 : 3;
    const xs = Array.from({ length: n }, () => +(Math.random() * 9 + 1).toFixed(1) * 10 ** int(-3, l * 2 + 2));
    const div = l >= 3 && Math.random() < 0.6;
    const v = div ? xs[0] * xs[1] / xs[2] : xs.reduce((a, b) => a * b, 1);
    const e = Math.round(Math.log10(v));
    const expr = div ? fh(xs[0], 2) + ' × ' + fh(xs[1], 2) + ' ÷ ' + fh(xs[2], 2) : xs.map(x => fh(x, 2)).join(' × ');
    return { html: 'Puissance de 10 la plus proche de ' + fx(expr) + '<br><span class="mute">Réponds par l’exposant n de 10ⁿ.</span>', a: e, tol: 0, alt: [Math.floor(Math.log10(v))], explain: `Valeur ≈ ${fm(v, 3)}, donc ≈ 10${SUPN(e)}. Arrondis chaque facteur à une puissance de 10, puis additionne les exposants.` };
  },
  p10(l) {
    const a = int(-6, 9), b = int(-6, 9), c = int(-6, 9);
    const s = e => '10<sup>' + (e < 0 ? '−' + -e : e) + '</sup>';
    if (l === 1) return { html: fx(s(a) + ' × ' + s(b)) + '<br><span class="mute">Donne l’exposant n.</span>', a: a + b, tol: 0, explain: `On additionne : ${sn(a)} + ${sp(b)} = ${sn(a + b)}.` };
    if (l === 2) return { html: fx(s(a) + ' ÷ ' + s(b)) + '<br><span class="mute">Donne l’exposant n.</span>', a: a - b, tol: 0, explain: `On soustrait : ${sn(a)} − ${sp(b)} = ${sn(a - b)}.` };
    if (l === 3) return { html: fx(s(a) + ' × ' + s(b) + ' ÷ ' + s(c)) + '<br><span class="mute">Donne l’exposant n.</span>', a: a + b - c, tol: 0, explain: `${sn(a)} + ${sp(b)} − ${sp(c)} = ${sn(a + b - c)}.` };
    const k = int(2, 4), m = int(-4, 5);
    return { html: fx('(' + s(m) + ')<sup>' + k + '</sup> × ' + s(b)) + '<br><span class="mute">Donne l’exposant n.</span>', a: m * k + b, tol: 0, explain: `(10^${sn(m)})^${k} = 10^${sn(m * k)}, puis ${sn(m * k)} + ${sp(b)} = ${sn(m * k + b)}.` };
  },
  dec(l) {
    if (l === 1) { const a = int(1, 9), b = int(2, 9); return { html: fx('0,' + a + ' × ' + b), a: a * b / 10, tol: 1e-9, explain: `${a} × ${b} = ${a * b}, puis une décimale : ${fm(a * b / 10)}.` }; }
    if (l === 2) { const a = int(1, 9), b = int(1, 9); return { html: fx('0,' + a + ' × 0,' + b), a: a * b / 100, tol: 1e-9, explain: `${a} × ${b} = ${a * b}, deux décimales : ${fm(a * b / 100)}.` }; }
    if (l === 3) { const a = int(11, 99) / 10, b = int(11, 49) / 10; return { html: fx(fm(a) + ' × ' + fm(b)), a: a * b, tol: 1e-9, explain: `${a * 10} × ${b * 10} = ${Math.round(a * b * 100)}, puis deux décimales : ${fm(a * b)}.` }; }
    const q = int(2, 90), b = pick([0.2, 0.4, 0.5, 0.08, 0.25, 0.04]);
    return { html: fx(fm(q * b) + ' ÷ ' + fm(b)), a: q, tol: 1e-6, explain: `Multiplie les deux nombres par la même puissance de 10 pour supprimer la virgule du diviseur : ${fm(q * b)} ÷ ${fm(b)} = ${q}.` };
  },
  phys(l) {
    const T = [
      [1, () => { const md = pick([2, 5, 10, 20, 50]), ve = pick([2000, 2500, 3000, 4000]); return [`Poussée F = ṁ·vₑ avec ṁ = ${md} kg/s et vₑ = ${fm(ve)} m/s`, md * ve, 'N', `${md} × ${fm(ve)} = ${fm(md * ve)} N.`, 'thrust']; }],
      [1, () => { const m = pick([5, 12, 80, 250, 1500]); return [`Poids P = m·g avec m = ${fm(m)} kg et g ≈ 10 m/s²`, m * 10, 'N', `${fm(m)} × 10 = ${fm(m * 10)} N.`, 'weight']; }],
      [1, () => { const m = pick([2, 4, 5, 20, 50]), a = pick([3, 5, 8, 10]); return [`Accélération a = F/m avec F = ${fm(m * a)} N et m = ${m} kg`, a, 'm/s²', `${fm(m * a)} / ${m} = ${a} m/s².`, 'accel']; }],
      [1, () => { const v0 = pick([0, 10, 20]), a = pick([2, 3, 5]), t = pick([4, 6, 10]); return [`v = v₀ + a·t avec v₀ = ${v0} m/s, a = ${a} m/s², t = ${t} s`, v0 + a * t, 'm/s', `${v0} + ${a} × ${t} = ${v0 + a * t} m/s.`, 'velocity']; }],
      [2, () => { const m = pick([2, 4, 10]), v = pick([10, 20, 30, 100]); return [`Énergie cinétique ½mv² avec m = ${m} kg et v = ${v} m/s`, 0.5 * m * v * v, 'J', `½ × ${m} × ${v * v} = ${fm(0.5 * m * v * v)} J.`, 'kinetic']; }],
      [2, () => { const md = pick([10, 20, 50, 100]), isp = pick([250, 300, 400]); return [`Poussée avec ṁ = ${md} kg/s et Isp = ${isp} s (g₀ ≈ 10 m/s²)`, md * isp * 10, 'N', `vₑ ≈ ${isp} × 10 = ${isp * 10} m/s, F = ${md} × ${isp * 10} = ${fm(md * isp * 10)} N.`, 'isp']; }],
      [2, () => { const v = pick([680, 1020, 1360, 170]); return [`Nombre de Mach pour v = ${v} m/s et c = 340 m/s`, v / 340, '', `${v} / 340 = ${fm(v / 340)}.`, 'mach']; }],
      [2, () => { const m = pick([10, 20, 50]) * 1000, F = pick([300, 400, 600, 1000]) * 1000; return [`Rapport poussée/poids pour F = ${fm(F / 1000)} kN et m = ${fm(m / 1000)} t (g ≈ 10)`, F / (m * 10), '', `Poids ≈ ${fm(m * 10)} N, ${fm(F)} / ${fm(m * 10)} = ${fm(F / (m * 10), 3)}.`, 'twr']; }],
      [3, () => { const ve = pick([2000, 3000, 4500]), k = pick([1, 2, 3]); return [`Δv = vₑ·ln(m₀/m_f) avec vₑ = ${fm(ve)} m/s et m₀/m_f = e${SUPN(k)}`, ve * k, 'm/s', `ln(e${SUPN(k)}) = ${k}, donc Δv = ${fm(ve * k)} m/s.`, 'tsiolkovsky']; }],
      [3, () => { const v = pick([100, 200, 300]), A = pick([2, 4, 10]); return [`Traînée ½ρv²C_dA avec ρ = 1 kg/m³, v = ${v} m/s, C_d = 0,5, A = ${A} m²`, 0.5 * v * v * 0.5 * A, 'N', `½ × ${v * v} × 0,5 × ${A} = ${fm(0.25 * v * v * A)} N.`, 'drag']; }],
      [3, () => { const F = pick([400, 900, 1200]) * 1000, m = pick([40, 50, 60]) * 1000; return [`Accélération a = F/m − g avec F = ${fm(F / 1000)} kN, m = ${fm(m / 1000)} t, g ≈ 10`, F / m - 10, 'm/s²', `${fm(F)} / ${fm(m)} = ${fm(F / m, 3)}, moins 10 : ${fm(F / m - 10, 3)} m/s².`, 'rocketacc']; }],
      [4, () => { const r = pick([4e6, 1e7, 1.6e7]); return [`Vitesse circulaire √(μ/r) avec μ = 4 × 10¹⁴ m³/s² et r = ${fm(r)} m`, Math.sqrt(4e14 / r), 'm/s', `μ/r = ${fm(4e14 / r)}, sa racine vaut ${fm(Math.sqrt(4e14 / r))} m/s.`, 'vcirc']; }],
      [4, () => { const T = pick([300, 1200, 2700]); return [`Vitesse du son √(γRT) avec γR ≈ 400 J/(kg·K) et T = ${T} K`, Math.sqrt(400 * T), 'm/s', `400 × ${T} = ${fm(400 * T)} ; √ ≈ ${fm(Math.sqrt(400 * T), 4)} m/s.`, 'sound']; }],
      [4, () => { const md = pick([100, 200, 250]), F = pick([500, 750, 1000]) * 1000; return [`Isp = F/(ṁ·g₀) avec F = ${fm(F / 1000)} kN, ṁ = ${md} kg/s, g₀ ≈ 10`, F / (md * 10), 's', `${fm(F)} / (${md} × 10) = ${fm(F / (md * 10))} s.`, 'isp']; }]
    ].filter(t => t[0] <= l && t[0] >= l - 1);
    const [q, a, u, ex, fid] = pick(T)[1]();
    return { html: q, a, unit: u, tol: 0.01, explain: ex, fid };
  }
};

A.G = {};
A.G.shuffle = shuffle;
A.G.mental = (cat, lvl) => {
  const c = cat === 'mix' ? pick(A.MENTAL)[0] : cat;
  const q = M[c](lvl);
  return { kind: 'num', mod: 'calcul', cat: c, tol: q.tol ?? 1e-9, xp: 3 + lvl * 2, ...q, tag: q.fid ? { fid: q.fid } : {} };
};

function others(f, n, sameCat = true) {
  let pool = A.FORMULAS.filter(x => x.id !== f.id && (!sameCat || x.cat === f.cat));
  if (pool.length < n) pool = A.FORMULAS.filter(x => x.id !== f.id);
  return shuffle(pool).slice(0, n);
}
const FH = f => '<span class="fx">' + f.html + '</span>';

A.G.fname = f => mcq('Quel est le nom de cette formule ?<div class="fx big">' + f.html + '</div>', f.name, others(f, 3).map(x => x.name), { tag: { fid: f.id }, mod: 'formules', xp: 6, explain: FH(f) + ' : ' + f.name + '. ' + f.use });
A.G.fuse = f => mcq('Quelle formule sert à : <b>' + f.use + '</b>', FH(f), others(f, 3).map(FH), { tag: { fid: f.id }, mod: 'formules', xp: 6, explain: f.name + ' : ' + FH(f) });
A.G.funit = (f, k) => {
  const keys = f.keys.filter(x => f.vd[x].c === undefined);
  k = k || pick(keys);
  const u = f.vd[k].u;
  const pool = [...new Set(Object.values(A.V).map(v => v.u))].filter(x => x !== u);
  return mcq('Dans ' + FH(f) + ', quelle est l’unité SI de ' + fx(f.S(k)) + ' (' + f.vd[k].n.toLowerCase() + ') ?', u, shuffle(pool).slice(0, 3), { tag: { fid: f.id }, mod: 'formules', xp: 6, explain: f.S(k) + ' : ' + f.vd[k].n + ', en <b>' + u + '</b>.' });
};
A.G.frecall = (f, withVars) => {
  const vl = withVars ? '<ul class="vlist">' + f.inputs.map(k => '<li>' + fx(f.S(k)) + ' : ' + f.vd[k].n + ' (' + f.vd[k].u + ')</li>').join('') + '</ul>' : '';
  return {
    kind: 'expr', mode: 'rhs', f, t: f.lhs, mod: 'formules', xp: withVars ? 8 : 12, tag: { fid: f.id },
    html: '<b>' + f.name + '</b>' + (withVars ? '<p>Reconstruis la formule à partir de ses variables :</p>' + vl : '') + '<p>Écris le membre de droite : ' + fx(f.S(f.lhs) + ' = …') + '</p>' + (f.note ? '<p class="mute">' + f.note + '</p>' : ''),
    explain: 'La formule : ' + FH(f) + (f.disp ? '<br>Forme à taper : <code>' + f.plain + '</code>' : '')
  };
};
A.G.fcompute = (f, t) => {
  if (!t) t = Math.random() < 0.6 ? f.lhs : pick(f.targets);
  const { vals, truth } = A.F.niceVals(f, t);
  const data = Object.keys(vals).map(k => '<li>' + fx(f.S(k) + ' = ' + fh(vals[k], 4)) + ' ' + f.vd[k].u + ' <span class="mute">(' + f.vd[k].n.toLowerCase() + ')</span></li>').join('');
  const sol = A.F.solution(f, t, vals);
  return {
    kind: 'num', f, t, mod: 'exercices', xp: t === f.lhs ? 10 : 14, tag: { fid: f.id }, tol: 0.02, unit: f.vd[t].u,
    html: '<p>' + f.name + ' : ' + FH(f) + '</p><ul class="vlist">' + data + '</ul><p>Calcule ' + fx(f.S(t)) + ' (' + f.vd[t].n.toLowerCase() + ').</p>',
    a: sol.value, explain: A.F.stepsHtml(sol),
    hints: [t === f.lhs ? 'Remplace chaque symbole par sa valeur, en unités SI.' : 'Commence par isoler ' + f.S(t) + ' dans la formule.', t === f.lhs ? 'Ordre : puissances, puis produits et quotients, puis sommes.' : 'Forme isolée : ' + fx(f.S(t) + ' = ' + E.H(sol.expr, f.S)), 'Calcul : ' + fx(f.S(t) + ' = ' + E.H(sol.expr, f.S, { vals: { ...A.F.consts(f), ...vals } }))]
  };
};
A.G.fisolate = (f, t) => {
  const cand = f.targets.filter(x => x !== f.lhs);
  if (!cand.length) return A.G.frecall(f);
  t = t && cand.includes(t) ? t : pick(cand);
  const sv = A.F.solve(f, t);
  const steps = sv.steps;
  const hints = [
    'Repère ce qui « entoure » ' + f.S(t) + ' : est-il multiplié, divisé, élevé au carré, dans un logarithme… ?',
    ...steps.map(s => E.stepText(s.d, f.S)),
    'Résultat : ' + fx(f.S(t) + ' = ' + E.H(sv.expr, f.S))
  ];
  return {
    kind: 'expr', mode: 'target', f, t, mod: 'manip', xp: 10 + 3 * steps.length, tag: { fid: f.id },
    html: '<p>' + f.name + '</p><div class="fx big">' + f.html + '</div><p>Isole ' + fx(f.S(t)) + ' : écris ' + fx(f.S(t) + ' = …') + '</p>',
    hints, explain: '<ol class="peel">' + steps.map(s => '<li>' + E.stepText(s.d, f.S) + '<br>' + A.F.eqHtml(f, s.R, s.L) + '</li>').join('') + '</ol><p>' + fx(f.S(t) + ' = ' + E.H(sv.expr, f.S)) + '</p>'
  };
};

function mutations(ast) {
  const out = [];
  const nodes = [];
  E.walk(ast, n => nodes.push(n));
  const rebuild = (target, rep) => E.map(ast, n => (n === target ? rep : null));
  for (const n of nodes) {
    if (n.t === '/') { out.push(rebuild(n, { t: '/', a: n.b, b: n.a })); out.push(rebuild(n, { t: '*', a: n.a, b: n.b })); }
    if (n.t === '*') out.push(rebuild(n, { t: '/', a: n.a, b: n.b }));
    if (n.t === '+') out.push(rebuild(n, { t: '-', a: n.a, b: n.b }));
    if (n.t === '-') out.push(rebuild(n, { t: '+', a: n.a, b: n.b }));
    if (n.t === '^' && n.b.t === 'n') { out.push(rebuild(n, n.a)); out.push(rebuild(n, { t: '^', a: n.a, b: { t: 'n', v: n.b.v === 2 ? 3 : 2 } })); }
    if (n.t === 'f' && n.f === 'sqrt') out.push(rebuild(n, n.a));
    if (n.t === 'f' && n.f === 'ln') out.push(rebuild(n, { t: 'f', f: 'log', a: n.a }));
    if (n.t === 'f' && n.f === 'exp') out.push(rebuild(n, { t: 'f', f: 'exp', a: { t: 'neg', a: n.a } }));
    if (n.t === 'neg') out.push(rebuild(n, n.a));
    if (n.t === 'n' && n.v === 2) out.push(rebuild(n, { t: 'n', v: 4 }));
    if (n.t === '/' && n.a.t === 'n' && n.a.v === 1 && n.b.t === 'n' && n.b.v === 2) out.push(rebuild(n, { t: 'n', v: 1 }));
  }
  return out;
}
function lookalikes(ast) {
  const out = [];
  const nodes = [];
  E.walk(ast, n => nodes.push(n));
  const rebuild = (target, rep) => E.map(ast, n => (n === target ? rep : null));
  const two = { t: 'n', v: 2 };
  for (const n of nodes) {
    if (n.t === '*') { out.push(rebuild(n, { t: '/', a: n.b, b: n.a })); out.push(rebuild(n, { t: '+', a: n.a, b: n.b })); out.push(rebuild(n, { t: '*', a: n.a, b: { t: '^', a: n.b, b: two } })); }
    if (n.t === '/') { out.push(rebuild(n, { t: '-', a: n.a, b: n.b })); out.push(rebuild(n, { t: '/', a: n.a, b: { t: '^', a: n.b, b: two } })); }
    if (n.t === 'f' && n.f === 'sqrt') out.push(rebuild(n, { t: 'f', f: 'sqrt', a: { t: '*', a: two, b: n.a } }));
  }
  out.push({ t: '*', a: two, b: ast });
  out.push({ t: '/', a: ast, b: two });
  if (!(ast.t === 'f' && ast.f === 'sqrt')) out.push({ t: 'f', f: 'sqrt', a: ast });
  return out;
}
function distinct(f, t, base, list) {
  const env = A.F.sample(f);
  const known = { ...env };
  delete known[t];
  const seen = [E.ev(base, known)];
  const res = [];
  for (const m of shuffle(list)) {
    let y;
    try { y = E.ev(m, known); } catch (e) { continue; }
    if (!isFinite(y) || seen.some(s => E.relErr(s, y) < 1e-6)) continue;
    seen.push(y);
    res.push(m);
  }
  return res;
}
A.G.frearrange = (f, t) => {
  const cand = f.targets.filter(x => x !== f.lhs);
  if (!cand.length) return A.G.fname(f);
  t = t && cand.includes(t) ? t : pick(cand);
  const sv = A.F.solve(f, t);
  const wrong = distinct(f, t, sv.expr, mutations(sv.expr)).slice(0, 3);
  const opt = a => fx(f.S(t) + ' = ' + E.H(a, f.S));
  if (wrong.length < 3) return A.G.fisolate(f, t);
  return mcq('<p>À partir de ' + FH(f) + ', quelle est la bonne expression de ' + fx(f.S(t)) + ' ?</p>', opt(sv.expr), wrong.map(opt), { tag: { fid: f.id }, mod: 'manip', xp: 8, explain: '<ol class="peel">' + sv.steps.map(s => '<li>' + E.stepText(s.d, f.S) + '</li>').join('') + '</ol>' + opt(sv.expr) });
};
A.G.ferror = f => {
  const good = Math.random() < 0.4;
  let shown = f.rhs, diag = '';
  if (!good) {
    const ms = distinct(f, f.lhs, f.rhs, mutations(f.rhs));
    if (!ms.length) return A.G.fname(f);
    shown = ms[0];
    try {
      const d = E.dim(shown, A.F.denv(f));
      diag = E.deq(d, f.vd[f.lhs].d)
        ? 'Les unités de cette version sont cohérentes (' + E.dimName(d) + ') : l’analyse dimensionnelle ne détecte pas les facteurs numériques ni toutes les erreurs de forme. Il faut connaître la formule.'
        : 'Analyse des unités : le membre de droite donne <b>' + E.dimStr(d) + '</b> alors que ' + f.S(f.lhs) + ' s’exprime en <b>' + f.vd[f.lhs].u + '</b>. La formule est donc impossible.';
    } catch (e) { diag = 'Analyse des unités : ' + e.message + '.'; }
  }
  const html = '<p>' + f.name + ' : cette formule est-elle correcte ?</p><div class="fx big">' + E.H({ t: 'v', n: f.lhs }, f.S) + ' = ' + E.H(shown, f.S) + '</div>';
  return {
    kind: 'mcq', html, opts: ['Correcte', 'Erronée'], a: good ? 0 : 1, tag: { fid: f.id }, mod: 'manip', xp: 7,
    explain: (good ? 'Elle est correcte.' : 'Elle est erronée. ' + diag) + '<br>Forme juste : ' + fx(E.H({ t: 'v', n: f.lhs }, f.S) + ' = ' + E.H(f.rhs, f.S))
  };
};
A.G.fright = f => {
  const L = E.H({ t: 'v', n: f.lhs }, f.S);
  let wrong = distinct(f, f.lhs, f.rhs, mutations(f.rhs));
  if (wrong.length < 3) wrong = distinct(f, f.lhs, f.rhs, [...mutations(f.rhs), ...lookalikes(f.rhs)]);
  wrong = wrong.slice(0, 3);
  if (wrong.length < 3) return A.G.fuse(f);
  const opt = n => fx(L + ' = ' + E.H(n, f.S));
  return mcq('<p>Quelle est la bonne formule ?</p><p><b>' + f.name + '</b></p>', opt(f.rhs), wrong.map(opt), { tag: { fid: f.id }, mod: 'formules', xp: 6, explain: 'La bonne formule : ' + opt(f.rhs) });
};
A.G.fmeaning = (f, k) => {
  const keys = f.keys.filter(x => f.vd[x].c === undefined);
  k = k && keys.includes(k) ? k : pick(keys);
  const plain = h => String(h).replace(/<[^>]+>/g, '').toLowerCase();
  const right = f.vd[k].n;
  const near = keys.filter(x => x !== k).map(x => f.vd[x].n);
  const pool = [...new Set(Object.values(A.V).map(v => v.n).filter(Boolean))];
  const wrong = [];
  for (const n of [...shuffle(near), ...shuffle(pool)]) {
    if (wrong.length === 3) break;
    if (plain(n) !== plain(right) && !wrong.some(w => plain(w) === plain(n))) wrong.push(n);
  }
  return mcq('<p>Dans ' + FH(f) + ', que représente ' + fx(f.S(k)) + ' ?</p>', right, wrong, { tag: { fid: f.id }, mod: 'formules', xp: 5, explain: fx(f.S(k)) + ' : ' + right + ', en ' + f.vd[k].u + '.' });
};
A.G.fquick = f => {
  const t = f.lhs;
  const { vals } = A.F.niceVals(f, t);
  const sol = A.F.solution(f, t, vals);
  const v = sol.value;
  if (!isFinite(v) || v === 0) return A.G.fname(f);
  const u = f.vd[t].u;
  const show = x => fh(x, 3) + (u && u !== 'sans unité' ? ' ' + u : '');
  const seen = new Set([show(v)]);
  const wrong = [];
  for (const c of [...shuffle([v * 10, v / 10, v * 2, v / 2]), v * 100, v / 100]) {
    const s = show(c);
    if (!seen.has(s)) { seen.add(s); wrong.push(s); }
    if (wrong.length === 3) break;
  }
  const data = Object.keys(vals).map(k => fx(f.S(k) + ' = ' + fh(vals[k], 4)) + (f.vd[k].u && f.vd[k].u !== 'sans unité' ? ' ' + f.vd[k].u : '')).join(', ');
  const short = sol.steps.filter(x => /^Remplacer|^Calculer/.test(x.h)).map(x => '<div>' + x.b + '</div>').join('');
  return mcq('<p>' + FH(f) + '</p><p>Avec ' + data + ', combien vaut ' + fx(f.S(t)) + ' ?</p>', show(v), wrong, { tag: { fid: f.id }, mod: 'formules', xp: 6, explain: short });
};
A.G.funitcheck = f => {
  const nodes = [];
  E.walk(f.rhs, n => { if ((n.t === '*' || n.t === '/' || n.t === '^' || n.t === 'f') && E.vars(n).size >= 2) nodes.push(n); });
  const n = nodes.length ? pick(nodes) : f.rhs;
  let d;
  try { d = E.dim(n, A.F.denv(f)); } catch (e) { return A.G.funit(f); }
  const right = E.dimName(d);
  const pool = [...new Set(['N', 'Pa', 'J', 'W', 'kg', 'm/s', 'm/s²', 'kg/s', 'N·s', 's', 'm', 'm²', 'kg/m³', 'sans dimension', 'm³', 'K'])].filter(x => x !== right);
  return mcq('<p>Dans ' + FH(f) + ', quelle est l’unité SI de l’expression suivante ?</p><div class="fx big">' + E.H(n, f.S) + '</div>', right, shuffle(pool).slice(0, 3), {
    tag: { fid: f.id }, mod: 'manip', xp: 8,
    explain: 'Remplace chaque symbole par son unité : ' + [...E.vars(n)].map(k => f.S(k) + ' → ' + f.vd[k].u).join(', ') + '. On obtient <b>' + E.dimStr(d) + '</b>.'
  });
};
A.G.fblank = f => {
  const leaves = [];
  E.walk(f.rhs, n => { if (n.t === 'v' || (n.t === 'n' && n.v !== 1)) leaves.push(n); });
  const hole = pick(leaves);
  const ast = E.map(f.rhs, n => (n === hole ? { t: 'v', n: '__B' } : null));
  const S = k => (k === '__B' ? '<span class="blank">?</span>' : f.S(k));
  const lab = n => (n.t === 'v' ? fx(f.S(n.n)) : fx(fh(n.v)));
  const right = lab(hole);
  const pool = [...new Set([...f.keys.map(k => fx(f.S(k))), fx('2'), fx('½'), fx('4'), fx('g<sub>0</sub>'), fx('π')])].filter(x => x !== right && x !== fx(f.S(f.lhs)));
  return mcq('<p>Complète la formule : <b>' + f.name + '</b></p><div class="fx big">' + E.H({ t: 'v', n: f.lhs }, f.S) + ' = ' + E.H(ast, S) + '</div>', right, shuffle(pool).slice(0, 3), {
    tag: { fid: f.id }, mod: 'formules', xp: 6, explain: 'Formule complète : ' + FH(f)
  });
};
A.G.manip = (type, f) => ({ isoler: A.G.fisolate, reorg: A.G.frearrange, calcul: A.G.fcompute, unites: A.G.funitcheck, erreur: A.G.ferror })[type](f);

A.G.lessonQ = (l, i) => {
  const q = l.quiz[i];
  const tag = { lesson: l.id };
  if (q.o) { const opts = q.o.slice(); return { kind: 'mcq', html: q.q, opts, a: q.a, explain: q.w, tag, mod: l.mod, xp: 6 }; }
  return { kind: 'num', html: q.q, a: q.n, tol: q.tol ?? 0.01, explain: q.w, tag, mod: l.mod, xp: 8 };
};

A.G.problem = p => {
  const P = p.gen(A.rng);
  const last = P.steps[P.steps.length - 1];
  const prior = P.steps.slice(0, -1).map(s => s.q).join(' ; ');
  return {
    kind: 'num', mod: 'problemes', xp: 15 + 5 * p.lvl, tag: { problem: p.id, fid: last.f }, tol: last.tol ?? 0.02, unit: last.u, a: last.a,
    html: '<p class="mute">' + p.t + '</p><p>' + P.ctx + '</p>' + (prior ? '<p class="mute">Étapes intermédiaires conseillées : ' + prior + '</p>' : '') + '<p><b>' + last.q + '</b></p>',
    explain: '<ol class="steps">' + P.steps.map(s => '<li><h5>' + s.q + '</h5><div>' + s.how + '</div></li>').join('') + '</ol>'
  };
};

A.G.pool = (opts = {}) => {
  const lvl = opts.lvl || 4;
  const fs = A.FORMULAS.filter(f => f.lvl <= lvl && (!opts.fids || opts.fids.includes(f.id)));
  const ls = A.LESSONS.filter(l => l.lvl <= Math.min(lvl, 3) && (!opts.lids || opts.lids.includes(l.id)));
  const ps = A.PROBLEMS.filter(p => p.lvl <= lvl && (!opts.pids || opts.pids.includes(p.id)));
  return { fs, ls, ps };
};

A.G.exam = (type, n, opts = {}) => {
  const { fs, ls, ps } = A.G.pool(opts);
  const ml = Math.min(4, Math.max(1, opts.mlvl || 2));
  const qs = [];
  const makers = {
    mixte: () => pick([
      () => A.G.fcompute(pick(fs)), () => A.G.fname(pick(fs)), () => A.G.fuse(pick(fs)), () => A.G.frearrange(pick(fs)),
      () => A.G.ferror(pick(fs)), () => A.G.funit(pick(fs)), () => { const l = pick(ls); return A.G.lessonQ(l, int(0, l.quiz.length - 1)); },
      () => A.G.mental('phys', ml), () => (ps.length ? A.G.problem(pick(ps)) : A.G.fcompute(pick(fs)))
    ])(),
    formules: () => pick([() => A.G.frecall(pick(fs)), () => A.G.frecall(pick(fs)), () => A.G.fblank(pick(fs)), () => A.G.fname(pick(fs))])(),
    calcul: () => A.G.mental(pick(['mul', 'div', 'pow', 'sqrt', 'frac', 'pct', 'sci', 'p10', 'dec', 'phys', 'conv', 'mag']), ml),
    defi: () => pick([() => A.G.mental('mix', ml), () => A.G.fname(pick(fs)), () => A.G.funit(pick(fs)), () => A.G.ferror(pick(fs))])(),
    chapitres: () => (ps.length ? A.G.problem(pick(ps)) : A.G.fcompute(pick(fs)))
  };
  const seen = new Set();
  for (let i = 0, guard = 0; qs.length < n && guard < n * 20; guard++) {
    let q;
    try { q = makers[type](); } catch (e) { continue; }
    const key = q.html;
    if (seen.has(key)) continue;
    seen.add(key);
    qs.push(q);
    i++;
  }
  return qs;
};

A.G.placement = () => [
  { kind: 'num', html: 'Calcule de tête : ' + fx('7 × 8 + 12 ÷ 4'), a: 59, tol: 1e-9, explain: '56 + 3 = 59.', skill: 'math' },
  { kind: 'num', html: fx('<span class="fr"><span>3</span><span>4</span></span> + <span class="fr"><span>1</span><span>8</span></span>') + ' (fraction ou décimal)', a: 0.875, tol: 0.003, explain: '6/8 + 1/8 = 7/8.', skill: 'math' },
  { kind: 'mcq', html: 'Écris 0,00045 en notation scientifique.', opts: ['4,5 × 10⁻⁴', '4,5 × 10⁻³', '45 × 10⁻³', '4,5 × 10⁴'], a: 0, explain: 'On déplace la virgule de 4 rangs.', skill: 'math' },
  { kind: 'mcq', html: 'Si ' + fx('v = d/t') + ', alors t = ?', opts: ['d·v', 'd/v', 'v/d', 'd − v'], a: 1, explain: 'Produit en croix.', skill: 'math' },
  { kind: 'num', html: 'Résous ' + fx('2x − 6 = 10'), a: 8, tol: 1e-9, explain: '2x = 16.', skill: 'math' },
  { kind: 'mcq', html: 'ln(e²) vaut :', opts: ['e', '2', '2e', '7,39'], a: 1, explain: 'ln et exp sont réciproques.', skill: 'math2' },
  { kind: 'num', html: 'Convertis 54 km/h en m/s.', a: 15, tol: 0.01, explain: '54 / 3,6 = 15.', skill: 'phys' },
  { kind: 'mcq', html: 'Une force nette de 100 N agit sur 20 kg. L’accélération vaut :', opts: ['2 000 m/s²', '5 m/s²', '0,2 m/s²', '120 m/s²'], a: 1, explain: 'a = F/m.', skill: 'phys' },
  { kind: 'mcq', html: 'Si on double la vitesse d’un objet, son énergie cinétique :', opts: ['double', 'est multipliée par 4', 'ne change pas', 'est divisée par 2'], a: 1, explain: 'E_c ∝ v².', skill: 'phys' },
  { kind: 'mcq', html: 'Une fusée avance dans le vide car :', opts: ['elle pousse sur l’air', 'elle éjecte des gaz vers l’arrière (action-réaction)', 'la gravité la tire', 'elle est attirée par la Lune'], a: 1, explain: 'Troisième loi de Newton.', skill: 'phys2' },
  { kind: 'mcq', html: 'L’impulsion spécifique mesure :', opts: ['la masse d’un moteur', 'l’efficacité d’un moteur', 'la vitesse maximale', 'la taille du réservoir'], a: 1, explain: 'Secondes de poussée par poids d’ergols.', skill: 'phys2' },
  { kind: 'num', html: 'Dérivée de ' + fx('3t²') + ' en t = 2 ?', a: 12, tol: 1e-9, explain: '(3t²)′ = 6t = 12.', skill: 'math2' }
];
}
