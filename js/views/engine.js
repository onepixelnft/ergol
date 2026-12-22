{
const A = window.A;
const { esc, $, $$, fx, plot } = A.ui;
const E = A.E;

const PARTS = {
  press: { t: 'Pressurisation', r: 'Maintenir la pression dans les réservoirs.', b: 'Une sphère de gaz inerte, souvent de l’hélium à haute pression, alimente le « ciel gazeux » des réservoirs. À mesure que le liquide part, ce gaz occupe la place libérée et garde la pression constante. Il pousse les ergols vers la sortie, évite la cavitation des pompes et rigidifie la structure.', f: ['idealgas'], l: ['e-reservoirs'] },
  ox: { t: 'Réservoir de comburant', r: 'Stocker l’oxydant, souvent de l’oxygène liquide.', b: 'L’oxygène liquide est stocké vers 90 K. Il est plus dense que l’eau (≈ 1 140 kg/m³), ce qui permet des réservoirs compacts. Le réservoir doit être isolé, supporter la pression interne et les efforts du vol, et gérer le ballottement du liquide.', f: ['density', 'cylinder', 'hydro'], l: ['e-reservoirs', 'e-ergols'] },
  fu: { t: 'Réservoir de carburant', r: 'Stocker le réducteur : kérosène, méthane ou hydrogène.', b: 'Le carburant fixe la densité moyenne des ergols et une bonne part de l’Isp. L’hydrogène liquide (20 K, 71 kg/m³) donne la meilleure performance mais impose un réservoir immense ; le kérosène, stockable à température ambiante, est dense mais moins performant.', f: ['density', 'sphere'], l: ['e-ergols', 't-densite'] },
  valves: { t: 'Vannes et lignes', r: 'Commander l’écoulement des ergols.', b: 'Les vannes ouvrent, ferment ou règlent les débits. La séquence d’ouverture au démarrage est délicate : il faut que les deux ergols arrivent dans la chambre dans le bon ordre et dans les bonnes proportions pour un allumage doux.', f: ['massflow', 'continuity'], l: ['e-alimentation', 't-debits'] },
  pump: { t: 'Pompes', r: 'Élever la pression des ergols au-dessus de celle de la chambre.', b: 'Les pompes centrifuges accélèrent le liquide puis convertissent cette vitesse en pression. Elles permettent d’avoir des réservoirs légers à basse pression. Leur ennemi est la cavitation : des bulles de vapeur qui apparaissent quand la pression locale devient trop faible à l’entrée.', f: ['bernoulli', 'power'], l: ['e-alimentation', 't-ecoulements'] },
  turb: { t: 'Turbine', r: 'Fournir la puissance mécanique aux pompes.', b: 'Des gaz chauds ou un ergol vaporisé se détendent dans la turbine et la font tourner à grande vitesse. L’arbre commun entraîne les pompes. L’origine de ces gaz et ce qu’ils deviennent ensuite définissent le cycle du moteur.', f: ['power', 'isentropic'], l: ['e-architectures', 't-premier'] },
  gg: { t: 'Générateur de gaz / pré-brûleur', r: 'Produire les gaz qui entraînent la turbine.', b: 'Une petite quantité d’ergols brûle avec un fort excès de l’un d’eux, pour que les gaz restent assez « froids » pour la turbine. Dans le cycle à générateur de gaz, ces gaz sont rejetés ; dans la combustion étagée, ce pré-brûleur envoie tous ses gaz dans la chambre principale.', f: ['mixture'], l: ['e-architectures', 'e-combustion'] },
  bat: { t: 'Batteries et moteurs électriques', r: 'Entraîner les pompes sans turbine.', b: 'Dans le cycle à pompe électrique, des moteurs électriques alimentés par des batteries remplacent la turbine. Le pilotage est simple et précis, mais la masse des batteries limite ce cycle aux petits lanceurs.', f: ['power', 'efficiency'], l: ['e-architectures'] },
  inj: { t: 'Plaque d’injection', r: 'Atomiser et mélanger les ergols.', b: 'Des centaines d’orifices injectent carburant et comburant en jets qui se brisent en fines gouttelettes. Une bonne atomisation et un mélange homogène garantissent une combustion rapide, complète et stable. La perte de pression à travers l’injecteur isole l’alimentation des oscillations de la chambre.', f: ['mdotsum', 'mixture', 'bernoulli'], l: ['e-injecteurs'] },
  ch: { t: 'Chambre de combustion', r: 'Brûler les ergols et produire des gaz très chauds sous pression.', b: 'Les gouttes s’évaporent et brûlent ; les gaz atteignent plusieurs milliers de kelvins. La pression de chambre résulte de l’équilibre entre le débit injecté et le débit qui s’échappe par le col : ṁ = p_c·A_t/c*. Le convergent, en bas de la chambre, commence à accélérer les gaz encore subsoniques.', f: ['cstar', 'idealrho', 'sound'], l: ['e-chambre', 'e-combustion'] },
  col: { t: 'Col de la tuyère', r: 'Le point le plus étroit, où les gaz atteignent Mach 1.', b: 'Au col, l’écoulement devient exactement sonique. Une fois le col « amorcé », le débit ne dépend plus de ce qui se passe en aval. C’est aussi la zone où le flux de chaleur vers la paroi est le plus intense.', f: ['mach', 'sound', 'cf'], l: ['t-supersonique', 'e-tuyere'] },
  div: { t: 'Divergent', r: 'Détendre et accélérer les gaz jusqu’à une vitesse supersonique.', b: 'En supersonique, une section qui s’élargit accélère encore le gaz, qui se refroidit et se détend. Le rapport de sections ε = Aₑ/Aₜ fixe le Mach et la pression de sortie. Il doit être adapté à la pression ambiante : un divergent trop grand au sol provoque un décollement du jet.', f: ['arearatio', 'thrustp', 'isentropic'], l: ['e-tuyere', 't-chocs'] },
  cool: { t: 'Refroidissement régénératif', r: 'Protéger les parois en y faisant circuler un ergol.', b: 'Un ergol circule dans des canaux creusés dans la paroi, de la sortie vers l’injecteur, et absorbe la chaleur avant d’être brûlé. L’énergie n’est pas perdue puisqu’elle revient dans la chambre. Dans le cycle expandeur, cette chaleur sert même à entraîner la turbine.', f: ['heat'], l: ['e-refroidissement', 't-chaleur'] }
};

const ARCH = {
  pression: { n: 'Alimentation par pression', d: 'Pas de pompe : les réservoirs, fortement pressurisés, poussent directement les ergols. Très simple et fiable, mais réservoirs lourds et pression de chambre modérée. Typique des petits moteurs et des étages supérieurs.' },
  gg: { n: 'Générateur de gaz', d: 'Une petite partie des ergols brûle dans un générateur qui entraîne la turbine, puis ces gaz sont rejetés par un conduit séparé. Robuste et relativement simple ; la petite perte d’ergols coûte quelques pourcents d’Isp.' },
  etagee: { n: 'Combustion étagée', d: 'Un pré-brûleur produit les gaz de la turbine, puis tous ces gaz entrent dans la chambre principale. Aucune perte et des pressions de chambre très élevées, au prix d’une grande complexité.' },
  expandeur: { n: 'Expandeur', d: 'Le carburant, réchauffé dans les parois de la tuyère, se vaporise et entraîne la turbine avant d’être injecté. Pas de combustion annexe : fiable et propre, mais la puissance disponible limite la taille du moteur.' },
  electrique: { n: 'Pompe électrique', d: 'Des moteurs électriques et des batteries entraînent les pompes. Commande simple, mais masse des batteries importante : réservé aux petits lanceurs.' }
};

function svg(arch, anim) {
  const pumps = arch !== 'pression';
  const p = (id, d, fill, extra = '') => '<path class="part" data-p="' + id + '" tabindex="0" role="button" aria-label="' + PARTS[id].t + '" d="' + d + '" fill="' + fill + '" stroke="#e9eeff" stroke-width="1.4" ' + extra + '/>';
  const lbl = (x, y, t, a = 'start') => '<text class="lbl" x="' + x + '" y="' + y + '" text-anchor="' + a + '">' + t + '</text>';
  const line = (d, c, w = 5) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>' + (anim ? '<path class="flow" d="' + d + '" stroke="' + c + '"/>' : '');
  let s = '<svg viewBox="0 0 640 820" class="esvg' + (anim ? '' : ' still') + '" role="img" aria-label="Schéma de moteur-fusée, architecture ' + ARCH[arch].n + '">' +
    '<defs><linearGradient id="oxg" x1="0" x2="1"><stop offset="0" stop-color="#1a8fb0"/><stop offset=".6" stop-color="#46d9ec"/><stop offset="1" stop-color="#1a6f90"/></linearGradient><linearGradient id="fug" x1="0" x2="1"><stop offset="0" stop-color="#5b3fd1"/><stop offset=".6" stop-color="#9d80ff"/><stop offset="1" stop-color="#4a33a8"/></linearGradient><linearGradient id="metal" x1="0" x2="1"><stop offset="0" stop-color="#3a456e"/><stop offset=".45" stop-color="#8d99c9"/><stop offset="1" stop-color="#2a3358"/></linearGradient><linearGradient id="plume" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd2a8"/><stop offset=".4" stop-color="#ff9160" stop-opacity=".8"/><stop offset="1" stop-color="#ff9160" stop-opacity="0"/></linearGradient><radialGradient id="hel"><stop offset="0" stop-color="#cfe6ff"/><stop offset="1" stop-color="#5a6aa8"/></radialGradient></defs>';
  s += line('M286,64 H185 V112', '#cfe6ff', 3) + line('M354,64 H455 V112', '#cfe6ff', 3);
  s += '<circle class="part" data-p="press" tabindex="0" role="button" aria-label="Pressurisation" cx="320" cy="64" r="34" fill="url(#hel)" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(362, 34, 'Hélium');
  s += p('ox', 'M170,112 h30 a60,60 0 0 1 60,60 v110 a60,60 0 0 1 -60,60 h-30 a60,60 0 0 1 -60,-60 v-110 a60,60 0 0 1 60,-60z', 'url(#oxg)') + lbl(185, 232, 'Comburant', 'middle') + lbl(185, 250, 'O₂ liquide', 'middle');
  s += p('fu', 'M440,112 h30 a60,60 0 0 1 60,60 v110 a60,60 0 0 1 -60,60 h-30 a60,60 0 0 1 -60,-60 v-110 a60,60 0 0 1 60,-60z', 'url(#fug)') + lbl(455, 232, 'Carburant', 'middle');
  if (!pumps) {
    s += line('M185,342 V524 H262', '#46d9ec') + line('M455,342 V500 H372 V520', '#9d80ff');
    s += '<path class="part" data-p="valves" tabindex="0" role="button" aria-label="Vannes" d="M173,420 l24,16 v-16 l-24,16z M443,420 l24,16 v-16 l-24,16z" fill="#e9eeff" stroke="#e9eeff"/>' + lbl(110, 434, 'Vannes');
  } else {
    s += line('M185,342 V430 H206', '#46d9ec') + line('M455,342 V430 H434', '#9d80ff');
    s += line('M232,456 V524 H262', '#46d9ec') + line('M408,456 V500 H372 V520', '#9d80ff');
    s += '<circle class="part" data-p="pump" tabindex="0" role="button" aria-label="Pompes" cx="232" cy="430" r="26" fill="#1a6f90" stroke="#e9eeff" stroke-width="1.4"/><circle class="part" data-p="pump" tabindex="0" role="button" aria-label="Pompes" cx="408" cy="430" r="26" fill="#4a33a8" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(170, 400, 'Pompe', 'middle') + lbl(470, 400, 'Pompe', 'middle');
    s += '<path d="M258,430 H382" stroke="#8d99c9" stroke-width="5"/>';
    if (arch === 'electrique') {
      s += '<rect class="part" data-p="bat" tabindex="0" role="button" aria-label="Moteur électrique" x="296" y="412" width="48" height="36" rx="6" fill="#2a3358" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(320, 404, 'Moteur', 'middle');
      s += '<rect class="part" data-p="bat" tabindex="0" role="button" aria-label="Batteries" x="500" y="560" width="90" height="50" rx="8" fill="#2a3358" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(545, 590, 'Batteries', 'middle');
      s += '<path d="M545,560 V470 H344" fill="none" stroke="#ffe66d" stroke-width="2" stroke-dasharray="5 5"/>';
    } else {
      s += '<path class="part" data-p="turb" tabindex="0" role="button" aria-label="Turbine" d="M298,410 L342,416 L342,444 L298,450z" fill="url(#metal)" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(320, 400, 'Turbine', 'middle');
    }
    if (arch === 'gg') {
      s += line('M232,490 H515 V560', '#46d9ec', 3) + line('M408,480 H535 V560', '#9d80ff', 3);
      s += '<rect class="part" data-p="gg" tabindex="0" role="button" aria-label="Générateur de gaz" x="490" y="560" width="96" height="46" rx="8" fill="#5a2c1c" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(538, 588, 'Générateur', 'middle');
      s += line('M570,560 V385 H360 V414', '#ff9160', 4) + line('M310,450 V466 H612 V790', '#ff9160', 4) + lbl(612, 806, 'échappement', 'end');
    }
    if (arch === 'etagee') {
      s += line('M232,490 H520 V498', '#46d9ec', 3) + line('M408,480 H545 V498', '#9d80ff', 3);
      s += '<rect class="part" data-p="gg" tabindex="0" role="button" aria-label="Pré-brûleur" x="500" y="452" width="96" height="46" rx="8" fill="#5a2c1c" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(548, 480, 'Pré-brûleur', 'middle');
      s += line('M570,452 V385 H360 V414', '#ff9160', 4) + line('M320,450 V520', '#ff9160', 4);
    }
    if (arch === 'expandeur') {
      s += line('M420,790 Q470,700 560,700 V385 H360 V414', '#ffb48a', 4) + line('M320,450 V524', '#ffb48a', 4) + lbl(566, 560, 'carburant', 'start') + lbl(566, 578, 'vaporisé', 'start');
    }
  }
  s += '<path class="part" data-p="cool" tabindex="0" role="button" aria-label="Refroidissement" d="M392,536 V626 C392,658 352,670 346,690 C354,730 384,766 418,792" fill="none" stroke="#9d80ff" stroke-width="6" stroke-dasharray="2 5"/>' + lbl(430, 650, 'Canaux de', 'start') + lbl(430, 668, 'refroidissement', 'start');
  if (anim) s += '<path d="M232,792 Q320,900 408,792 Z" fill="url(#plume)" opacity=".9"/><path d="M262,792 Q320,860 378,792 Z" fill="#fff" opacity=".35"/>';
  s += p('inj', 'M250,520 H390 V536 H250z', '#cfd6f3') + lbl(244, 532, 'Injecteur', 'end');
  s += p('ch', 'M252,536 H388 V624 C388,652 344,668 342,686 L298,686 C296,668 252,652 252,624 Z', 'url(#metal)') + lbl(320, 600, 'Chambre', 'middle');
  s += '<path class="part" data-p="col" tabindex="0" role="button" aria-label="Col" d="M297,684 H343 V696 H297z" fill="#ff9160" stroke="#e9eeff" stroke-width="1.4"/>' + lbl(244, 696, 'Col (Mach 1)', 'end');
  s += p('div', 'M298,696 C290,734 262,768 230,792 L410,792 C378,768 350,734 342,696 Z', 'url(#metal)') + lbl(220, 760, 'Divergent', 'end');
  return s + '</svg>';
}

function areaMach(M, g) { return (1 / M) * Math.pow((2 / (g + 1)) * (1 + (g - 1) / 2 * M * M), (g + 1) / (2 * (g - 1))); }
function machFromArea(eps, g) {
  let lo = 1, hi = 20;
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (areaMach(m, g) < eps) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

A.route('moteur', el => {
  const st = A.engState || (A.engState = { arch: 'gg', part: 'ch', anim: !matchMedia('(prefers-reduced-motion: reduce)').matches, eps: 16, g: 1.2, T: 3300, R: 360 });
  const ls = A.LESSONS.filter(l => l.mod === 'moteur');
  el.innerHTML = '<div class="head"><div><h1>Comprendre un moteur-fusée</h1><p>Clique sur chaque organe du schéma. Change d’architecture pour voir d’où vient l’énergie des pompes. Schéma de principe, sans dimensions ni données de fabrication.</p></div></div>' +
    '<div class="seg" id="arch" style="margin-bottom:12px">' + Object.entries(ARCH).map(([k, a]) => '<button type="button" data-v="' + k + '" class="' + (st.arch === k ? 'on' : '') + '">' + a.n + '</button>').join('') + '<button type="button" id="anim" class="' + (st.anim ? 'on' : '') + '">Écoulements animés</button></div>' +
    '<div class="engine"><div id="eng"></div><div class="pinfo"><div class="panel" id="archd"></div><div class="panel" id="pi"></div></div></div>' +
    '<div class="panel"><h2>Tuyère idéale : du col à la sortie</h2><p class="mute">Modèle de gaz parfait en détente isentropique, valeurs génériques de manuel. Fais varier le rapport de sections et observe le Mach, la pression et la température de sortie.</p><div class="sim"><div><canvas id="nz" height="260" style="height:260px"></canvas><div class="readout" id="nzr"></div></div><div class="ctrl" id="nzc"></div></div><p id="nzx"></p></div>' +
    '<h2>Les chapitres du moteur</h2><div class="lessons">' + ls.map((l, i) => '<a class="lrow" href="#lecon-' + l.id + '"><span class="n">' + (i + 1) + '</span><span class="t"><b>' + esc(l.t) + '</b><span>' + esc(l.sum) + '</span></span>' + (A.st.done.lessons[l.id] ? '<span class="ok">terminé</span>' : '') + '</a>').join('') + '</div>';
  const drawEng = () => {
    $('#eng', el).innerHTML = svg(st.arch, st.anim);
    $('#archd', el).innerHTML = '<h3>' + ARCH[st.arch].n + '</h3><p>' + ARCH[st.arch].d + '</p>';
    $$('.part', el).forEach(x => x.classList.toggle('on', x.dataset.p === st.part));
  };
  const info = () => {
    const P = PARTS[st.part];
    $('#pi', el).innerHTML = '<p class="mute" style="margin:0">Organe</p><h3>' + P.t + '</h3><p><b>' + P.r + '</b></p><p>' + P.b + '</p>' +
      '<h4>Physique associée</h4><div class="links">' + P.f.map(id => '<a href="#formule-' + id + '">' + esc(A.FX[id].name) + '</a>').join('') + P.l.map(id => '<a href="#lecon-' + id + '">' + esc(A.LX[id].t) + '</a>').join('') + '</div>' +
      '<p class="mute" style="margin-top:12px">' + Object.keys(A.st.done.parts).length + ' organe(s) étudié(s) sur ' + Object.keys(PARTS).length + '</p>';
    if (!A.st.done.parts[st.part]) { A.st.done.parts[st.part] = 1; A.award(4, 'moteur', null); }
    $$('.part', el).forEach(x => x.classList.toggle('on', x.dataset.p === st.part));
  };
  $('#arch', el).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'anim') { st.anim = !st.anim; b.classList.toggle('on', st.anim); drawEng(); return; }
    st.arch = b.dataset.v;
    $$('#arch button[data-v]', el).forEach(x => x.classList.toggle('on', x === b));
    if (st.arch === 'pression' && ['pump', 'turb', 'gg', 'bat'].includes(st.part)) st.part = 'valves';
    drawEng();
    info();
  });
  const pick = e => { const t = e.target.closest('.part'); if (t) { st.part = t.dataset.p; info(); } };
  $('#eng', el).addEventListener('click', pick);
  $('#eng', el).addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } });
  drawEng();
  info();

  const ctrls = [['eps', 'Rapport de sections ε = Aₑ/Aₜ', 1.5, 100, 0.5, ''], ['g', 'Indice adiabatique γ', 1.12, 1.4, 0.01, ''], ['T', 'Température de chambre', 2000, 3600, 50, 'K'], ['R', 'R_spec des gaz', 250, 550, 5, 'J/(kg·K)']];
  $('#nzc', el).innerHTML = ctrls.map(([k, l, lo, hi, step, u]) => '<div class="rng"><div><label for="nz-' + k + '">' + l + '</label><output id="o-' + k + '"></output></div><input type="range" id="nz-' + k + '" min="' + lo + '" max="' + hi + '" step="' + step + '" value="' + st[k] + '" data-u="' + u + '"></div>').join('');
  const cv = $('#nz', el);
  const calc = () => {
    for (const [k] of ctrls) { st[k] = +$('#nz-' + k, el).value; $('#o-' + k, el).textContent = E.fmt(st[k], 4) + ' ' + $('#nz-' + k, el).dataset.u; }
    const g = st.g, Me = machFromArea(st.eps, g), k = 1 + (g - 1) / 2 * Me * Me;
    const Tr = 1 / k, pr = Math.pow(k, -g / (g - 1)), Te = st.T * Tr, ve = Me * Math.sqrt(g * st.R * Te);
    const pts = [];
    for (let i = 0; i <= 80; i++) { const e = 1 + (st.eps - 1) * i / 80; pts.push([e, machFromArea(e, g)]); }
    plot(cv, { series: [{ pts, color: '--cy' }], xl: 'A/Aₜ', yl: 'Mach', y0: 0, dot: { x: st.eps, y: Me } });
    $('#nzr', el).innerHTML = [['Mach de sortie', E.fmt(Me, 3)], ['pₑ/p_c', E.fmt(pr, 3)], ['Tₑ', E.fmt(Te, 4) + ' K'], ['vₑ idéale', E.fmt(ve, 4) + ' m/s'], ['Isp idéale (vide, sans terme de pression)', E.fmt(ve / 9.80665, 3) + ' s']].map(([a, b]) => '<div><b>' + b + '</b><span>' + a + '</span></div>').join('');
    $('#nzx', el).innerHTML = 'Formules : ' + fx('A/A* = (1/M)·[(2/(γ+1))(1 + (γ−1)M²/2)]<sup>(γ+1)/(2(γ−1))</sup>') + ', ' + fx('T<sub>e</sub> = T<sub>c</sub>/(1 + (γ−1)M²/2)') + ', ' + fx('v<sub>e</sub> = M·√(γR<sub>spec</sub>T<sub>e</sub>)') + '. Plus la tuyère s’élargit, plus le gaz accélère, mais le gain diminue : les gaz ont déjà converti l’essentiel de leur chaleur en vitesse. Au sol, une pression de sortie trop basse face à l’atmosphère ferait décoller le jet de la paroi.';
  };
  $('#nzc', el).addEventListener('input', calc);
  calc();
  const ro = new ResizeObserver(() => calc());
  ro.observe(cv);
  A.onLeave(() => ro.disconnect());
});
}
