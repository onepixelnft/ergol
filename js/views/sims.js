{
const A = window.A;
const { esc, $, $$, fx, plot, cssColor, icon } = A.ui;
const E = A.E;
const G0 = 9.80665, MU = 3.986e14, RE = 6.371e6;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const SIMS = [
  { id: 'fusee', n: 'Fusée en montée verticale', d: 'Poussée, poids, traînée et masse qui diminue : de l’allumage à l’apogée.', f: ['rocketacc', 'twr', 'isp', 'drag'] },
  { id: 'trainee', n: 'Traînée et vitesse', d: 'Pourquoi la traînée explose avec la vitesse et s’effondre avec l’altitude.', f: ['drag', 'dynpress', 'mach'] },
  { id: 'mach', n: 'Nombre de Mach et cône de choc', d: 'Des ondes sonores qui s’empilent jusqu’au mur du son.', f: ['mach', 'sound'] },
  { id: 'orbite', n: 'Trajectoire orbitale', d: 'Lance un satellite horizontalement : chute, orbite ou libération ?', f: ['vcirc', 'vesc', 'visviva', 'period'] },
  { id: 'energie', n: 'Conservation de l’énergie', d: 'Énergies cinétique et potentielle d’un objet lancé, avec ou sans frottement.', f: ['kinetic', 'potential'] },
  { id: 'fluide', n: 'Écoulement dans une conduite', d: 'Continuité et Bernoulli dans un rétrécissement.', f: ['continuity', 'bernoulli', 'massflow'] },
  { id: 'tsiolkovsky', n: 'Équation de Tsiolkovski', d: 'Le Δv en fonction du rapport de masse et de la vitesse d’éjection.', f: ['tsiolkovsky', 'massratio', 'veisp'] },
  { id: 'ergols', n: 'Comparateur d’ergols', d: 'Température, masse molaire, densité : compare les couples d’ergols et trouve le meilleur pour chaque étage.', f: ['veideal', 'velratio', 'densimp', 'bulkrho'] }
];

A.SIMS = SIMS;
A.route('simulations', () => A.go('#simuler'));

function shell(el, id, ctrls, o = {}) {
  const S = SIMS.find(s => s.id === id);
  const st = (A.simState = A.simState || {})[id] || (A.simState[id] = Object.fromEntries(ctrls.map(c => [c[0], c[6]])));
  if (!A.st.done.sims[id]) { A.st.done.sims[id] = 1; A.award(10, 'simulations', null); }
  el.innerHTML = '<div class="head"><div><p class="mute" style="margin:0"><a href="#simuler">Simuler</a></p><h1>' + S.n + '</h1><p>' + S.d + '</p></div></div>' +
    '<div class="sim"><div><canvas id="cv" style="height:' + (o.h || 340) + 'px"></canvas>' + (o.bar || '') + '<div class="readout" id="ro"></div>' + (o.charts ? '<div class="charts">' + o.charts.map(c => '<div><h5>' + c[1] + '</h5><canvas id="' + c[0] + '"></canvas></div>').join('') + '</div>' : '') + '</div>' +
    '<div><div class="panel ctrl">' + (o.presets ? '<div class="seg" id="pre">' + o.presets.map((p, i) => '<button type="button" data-i="' + i + '">' + p.n + '</button>').join('') + '</div>' : '') +
    ctrls.map(([k, l, lo, hi, step, u]) => '<div class="rng"><div><label for="s-' + k + '">' + l + '</label><output id="o-' + k + '"></output></div><input type="range" id="s-' + k + '" min="' + lo + '" max="' + hi + '" step="' + step + '" value="' + st[k] + '" data-u="' + u + '"></div>').join('') + (o.extra || '') + '</div>' +
    '<div class="panel"><h4 style="margin-top:0">Formules utilisées</h4><div id="fo">' + S.f.map(fid => '<p><a href="#formule-' + fid + '">' + fx(A.FX[fid].html) + '</a></p>').join('') + (o.fx || '') + '</div><h4>Ce qu’on observe</h4><div id="xp"></div></div></div></div>';
  const read = () => {
    for (const [k, , , , , u, , fmt] of ctrls) {
      st[k] = +$('#s-' + k, el).value;
      $('#o-' + k, el).textContent = (fmt ? fmt(st[k]) : E.fmt(st[k], 4)) + (u ? ' ' + u : '');
    }
  };
  read();
  if (o.presets) $('#pre', el).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const p = o.presets[+b.dataset.i];
    for (const k in p.v) { st[k] = p.v[k]; const inp = $('#s-' + k, el); if (inp) inp.value = p.v[k]; }
    read();
    o.onPreset && o.onPreset();
    el.dispatchEvent(new Event('simchange'));
  });
  $$('.ctrl input', el).forEach(i => i.addEventListener('input', () => { read(); el.dispatchEvent(new Event('simchange')); }));
  return st;
}

function canvasCtx(cv) {
  const dpr = window.devicePixelRatio || 1;
  const W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr;
  cv.height = H * dpr;
  const c = cv.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { c, W, H };
}
const ro = (el, items) => { $('#ro', el).innerHTML = items.map(([a, b]) => '<div><b>' + b + '</b><span>' + a + '</span></div>').join(''); };
function loop(fn) {
  let id = 0, on = true;
  const f = t => { if (!on) return; fn(t); id = requestAnimationFrame(f); };
  id = requestAnimationFrame(f);
  A.onLeave(() => { on = false; cancelAnimationFrame(id); });
  return () => { on = false; cancelAnimationFrame(id); };
}

