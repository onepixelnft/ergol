{
const A = window.A;
const f = (x, s = 4) => A.E.fmt(x, s);
const g = 9.81, MU = 3.986e14, RE = 6.371e6;

A.TOPICS = [
  ['poussee', 'Poussée'], ['masse', 'Masse et poids'], ['acceleration', 'Accélération'], ['vitesse', 'Vitesse'],
  ['gravite', 'Gravité'], ['trainee', 'Traînée'], ['mach', 'Nombre de Mach'], ['impulsion', 'Impulsion'],
  ['isp', 'Impulsion spécifique'], ['twr', 'Rapport poussée/poids'], ['deltav', 'Δv'], ['orbital', 'Mécanique orbitale'],
  ['espace', 'Mouvement dans l’espace'], ['thermo', 'Thermo et fluides'], ['ergols', 'Choix des ergols'], ['donnees', 'Données et télémesure']
];

A.PROBLEMS = [
  {
    id: 'p-voiture', topic: 'acceleration', lvl: 1, t: 'Accélération d’un véhicule de test',
    gen: R => {
      const m = R.pick([800, 1000, 1200, 1500]), F = R.pick([2400, 3000, 3600, 4500]), t = R.pick([5, 8, 10]);
      const a = F / m;
      return {
        ctx: `Un chariot d’essai de ${f(m)} kg est poussé sur un rail horizontal par une force nette de ${f(F)} N. On néglige les frottements. Il part à l’arrêt.`,
        steps: [
          { q: 'Quelle est son accélération ?', a, u: 'm/s²', f: 'accel', how: `a = F/m = ${f(F)} / ${f(m)} = ${f(a)} m/s²` },
          { q: `Quelle vitesse atteint-il au bout de ${t} s ?`, a: a * t, u: 'm/s', f: 'velocity', how: `v = v₀ + a·t = 0 + ${f(a)} × ${t} = ${f(a * t)} m/s` },
          { q: 'Quelle distance a-t-il parcourue ?', a: 0.5 * a * t * t, u: 'm', f: 'position', how: `x = ½·a·t² = 0,5 × ${f(a)} × ${t}² = ${f(0.5 * a * t * t)} m` }
        ]
      };
    }
  },
  {
    id: 'p-poids-lune', topic: 'masse', lvl: 1, t: 'Un atterrisseur sur la Lune',
    gen: R => {
      const m = R.pick([1500, 2000, 2400, 3000]), gl = 1.62;
      return {
        ctx: `Un atterrisseur a une masse de ${f(m)} kg. La pesanteur vaut 9,81 m/s² sur Terre et 1,62 m/s² sur la Lune.`,
        steps: [
          { q: 'Quel est son poids sur Terre ?', a: m * g, u: 'N', f: 'weight', how: `P = m·g = ${f(m)} × 9,81 = ${f(m * g)} N` },
          { q: 'Quel est son poids sur la Lune ?', a: m * gl, u: 'N', f: 'weight', how: `P = ${f(m)} × 1,62 = ${f(m * gl)} N` },
          { q: 'Quelle poussée minimale faut-il pour le maintenir en vol stationnaire au-dessus de la Lune ?', a: m * gl, u: 'N', f: 'twr', how: 'En vol stationnaire, la poussée compense exactement le poids : F = m·g_Lune = ' + f(m * gl) + ' N. Sa masse, elle, n’a pas changé.' }
        ]
      };
    }
  },
  {
    id: 'p-ascenseur', topic: 'acceleration', lvl: 1, t: 'Accélération ressentie au décollage',
    gen: R => {
      const m = R.pick([70, 80, 90]), a = R.pick([5, 10, 15, 20]);
      const N = m * (g + a);
      return {
        ctx: `Un astronaute de ${m} kg est assis dans une capsule qui accélère verticalement vers le haut à ${a} m/s².`,
        steps: [
          { q: 'Quelle force le siège doit-il exercer sur lui ?', a: N, u: 'N', f: 'newton', how: `ΣF = m·a → N − m·g = m·a → N = m(g + a) = ${m} × (9,81 + ${a}) = ${f(N)} N` },
          { q: 'Combien de « g » ressent-il (force du siège divisée par son poids au sol) ?', a: N / (m * g), u: 'g', how: `N/(m·g) = (g + a)/g = ${f((g + a) / g, 3)}` }
        ]
      };
    }
  },
  {
    id: 'p-chute', topic: 'vitesse', lvl: 1, t: 'Chute d’un étage largué',
    gen: R => {
      const h = R.pick([500, 1000, 2000]);
      const t = Math.sqrt(2 * h / g), v = g * t;
      return {
        ctx: `Un petit élément se détache à l’arrêt à ${f(h)} m d’altitude. On néglige l’air (chute libre, g = 9,81 m/s²).`,
        steps: [
          { q: 'Combien de temps met-il à toucher le sol ?', a: t, u: 's', f: 'position', how: `h = ½·g·t² → t = √(2h/g) = √(2 × ${f(h)} / 9,81) = ${f(t)} s` },
          { q: 'À quelle vitesse arrive-t-il ?', a: v, u: 'm/s', f: 'torricelli', how: `v = √(2gh) = ${f(v)} m/s (environ ${f(v * 3.6, 3)} km/h). En réalité, la traînée le freinerait nettement.` }
        ]
      };
    }
  },
  {
    id: 'p-freinage', topic: 'vitesse', lvl: 2, t: 'Freinage d’une capsule par parachutes',
    gen: R => {
      const v0 = R.pick([80, 100, 120]), v = R.pick([8, 10]), d = R.pick([400, 500, 600]);
      const a = (v * v - v0 * v0) / (2 * d);
      return {
        ctx: `Une capsule passe de ${v0} m/s à ${v} m/s sur une distance verticale de ${d} m grâce à ses parachutes. On suppose la décélération constante.`,
        steps: [
          { q: 'Quelle est son accélération (négative si elle freine) ?', a, u: 'm/s²', f: 'torricelli', how: `v² = v₀² + 2a·Δx → a = (v² − v₀²)/(2Δx) = (${v}² − ${v0}²) / (2 × ${d}) = ${f(a)} m/s²` },
          { q: 'Combien de temps dure ce freinage ?', a: (v - v0) / a, u: 's', f: 'velocity', how: `t = (v − v₀)/a = (${v} − ${v0}) / (${f(a)}) = ${f((v - v0) / a)} s` }
        ]
      };
    }
  },
  {
    id: 'p-poussee', topic: 'poussee', lvl: 1, t: 'Poussée d’un moteur d’étage',
    gen: R => {
      const md = R.pick([150, 200, 250, 300]), ve = R.pick([2800, 3000, 3200, 3400]);
      const F = md * ve;
      return {
        ctx: `Un moteur éjecte ${md} kg/s de gaz à une vitesse effective de ${f(ve)} m/s.`,
        steps: [
          { q: 'Quelle est sa poussée ?', a: F, u: 'N', f: 'thrust', how: `F = ṁ·vₑ = ${md} × ${f(ve)} = ${f(F)} N, soit ${f(F / 1000)} kN` },
          { q: 'Quelle est son impulsion spécifique ?', a: ve / 9.80665, u: 's', f: 'isp', how: `Isp = vₑ/g₀ = ${f(ve)} / 9,81 = ${f(ve / 9.80665)} s` },
          { q: 'Combien de moteurs identiques faut-il au minimum pour soulever une fusée de 200 t (rapport poussée/poids > 1) ?', a: Math.ceil(200000 * g / F), u: 'moteurs', tol: 0, how: `Poids = 200 000 × 9,81 = ${f(200000 * g)} N. ${f(200000 * g)} / ${f(F)} = ${f(200000 * g / F)}, donc il faut ${Math.ceil(200000 * g / F)} moteurs.` }
        ]
      };
    }
  },
  {
    id: 'p-isp', topic: 'isp', lvl: 1, t: 'Comparer deux moteurs',
    gen: R => {
      const F1 = R.pick([600, 800, 1000]) * 1000, m1 = R.pick([220, 260, 300]);
      const isp2 = R.pick([420, 440, 450]);
      const i1 = F1 / (m1 * 9.80665);
      return {
        ctx: `Le moteur A produit ${f(F1 / 1000)} kN en consommant ${m1} kg/s. Le moteur B, à hydrogène, a une Isp de ${isp2} s.`,
        steps: [
          { q: 'Quelle est l’Isp du moteur A ?', a: i1, u: 's', f: 'isp', how: `Isp = F/(ṁ·g₀) = ${f(F1)} / (${m1} × 9,81) = ${f(i1)} s` },
          { q: 'Quel débit le moteur B consomme-t-il pour la même poussée ?', a: F1 / (isp2 * 9.80665), u: 'kg/s', f: 'isp', how: `ṁ = F/(Isp·g₀) = ${f(F1)} / (${isp2} × 9,81) = ${f(F1 / (isp2 * 9.80665))} kg/s` },
          { q: 'De combien de pourcents B consomme-t-il moins que A ?', a: (1 - i1 / isp2) * 100, u: '%', tol: 0.03, how: `1 − ṁ_B/ṁ_A = 1 − Isp_A/Isp_B = ${f((1 - i1 / isp2) * 100, 3)} %` }
        ]
      };
    }
  },
  {
    id: 'p-impulsion', topic: 'impulsion', lvl: 2, t: 'Impulsion totale d’un propulseur',
    gen: R => {
      const F = R.pick([20, 30, 50]) * 1000, t = R.pick([60, 90, 120]);
      const I = F * t, isp = 260;
      return {
        ctx: `Un propulseur fournit une poussée constante de ${f(F / 1000)} kN pendant ${t} s, avec une Isp de ${isp} s.`,
        steps: [
          { q: 'Quelle est son impulsion totale ?', a: I, u: 'N·s', f: 'impulse', how: `I = F·t = ${f(F)} × ${t} = ${f(I)} N·s` },
          { q: 'Quelle masse d’ergols a-t-il consommée ?', a: I / (isp * 9.80665), u: 'kg', f: 'totimpulse', how: `m_p = I/(Isp·g₀) = ${f(I)} / (${isp} × 9,81) = ${f(I / (isp * 9.80665))} kg` },
          { q: 'Si la poussée montait linéairement de 0 à ' + f(F / 1000) + ' kN sur la même durée, quelle serait l’impulsion ?', a: I / 2, u: 'N·s', how: 'L’aire sous la courbe devient un triangle : ½·F·t = ' + f(I / 2) + ' N·s.' }
        ]
      };
    }
  },
  {
    id: 'p-tsiolkovsky', topic: 'deltav', lvl: 2, t: 'Δv d’un étage',
    gen: R => {
      const m0 = R.pick([20, 30, 40]) * 1000, frac = R.pick([0.8, 0.85, 0.9]), isp = R.pick([310, 340, 450]);
      const mf = m0 * (1 - frac), ve = isp * 9.80665, dv = ve * Math.log(m0 / mf);
      return {
        ctx: `Un étage pèse ${f(m0 / 1000)} t au départ, dont ${f(frac * 100)} % d’ergols. Son moteur a une Isp de ${isp} s.`,
        steps: [
          { q: 'Quelle est sa masse finale ?', a: mf, u: 'kg', how: `m_f = m₀ × (1 − ${frac}) = ${f(mf)} kg` },
          { q: 'Quelle est la vitesse d’éjection ?', a: ve, u: 'm/s', f: 'veisp', how: `vₑ = Isp·g₀ = ${isp} × 9,81 = ${f(ve)} m/s` },
          { q: 'Quel Δv peut-il fournir ?', a: dv, u: 'm/s', f: 'tsiolkovsky', how: `Δv = vₑ·ln(m₀/m_f) = ${f(ve)} × ln(${f(m0 / mf, 3)}) = ${f(dv)} m/s` }
        ]
      };
    }
  },
  {
    id: 'p-etages', topic: 'deltav', lvl: 3, t: 'Pourquoi deux étages valent mieux qu’un',
    gen: R => {
      const ve = 3000;
      const one = ve * Math.log(100 / 15);
      const s1 = ve * Math.log(100 / (100 - 60)), s2 = ve * Math.log(30 / 6);
      return {
        ctx: `Fusée A, un seul étage : 100 t au départ, 15 t à vide. Fusée B, même masse totale de 100 t : le 1ᵉʳ étage (70 t, dont 60 t d’ergols et 10 t de structure) porte un 2ᵉ étage de 30 t (dont 24 t d’ergols). vₑ = 3 000 m/s pour tous.`,
        steps: [
          { q: 'Quel Δv pour la fusée A ?', a: one, u: 'm/s', f: 'tsiolkovsky', how: `Δv = 3 000 × ln(100/15) = ${f(one)} m/s` },
          { q: 'Quel Δv pour le 1ᵉʳ étage de B ? (100 t → 40 t)', a: s1, u: 'm/s', f: 'tsiolkovsky', how: `Après combustion, il reste 100 − 60 = 40 t. Δv₁ = 3 000 × ln(100/40) = ${f(s1)} m/s` },
          { q: 'Quel Δv pour le 2ᵉ étage, après largage du 1ᵉʳ ? (30 t → 6 t)', a: s2, u: 'm/s', f: 'tsiolkovsky', how: `On largue les 10 t de structure. Δv₂ = 3 000 × ln(30/6) = ${f(s2)} m/s` },
          { q: 'Quel est le Δv total de B ?', a: s1 + s2, u: 'm/s', how: `Δv = ${f(s1)} + ${f(s2)} = ${f(s1 + s2)} m/s, soit ${f(s1 + s2 - one)} m/s de plus que A : on ne traîne plus la structure vide du 1ᵉʳ étage.` }
        ]
      };
    }
  },
  {
    id: 'p-ergols-requis', topic: 'deltav', lvl: 2, t: 'Ergols nécessaires pour une manœuvre',
    gen: R => {
      const m0 = R.pick([1000, 1500, 2000]), dv = R.pick([500, 800, 1200]), isp = R.pick([300, 320]);
      const ve = isp * 9.80665, mf = m0 * Math.exp(-dv / ve);
      return {
        ctx: `Une sonde de ${f(m0)} kg doit réaliser une manœuvre de Δv = ${dv} m/s avec un moteur d’Isp ${isp} s.`,
        steps: [
          { q: 'Quelle sera sa masse après la manœuvre ?', a: mf, u: 'kg', f: 'tsiolkovsky', how: `m_f = m₀·e^(−Δv/vₑ) = ${f(m0)} × e^(−${dv}/${f(ve)}) = ${f(mf)} kg` },
          { q: 'Quelle masse d’ergols faut-il ?', a: m0 - mf, u: 'kg', f: 'propmass', how: `m_p = m₀ − m_f = ${f(m0 - mf)} kg` }
        ]
      };
    }
  },
  {
    id: 'p-decollage', topic: 'twr', lvl: 1, t: 'Peut-elle décoller ?',
    gen: R => {
      const m = R.pick([300, 400, 500, 550]) * 1000, F = R.pick([5, 6, 7.6]) * 1e6;
      const twr = F / (m * g);
      return {
        ctx: `Une fusée de ${f(m / 1000)} t dispose d’une poussée totale au décollage de ${f(F / 1e6)} MN.`,
        steps: [
          { q: 'Quel est son poids ?', a: m * g, u: 'N', f: 'weight', how: `P = m·g = ${f(m)} × 9,81 = ${f(m * g)} N` },
          { q: 'Quel est son rapport poussée/poids ?', a: twr, u: '', f: 'twr', how: `Ψ = F/(m·g) = ${f(F)} / ${f(m * g)} = ${f(twr, 3)}. ${twr > 1 ? 'Supérieur à 1 : elle décolle.' : 'Inférieur à 1 : elle reste au sol.'}` },
          { q: 'Quelle est son accélération initiale (traînée nulle au départ) ?', a: F / m - g, u: 'm/s²', f: 'rocketacc', how: `a = F/m − g = ${f(F / m)} − 9,81 = ${f(F / m - g)} m/s²` }
        ]
      };
    }
  },
  {
    id: 'p-acceleration-vol', topic: 'acceleration', lvl: 2, t: 'Accélération en fin de combustion',
    gen: R => {
      const F = 900000, m0 = 60000, mf = R.pick([15000, 18000, 20000]), D = R.pick([0, 5000]);
      return {
        ctx: `Une fusée de ${f(m0)} kg a une poussée constante de 900 kN. En fin de combustion, sa masse n’est plus que ${f(mf)} kg et la traînée vaut ${f(D)} N. On prend g = 9,81 m/s².`,
        steps: [
          { q: 'Accélération au décollage (traînée nulle) ?', a: F / m0 - g, u: 'm/s²', f: 'rocketacc', how: `a = F/m₀ − g = ${f(F / m0)} − 9,81 = ${f(F / m0 - g)} m/s²` },
          { q: 'Accélération juste avant l’extinction ?', a: (F - D) / mf - g, u: 'm/s²', f: 'rocketacc', how: `a = (F − D)/m_f − g = ${f(F - D)} / ${f(mf)} − 9,81 = ${f((F - D) / mf - g)} m/s². La masse a chuté, l’accélération a donc fortement augmenté.` }
        ]
      };
    }
  },
  {
    id: 'p-pertes', topic: 'gravite', lvl: 2, t: 'Pertes par gravité',
    gen: R => {
      const tb = R.pick([120, 150, 180]), dv = 4500;
      return {
        ctx: `Un premier étage brûle pendant ${tb} s. Son Δv « idéal » (Tsiolkovski) vaut ${f(dv)} m/s. On suppose une montée verticale, g = 9,81 m/s².`,
        steps: [
          { q: 'Quelles sont les pertes par gravité ?', a: g * tb, u: 'm/s', f: 'gravloss', how: `Δv_g ≈ g·t_b = 9,81 × ${tb} = ${f(g * tb)} m/s` },
          { q: 'Quel Δv réel reste-t-il (sans traînée) ?', a: dv - g * tb, u: 'm/s', how: `${f(dv)} − ${f(g * tb)} = ${f(dv - g * tb)} m/s. C’est pourquoi les lanceurs s’inclinent rapidement : à l’horizontale, la gravité ne freine plus.` }
        ]
      };
    }
  },
  {
    id: 'p-trainee', topic: 'trainee', lvl: 2, t: 'Traînée en traversant l’atmosphère',
    gen: R => {
      const d = R.pick([3, 3.7, 5]), v = R.pick([200, 300, 400]), Cd = 0.5, rho = R.pick([1.225, 0.41]);
      const A = Math.PI * d * d / 4, D = 0.5 * rho * v * v * Cd * A;
      return {
        ctx: `Une fusée de ${f(d)} m de diamètre (C_d = 0,5) vole à ${v} m/s dans un air de masse volumique ${f(rho)} kg/m³.`,
        steps: [
          { q: 'Quelle est sa surface frontale ?', a: A, u: 'm²', f: 'circle', how: `A = π·D²/4 = π × ${f(d)}² / 4 = ${f(A)} m²` },
          { q: 'Quelle est la traînée ?', a: D, u: 'N', f: 'drag', how: `D = ½·ρ·v²·C_d·A = 0,5 × ${f(rho)} × ${v}² × 0,5 × ${f(A)} = ${f(D)} N` },
          { q: 'Que vaudrait la traînée à vitesse doublée ?', a: 4 * D, u: 'N', how: `D ∝ v² : ×4, soit ${f(4 * D)} N.` }
        ]
      };
    }
  },
  {
    id: 'p-maxq', topic: 'trainee', lvl: 3, t: 'Le Max-Q',
    gen: R => {
      const pts = [[5000, 200], [10000, 380], [13000, 480], [20000, 750]];
      const qs = pts.map(([h, v]) => 0.5 * 1.225 * Math.exp(-h / 8000) * v * v);
      const best = qs.indexOf(Math.max(...qs));
      return {
        ctx: `On relève la vitesse d’une fusée à quatre altitudes : ${pts.map(p => p[0] / 1000 + ' km : ' + p[1] + ' m/s').join(' ; ')}. L’air suit ρ = 1,225·e^(−h/8 000).`,
        steps: [
          { q: 'Pression dynamique à 10 km ?', a: qs[1], u: 'Pa', f: 'dynpress', how: `ρ = 1,225 × e^(−10 000/8 000) = ${f(1.225 * Math.exp(-10000 / 8000))} kg/m³ ; q = ½ρv² = ${f(qs[1])} Pa` },
          { q: 'Pression dynamique à 20 km ?', a: qs[3], u: 'Pa', f: 'dynpress', how: `ρ = ${f(1.225 * Math.exp(-20000 / 8000))} kg/m³ ; q = ${f(qs[3])} Pa` },
          { q: 'À quelle altitude (en km) parmi les quatre la pression dynamique est-elle maximale ?', a: pts[best][0] / 1000, u: 'km', tol: 0, how: 'Valeurs de q : ' + qs.map((q, i) => pts[i][0] / 1000 + ' km → ' + f(q, 3) + ' Pa').join(' ; ') + '. La vitesse augmente mais l’air se raréfie : q passe par un maximum.' }
        ]
      };
    }
  },
  {
    id: 'p-mach', topic: 'mach', lvl: 2, t: 'Mach en altitude',
    gen: R => {
      const v = R.pick([600, 700, 900]), T1 = 288, T2 = 217;
      const c1 = Math.sqrt(1.4 * 287 * T1), c2 = Math.sqrt(1.4 * 287 * T2);
      return {
        ctx: `Un véhicule vole à ${v} m/s. Au sol, l’air est à 288 K ; à 11 km, à 217 K. Pour l’air : γ = 1,4 et R_spec = 287 J/(kg·K).`,
        steps: [
          { q: 'Vitesse du son au sol ?', a: c1, u: 'm/s', f: 'sound', how: `c = √(γ·R·T) = √(1,4 × 287 × 288) = ${f(c1)} m/s` },
          { q: 'Vitesse du son à 11 km ?', a: c2, u: 'm/s', f: 'sound', how: `c = √(1,4 × 287 × 217) = ${f(c2)} m/s` },
          { q: 'Nombre de Mach à 11 km ?', a: v / c2, u: '', f: 'mach', how: `M = v/c = ${v} / ${f(c2)} = ${f(v / c2, 3)} (contre ${f(v / c1, 3)} au sol)` }
        ]
      };
    }
  },
  {
    id: 'p-energie-orbite', topic: 'orbital', lvl: 2, t: 'L’énergie d’une orbite',
    gen: R => {
      const m = R.pick([1000, 5000, 20000]), v = 7670, h = 400000;
      return {
        ctx: `Un satellite de ${f(m)} kg circule à ${f(v)} m/s à 400 km d’altitude.`,
        steps: [
          { q: 'Quelle est son énergie cinétique ?', a: 0.5 * m * v * v, u: 'J', f: 'kinetic', how: `E_c = ½·m·v² = 0,5 × ${f(m)} × ${f(v)}² = ${f(0.5 * m * v * v)} J` },
          { q: 'Énergie potentielle pour le monter à 400 km avec g = 9,81 constant (approximation) ?', a: m * g * h, u: 'J', f: 'potential', how: `E_p ≈ m·g·h = ${f(m * g * h)} J. L’énergie cinétique est environ ${f(0.5 * v * v / (g * h), 2)} fois plus grande : atteindre l’orbite, c’est surtout aller vite, pas monter haut.` }
        ]
      };
    }
  },
  {
    id: 'p-puissance-jet', topic: 'poussee', lvl: 3, t: 'Puissance d’un jet',
    gen: R => {
      const md = R.pick([250, 400]), ve = R.pick([3000, 3300]);
      const P = 0.5 * md * ve * ve;
      return {
        ctx: `Un moteur éjecte ${md} kg/s à ${f(ve)} m/s.`,
        steps: [
          { q: 'Énergie cinétique emportée par seconde par les gaz (puissance du jet) ?', a: P, u: 'W', f: 'kinetic', how: `𝒫 = ½·ṁ·vₑ² = 0,5 × ${md} × ${f(ve)}² = ${f(P)} W, soit ${f(P / 1e9, 3)} GW` },
          { q: 'Poussée du moteur ?', a: md * ve, u: 'N', f: 'thrust', how: `F = ṁ·vₑ = ${f(md * ve)} N` }
        ]
      };
    }
  },
  {
    id: 'p-reservoir', topic: 'thermo', lvl: 2, t: 'Réservoir d’hélium',
    gen: R => {
      const V = R.pick([0.05, 0.1, 0.2]), p = R.pick([20, 30]) * 1e6, T = 300, M = 0.004;
      const n = p * V / (8.314 * T), m = n * M;
      return {
        ctx: `Une bouteille de pressurisation de ${f(V * 1000)} L contient de l’hélium (M = 4 g/mol) à ${f(p / 1e5)} bar et 300 K.`,
        steps: [
          { q: 'Combien de moles contient-elle ?', a: n, u: 'mol', f: 'idealgas', how: `n = pV/(RT) = ${f(p)} × ${f(V)} / (8,314 × 300) = ${f(n)} mol` },
          { q: 'Quelle masse d’hélium ?', a: m, u: 'kg', how: `m = n·M = ${f(n)} × 0,004 = ${f(m)} kg` },
          { q: 'Quelle pression si l’hélium refroidit à 200 K (volume constant) ?', a: p * 200 / 300, u: 'Pa', f: 'idealgas', how: `p/T constant : ${f(p)} × 200/300 = ${f(p * 2 / 3)} Pa` }
        ]
      };
    }
  },
  {
    id: 'p-chauffe', topic: 'thermo', lvl: 1, t: 'Chaleur absorbée par un liquide de refroidissement',
    gen: R => {
      const md = R.pick([20, 40, 60]), c = 2000, dT = R.pick([50, 80, 100]);
      return {
        ctx: `Un liquide de capacité thermique 2 000 J/(kg·K) circule à ${md} kg/s dans la paroi d’une chambre et s’échauffe de ${dT} K.`,
        steps: [
          { q: 'Chaleur absorbée par 1 kg de liquide ?', a: c * dT, u: 'J', f: 'heat', how: `Q = m·c·ΔT = 1 × 2 000 × ${dT} = ${f(c * dT)} J` },
          { q: 'Puissance thermique évacuée ?', a: md * c * dT, u: 'W', how: `𝒫 = ṁ·c·ΔT = ${md} × 2 000 × ${dT} = ${f(md * c * dT)} W, soit ${f(md * c * dT / 1e6, 3)} MW` }
        ]
      };
    }
  },
  {
    id: 'p-conduite', topic: 'thermo', lvl: 2, t: 'Écoulement dans une conduite d’alimentation',
    gen: R => {
      const d1 = 0.2, d2 = 0.1, v1 = R.pick([2, 3, 4]), rho = 1140, p1 = 400000;
      const A1 = Math.PI * d1 * d1 / 4, A2 = Math.PI * d2 * d2 / 4, v2 = A1 * v1 / A2, p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2);
      return {
        ctx: `De l’oxygène liquide (ρ = 1 140 kg/m³) s’écoule à ${v1} m/s dans une conduite de 20 cm de diamètre, qui se rétrécit à 10 cm. Pression en amont : 4 bar. Pas de frottement.`,
        steps: [
          { q: 'Débit massique ?', a: rho * A1 * v1, u: 'kg/s', f: 'massflow', how: `A₁ = π × 0,2²/4 = ${f(A1)} m² ; ṁ = ρ·A·v = ${f(rho * A1 * v1)} kg/s` },
          { q: 'Vitesse dans la partie étroite ?', a: v2, u: 'm/s', f: 'continuity', how: `Diamètre ÷2 → surface ÷4 → vitesse ×4 : v₂ = ${f(v2)} m/s` },
          { q: 'Pression dans la partie étroite ?', a: p2, u: 'Pa', f: 'bernoulli', how: `p₂ = p₁ + ½ρ(v₁² − v₂²) = ${f(p1)} + 0,5 × 1 140 × (${v1}² − ${f(v2)}²) = ${f(p2)} Pa` }
        ]
      };
    }
  },
  {
    id: 'p-reservoir-fond', topic: 'thermo', lvl: 2, t: 'Pression au fond d’un réservoir qui accélère',
    gen: R => {
      const h = R.pick([10, 15, 20]), rho = 810, p0 = 200000, a = R.pick([10, 20, 30]);
      return {
        ctx: `Un réservoir contient ${h} m de kérosène (ρ = 810 kg/m³), pressurisé à 2 bar en surface.`,
        steps: [
          { q: 'Pression au fond, fusée immobile au sol ?', a: p0 + rho * g * h, u: 'Pa', f: 'hydro', how: `p = p₀ + ρ·g·h = 200 000 + 810 × 9,81 × ${h} = ${f(p0 + rho * g * h)} Pa` },
          { q: `Pression au fond quand la fusée accélère à ${a} m/s² vers le haut ?`, a: p0 + rho * (g + a) * h, u: 'Pa', f: 'hydro', how: `La pesanteur apparente devient g + a = ${f(g + a)} m/s² : p = 200 000 + 810 × ${f(g + a)} × ${h} = ${f(p0 + rho * (g + a) * h)} Pa` }
        ]
      };
    }
  },
  {
    id: 'p-tuyere-altitude', topic: 'poussee', lvl: 3, t: 'Poussée au sol et dans le vide',
    gen: R => {
      const md = 250, ve = 2900, pe = R.pick([50000, 70000]), Ae = R.pick([1, 1.4]);
      const Fs = md * ve + (pe - 101325) * Ae, Fv = md * ve + pe * Ae;
      return {
        ctx: `Un moteur éjecte ${md} kg/s à ${f(ve)} m/s. Les gaz sortent à ${f(pe)} Pa d’une tuyère de ${f(Ae)} m² de section de sortie.`,
        steps: [
          { q: 'Poussée au niveau de la mer (pₐ = 101 325 Pa) ?', a: Fs, u: 'N', f: 'thrustp', how: `F = ṁvₑ + (pₑ − pₐ)Aₑ = ${f(md * ve)} + (${f(pe)} − 101 325) × ${f(Ae)} = ${f(Fs)} N` },
          { q: 'Poussée dans le vide (pₐ = 0) ?', a: Fv, u: 'N', f: 'thrustp', how: `F = ${f(md * ve)} + ${f(pe)} × ${f(Ae)} = ${f(Fv)} N` },
          { q: 'Gain relatif, en % ?', a: (Fv / Fs - 1) * 100, u: '%', tol: 0.03, how: `${f(Fv)} / ${f(Fs)} − 1 = ${f((Fv / Fs - 1) * 100, 3)} %` }
        ]
      };
    }
  },
  {
    id: 'p-detente', topic: 'thermo', lvl: 3, t: 'Refroidissement par détente',
    gen: R => {
      const T1 = R.pick([3000, 3300]), p1 = 7e6, p2 = R.pick([70000, 100000]), gm = 1.2;
      const T2 = T1 * Math.pow(p2 / p1, (gm - 1) / gm);
      return {
        ctx: `Des gaz de combustion (γ = 1,2) quittent la chambre à ${f(T1)} K et 70 bar, et se détendent de façon isentropique jusqu’à ${f(p2)} Pa.`,
        steps: [
          { q: 'Quel est le rapport de pression p₂/p₁ ?', a: p2 / p1, u: '', how: `${f(p2)} / ${f(p1)} = ${f(p2 / p1, 3)}` },
          { q: 'Quelle est la température en sortie ?', a: T2, u: 'K', f: 'isentropic', how: `T₂ = T₁·(p₂/p₁)^((γ−1)/γ) = ${f(T1)} × ${f(p2 / p1, 3)}^(0,2/1,2) = ${f(T2)} K. La chaleur s’est transformée en vitesse.` }
        ]
      };
    }
  },
  {
    id: 'p-iss', topic: 'orbital', lvl: 2, t: 'L’orbite de la station spatiale',
    gen: R => {
      const h = R.pick([400, 420]) * 1000, r = RE + h, v = Math.sqrt(MU / r), T = 2 * Math.PI * Math.sqrt(r ** 3 / MU);
      return {
        ctx: `Une station orbite à ${f(h / 1000)} km d’altitude. Rayon terrestre : 6 371 km. μ_Terre = 3,986 × 10¹⁴ m³/s².`,
        steps: [
          { q: 'Distance au centre de la Terre ?', a: r, u: 'm', how: `r = R_T + h = 6 371 000 + ${f(h)} = ${f(r)} m` },
          { q: 'Vitesse orbitale ?', a: v, u: 'm/s', f: 'vcirc', how: `v = √(μ/r) = √(3,986 × 10¹⁴ / ${f(r)}) = ${f(v)} m/s` },
          { q: 'Période orbitale, en minutes ?', a: T / 60, u: 'min', f: 'period', how: `T = 2π√(r³/μ) = ${f(T)} s = ${f(T / 60)} min` }
        ]
      };
    }
  },
  {
    id: 'p-liberation', topic: 'orbital', lvl: 2, t: 'Quitter la Terre',
    gen: R => {
      const h = R.pick([200, 400, 1000]) * 1000, r = RE + h;
      const vc = Math.sqrt(MU / r), ve = Math.sqrt(2 * MU / r);
      return {
        ctx: `Un vaisseau est en orbite circulaire à ${f(h / 1000)} km d’altitude (μ = 3,986 × 10¹⁴ m³/s², R_T = 6 371 km).`,
        steps: [
          { q: 'Vitesse orbitale actuelle ?', a: vc, u: 'm/s', f: 'vcirc', how: `v = √(μ/r) = ${f(vc)} m/s` },
          { q: 'Vitesse de libération à cette altitude ?', a: ve, u: 'm/s', f: 'vesc', how: `v_lib = √(2μ/r) = ${f(ve)} m/s` },
          { q: 'Δv minimal pour s’échapper (poussée brève dans le sens du mouvement) ?', a: ve - vc, u: 'm/s', how: `Δv = ${f(ve)} − ${f(vc)} = ${f(ve - vc)} m/s, soit (√2 − 1) ≈ 41 % de la vitesse orbitale.` }
        ]
      };
    }
  },
  {
    id: 'p-geo', topic: 'orbital', lvl: 3, t: 'L’orbite géostationnaire',
    gen: R => {
      const T = 86164, a = Math.cbrt(MU * (T / (2 * Math.PI)) ** 2);
      return {
        ctx: `Un satellite géostationnaire fait un tour en un jour sidéral (86 164 s), au-dessus de l’équateur. μ = 3,986 × 10¹⁴ m³/s².`,
        steps: [
          { q: 'Rayon de son orbite ?', a, u: 'm', f: 'period', how: `T = 2π√(a³/μ) → a = ∛(μ·(T/2π)²) = ${f(a)} m` },
          { q: 'Altitude au-dessus du sol, en km ?', a: (a - RE) / 1000, u: 'km', how: `${f(a)} − 6 371 000 = ${f(a - RE)} m ≈ ${f((a - RE) / 1000)} km` },
          { q: 'Vitesse orbitale ?', a: Math.sqrt(MU / a), u: 'm/s', f: 'vcirc', how: `v = √(μ/a) = ${f(Math.sqrt(MU / a))} m/s` }
        ]
      };
    }
  },
  {
    id: 'p-hohmann', topic: 'orbital', lvl: 4, t: 'Transfert de Hohmann',
    gen: R => {
      const r1 = RE + R.pick([300, 400]) * 1000, r2 = 42164000;
      const at = (r1 + r2) / 2;
      const v1 = Math.sqrt(MU / r1), vp = Math.sqrt(MU * (2 / r1 - 1 / at)), va = Math.sqrt(MU * (2 / r2 - 1 / at)), v2 = Math.sqrt(MU / r2);
      return {
        ctx: `On passe d’une orbite circulaire de rayon ${f(r1)} m à l’orbite géostationnaire (r = 42 164 km) par une ellipse de transfert tangente aux deux orbites. μ = 3,986 × 10¹⁴ m³/s².`,
        steps: [
          { q: 'Demi-grand axe de l’ellipse de transfert ?', a: at, u: 'm', how: `a = (r₁ + r₂)/2 = ${f(at)} m` },
          { q: 'Vitesse au périgée de l’ellipse ?', a: vp, u: 'm/s', f: 'visviva', how: `v = √(μ(2/r₁ − 1/a)) = ${f(vp)} m/s` },
          { q: 'Premier Δv (orbite basse → ellipse) ?', a: vp - v1, u: 'm/s', how: `v_circ basse = ${f(v1)} m/s ; Δv₁ = ${f(vp)} − ${f(v1)} = ${f(vp - v1)} m/s` },
          { q: 'Second Δv (ellipse → orbite géostationnaire) ?', a: v2 - va, u: 'm/s', how: `À l’apogée v = ${f(va)} m/s, v_GEO = ${f(v2)} m/s ; Δv₂ = ${f(v2 - va)} m/s. Total ≈ ${f(vp - v1 + v2 - va)} m/s (sans changement d’inclinaison).` }
        ]
      };
    }
  },
  {
    id: 'p-recul', topic: 'espace', lvl: 1, t: 'Un astronaute lance un outil',
    gen: R => {
      const M = R.pick([100, 120]), m = R.pick([2, 5]), v = R.pick([3, 4, 6]);
      return {
        ctx: `Un astronaute équipé (${M} kg), immobile hors de la station, lance un outil de ${m} kg à ${v} m/s.`,
        steps: [
          { q: 'Quantité de mouvement de l’outil ?', a: m * v, u: 'kg·m/s', f: 'momentum', how: `p = m·v = ${m} × ${v} = ${m * v} kg·m/s` },
          { q: 'Vitesse de recul de l’astronaute ?', a: m * v / M, u: 'm/s', f: 'momentum', how: `Conservation : M·V = m·v → V = ${m * v} / ${M} = ${f(m * v / M)} m/s, dans le sens opposé. C’est exactement le principe de la fusée.` }
        ]
      };
    }
  },
  {
    id: 'p-rcs', topic: 'espace', lvl: 2, t: 'Propulseurs d’attitude',
    gen: R => {
      const F = R.pick([200, 400, 440]), m = R.pick([5000, 8000, 12000]), dt = R.pick([5, 10, 20]);
      const dv = F * dt / m;
      return {
        ctx: `Un vaisseau de ${f(m)} kg allume un petit propulseur de ${F} N pendant ${dt} s, loin de toute planète.`,
        steps: [
          { q: 'Variation de vitesse obtenue ?', a: dv, u: 'm/s', f: 'impmom', how: `Δv = F·Δt/m = ${F} × ${dt} / ${f(m)} = ${f(dv)} m/s (la masse varie très peu ici)` },
          { q: 'Distance parcourue en une heure à cette vitesse supplémentaire ?', a: dv * 3600, u: 'm', f: 'avgspeed', how: `Sans frottement, la vitesse se conserve : d = ${f(dv)} × 3 600 = ${f(dv * 3600)} m` }
        ]
      };
    }
  },
  {
    id: 'p-eau', topic: 'ergols', lvl: 2, t: 'L’énergie de l’hydrogène',
    gen: R => {
      const mH = R.pick([2, 4, 6, 10, 20]);
      const n = mH / 0.002, mO = n / 2 * 0.032, Q = n * 241800, q = 241800 / 0.018, v = Math.sqrt(2 * q);
      return {
        ctx: `Un étage brûle ${mH} kg d’hydrogène H₂ (2 g/mol) avec de l’oxygène O₂ (32 g/mol) selon H₂ + ½ O₂ → H₂O. Chaque mole d’eau formée libère 241,8 kJ.`,
        steps: [
          { q: 'Combien de moles de H₂ cela représente-t-il ?', a: n, u: 'mol', f: 'moles', how: `n = m/M = ${mH} / 0,002 = ${f(n)} mol` },
          { q: 'Quelle masse d’oxygène faut-il pour tout brûler ?', a: mO, u: 'kg', f: 'ofstoich', how: `Il faut ½ mole d’O₂ par mole de H₂ : ${f(n / 2)} mol × 0,032 kg/mol = ${f(mO)} kg (rapport O/F = 8)` },
          { q: 'Quelle énergie la combustion libère-t-elle ?', a: Q, u: 'J', f: 'reacenth', how: `Q = n × 241 800 = ${f(n)} × 241 800 = ${f(Q)} J` },
          { q: 'Quelle serait la vitesse d’éjection maximale théorique si toute cette énergie devenait du mouvement ?', a: v, u: 'm/s', f: 'vemax', how: `Par kilogramme de mélange : q = 241 800 / 0,018 = ${f(q)} J/kg, puis vₑ = √(2q) = ${f(v)} m/s. Les vrais moteurs atteignent environ 85 % de cette valeur dans le vide.` }
        ]
      };
    }
  },
  {
    id: 'p-methane', topic: 'ergols', lvl: 3, t: 'Brûler du méthane',
    gen: R => {
      const mf = R.pick([100, 160, 200, 320, 400]);
      const n = mf / 0.016, OF = 2 * 0.032 / 0.016, mox = OF * mf, dH = -393500 - 2 * 241800 + 74600, Q = -dH * n;
      return {
        ctx: `Un moteur brûle du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Masses molaires : CH₄ 16 g/mol, O₂ 32 g/mol. Enthalpies de formation : CO₂ −393,5 kJ/mol, H₂O (gaz) −241,8 kJ/mol, CH₄ −74,6 kJ/mol, O₂ 0.`,
        steps: [
          { q: 'Quel est le rapport de mélange O/F stœchiométrique ?', a: OF, u: '', f: 'ofstoich', how: 'O/F = 2 × 32 / (1 × 16) = 4' },
          { q: `Quelle masse d’oxygène faut-il pour brûler ${mf} kg de méthane ?`, a: mox, u: 'kg', f: 'ofstoich', how: `m_ox = O/F × m_f = 4 × ${mf} = ${f(mox)} kg` },
          { q: 'Quelle est l’enthalpie de réaction par mole de méthane ?', a: dH, u: 'J/mol', f: 'reacenth', how: `ΔH = (−393 500 − 2 × 241 800) − (−74 600) = ${f(dH)} J/mol. Négatif : de la chaleur est libérée.` },
          { q: `Quelle énergie libèrent les ${mf} kg de méthane ?`, a: Q, u: 'J', f: 'moles', how: `n = ${mf} / 0,016 = ${f(n)} mol, puis Q = ${f(n)} × 802 500 = ${f(Q)} J` }
        ]
      };
    }
  },
  {
    id: 'p-choix', topic: 'ergols', lvl: 3, t: 'Quel ergol pour quel étage ?',
    gen: R => {
      const V = R.pick([100, 200, 300, 500]);
      const rk = 1025, Ik = 300, rh = 280, Ih = 390;
      const vr = Math.sqrt(3000 / 3680 * 0.022 / 0.009), Mk = rk * V, Mh = rh * V, Ik2 = rk * Ik, Ih2 = rh * Ih;
      return {
        ctx: `On compare deux couples pour remplir ${V} m³ de réservoirs. Kérosène + oxygène : T<sub>c</sub> ≈ 3 680 K, M ≈ 22 g/mol, ρ ≈ ${rk} kg/m³, Isp ≈ ${Ik} s. Hydrogène + oxygène : T<sub>c</sub> ≈ 3 000 K, M ≈ 9 g/mol, ρ ≈ ${rh} kg/m³, Isp ≈ ${Ih} s.`,
        steps: [
          { q: 'D’après √(T/M), combien de fois plus vite sortent les gaz de l’hydrogène ?', a: vr, u: '', f: 'velratio', how: `vₑ(H₂)/vₑ(kéro) = √(3 000/3 680 × 22/9) = ${f(vr, 3)}` },
          { q: 'Quelle masse de mélange kérosène-oxygène tient dans les réservoirs ?', a: Mk, u: 'kg', f: 'density', how: `m = ρ·V = ${rk} × ${V} = ${f(Mk)} kg, contre ${f(Mh)} kg seulement pour l’hydrogène` },
          { q: 'Quelle est l’impulsion volumique du kérosène ?', a: Ik2, u: 'kg·s/m³', f: 'densimp', how: `I_d = ρ·Isp = ${rk} × ${Ik} = ${f(Ik2)} kg·s/m³, contre ${rh} × ${Ih} = ${f(Ih2)} pour l’hydrogène. Par mètre cube, le kérosène est ${f(Ik2 / Ih2, 3)} fois meilleur : parfait pour un premier étage. L’hydrogène, plus efficace par kilogramme, brille sur les étages supérieurs.` }
        ]
      };
    }
  }
];
A.PROBLEMS.push(
  {
    id: 'p-telemesure', topic: 'donnees', lvl: 2, t: 'Le budget de données d’une fusée-sonde',
    gen: R => {
      const N = R.pick([6, 8, 10, 12]), nb = R.pick([12, 16, 24]), fe = R.pick([50, 100, 200]), t = R.pick([300, 600, 900]);
      const D = N * nb * fe, oct = D * t / 8, B = D / 4;
      return {
        ctx: `Une fusée-sonde lit ${N} voies de mesure codées sur ${nb} bits, ${fe} fois par seconde. Le vol et la descente sous parachute durent ${t} s.`,
        steps: [
          { q: 'Quel débit de télémesure faut-il, sans compter les en-têtes des paquets ?', a: D, u: 'bit/s', f: 'datarate', how: `D = N<sub>c</sub> × n<sub>b</sub> × f<sub>e</sub> = ${N} × ${nb} × ${fe} = ${f(D)} bit/s` },
          { q: 'Quel volume de données faut-il stocker à bord, en octets ?', a: oct, u: 'octets', f: 'datavol', how: `Q = D × t = ${f(D)} × ${t} = ${f(D * t)} bits, soit ${f(oct)} octets après division par 8` },
          { q: 'Avec un rapport signal sur bruit de 15, quelle largeur de bande minimale faut-il d’après Shannon ?', a: B, u: 'Hz', f: 'shannon', how: `C = B × log₂(1 + 15) = 4 × B. Il faut 4 × B ≥ ${f(D)} bit/s, donc B ≥ ${f(B)} Hz. En pratique, on garde une bonne marge.` }
        ]
      };
    }
  },
  {
    id: 'p-liaison', topic: 'donnees', lvl: 3, t: 'La télémesure arrivera-t-elle au sol ?',
    gen: R => {
      const fq = R.pick([433e6, 868e6, 2.2e9]), dkm = R.pick([5, 10, 20, 50]), Gr = R.pick([10, 20]);
      const lab = { 433e6: '433 MHz', 868e6: '868 MHz', 2.2e9: '2,2 GHz' }[fq];
      const d = dkm * 1000, lam = 299792458 / fq, L = 20 * Math.log10(4 * Math.PI * d / lam);
      const Pr = 0.1 * 1 * Gr * (lam / (4 * Math.PI * d)) ** 2, dbm = 10 * Math.log10(Pr / 0.001);
      return {
        ctx: `Une fusée émet sa télémesure avec 0,1 W à ${lab}, par une antenne de gain 1. Au sol, l’antenne de réception a un gain de ${Gr}. La fusée se trouve à ${dkm} km.`,
        steps: [
          { q: 'Quelle est la longueur d’onde ?', a: lam, u: 'm', f: 'wavelength', how: `λ = c/f = 299 792 458 / ${f(fq)} = ${f(lam)} m` },
          { q: 'Quel est l’affaiblissement en espace libre ?', a: L, u: 'dB', f: 'fspl', how: `L = 20 × log(4π × ${f(d)} / ${f(lam)}) = ${f(L)} dB` },
          { q: 'Quelle puissance reçoit l’antenne du sol, en dBm ?', a: dbm, u: 'dBm', f: 'friis', how: `P<sub>r</sub> = P<sub>e</sub>·G<sub>e</sub>·G<sub>r</sub>·(λ/4πd)² = ${f(Pr)} W, soit 10 × log(P<sub>r</sub> / 0,001) = ${f(dbm)} dBm. En décibels : 20 dBm + 0 dB + ${f(10 * Math.log10(Gr))} dB − ${f(L)} dB. Un bon récepteur décode encore −110 dBm : la liaison passe largement.` }
        ]
      };
    }
  }
);
A.PX = Object.fromEntries(A.PROBLEMS.map(p => [p.id, p]));
A.rng = {
  pick: a => a[Math.floor(Math.random() * a.length)],
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1))
};
}