function rocketSim(p) {
  const m0 = p.m0 * 1000, mf = m0 * (1 - p.fr), F = p.F * 1000, ve = p.isp * G0, mdot = F / ve;
  const A_ = Math.PI * p.d * p.d / 4;
  const out = [];
  let t = 0, h = 0, v = 0, m = m0, maxQ = 0, tQ = 0, hQ = 0, amax = 0, vmax = 0, tb = (m0 - mf) / mdot, apo = 0;
  const dt = 0.1;
  const lift = F > m0 * G0;
  for (let k = 0; k < 40000; k++) {
    const burning = m > mf;
    const rho = p.atm ? 1.225 * Math.exp(-h / 8500) : 0;
    const D = 0.5 * rho * v * Math.abs(v) * p.cd * A_;
    const g = G0 * (RE / (RE + h)) ** 2;
    const Fn = burning ? F : 0;
    let a = (Fn - D) / m - g;
    if (h <= 0 && a < 0 && v <= 0) a = 0;
    const q = 0.5 * rho * v * v;
    if (q > maxQ) { maxQ = q; tQ = t; hQ = h; }
    if (k % 10 === 0) out.push({ t, h, v, a, m, D, q, burning });
    amax = Math.max(amax, a + g);
    vmax = Math.max(vmax, v);
    v += a * dt;
    h += v * dt;
    if (h < 0) { h = 0; if (v < 0) v = 0; }
    if (burning) m = Math.max(mf, m - mdot * dt);
    t += dt;
    apo = Math.max(apo, h);
    if (!burning && v < 0) { out.push({ t, h, v, a, m, D, q, burning }); break; }
    if (!lift && t > 5) break;
  }
  return { out, tb, maxQ, tQ, hQ, amax, vmax, apo, twr: F / (m0 * G0), lift, mdot, ve };
}

A.route('sim', (el, id) => {
  const fn = SIMV[id];
  if (!fn) { A.go('#simuler'); return; }
  fn(el);
});

const SIMV = {
  fusee(el) {
    const st = shell(el, 'fusee', [
      ['m0', 'Masse au décollage', 1, 600, 1, 't', 50], ['fr', 'Fraction d’ergols', 0.5, 0.95, 0.01, '', 0.85, v => Math.round(v * 100) + ' %'],
      ['F', 'Poussée', 50, 12000, 10, 'kN', 900], ['isp', 'Isp', 200, 460, 1, 's', 300],
      ['d', 'Diamètre', 0.5, 10, 0.1, 'm', 3], ['cd', 'Coefficient de traînée Cd', 0.1, 1.2, 0.01, '', 0.5]
    ], {
      h: 360, charts: [['c1', 'Altitude (km) en fonction du temps (s)'], ['c2', 'Vitesse (m/s)'], ['c3', 'Accélération (m/s²)'], ['c4', 'Masse (t)']],
      bar: '<div class="row" style="margin-top:10px"><button class="btn sm" id="play" type="button">' + icon('play') + 'Lancer</button><button class="btn ghost sm" id="rst" type="button">' + icon('reset') + 'Revenir au départ</button><label style="display:flex;gap:8px;align-items:center;margin:0"><input type="checkbox" id="atm" checked style="min-height:auto"> Atmosphère</label></div>',
      presets: [{ n: 'Fusée-sonde', v: { m0: 1, fr: 0.7, F: 50, isp: 240, d: 0.5, cd: 0.4 } }, { n: 'Premier étage', v: { m0: 50, fr: 0.85, F: 900, isp: 300, d: 3, cd: 0.5 } }, { n: 'Trop lourde', v: { m0: 120, fr: 0.85, F: 900, isp: 300, d: 3, cd: 0.5 } }, { n: 'Hydrogène', v: { m0: 50, fr: 0.88, F: 900, isp: 440, d: 4, cd: 0.5 } }]
    });
    const cv = $('#cv', el);
    st.atm = st.atm ?? true;
    $('#atm', el).checked = st.atm;
    let R, T = 0, playing = false, stop = null;
    const at = t => R.out.reduce((b, s) => (s.t <= t ? s : b), R.out[0]);
    const scene = () => {
      const { c, W, H } = canvasCtx(cv);
      const s = at(T);
      const top = Math.max(1000, R.apo * 1.1);
      const alt = s.h;
      const sky = c.createLinearGradient(0, 0, 0, H);
      const k = Math.min(1, alt / 60000);
      sky.addColorStop(0, k > 0.5 ? '#02040f' : '#0a1a4a');
      sky.addColorStop(1, k > 0.5 ? '#0a1236' : '#2b7fd0');
      c.fillStyle = sky;
      c.fillRect(0, 0, W, H);
      const y = H - 40 - (H - 80) * Math.sqrt(alt / top);
      c.fillStyle = '#0f3a7a';
      c.fillRect(0, H - 28, W, 28);
      c.strokeStyle = '#ffffff22';
      c.fillStyle = cssColor('--mute');
      c.font = '12px "IBM Plex Sans", sans-serif';
      for (const f of [0.1, 0.25, 0.5, 1]) { const yy = H - 40 - (H - 80) * Math.sqrt(f); c.beginPath(); c.moveTo(50, yy); c.lineTo(W, yy); c.stroke(); c.fillText(E.fmt(top * f / 1000, 2) + ' km', 6, yy + 4); }
      const narrow = W < 520;
      const x = narrow ? W * 0.4 : W * 0.55, tx = narrow ? W - 126 : W - 170;
      if (s.burning && R.lift) {
        const fl = c.createLinearGradient(0, y + 30, 0, y + 80);
        fl.addColorStop(0, '#fff3d6'); fl.addColorStop(0.4, '#ff9160'); fl.addColorStop(1, '#ff916000');
        c.fillStyle = fl;
        c.beginPath(); c.moveTo(x - 8, y + 30); c.quadraticCurveTo(x, y + 95, x + 8, y + 30); c.fill();
      }
      c.fillStyle = '#e9eeff';
      c.beginPath(); c.moveTo(x, y - 34); c.quadraticCurveTo(x + 11, y - 18, x + 10, y + 30); c.lineTo(x - 10, y + 30); c.quadraticCurveTo(x - 11, y - 18, x, y - 34); c.fill();
      c.fillStyle = '#9d80ff';
      c.beginPath(); c.moveTo(x - 10, y + 16); c.lineTo(x - 20, y + 32); c.lineTo(x - 10, y + 30); c.fill();
      c.beginPath(); c.moveTo(x + 10, y + 16); c.lineTo(x + 20, y + 32); c.lineTo(x + 10, y + 30); c.fill();
      c.fillStyle = '#e9eeff';
      c.font = (narrow ? '600 13px' : '600 15px') + ' "Chakra Petch", sans-serif';
      c.fillText('t = ' + E.fmt(s.t, 3) + ' s', tx, 26);
      c.font = (narrow ? '12px' : '13px') + ' "IBM Plex Sans", sans-serif';
      c.fillText('h = ' + E.fmt(s.h / 1000, 3) + ' km', tx, 46);
      c.fillText('v = ' + E.fmt(s.v, 3) + ' m/s', tx, 64);
      c.fillText('a = ' + E.fmt(s.a, 3) + ' m/s²', tx, 82);
      c.fillText('m = ' + E.fmt(s.m / 1000, 3) + ' t', tx, 100);
      c.fillText(s.burning ? 'moteur allumé' : 'moteur éteint', tx, 118);
      const ch = (id, key, mul = 1, col) => plot($('#' + id, el), { series: [{ pts: R.out.map(o => [o.t, o[key] * mul]), color: col }], dot: { x: s.t, y: s[key] * mul }, marks: R.lift ? [{ x: R.tb, label: 'extinction' }] : [] });
      ch('c1', 'h', 0.001, '--cy'); ch('c2', 'v', 1, '--vi'); ch('c3', 'a', 1, '--hot'); ch('c4', 'm', 0.001, '--cy');
    };
    const calc = () => {
      st.atm = $('#atm', el).checked;
      R = rocketSim(st);
      T = Math.min(T, R.out[R.out.length - 1].t);
      ro(el, [['Ψ au décollage', E.fmt(R.twr, 3)], ['Débit ṁ = F/(Isp·g₀)', E.fmt(R.mdot, 3) + ' kg/s'], ['Durée de combustion', R.lift ? E.fmt(R.tb, 3) + ' s' : '—'], ['Vitesse max', E.fmt(R.vmax, 3) + ' m/s'], ['Max-Q', st.atm && R.lift ? E.fmt(R.maxQ / 1000, 3) + ' kPa à ' + E.fmt(R.hQ / 1000, 2) + ' km' : '—'], ['Apogée', E.fmt(R.apo / 1000, 4) + ' km'], ['Accélération max', E.fmt(R.amax / G0, 3) + ' g']]);
      const a0 = st.F * 1000 / (st.m0 * 1000) - G0, af = st.F * 1000 / (st.m0 * 1000 * (1 - st.fr)) - G0;
      $('#xp', el).innerHTML = R.lift
        ? '<p>Au décollage, Ψ = ' + E.fmt(R.twr, 3) + ' &gt; 1 : la poussée dépasse le poids, la fusée monte avec a = F/m − g ≈ ' + E.fmt(a0, 3) + ' m/s².</p><p>Les ergols partent à ' + E.fmt(R.mdot, 3) + ' kg/s : la masse fond, et juste avant l’extinction l’accélération atteindrait ' + E.fmt(af, 3) + ' m/s² sans traînée. ' + (st.atm ? 'La pression dynamique culmine (Max-Q) à ' + E.fmt(R.hQ / 1000, 2) + ' km : plus haut, l’air est trop rare ; plus bas, la fusée est trop lente.' : 'Sans atmosphère, aucune traînée ne freine la fusée.') + '</p><p>Après l’extinction, seule la gravité (et la traînée) agit : la fusée continue sur son élan jusqu’à l’apogée, à ' + E.fmt(R.apo / 1000, 4) + ' km.</p>'
        : '<p>Ψ = ' + E.fmt(R.twr, 3) + ' &lt; 1 : la poussée (' + E.fmt(st.F, 4) + ' kN) est inférieure au poids (' + E.fmt(st.m0 * G0, 4) + ' kN). La fusée reste sur le pas de tir. Augmente la poussée ou réduis la masse.</p>';
      scene();
    };
    el.addEventListener('simchange', () => { T = 0; calc(); });
    $('#atm', el).addEventListener('change', () => { T = 0; calc(); });
    $('#rst', el).addEventListener('click', () => { T = 0; playing = false; if (stop) stop(); scene(); });
    $('#play', el).addEventListener('click', () => {
      if (playing) return;
      playing = true;
      const end = R.out[R.out.length - 1].t;
      if (T >= end) T = 0;
      const speed = Math.max(1, end / 12);
      let last = performance.now();
      stop = loop(now => {
        T = Math.min(end, T + (now - last) / 1000 * speed);
        last = now;
        scene();
        if (T >= end) { playing = false; stop(); }
      });
    });
    calc();
    T = R.out[R.out.length - 1].t;
    scene();
    const obs = new ResizeObserver(() => scene());
    obs.observe(cv);
    A.onLeave(() => obs.disconnect());
  },

  trainee(el) {
    const st = shell(el, 'trainee', [
      ['rho', 'Masse volumique de l’air ρ', 0.01, 1.3, 0.01, 'kg/m³', 1.225], ['v', 'Vitesse v', 0, 1000, 5, 'm/s', 300],
      ['cd', 'Coefficient de traînée Cd', 0.1, 1.5, 0.01, '', 0.5], ['A', 'Surface frontale A', 0.1, 20, 0.1, 'm²', 7]
    ], { h: 320, presets: [{ n: 'Sol', v: { rho: 1.225 } }, { n: '10 km', v: { rho: 0.41 } }, { n: '20 km', v: { rho: 0.089 } }, { n: '30 km', v: { rho: 0.018 } }] });
    const cv = $('#cv', el);
    const draw = () => {
      const D = v => 0.5 * st.rho * v * v * st.cd * st.A;
      const pts = [], half = [];
      for (let i = 0; i <= 100; i++) { const v = i * 10; pts.push([v, D(v) / 1000]); half.push([v, D(v) / 2000]); }
      plot(cv, { series: [{ pts: half, color: '--mute', w: 1 }, { pts, color: '--cy' }], dot: { x: st.v, y: D(st.v) / 1000 }, xl: 'v (m/s)', yl: 'D (kN)', marks: [{ x: 340, label: 'Mach 1 au sol', color: '--vi' }] });
      const d = D(st.v), q = 0.5 * st.rho * st.v * st.v;
      ro(el, [['Traînée D', E.fmt(d, 4) + ' N'], ['Pression dynamique q', E.fmt(q, 4) + ' Pa'], ['Mach (c = 340 m/s)', E.fmt(st.v / 340, 3)], ['Si v double', E.fmt(4 * d, 4) + ' N']]);
      $('#xp', el).innerHTML = '<p>À ' + E.fmt(st.v, 4) + ' m/s, D = ½ × ' + E.fmt(st.rho, 3) + ' × ' + E.fmt(st.v, 4) + '² × ' + E.fmt(st.cd, 3) + ' × ' + E.fmt(st.A, 3) + ' ≈ ' + E.fmt(d, 4) + ' N.</p><p>La courbe est une parabole : doubler la vitesse multiplie la traînée par 4. La courbe grise montre la traînée avec un air deux fois moins dense : en montant, la fusée accélère mais l’air se raréfie, d’où un maximum de contraintes (Max-Q) vers 10 à 15 km.</p>';
    };
    el.addEventListener('simchange', draw);
    draw();
    const obs = new ResizeObserver(draw);
    obs.observe(cv);
    A.onLeave(() => obs.disconnect());
  },

  mach(el) {
    const st = shell(el, 'mach', [
      ['v', 'Vitesse de l’objet', 50, 1500, 10, 'm/s', 510], ['T', 'Température de l’air', 200, 320, 1, 'K', 288], ['g', 'γ', 1.1, 1.67, 0.01, '', 1.4]
    ], { h: 340, presets: [{ n: 'Subsonique', v: { v: 200 } }, { n: 'Mach 1', v: { v: 340, T: 288 } }, { n: 'Mach 2', v: { v: 680, T: 288 } }, { n: 'Mach 4', v: { v: 1200, T: 220 } }] });
    const cv = $('#cv', el);
    let t0 = performance.now();
    const frame = now => {
      const c0 = Math.sqrt(st.g * 287 * st.T), M = st.v / c0;
      const { c, W, H } = canvasCtx(cv);
      c.fillStyle = '#050920';
      c.fillRect(0, 0, W, H);
      const scale = W / 2600;
      const period = 0.25;
      const tt = reduced() ? 2.2 : ((now - t0) / 1000) % 2.6;
      const x = W * 0.12 + st.v * tt * scale * 0.9;
      const xs = Math.min(x, W * 0.95);
      c.strokeStyle = '#46d9ec';
      c.lineWidth = 1.2;
      for (let te = 0; te <= tt; te += period) {
        const ex = W * 0.12 + st.v * te * scale * 0.9;
        const r = c0 * (tt - te) * scale * 0.9;
        c.globalAlpha = Math.max(0.1, 1 - (tt - te) / 2.6);
        c.beginPath(); c.arc(ex, H / 2, r, 0, 7); c.stroke();
      }
      c.globalAlpha = 1;
      if (M > 1) {
        const mu = Math.asin(1 / M), L = W;
        c.strokeStyle = '#ff9160';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(xs - L * Math.cos(mu), H / 2 - L * Math.sin(mu)); c.lineTo(xs, H / 2); c.lineTo(xs - L * Math.cos(mu), H / 2 + L * Math.sin(mu)); c.stroke();
      }
      c.fillStyle = '#e9eeff';
      c.beginPath(); c.moveTo(xs + 14, H / 2); c.lineTo(xs - 10, H / 2 - 6); c.lineTo(xs - 10, H / 2 + 6); c.fill();
      c.font = '600 15px "Chakra Petch", sans-serif';
      c.fillText('M = ' + E.fmt(M, 3), 14, 24);
    };
    const upd = () => {
      const c0 = Math.sqrt(st.g * 287 * st.T), M = st.v / c0;
      ro(el, [['Vitesse du son c', E.fmt(c0, 4) + ' m/s'], ['Nombre de Mach', E.fmt(M, 3)], ['Régime', M < 0.8 ? 'subsonique' : M < 1.2 ? 'transsonique' : M < 5 ? 'supersonique' : 'hypersonique'], ['Demi-angle du cône μ', M > 1 ? E.fmt(Math.asin(1 / M) * 180 / Math.PI, 3) + '°' : '—']]);
      $('#xp', el).innerHTML = '<p>Chaque cercle est une onde sonore émise par l’objet ; elle s’étend à c = √(γ·R·T) = ' + E.fmt(c0, 4) + ' m/s (air, R = 287 J/(kg·K)).</p><p>' + (M < 1 ? 'L’objet est plus lent que ses ondes : elles le précèdent et « préviennent » l’air de son arrivée.' : 'L’objet dépasse ses ondes : elles s’accumulent sur un cône de demi-angle μ = arcsin(1/M). Ce front est une onde de choc, à travers laquelle pression et température montent brutalement.') + '</p><p>Baisse la température : la vitesse du son diminue, et le même avion vole à un Mach plus élevé.</p>';
      if (reduced()) frame(0);
    };
    el.addEventListener('simchange', upd);
    upd();
    if (!reduced()) loop(frame); else frame(0);
  },

  orbite(el) {
    const st = shell(el, 'orbite', [
      ['h', 'Altitude de départ', 100, 3000, 10, 'km', 400], ['v', 'Vitesse horizontale', 3000, 12000, 10, 'm/s', 7670], ['ang', 'Angle de la trajectoire', -10, 30, 1, '°', 0]
    ], { h: 420, presets: [{ n: 'Station spatiale', v: { h: 400, v: 7670, ang: 0 } }, { n: 'Sous-orbital', v: { h: 200, v: 6000, ang: 0 } }, { n: 'Elliptique', v: { h: 300, v: 9000, ang: 0 } }, { n: 'Libération', v: { h: 400, v: 11000, ang: 0 } }] });
    const cv = $('#cv', el);
    let path = [], info = {}, k = 0;
    const sim = () => {
      const r0 = RE + st.h * 1000, a = st.ang * Math.PI / 180;
      let x = 0, y = r0, vx = st.v * Math.cos(a), vy = st.v * Math.sin(a);
      const eps = st.v ** 2 / 2 - MU / r0;
      const hmom = r0 * st.v * Math.cos(a);
      const e = Math.sqrt(Math.max(0, 1 + 2 * eps * hmom * hmom / MU / MU));
      const sma = eps < 0 ? -MU / (2 * eps) : Infinity;
      const T = eps < 0 ? 2 * Math.PI * Math.sqrt(sma ** 3 / MU) : Infinity;
      path = [[x, y]];
      let fate = 'orbite', dt = 5, tt = 0, ang = 0, lastAng = Math.atan2(y, x);
      const maxT = eps < 0 ? Math.min(T * 1.02, 4e5) : 2e5;
      while (tt < maxT && path.length < 6000) {
        const acc = (px, py) => { const r = Math.hypot(px, py); return [-MU * px / r ** 3, -MU * py / r ** 3]; };
        const [ax, ay] = acc(x, y);
        vx += ax * dt / 2; vy += ay * dt / 2;
        x += vx * dt; y += vy * dt;
        const [bx, by] = acc(x, y);
        vx += bx * dt / 2; vy += by * dt / 2;
        tt += dt;
        const r = Math.hypot(x, y);
        const an = Math.atan2(y, x);
        let da = an - lastAng;
        if (da > Math.PI) da -= 2 * Math.PI;
        if (da < -Math.PI) da += 2 * Math.PI;
        ang += da; lastAng = an;
        if (path.length < 6000 && tt % 20 < dt) path.push([x, y]);
        if (r < RE) { fate = 'chute'; path.push([x, y]); break; }
        if (r > 30 * RE) { fate = 'libération'; break; }
        if (Math.abs(ang) > 2 * Math.PI) break;
      }
      const rp = eps < 0 ? sma * (1 - e) : hmom * hmom / MU / (1 + e);
      const ra = eps < 0 ? sma * (1 + e) : Infinity;
      if (eps < 0 && rp < RE) fate = 'chute';
      if (eps >= 0) fate = 'libération';
      info = { eps, sma, T, rp, ra, fate, vc: Math.sqrt(MU / r0), vl: Math.sqrt(2 * MU / r0) };
    };
    const draw = () => {
      const { c, W, H } = canvasCtx(cv);
      c.fillStyle = '#050920';
      c.fillRect(0, 0, W, H);
      const ext = Math.max(2.2 * RE, ...path.map(p => Math.max(Math.abs(p[0]), Math.abs(p[1])))) * 1.08;
      const s = Math.min(W, H) / 2 / Math.min(ext, 12 * RE);
      const cx = W / 2, cy = H / 2;
      const atm = c.createRadialGradient(cx, cy, RE * s * 0.96, cx, cy, RE * s * 1.08);
      atm.addColorStop(0, '#46d9ec55'); atm.addColorStop(1, '#46d9ec00');
      c.fillStyle = atm; c.beginPath(); c.arc(cx, cy, RE * s * 1.08, 0, 7); c.fill();
      const eg = c.createRadialGradient(cx - RE * s * 0.4, cy - RE * s * 0.4, RE * s * 0.1, cx, cy, RE * s);
      eg.addColorStop(0, '#3f9ae0'); eg.addColorStop(1, '#0b2d66');
      c.fillStyle = eg; c.beginPath(); c.arc(cx, cy, RE * s, 0, 7); c.fill();
      c.setLineDash([4, 6]); c.strokeStyle = '#9d80ff88'; c.lineWidth = 1;
      c.beginPath(); c.arc(cx, cy, (RE + st.h * 1000) * s, 0, 7); c.stroke(); c.setLineDash([]);
      c.strokeStyle = info.fate === 'chute' ? '#ff9160' : '#46d9ec'; c.lineWidth = 2;
      c.beginPath(); path.forEach((p, i) => (i ? c.lineTo(cx + p[0] * s, cy - p[1] * s) : c.moveTo(cx + p[0] * s, cy - p[1] * s))); c.stroke();
      const p = path[Math.floor(k) % path.length] || path[0];
      c.fillStyle = '#fff'; c.beginPath(); c.arc(cx + p[0] * s, cy - p[1] * s, 4, 0, 7); c.fill();
      c.fillStyle = cssColor('--mute'); c.font = '12px "IBM Plex Sans", sans-serif';
      c.fillText('cercle pointillé : orbite circulaire à cette altitude', 12, H - 12);
    };
    const upd = () => {
      sim();
      k = 0;
      const I = info;
      ro(el, [['Vitesse circulaire', E.fmt(I.vc, 4) + ' m/s'], ['Vitesse de libération', E.fmt(I.vl, 4) + ' m/s'], ['Énergie spécifique', E.fmt(I.eps / 1e6, 3) + ' MJ/kg'], ['Périgée (altitude)', I.rp > 0 ? E.fmt((I.rp - RE) / 1000, 4) + ' km' : '—'], ['Apogée (altitude)', isFinite(I.ra) ? E.fmt((I.ra - RE) / 1000, 4) + ' km' : '∞'], ['Période', isFinite(I.T) ? E.fmt(I.T / 60, 4) + ' min' : '—']]);
      const msg = { chute: 'La vitesse est insuffisante : la trajectoire recoupe la Terre. C’est un vol sous-orbital.', orbite: 'La trajectoire se referme : c’est une orbite. ' + (Math.abs(st.v - I.vc) < 60 && st.ang === 0 ? 'La vitesse est proche de la vitesse circulaire : l’orbite est presque un cercle.' : 'L’orbite est elliptique : plus rapide au périgée, plus lente à l’apogée.'), 'libération': 'L’énergie est positive (v ≥ √(2μ/r)) : le satellite s’échappe définitivement.' }[I.fate];
      $('#xp', el).innerHTML = '<p>' + msg + '</p><p>Vis-viva : v² = μ(2/r − 1/a). En lançant à ' + E.fmt(st.v, 4) + ' m/s depuis ' + E.fmt(st.h, 4) + ' km, le demi-grand axe vaut ' + (isFinite(I.sma) ? E.fmt(I.sma / 1000, 4) + ' km' : 'l’infini') + '.</p><p>Ajoute 10 % de vitesse au-delà de la vitesse circulaire et observe comment l’apogée s’envole, alors que le périgée reste au point de départ.</p>';
      if (reduced()) draw();
    };
    el.addEventListener('simchange', upd);
    upd();
    if (!reduced()) loop(() => { k += Math.max(1, path.length / 360); draw(); }); else draw();
  },

  energie(el) {
    const st = shell(el, 'energie', [
      ['m', 'Masse', 0.1, 10, 0.1, 'kg', 1], ['h0', 'Hauteur de départ', 0, 100, 1, 'm', 20], ['v0', 'Vitesse initiale vers le haut', 0, 40, 1, 'm/s', 15], ['k', 'Frottement de l’air (F = k·v²)', 0, 0.05, 0.001, 'kg/m', 0]
    ], { h: 300, charts: [['c1', 'Énergies (J) en fonction du temps (s)']] });
    const cv = $('#cv', el);
    let S = [], idx = 0;
    const sim = () => {
      S = [];
      let h = st.h0, v = st.v0, t = 0, heat = 0;
      const dt = 0.01, g = 9.81;
      for (let i = 0; i < 20000; i++) {
        const fr = st.k * v * Math.abs(v);
        const a = -g - fr / st.m;
        if (i % 4 === 0) S.push({ t, h, v, Ec: 0.5 * st.m * v * v, Ep: st.m * g * h, heat });
        heat += Math.abs(fr * v) * dt;
        v += a * dt;
        h += v * dt;
        t += dt;
        if (h <= 0 && t > 0.02) { h = 0; S.push({ t, h, v, Ec: 0.5 * st.m * v * v, Ep: 0, heat }); break; }
      }
    };
    const draw = () => {
      const { c, W, H } = canvasCtx(cv);
      c.fillStyle = '#050920'; c.fillRect(0, 0, W, H);
      const s = S[Math.min(idx, S.length - 1)];
      const hmax = Math.max(...S.map(x => x.h), 1);
      const y = H - 30 - (H - 60) * s.h / hmax;
      c.fillStyle = '#0f3a7a'; c.fillRect(0, H - 24, W * 0.45, 24);
      c.fillStyle = '#46d9ec'; c.beginPath(); c.arc(W * 0.22, y, 10, 0, 7); c.fill();
      const E0 = S[0].Ec + S[0].Ep;
      const bars = [['Ec', s.Ec, '#9d80ff'], ['Ep', s.Ep, '#46d9ec'], ['Em', s.Ec + s.Ep, '#e9eeff'], ['Chaleur', s.heat, '#ff9160']];
      const bw = (W * 0.5) / bars.length;
      bars.forEach(([l, v, col], i) => {
        const bh = (H - 70) * v / Math.max(E0, 1e-9);
        const bx = W * 0.48 + i * bw + 10;
        c.fillStyle = col; c.fillRect(bx, H - 30 - bh, bw - 20, bh);
        c.fillStyle = cssColor('--ink'); c.font = '13px "IBM Plex Sans", sans-serif'; c.textAlign = 'center';
        c.fillText(l, bx + (bw - 20) / 2, H - 12);
        c.fillText(E.fmt(v, 3) + ' J', bx + (bw - 20) / 2, H - 36 - bh);
      });
      c.textAlign = 'left';
      plot($('#c1', el), { series: [{ pts: S.map(x => [x.t, x.Ec]), color: '--vi' }, { pts: S.map(x => [x.t, x.Ep]), color: '--cy' }, { pts: S.map(x => [x.t, x.Ec + x.Ep]), color: '--ink', w: 1 }], dot: { x: s.t, y: s.Ec + s.Ep, color: '--hot' } });
    };
    const upd = () => {
      sim();
      idx = 0;
      const last = S[S.length - 1], first = S[0];
      const top = S.reduce((b, x) => (x.h > b.h ? x : b), S[0]);
      ro(el, [['Énergie mécanique initiale', E.fmt(first.Ec + first.Ep, 4) + ' J'], ['Hauteur maximale', E.fmt(top.h, 4) + ' m'], ['Vitesse à l’impact', E.fmt(Math.abs(last.v), 4) + ' m/s'], ['Énergie dissipée', E.fmt(last.heat, 4) + ' J']]);
      $('#xp', el).innerHTML = st.k === 0
        ? '<p>Sans frottement, E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub> reste constante (la ligne blanche est plate). L’objet échange son énergie cinétique contre de l’énergie potentielle en montant, puis l’inverse en descendant.</p><p>Hauteur maximale théorique : h₀ + v₀²/(2g) = ' + E.fmt(st.h0 + st.v0 ** 2 / 19.62, 4) + ' m, indépendante de la masse.</p>'
        : '<p>Avec frottement, une partie de l’énergie mécanique devient de la chaleur (barre orange) : la ligne blanche descend. L’énergie totale (mécanique + chaleur) reste conservée.</p><p>Un objet léger est plus freiné qu’un objet lourd de même forme : change la masse pour le voir.</p>';
      if (reduced()) { idx = S.length - 1; draw(); }
    };
    el.addEventListener('simchange', upd);
    upd();
    if (!reduced()) loop(() => { idx = (idx + 1) % (S.length + 60); draw(); }); else draw();
  },

  fluide(el) {
    const st = shell(el, 'fluide', [
      ['A1', 'Section d’entrée A₁', 0.005, 0.1, 0.001, 'm²', 0.03], ['ratio', 'Rapport A₂/A₁', 0.1, 1, 0.01, '', 0.4], ['v1', 'Vitesse d’entrée v₁', 0.5, 10, 0.1, 'm/s', 3], ['rho', 'Masse volumique ρ', 70, 1200, 1, 'kg/m³', 1140]
    ], { h: 300, presets: [{ n: 'Eau', v: { rho: 1000 } }, { n: 'Oxygène liquide', v: { rho: 1140 } }, { n: 'Kérosène', v: { rho: 810 } }, { n: 'Hydrogène liquide', v: { rho: 71 } }] });
    const cv = $('#cv', el);
    const parts = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random() * 2 - 1 }));
    const prof = x => (x < 0.35 ? 1 : x < 0.5 ? 1 - (1 - st.ratio) * (x - 0.35) / 0.15 : x < 0.7 ? st.ratio : x < 0.85 ? st.ratio + (1 - st.ratio) * (x - 0.7) / 0.15 : 1);
    const draw = () => {
      const { c, W, H } = canvasCtx(cv);
      c.fillStyle = '#050920'; c.fillRect(0, 0, W, H);
      const cy = H * 0.62, R0 = H * 0.25;
      c.fillStyle = '#12306a';
      c.beginPath();
      for (let i = 0; i <= 100; i++) { const x = i / 100; c.lineTo(x * W, cy - R0 * Math.sqrt(prof(x))); }
      for (let i = 100; i >= 0; i--) { const x = i / 100; c.lineTo(x * W, cy + R0 * Math.sqrt(prof(x))); }
      c.fill();
      c.fillStyle = '#46d9ec';
      for (const p of parts) { const r = Math.sqrt(prof(p.x)); c.beginPath(); c.arc(p.x * W, cy + p.y * R0 * r * 0.9, 2.2, 0, 7); c.fill(); }
      const v2 = st.v1 / st.ratio, p1 = 3e5, p2 = p1 + 0.5 * st.rho * (st.v1 ** 2 - v2 ** 2);
      const gauge = (x, p, lab) => {
        const hh = Math.max(4, (H * 0.3) * p / p1);
        c.fillStyle = '#9d80ff';
        c.fillRect(x - 6, cy - R0 * Math.sqrt(prof(x / W)) - hh, 12, hh);
        c.fillStyle = cssColor('--ink'); c.font = '12px "IBM Plex Sans", sans-serif'; c.textAlign = 'center';
        c.fillText(lab + ' ' + E.fmt(p / 1e5, 3) + ' bar', x, cy - R0 * Math.sqrt(prof(x / W)) - hh - 6);
      };
      gauge(W * 0.18, p1, 'p₁'); gauge(W * 0.6, Math.max(p2, 0), 'p₂');
      c.textAlign = 'left';
    };
    const step = () => { for (const p of parts) { p.x += 0.0025 * st.v1 / prof(p.x) / 3; if (p.x > 1) { p.x = 0; p.y = Math.random() * 2 - 1; } } draw(); };
    const upd = () => {
      const v2 = st.v1 / st.ratio, A2 = st.A1 * st.ratio, md = st.rho * st.A1 * st.v1, dp = 0.5 * st.rho * (v2 ** 2 - st.v1 ** 2);
      ro(el, [['Vitesse v₂ = A₁v₁/A₂', E.fmt(v2, 4) + ' m/s'], ['Section A₂', E.fmt(A2, 3) + ' m²'], ['Débit massique ṁ = ρAv', E.fmt(md, 4) + ' kg/s'], ['Chute de pression p₁ − p₂', E.fmt(dp / 1e5, 3) + ' bar']]);
      $('#xp', el).innerHTML = '<p>Le liquide est incompressible : ce qui entre doit sortir. Dans la partie étroite, A₂ = ' + E.fmt(st.ratio, 3) + '·A₁, donc la vitesse est multipliée par ' + E.fmt(1 / st.ratio, 3) + '.</p><p>Bernoulli : accélérer le fluide coûte de la pression, Δp = ½ρ(v₂² − v₁²) = ' + E.fmt(dp, 4) + ' Pa. Avec de l’hydrogène liquide, très léger, la chute de pression est beaucoup plus faible à vitesse égale ; mais il faut des débits volumiques énormes.</p>' + (3e5 - dp < 0 ? '<p class="warn">Avec une pression d’entrée de 3 bar, la pression calculée devient négative : en réalité le liquide se vaporiserait (cavitation).</p>' : '');
      if (reduced()) draw();
    };
    el.addEventListener('simchange', upd);
    upd();
    if (!reduced()) loop(step); else draw();
  },

  tsiolkovsky(el) {
    const st = shell(el, 'tsiolkovsky', [
      ['isp', 'Isp', 200, 460, 1, 's', 320], ['R', 'Rapport de masse m₀/m_f', 1.1, 20, 0.1, '', 5], ['m0', 'Masse initiale', 1, 1000, 1, 't', 100]
    ], { h: 320, presets: [{ n: 'Kérosène', v: { isp: 330 } }, { n: 'Méthane', v: { isp: 360 } }, { n: 'Hydrogène', v: { isp: 450 } }, { n: 'Poudre', v: { isp: 260 } }] });
    const cv = $('#cv', el);
    const draw = () => {
      const ve = st.isp * G0;
      const pts = [];
      for (let i = 0; i <= 100; i++) { const r = 1 + i * 0.19; pts.push([r, ve * Math.log(r) / 1000]); }
      const dv = ve * Math.log(st.R);
      plot(cv, { series: [{ pts, color: '--cy' }], dot: { x: st.R, y: dv / 1000 }, xl: 'm₀/m_f', yl: 'Δv (km/s)', marks: [{ y: 9.4, label: 'orbite basse avec pertes ≈ 9,4 km/s', color: '--hot' }, { y: 7.8, label: 'vitesse orbitale ≈ 7,8 km/s', color: '--vi' }] });
      const mf = st.m0 / st.R, need = Math.exp(9400 / ve);
      ro(el, [['vₑ = Isp·g₀', E.fmt(ve, 4) + ' m/s'], ['Δv', E.fmt(dv, 4) + ' m/s'], ['Fraction d’ergols', E.fmt((1 - 1 / st.R) * 100, 3) + ' %'], ['Masse finale', E.fmt(mf, 4) + ' t'], ['Ergols', E.fmt(st.m0 - mf, 4) + ' t'], ['Rapport pour 9,4 km/s', E.fmt(need, 3)]]);
      $('#xp', el).innerHTML = '<p>Δv = vₑ·ln(m₀/m_f) = ' + E.fmt(ve, 4) + ' × ln(' + E.fmt(st.R, 3) + ') = ' + E.fmt(dv, 4) + ' m/s.</p><p>La courbe s’aplatit : passer d’un rapport de 5 à 10 n’ajoute que vₑ·ln 2 ≈ ' + E.fmt(ve * Math.LN2, 4) + ' m/s. Pour atteindre l’orbite basse avec un seul étage et cette Isp, il faudrait un rapport de masse de ' + E.fmt(need, 3) + ', soit ' + E.fmt((1 - 1 / need) * 100, 3) + ' % d’ergols : presque aucune place pour la structure et la charge utile. C’est pour cela qu’on utilise des étages.</p>';
    };
    el.addEventListener('simchange', draw);
    draw();
    const obs = new ResizeObserver(draw);
    obs.observe(cv);
    A.onLeave(() => obs.disconnect());
  },

  ergols(el) {
    const REF = [
      { n: 'O₂ + H₂', Tc: 3000, M: 9, ga: 1.26, rho: 280 },
      { n: 'O₂ + CH₄', Tc: 3530, M: 20.6, ga: 1.2, rho: 810 },
      { n: 'O₂ + kérosène', Tc: 3680, M: 22, ga: 1.22, rho: 1020 },
      { n: 'N₂O₄ + MMH', Tc: 3400, M: 21.5, ga: 1.25, rho: 1200 }
    ];
    const st = shell(el, 'ergols', [
      ['Tc', 'Température de combustion Tc', 2000, 3900, 10, 'K', 3680, v => E.fmt(v, 4)],
      ['M', 'Masse molaire des gaz M', 2, 40, 0.1, 'g/mol', 22, v => E.fmt(v, 3)],
      ['ga', 'Rapport des capacités γ', 1.1, 1.4, 0.01, '', 1.22, v => E.fmt(v, 3)],
      ['pr', 'Détente pression chambre / sortie', 5, 300, 1, '', 68, v => E.fmt(v, 3)],
      ['rho', 'Masse volumique ρ', 60, 1500, 5, 'kg/m³', 1020, v => E.fmt(v, 4)]
    ], { h: 360, presets: REF.map(r => ({ n: r.n, v: { Tc: r.Tc, M: r.M, ga: r.ga, rho: r.rho } })).concat([{ n: 'H₂ chauffé (nucléaire)', v: { Tc: 2500, M: 2, ga: 1.35, rho: 71 } }]) });
    const cv = $('#cv', el);
    const ve = (Tc, M, ga) => Math.sqrt(2 * ga / (ga - 1) * 8.314 * Tc / (M / 1000) * (1 - Math.pow(1 / st.pr, (ga - 1) / ga)));
    const draw = () => {
      const { c, W, H } = canvasCtx(cv);
      if (!W || !H) return;
      c.fillStyle = '#050920'; c.fillRect(0, 0, W, H);
      const rows = REF.map(r => ({ n: r.n, isp: ve(r.Tc, r.M, r.ga) / G0, rho: r.rho })).concat([{ n: 'Ton réglage', isp: ve(st.Tc, st.M, st.ga) / G0, rho: st.rho, me: true }]);
      rows.forEach(r => { r.id = r.isp * r.rho; });
      const narrow = W < 520, lw = narrow ? 104 : 140, fs = narrow ? 11 : 13, pad = 12, vw = narrow ? 64 : 84;
      const groups = [['Isp : efficacité par kilogramme (s)', 'isp', '--cy'], ['Impulsion volumique ρ·Isp : efficacité par litre de réservoir', 'id', '--vi']];
      const gh = (H - pad * 2) / 2;
      groups.forEach(([title, key, col], gi) => {
        const y0 = pad + gi * gh;
        c.fillStyle = cssColor('--ink'); c.font = '600 ' + (fs + 1) + 'px "IBM Plex Sans", sans-serif'; c.textAlign = 'left';
        c.fillText(title, pad, y0 + fs + 2, W - pad * 2);
        const max = Math.max(...rows.map(r => r[key])) * 1.02;
        const bh = (gh - fs - 22) / rows.length;
        rows.forEach((r, i) => {
          const y = y0 + fs + 12 + i * bh, w = Math.max(2, (W - lw - vw - pad * 2) * r[key] / max);
          c.fillStyle = r.me ? cssColor('--hot') : cssColor('--mute');
          c.font = (r.me ? '600 ' : '') + fs + 'px "IBM Plex Sans", sans-serif'; c.textAlign = 'right';
          c.fillText(r.n, pad + lw - 8, y + bh * 0.62);
          c.fillStyle = r.me ? cssColor('--hot') : cssColor(col);
          c.globalAlpha = r.me ? 1 : 0.8;
          c.fillRect(pad + lw, y + bh * 0.18, w, bh * 0.64);
          c.globalAlpha = 1;
          c.fillStyle = cssColor('--ink'); c.textAlign = 'left'; c.font = fs + 'px "IBM Plex Sans", sans-serif';
          c.fillText(E.fmt(r[key], 3), pad + lw + w + 6, y + bh * 0.62);
        });
      });
      c.textAlign = 'left';
      const me = rows[rows.length - 1], k = rows[2];
      const rankI = rows.filter(r => r.isp > me.isp).length + 1, rankD = rows.filter(r => r.id > me.id).length + 1;
      ro(el, [['vₑ idéale', E.fmt(me.isp * G0, 4) + ' m/s'], ['Isp idéale', E.fmt(me.isp, 3) + ' s'], ['Impulsion volumique', E.fmt(me.id, 3) + ' kg·s/m³'], ['Vitesse comparée au kérosène', '× ' + E.fmt(me.isp / k.isp, 3)]]);
      $('#xp', el).innerHTML = '<p>Ton réglage est <b>' + rankI + '<sup>e</sup> sur 5</b> pour l’Isp et <b>' + rankD + '<sup>e</sup> sur 5</b> pour l’impulsion volumique.</p>' +
        '<p>vₑ grandit comme √(T<sub>c</sub>/M) : diviser la masse molaire par 2 multiplie la vitesse par √2 ≈ 1,41, alors qu’il faudrait doubler la température pour le même gain. C’est pourquoi l’hydrogène gagne sur l’Isp malgré une flamme moins chaude.</p>' +
        '<p>Mais l’hydrogène liquide est très peu dense : par litre de réservoir, le kérosène et les ergols stockables reprennent l’avantage. Les premiers étages misent sur la densité, les étages supérieurs sur l’Isp.</p>' +
        '<p class="mute">Modèle idéal (gaz parfait, composition figée, valeurs de manuel arrondies). Les tables de référence donnent environ 389, 311, 300 et 289 s pour les quatre couples : les écarts restent de quelques pour cent et l’ordre est le même.</p>';
    };
    el.addEventListener('simchange', draw);
    draw();
    const obs = new ResizeObserver(draw);
    obs.observe(cv);
    A.onLeave(() => obs.disconnect());
  }
};
A.SIMS = SIMS;
}
