{
const A = window.A;

const ROCKET = `const g = 9.81
const F = 25000
const ve = 2000
const mdot = F / ve
const m0 = 1000
const mf = 400`;

const ROCKET_PY = `g = 9.81
F = 25000
ve = 2000
mdot = F / ve
m0 = 1000
mf = 400`;

A.LAB = [
  {
    id: 'l-chute', part: 'bases', lvl: 1, t: 'Ta première boucle de temps',
    sum: 'Faire tomber une bille pas à pas avec la méthode d’Euler.',
    intro: `<p>Un ordinateur ne résout pas le mouvement « d’un coup ». Il avance le temps par tout petits pas <span class="fx">dt</span> et, à chaque pas, il met à jour l’état de l’objet :</p>
<p class="fx big">v ← v + a · dt &nbsp;&nbsp;&nbsp; h ← h + v · dt</p>
<p>On répète ces deux lignes des milliers de fois dans une <b>boucle</b>. C’est la <b>méthode d’Euler</b>, la base de toutes les simulations de vol.</p>
<p>Quelques mots de JavaScript, le langage utilisé ici :</p>
<ul><li><code>const g = 9.81</code> crée une constante, <code>let v = 0</code> une variable qui pourra changer.</li><li><code>while (h &gt; 0) { … }</code> répète le bloc tant que la condition est vraie.</li><li><code>print(…)</code> écrit dans la console, <code>trace(nom, x, y)</code> ajoute un point à la courbe <i>nom</i>.</li></ul>`,
    task: `<p>Une bille tombe de 100 m, sans frottement. Remplace les deux <code>???</code> pour mettre à jour la vitesse, puis l’altitude. On compte la vitesse positive vers le haut : en tombant, elle devient négative.</p>`,
    code: `const g = 9.81
const dt = 0.001

let t = 0
let h = 100
let v = 0

while (h > 0) {
  v = ???
  h = ???
  t = t + dt
  trace("altitude (m)", t, h)
}

print("Temps de chute :", t, "s")
print("Vitesse à l'impact :", v, "m/s")
resultat("t", t)`,
    sol: `const g = 9.81
const dt = 0.001

let t = 0
let h = 100
let v = 0

while (h > 0) {
  v = v - g * dt
  h = h + v * dt
  t = t + dt
  trace("altitude (m)", t, h)
}

print("Temps de chute :", t, "s")
print("Vitesse à l'impact :", v, "m/s")
resultat("t", t)`,
    py: `import matplotlib.pyplot as plt

g = 9.81
dt = 0.001

t = 0
h = 100
v = 0
ts, hs = [], []

while h > 0:
    v = v - g * dt
    h = h + v * dt
    t = t + dt
    ts.append(t)
    hs.append(h)

print("Temps de chute :", t, "s")
print("Vitesse à l'impact :", v, "m/s")

plt.plot(ts, hs)
plt.xlabel("t (s)")
plt.ylabel("altitude (m)")
plt.show()`,
    hints: ['La gravité retire g × dt à la vitesse à chaque pas.', 'v = v - g * dt', 'L’altitude change de v × dt : h = h + v * dt'],
    want: [['t', 0.003, 'le temps de chute', 's']],
    plot: { x: 't (s)', y: 'altitude (m)' },
    learn: `<p>La formule exacte donne <span class="fx">t = √(2h/g) = 4,515 s</span>. Ta simulation retrouve ce résultat au millième près. Comparer à un cas dont on connaît la réponse, c’est la première façon de <b>valider</b> un programme.</p>`
  },
  {
    id: 'l-pas', part: 'bases', lvl: 1, t: 'Le pas de temps et la précision',
    sum: 'Mesurer l’erreur de la méthode d’Euler selon la taille du pas.',
    intro: `<p>Euler suppose que la vitesse ne change pas pendant <span class="fx">dt</span>. C’est faux, puisque la bille accélère. Il commet donc une petite erreur à chaque pas.</p>
<p>Plus <span class="fx">dt</span> est petit, plus l’erreur diminue, mais plus il faut de pas pour simuler la même durée. Choisir le pas de temps, c’est trouver le bon compromis entre précision et temps de calcul.</p>
<p>Le programme contient une <b>fonction</b> : <code>function chute(dt) { … return d }</code> simule 3 s de chute avec le pas <code>dt</code> et renvoie la distance parcourue. La boucle <code>for (const dt of [1, 0.5, …])</code> l’appelle pour plusieurs pas.</p>`,
    task: `<p>Complète la distance <b>exacte</b> parcourue en 3 s de chute libre, puis l’<b>erreur relative en pourcentage</b> de la simulation. La fonction <code>abs(x)</code> donne la valeur absolue.</p>`,
    code: `const g = 9.81
const duree = 3

function chute(dt) {
  let t = 0
  let d = 0
  let v = 0
  while (t < duree - dt / 2) {
    d = d + v * dt
    v = v + g * dt
    t = t + dt
  }
  return d
}

const exact = ???

for (const dt of [1, 0.5, 0.25, 0.1, 0.01]) {
  const d = chute(dt)
  const erreur = ???
  print("dt =", dt, "s   distance =", d, "m   erreur =", erreur, "%")
  trace("erreur (%)", dt, erreur)
  resultat("erreur", erreur)
}

resultat("exact", exact)`,
    sol: `const g = 9.81
const duree = 3

function chute(dt) {
  let t = 0
  let d = 0
  let v = 0
  while (t < duree - dt / 2) {
    d = d + v * dt
    v = v + g * dt
    t = t + dt
  }
  return d
}

const exact = 0.5 * g * duree * duree

for (const dt of [1, 0.5, 0.25, 0.1, 0.01]) {
  const d = chute(dt)
  const erreur = 100 * abs(d - exact) / exact
  print("dt =", dt, "s   distance =", d, "m   erreur =", erreur, "%")
  trace("erreur (%)", dt, erreur)
  resultat("erreur", erreur)
}

resultat("exact", exact)`,
    py: `import matplotlib.pyplot as plt

g = 9.81
duree = 3

def chute(dt):
    t = 0
    d = 0
    v = 0
    while t < duree - dt / 2:
        d = d + v * dt
        v = v + g * dt
        t = t + dt
    return d

exact = 0.5 * g * duree * duree
pas, erreurs = [], []

for dt in [1, 0.5, 0.25, 0.1, 0.01]:
    d = chute(dt)
    erreur = 100 * abs(d - exact) / exact
    print("dt =", dt, "s   distance =", d, "m   erreur =", erreur, "%")
    pas.append(dt)
    erreurs.append(erreur)

plt.plot(pas, erreurs, "o-")
plt.xlabel("dt (s)")
plt.ylabel("erreur (%)")
plt.show()`,
    hints: ['En chute libre depuis le repos, la distance vaut ½ · g · t².', 'const exact = 0.5 * g * duree * duree', 'Erreur relative en % : 100 × |d − exact| / exact, soit 100 * abs(d - exact) / exact'],
    want: [['exact', 0.001, 'la distance exacte', 'm'], ['erreur', 0.01, 'l’erreur avec dt = 0,01 s', '%']],
    plot: { x: 'dt (s)', y: 'erreur (%)' },
    learn: `<p>Le graphique est une droite qui passe par zéro : l’erreur est <b>proportionnelle</b> à <span class="fx">dt</span>. Divise le pas par 10, l’erreur est divisée par 10. On dit que la méthode d’Euler est « d’ordre 1 ».</p><p>Les logiciels professionnels utilisent des méthodes d’ordre plus élevé, comme Runge-Kutta 4. Avec elles, diviser le pas par 10 divise l’erreur par 10 000.</p>`
  },
  {
    id: 'l-allege', part: 'fusee', lvl: 2, t: 'Une fusée qui s’allège',
    sum: 'Poussée, gravité et masse qui diminue : la première vraie simulation de fusée.',
    intro: `<p>On simule une petite fusée-sonde qui monte à la verticale, sans air pour l’instant. À chaque pas de temps :</p>
<ul><li>l’accélération vaut <span class="fx">a = F/m − g</span> (poussée moins poids, divisés par la masse) ;</li><li>le moteur brûle <span class="fx">ṁ · dt</span> kilogrammes d’ergols, donc <span class="fx">m ← m − ṁ · dt</span>.</li></ul>
<p>La fusée pèse 1 000 kg au départ, dont 600 kg d’ergols. Le moteur pousse 25 kN avec des gaz éjectés à 2 000 m/s, donc <span class="fx">ṁ = F/v<sub>e</sub> = 12,5 kg/s</span>.</p>`,
    task: `<p>Remplace les <code>???</code> : l’accélération, puis la nouvelle masse. Le programme compare ensuite la vitesse obtenue à Tsiolkovski moins les pertes par gravité.</p>`,
    code: ROCKET + `
const dt = 0.01

let t = 0
let h = 0
let v = 0
let m = m0

while (m > mf) {
  const a = ???
  v = v + a * dt
  h = h + v * dt
  m = ???
  t = t + dt
  trace("vitesse (m/s)", t, v)
}

const theorie = ve * log(m0 / mf) - g * t

print("Extinction à t =", t, "s, altitude", h / 1000, "km")
print("Vitesse simulée :", v, "m/s")
print("Tsiolkovski moins pertes par gravité :", theorie, "m/s")
resultat("v", v)`,
    sol: ROCKET + `
const dt = 0.01

let t = 0
let h = 0
let v = 0
let m = m0

while (m > mf) {
  const a = F / m - g
  v = v + a * dt
  h = h + v * dt
  m = m - mdot * dt
  t = t + dt
  trace("vitesse (m/s)", t, v)
}

const theorie = ve * log(m0 / mf) - g * t

print("Extinction à t =", t, "s, altitude", h / 1000, "km")
print("Vitesse simulée :", v, "m/s")
print("Tsiolkovski moins pertes par gravité :", theorie, "m/s")
resultat("v", v)`,
    py: `from math import log
import matplotlib.pyplot as plt

` + ROCKET_PY + `
dt = 0.01

t = 0
h = 0
v = 0
m = m0
ts, vs = [], []

while m > mf:
    a = F / m - g
    v = v + a * dt
    h = h + v * dt
    m = m - mdot * dt
    t = t + dt
    ts.append(t)
    vs.append(v)

theorie = ve * log(m0 / mf) - g * t

print("Extinction à t =", t, "s, altitude", h / 1000, "km")
print("Vitesse simulée :", v, "m/s")
print("Tsiolkovski moins pertes par gravité :", theorie, "m/s")

plt.plot(ts, vs)
plt.xlabel("t (s)")
plt.ylabel("vitesse (m/s)")
plt.show()`,
    hints: ['La poussée accélère la fusée, la gravité la freine, et la masse m change à chaque tour.', 'const a = F / m - g', 'Pendant dt, le moteur consomme mdot × dt kilogrammes : m = m - mdot * dt'],
    want: [['v', 0.005, 'la vitesse à l’extinction', 'm/s']],
    plot: { x: 't (s)', y: 'vitesse (m/s)' },
    learn: `<p>Tsiolkovski promet <span class="fx">v<sub>e</sub> ln(m<sub>0</sub>/m<sub>f</sub>) = 1 833 m/s</span>. Mais pendant les 48 s de combustion, la gravité retire <span class="fx">g · t = 471 m/s</span> : ce sont les <b>pertes par gravité</b>. Il reste environ 1 362 m/s.</p><p>La courbe se cambre vers le haut : la fusée s’allège, donc la même poussée l’accélère de plus en plus.</p>`
  },
  {
    id: 'l-trainee', part: 'fusee', lvl: 2, t: 'L’air freine : traînée et Max-Q',
    sum: 'Ajouter l’atmosphère et trouver le moment où la structure souffre le plus.',
    intro: `<p>L’air freine la fusée avec la traînée <span class="fx">D = ½ ρ v² C<sub>d</sub> S</span>. La masse volumique de l’air diminue avec l’altitude. Un modèle simple suffit ici :</p>
<p class="fx big">ρ = 1,225 · e<sup>−h / 8500</sup></p>
<p>La <b>pression dynamique</b> <span class="fx">q = ½ ρ v²</span> mesure l’effort de l’air sur la structure. Elle grimpe avec la vitesse, puis s’effondre quand l’air se raréfie. Son maximum s’appelle le <b>Max-Q</b>.</p>
<p>En JavaScript, <code>exp(x)</code> calcule e<sup>x</sup> et <code>PI</code> vaut π.</p>`,
    task: `<p>Remplace les <code>???</code> : la masse volumique de l’air à l’altitude <code>h</code>, puis la traînée <code>D</code>. La fusée mesure 40 cm de diamètre, avec C<sub>d</sub> = 0,4.</p>`,
    code: ROCKET + `
const Cd = 0.4
const S = PI * 0.4 * 0.4 / 4
const dt = 0.01

let t = 0
let h = 0
let v = 0
let m = m0
let qmax = 0
let hq = 0

while (m > mf) {
  const rho = ???
  const D = ???
  const a = (F - D) / m - g
  v = v + a * dt
  h = h + v * dt
  m = m - mdot * dt
  t = t + dt
  const q = 0.5 * rho * v * v
  if (q > qmax) {
    qmax = q
    hq = h
  }
  trace("pression dynamique (kPa)", t, q / 1000)
}

print("Vitesse à l'extinction :", v, "m/s")
print("Max-Q :", qmax / 1000, "kPa à", hq / 1000, "km d'altitude")
resultat("v", v)
resultat("qmax", qmax)`,
    sol: ROCKET + `
const Cd = 0.4
const S = PI * 0.4 * 0.4 / 4
const dt = 0.01

let t = 0
let h = 0
let v = 0
let m = m0
let qmax = 0
let hq = 0

while (m > mf) {
  const rho = 1.225 * exp(-h / 8500)
  const D = 0.5 * rho * v * v * Cd * S
  const a = (F - D) / m - g
  v = v + a * dt
  h = h + v * dt
  m = m - mdot * dt
  t = t + dt
  const q = 0.5 * rho * v * v
  if (q > qmax) {
    qmax = q
    hq = h
  }
  trace("pression dynamique (kPa)", t, q / 1000)
}

print("Vitesse à l'extinction :", v, "m/s")
print("Max-Q :", qmax / 1000, "kPa à", hq / 1000, "km d'altitude")
resultat("v", v)
resultat("qmax", qmax)`,
    py: `from math import pi, exp
import matplotlib.pyplot as plt

` + ROCKET_PY + `
Cd = 0.4
S = pi * 0.4 * 0.4 / 4
dt = 0.01

t = 0
h = 0
v = 0
m = m0
qmax = 0
hq = 0
ts, qs = [], []

while m > mf:
    rho = 1.225 * exp(-h / 8500)
    D = 0.5 * rho * v * v * Cd * S
    a = (F - D) / m - g
    v = v + a * dt
    h = h + v * dt
    m = m - mdot * dt
    t = t + dt
    q = 0.5 * rho * v * v
    if q > qmax:
        qmax = q
        hq = h
    ts.append(t)
    qs.append(q / 1000)

print("Vitesse à l'extinction :", v, "m/s")
print("Max-Q :", qmax / 1000, "kPa à", hq / 1000, "km d'altitude")

plt.plot(ts, qs)
plt.xlabel("t (s)")
plt.ylabel("pression dynamique (kPa)")
plt.show()`,
    hints: ['Recopie le modèle d’atmosphère de l’explication : 1,225 multiplié par l’exponentielle de −h/8500.', 'const rho = 1.225 * exp(-h / 8500)', 'const D = 0.5 * rho * v * v * Cd * S'],
    want: [['v', 0.005, 'la vitesse à l’extinction', 'm/s'], ['qmax', 0.01, 'le Max-Q', 'Pa']],
    plot: { x: 't (s)', y: 'q (kPa)' },
    learn: `<p>La courbe monte, passe par un maximum puis redescend alors que la fusée continue d’accélérer : l’air devient trop rare pour freiner. Le Max-Q est le point de contrainte maximale. Les grands lanceurs réduisent souvent leur poussée juste avant de le franchir.</p><p>Compare la vitesse finale à celle du chapitre précédent : la différence, ce sont les <b>pertes par traînée</b>.</p>`
  },
  {
    id: 'l-apogee', part: 'fusee', lvl: 2, t: 'Extinction et apogée',
    sum: 'Gérer deux phases de vol avec une condition : propulsé, puis balistique.',
    intro: `<p>Quand les ergols sont épuisés, la poussée disparaît. La fusée continue pourtant de monter sur sa lancée : c’est le <b>vol balistique</b>. Elle atteint son point le plus haut, l’<b>apogée</b>, quand sa vitesse s’annule.</p>
<p>Le programme doit donc décider, à chaque pas, si le moteur pousse encore. C’est le rôle d’une condition :</p>
<p><code>if (condition) { … }</code> n’exécute le bloc que si la condition est vraie.</p>`,
    task: `<p>Remplace les <code>???</code> : la condition « il reste des ergols » (compare la masse <code>m</code> à la masse à vide <code>mf</code>), puis l’accélération, qui doit utiliser la poussée du moment et la traînée.</p>`,
    code: ROCKET + `
const Cd = 0.4
const S = PI * 0.4 * 0.4 / 4
const dt = 0.01

let t = 0
let h = 0
let v = 0
let m = m0
let tExt = 0

while (t < 1 || v > 0) {
  let poussee = 0
  if (???) {
    poussee = F
    m = m - mdot * dt
    tExt = t
  }
  const rho = 1.225 * exp(-h / 8500)
  const D = 0.5 * rho * v * v * Cd * S
  const a = ???
  v = v + a * dt
  h = h + v * dt
  t = t + dt
  trace("altitude (km)", t, h / 1000)
}

print("Extinction du moteur à t =", tExt, "s")
print("Apogée :", h / 1000, "km, atteinte à t =", t, "s")
resultat("apogee", h)
resultat("t", t)`,
    sol: ROCKET + `
const Cd = 0.4
const S = PI * 0.4 * 0.4 / 4
const dt = 0.01

let t = 0
let h = 0
let v = 0
let m = m0
let tExt = 0

while (t < 1 || v > 0) {
  let poussee = 0
  if (m > mf) {
    poussee = F
    m = m - mdot * dt
    tExt = t
  }
  const rho = 1.225 * exp(-h / 8500)
  const D = 0.5 * rho * v * v * Cd * S
  const a = (poussee - D) / m - g
  v = v + a * dt
  h = h + v * dt
  t = t + dt
  trace("altitude (km)", t, h / 1000)
}

print("Extinction du moteur à t =", tExt, "s")
print("Apogée :", h / 1000, "km, atteinte à t =", t, "s")
resultat("apogee", h)
resultat("t", t)`,
    py: `from math import pi, exp
import matplotlib.pyplot as plt

` + ROCKET_PY + `
Cd = 0.4
S = pi * 0.4 * 0.4 / 4
dt = 0.01

t = 0
h = 0
v = 0
m = m0
t_ext = 0
ts, hs = [], []

while t < 1 or v > 0:
    poussee = 0
    if m > mf:
        poussee = F
        m = m - mdot * dt
        t_ext = t
    rho = 1.225 * exp(-h / 8500)
    D = 0.5 * rho * v * v * Cd * S
    a = (poussee - D) / m - g
    v = v + a * dt
    h = h + v * dt
    t = t + dt
    ts.append(t)
    hs.append(h / 1000)

print("Extinction du moteur à t =", t_ext, "s")
print("Apogée :", h / 1000, "km, atteinte à t =", t, "s")

plt.plot(ts, hs)
plt.xlabel("t (s)")
plt.ylabel("altitude (km)")
plt.show()`,
    hints: ['Le moteur pousse tant que la masse est supérieure à la masse à vide.', 'if (m > mf)', 'const a = (poussee - D) / m - g'],
    want: [['apogee', 0.01, 'l’apogée', 'm'], ['t', 0.01, 'l’instant de l’apogée', 's']],
    plot: { x: 't (s)', y: 'altitude (km)' },
    learn: `<p>Le moteur ne fonctionne que pendant 48 s, mais la fusée monte encore longtemps après, en ralentissant sous l’effet de la gravité. La plus grande partie de l’altitude est gagnée sur la lancée.</p><p>La boucle <code>while (t &lt; 1 || v &gt; 0)</code> se lit « tant que t &lt; 1 s <b>ou</b> que la fusée monte ». La première partie évite de s’arrêter dès le départ, quand la vitesse vaut encore zéro.</p>`
  },
  {
    id: 'l-2d', part: 'fusee', lvl: 3, t: 'Une trajectoire en deux dimensions',
    sum: 'Vecteurs, composantes et virage gravitationnel.',
    intro: `<p>Une vraie fusée s’incline pour gagner de la vitesse horizontale. On décrit alors sa position par deux nombres <span class="fx">(x, y)</span> et sa vitesse aussi : <span class="fx">(v<sub>x</sub>, v<sub>y</sub>)</span>.</p>
<p>Dans un <b>virage gravitationnel</b>, la poussée reste alignée sur la vitesse. La gravité courbe peu à peu la trajectoire. La direction de la vitesse est donnée par <span class="fx">(v<sub>x</sub>/v, v<sub>y</sub>/v)</span>, avec <span class="fx">v = √(v<sub>x</sub>² + v<sub>y</sub>²)</span>. Comme la poussée et la traînée agissent toutes deux le long de la vitesse :</p>
<p class="fx big">a<sub>x</sub> = (P − D)/m · v<sub>x</sub>/v &nbsp;&nbsp; a<sub>y</sub> = (P − D)/m · v<sub>y</sub>/v − g</p>
<p>On lance la fusée avec une petite vitesse initiale inclinée à 80°. Ce modèle suppose une Terre plate et un g constant, ce qui convient pour un vol court.</p>`,
    task: `<p>Remplace les <code>???</code> par les deux composantes de l’accélération. La variable <code>poussee</code> vaut F tant que le moteur fonctionne, puis 0.</p>`,
    code: ROCKET + `
const Cd = 0.4
const S = PI * 0.4 * 0.4 / 4
const dt = 0.01
const angle = 80 * PI / 180

let t = 0
let x = 0
let y = 0
let vx = 30 * cos(angle)
let vy = 30 * sin(angle)
let m = m0
let ymax = 0

while (y >= 0) {
  let poussee = 0
  if (m > mf) {
    poussee = F
    m = m - mdot * dt
  }
  const v = sqrt(vx * vx + vy * vy)
  const rho = 1.225 * exp(-y / 8500)
  const D = 0.5 * rho * v * v * Cd * S
  const ax = ???
  const ay = ???
  vx = vx + ax * dt
  vy = vy + ay * dt
  x = x + vx * dt
  y = y + vy * dt
  t = t + dt
  ymax = max(ymax, y)
  trace("trajectoire", x / 1000, y / 1000)
}

print("Altitude maximale :", ymax / 1000, "km")
print("Retombée à", x / 1000, "km du pas de tir après", t, "s")
resultat("ymax", ymax)
resultat("portee", x)`,
    sol: ROCKET + `
const Cd = 0.4
const S = PI * 0.4 * 0.4 / 4
const dt = 0.01
const angle = 80 * PI / 180

let t = 0
let x = 0
let y = 0
let vx = 30 * cos(angle)
let vy = 30 * sin(angle)
let m = m0
let ymax = 0

while (y >= 0) {
  let poussee = 0
  if (m > mf) {
    poussee = F
    m = m - mdot * dt
  }
  const v = sqrt(vx * vx + vy * vy)
  const rho = 1.225 * exp(-y / 8500)
  const D = 0.5 * rho * v * v * Cd * S
  const ax = (poussee - D) / m * vx / v
  const ay = (poussee - D) / m * vy / v - g
  vx = vx + ax * dt
  vy = vy + ay * dt
  x = x + vx * dt
  y = y + vy * dt
  t = t + dt
  ymax = max(ymax, y)
  trace("trajectoire", x / 1000, y / 1000)
}

print("Altitude maximale :", ymax / 1000, "km")
print("Retombée à", x / 1000, "km du pas de tir après", t, "s")
resultat("ymax", ymax)
resultat("portee", x)`,
    py: `from math import pi, exp, sqrt, cos, sin
import matplotlib.pyplot as plt

` + ROCKET_PY + `
Cd = 0.4
S = pi * 0.4 * 0.4 / 4
dt = 0.01
angle = 80 * pi / 180

t = 0
x = 0
y = 0
vx = 30 * cos(angle)
vy = 30 * sin(angle)
m = m0
ymax = 0
xs, ys = [], []

while y >= 0:
    poussee = 0
    if m > mf:
        poussee = F
        m = m - mdot * dt
    v = sqrt(vx * vx + vy * vy)
    rho = 1.225 * exp(-y / 8500)
    D = 0.5 * rho * v * v * Cd * S
    ax = (poussee - D) / m * vx / v
    ay = (poussee - D) / m * vy / v - g
    vx = vx + ax * dt
    vy = vy + ay * dt
    x = x + vx * dt
    y = y + vy * dt
    t = t + dt
    ymax = max(ymax, y)
    xs.append(x / 1000)
    ys.append(y / 1000)

print("Altitude maximale :", ymax / 1000, "km")
print("Retombée à", x / 1000, "km du pas de tir après", t, "s")

plt.plot(xs, ys)
plt.axis("equal")
plt.xlabel("x (km)")
plt.ylabel("altitude (km)")
plt.show()`,
    hints: ['La force utile vaut poussee − D, divisée par m, puis projetée sur chaque axe avec vx/v ou vy/v.', 'const ax = (poussee - D) / m * vx / v', 'Sur l’axe vertical, on retire aussi la gravité : const ay = (poussee - D) / m * vy / v - g'],
    want: [['ymax', 0.01, 'l’altitude maximale', 'm'], ['portee', 0.02, 'la distance de retombée', 'm']],
    plot: { x: 'x (km)', y: 'altitude (km)', equal: true },
    learn: `<p>La trajectoire se courbe toute seule : la gravité tire la vitesse vers le bas et la poussée suit la vitesse. C’est ainsi que les lanceurs basculent en douceur vers l’horizontale, sans braquer brutalement leur moteur.</p><p>Essaie un angle de 85° ou de 70° et observe comment l’altitude maximale et la distance de retombée s’échangent.</p>`
  },
  {
    id: 'l-etages', part: 'fusee', lvl: 3, t: 'Pourquoi plusieurs étages ?',
    sum: 'Comparer un étage unique et deux étages, à masses égales.',
    intro: `<p>Un étage unique traîne sa structure vide jusqu’à la fin de la combustion. Avec deux étages, on <b>largue</b> le premier dès qu’il est vide : le second n’a plus à accélérer ce poids mort.</p>
<p>Pour isoler cet effet, on se place dans l’espace, sans gravité ni air. L’accélération vaut alors simplement <span class="fx">a = F/m</span>.</p>
<p>Les deux fusées emportent exactement les mêmes 30 t d’ergols et 3 t de structure, plus 1 t de charge utile. La version à deux étages répartit les ergols en 22 t et 8 t, et la structure en 2,2 t et 0,8 t. La fonction <code>bruler</code> simule une combustion et renvoie la masse restante.</p>`,
    task: `<p>Remplace les <code>???</code> : l’accélération dans l’espace, puis la masse de la fusée après largage du premier étage vide (2 200 kg).</p>`,
    code: `const ve = 3000
const dt = 0.01
const charge = 1000

let t = 0
let v = 0

function bruler(courbe, m, ergols, F) {
  const mdot = F / ve
  const mFin = m - ergols
  while (m > mFin) {
    const a = ???
    v = v + a * dt
    m = m - mdot * dt
    t = t + dt
    trace(courbe, t, v / 1000)
  }
  return m
}

bruler("un étage", charge + 3000 + 30000, 30000, 500000)
const vSeul = v

t = 0
v = 0
const apres1 = bruler("deux étages", charge + 800 + 8000 + 2200 + 22000, 22000, 500000)
const m2 = ???
bruler("deux étages", m2, 8000, 150000)
const vDeux = v

print("Un seul étage :", vSeul, "m/s")
print("Deux étages :", vDeux, "m/s")
print("Gain :", vDeux - vSeul, "m/s")
resultat("seul", vSeul)
resultat("deux", vDeux)`,
    sol: `const ve = 3000
const dt = 0.01
const charge = 1000

let t = 0
let v = 0

function bruler(courbe, m, ergols, F) {
  const mdot = F / ve
  const mFin = m - ergols
  while (m > mFin) {
    const a = F / m
    v = v + a * dt
    m = m - mdot * dt
    t = t + dt
    trace(courbe, t, v / 1000)
  }
  return m
}

bruler("un étage", charge + 3000 + 30000, 30000, 500000)
const vSeul = v

t = 0
v = 0
const apres1 = bruler("deux étages", charge + 800 + 8000 + 2200 + 22000, 22000, 500000)
const m2 = apres1 - 2200
bruler("deux étages", m2, 8000, 150000)
const vDeux = v

print("Un seul étage :", vSeul, "m/s")
print("Deux étages :", vDeux, "m/s")
print("Gain :", vDeux - vSeul, "m/s")
resultat("seul", vSeul)
resultat("deux", vDeux)`,
    py: `import matplotlib.pyplot as plt

ve = 3000
dt = 0.01
charge = 1000

t = 0
v = 0
courbes = {}

def bruler(courbe, m, ergols, F):
    global t, v
    mdot = F / ve
    m_fin = m - ergols
    ts, vs = courbes.setdefault(courbe, ([], []))
    while m > m_fin:
        a = F / m
        v = v + a * dt
        m = m - mdot * dt
        t = t + dt
        ts.append(t)
        vs.append(v / 1000)
    return m

bruler("un étage", charge + 3000 + 30000, 30000, 500000)
v_seul = v

t = 0
v = 0
apres1 = bruler("deux étages", charge + 800 + 8000 + 2200 + 22000, 22000, 500000)
m2 = apres1 - 2200
bruler("deux étages", m2, 8000, 150000)
v_deux = v

print("Un seul étage :", v_seul, "m/s")
print("Deux étages :", v_deux, "m/s")
print("Gain :", v_deux - v_seul, "m/s")

for nom, (ts, vs) in courbes.items():
    plt.plot(ts, vs, label=nom)
plt.legend()
plt.xlabel("t (s)")
plt.ylabel("vitesse (km/s)")
plt.show()`,
    hints: ['Sans gravité ni air, seule la poussée agit sur la fusée.', 'const a = F / m', 'const m2 = apres1 - 2200'],
    want: [['seul', 0.003, 'la vitesse de l’étage unique', 'm/s'], ['deux', 0.003, 'la vitesse avec deux étages', 'm/s']],
    plot: { x: 't (s)', y: 'vitesse (km/s)' },
    learn: `<p>Avec exactement les mêmes ergols et la même structure, les deux étages atteignent environ 8,2 km/s au lieu de 6,4 km/s. Tout le gain vient du largage des 2 200 kg de structure vide.</p><p>Tu peux vérifier avec Tsiolkovski : <span class="fx">3000 · ln(34000/4000) ≈ 6 420 m/s</span> pour l’étage unique, et la somme de deux termes pour la version à deux étages. C’est pourquoi presque tous les lanceurs orbitaux ont au moins deux étages.</p>`
  },
  {
    id: 'l-orbite', part: 'orbite', lvl: 3, t: 'Mettre un satellite en orbite',
    sum: 'Gravitation en 1/r² et intégration stable d’une orbite.',
    intro: `<p>Loin du sol, la gravité n’est plus constante : elle pointe vers le centre de la Terre et faiblit avec la distance. Avec <span class="fx">r = √(x² + y²)</span> et <span class="fx">μ = G · M<sub>Terre</sub></span>, ses composantes sont :</p>
<p class="fx big">a<sub>x</sub> = −μ · x / r³ &nbsp;&nbsp; a<sub>y</sub> = −μ · y / r³</p>
<p>On place un satellite à 400 km d’altitude et on le lance horizontalement à la vitesse circulaire <span class="fx">√(μ/r)</span>.</p>
<p>Le programme met à jour la vitesse, <b>puis</b> la position avec la nouvelle vitesse. Cette variante d’Euler, dite « semi-implicite », conserve très bien l’énergie : l’orbite reste fermée tour après tour.</p>`,
    task: `<p>Remplace les <code>???</code> par les deux composantes de l’accélération de gravité. La simulation couvre un peu plus d’une révolution, avec un pas d’une seconde.</p>`,
    code: `const mu = 3.986e14
const R = 6371000
const dt = 1

let x = R + 400000
let y = 0
let vx = 0
let vy = sqrt(mu / x)
let t = 0
let rmin = x
let rmax = x

for (let k = 0; k <= 360; k++) {
  trace("Terre", R * cos(k * PI / 180) / 1000, R * sin(k * PI / 180) / 1000)
}

while (t < 5600) {
  const r = sqrt(x * x + y * y)
  const ax = ???
  const ay = ???
  vx = vx + ax * dt
  vy = vy + ay * dt
  x = x + vx * dt
  y = y + vy * dt
  t = t + dt
  rmin = min(rmin, r)
  rmax = max(rmax, r)
  trace("satellite", x / 1000, y / 1000)
}

print("Vitesse de lancement :", sqrt(mu / (R + 400000)), "m/s")
print("Altitude minimale :", (rmin - R) / 1000, "km")
print("Altitude maximale :", (rmax - R) / 1000, "km")
resultat("rmin", rmin)
resultat("rmax", rmax)`,
    sol: `const mu = 3.986e14
const R = 6371000
const dt = 1

let x = R + 400000
let y = 0
let vx = 0
let vy = sqrt(mu / x)
let t = 0
let rmin = x
let rmax = x

for (let k = 0; k <= 360; k++) {
  trace("Terre", R * cos(k * PI / 180) / 1000, R * sin(k * PI / 180) / 1000)
}

while (t < 5600) {
  const r = sqrt(x * x + y * y)
  const ax = -mu * x / (r * r * r)
  const ay = -mu * y / (r * r * r)
  vx = vx + ax * dt
  vy = vy + ay * dt
  x = x + vx * dt
  y = y + vy * dt
  t = t + dt
  rmin = min(rmin, r)
  rmax = max(rmax, r)
  trace("satellite", x / 1000, y / 1000)
}

print("Vitesse de lancement :", sqrt(mu / (R + 400000)), "m/s")
print("Altitude minimale :", (rmin - R) / 1000, "km")
print("Altitude maximale :", (rmax - R) / 1000, "km")
resultat("rmin", rmin)
resultat("rmax", rmax)`,
    py: `from math import sqrt, cos, sin, pi
import matplotlib.pyplot as plt

mu = 3.986e14
R = 6371000
dt = 1

x = R + 400000
y = 0
vx = 0
vy = sqrt(mu / x)
t = 0
rmin = x
rmax = x
xs, ys = [], []

while t < 5600:
    r = sqrt(x * x + y * y)
    ax = -mu * x / r ** 3
    ay = -mu * y / r ** 3
    vx = vx + ax * dt
    vy = vy + ay * dt
    x = x + vx * dt
    y = y + vy * dt
    t = t + dt
    rmin = min(rmin, r)
    rmax = max(rmax, r)
    xs.append(x / 1000)
    ys.append(y / 1000)

print("Altitude minimale :", (rmin - R) / 1000, "km")
print("Altitude maximale :", (rmax - R) / 1000, "km")

terre_x = [R * cos(k * pi / 180) / 1000 for k in range(361)]
terre_y = [R * sin(k * pi / 180) / 1000 for k in range(361)]
plt.plot(terre_x, terre_y)
plt.plot(xs, ys)
plt.axis("equal")
plt.xlabel("x (km)")
plt.ylabel("y (km)")
plt.show()`,
    hints: ['L’accélération pointe vers le centre de la Terre : elle est de signe opposé à x (et à y).', 'Sa norme vaut μ/r², et x/r donne la part selon l’axe x : au total −μ · x / r³.', 'const ax = -mu * x / (r * r * r)'],
    want: [['rmin', 0.001, 'le rayon minimal', 'm'], ['rmax', 0.001, 'le rayon maximal', 'm']],
    extra: (R, ref) => {
      if (!(R.rmin > 0) || !(R.rmax > 0)) return null;
      if (R.rmin < 6371000) return 'Le satellite s’écrase sur la Terre : l’accélération est sans doute trop forte. Vérifie la puissance de r au dénominateur.';
      if (R.rmax > 2 * ref.rmax) return 'Le satellite s’échappe : la gravité est trop faible ou de mauvais signe. Elle doit pointer vers le centre, donc avoir un signe moins.';
      return null;
    },
    plot: { x: 'x (km)', y: 'y (km)', equal: true, colors: { Terre: '#2b7fd0', satellite: '--cy' } },
    learn: `<p>Le satellite tombe en permanence vers la Terre, mais il avance assez vite pour toujours la manquer : il fait le tour en environ 92 minutes.</p><p>Deux expériences à tenter :</p><ul><li>lance-le un peu plus vite (multiplie <code>vy</code> par 1,1) pour obtenir une ellipse ;</li><li>mets à jour la position <b>avant</b> la vitesse : avec cet Euler « naïf », l’orbite grossit à chaque tour, ce qui montre que l’ordre des lignes compte.</li></ul>`
  },
  {
    id: 'l-mach', part: 'moteur', lvl: 3, t: 'Le Mach de sortie d’une tuyère',
    sum: 'Résoudre une équation impossible à inverser, par dichotomie.',
    intro: `<p>Dans une tuyère idéale, le rapport de sections <span class="fx">ε = A<sub>e</sub>/A<sup>*</sup></span> (sortie sur col) fixe le nombre de Mach des gaz en sortie, selon la relation de cours :</p>
<p class="fx big">A/A<sup>*</sup> = (1/M) · [ 2/(γ+1) · (1 + (γ−1)/2 · M²) ]<sup>(γ+1) / (2(γ−1))</sup></p>
<p>On connaît ε et on cherche M, mais cette équation ne s’inverse pas à la main. On la résout donc numériquement, par <b>dichotomie</b> :</p>
<ol><li>on encadre la solution entre <code>bas</code> et <code>haut</code> ;</li><li>on teste le milieu : si son rapport de sections est trop petit, la solution est au-dessus, sinon en dessous ;</li><li>on garde la bonne moitié et on recommence.</li></ol>
<p>En JavaScript, <code>a ** b</code> signifie a<sup>b</sup>.</p>`,
    task: `<p>Remplace les <code>???</code> : d’abord la formule de <code>rapport(M)</code>, puis la condition qui indique que la solution est au-dessus du milieu. Le programme utilise γ = 1,2 et ε = 20.</p>`,
    code: `const gamma = 1.2
const eps = 20

function rapport(M) {
  return ???
}

let bas = 1
let haut = 20

for (let i = 0; i < 50; i++) {
  const milieu = (bas + haut) / 2
  if (???) {
    bas = milieu
  } else {
    haut = milieu
  }
  trace("milieu de l'encadrement", i, milieu)
}

const Me = (bas + haut) / 2
print("Mach de sortie :", Me)
print("Vérification, A/A* =", rapport(Me))
resultat("Me", Me)
resultat("r2", rapport(2))`,
    sol: `const gamma = 1.2
const eps = 20

function rapport(M) {
  return (1 / M) * ((2 / (gamma + 1)) * (1 + (gamma - 1) / 2 * M * M)) ** ((gamma + 1) / (2 * (gamma - 1)))
}

let bas = 1
let haut = 20

for (let i = 0; i < 50; i++) {
  const milieu = (bas + haut) / 2
  if (rapport(milieu) < eps) {
    bas = milieu
  } else {
    haut = milieu
  }
  trace("milieu de l'encadrement", i, milieu)
}

const Me = (bas + haut) / 2
print("Mach de sortie :", Me)
print("Vérification, A/A* =", rapport(Me))
resultat("Me", Me)
resultat("r2", rapport(2))`,
    py: `import matplotlib.pyplot as plt

gamma = 1.2
eps = 20

def rapport(M):
    return (1 / M) * ((2 / (gamma + 1)) * (1 + (gamma - 1) / 2 * M * M)) ** ((gamma + 1) / (2 * (gamma - 1)))

bas = 1
haut = 20
milieux = []

for i in range(50):
    milieu = (bas + haut) / 2
    if rapport(milieu) < eps:
        bas = milieu
    else:
        haut = milieu
    milieux.append(milieu)

Me = (bas + haut) / 2
print("Mach de sortie :", Me)
print("Vérification, A/A* =", rapport(Me))

plt.plot(milieux, "o-")
plt.xlabel("itération")
plt.ylabel("milieu de l'encadrement")
plt.show()`,
    hints: ['Écris la formule morceau par morceau : (1 / M) * ( … ) ** (exposant). Les parenthèses comptent.', 'Côté supersonique, le rapport de sections augmente avec M. Si rapport(milieu) est plus petit que eps, il faut un Mach plus grand.', 'if (rapport(milieu) < eps)'],
    want: [['r2', 0.001, 'le rapport de sections pour M = 2 (test de ta formule)', ''], ['Me', 0.001, 'le Mach de sortie', '']],
    plot: { x: 'itération', y: 'M' },
    learn: `<p>L’encadrement est divisé par deux à chaque tour. Après 50 tours, l’incertitude vaut 19/2⁵⁰, moins d’un cent-millième de milliardième. La dichotomie est lente mais ne se trompe jamais si la solution est bien encadrée au départ.</p><p>Le même problème a une deuxième solution, subsonique, entre 0 et 1 : un encadrement de départ entre 0,01 et 1 la trouverait.</p>`
  },
  {
    id: 'l-isp', part: 'moteur', lvl: 4, t: 'Performances idéales d’une tuyère',
    sum: 'Calculer la vitesse d’éjection idéale et voir les rendements décroissants.',
    intro: `<p>Une fois le Mach de sortie connu, la théorie de la détente isentropique donne le rapport de pressions entre la sortie et la chambre :</p>
<p class="fx big">p<sub>e</sub>/p<sub>c</sub> = (1 + (γ−1)/2 · M<sub>e</sub>²)<sup>−γ/(γ−1)</sup></p>
<p>Puis la vitesse d’éjection idéale :</p>
<p class="fx big">v<sub>e</sub> = √( 2γ/(γ−1) · R · T<sub>c</sub> · [1 − (p<sub>e</sub>/p<sub>c</sub>)<sup>(γ−1)/γ</sup>] )</p>
<p>On en déduit l’impulsion spécifique idéale <span class="fx">I<sub>sp</sub> = v<sub>e</sub>/g<sub>0</sub></span>. Les valeurs de γ, R et T<sub>c</sub> sont des valeurs génériques de manuel, choisies pour illustrer la théorie.</p>`,
    task: `<p>La fonction <code>machSortie</code> est celle du chapitre précédent. Remplace les <code>???</code> dans <code>isp(eps)</code> : le rapport de pressions <code>pr</code>, puis la vitesse d’éjection <code>ve</code>. Le programme trace l’I<sub>sp</sub> en fonction de ε.</p>`,
    code: `const gamma = 1.2
const R = 400
const Tc = 3300
const g0 = 9.80665

function rapport(M) {
  return (1 / M) * ((2 / (gamma + 1)) * (1 + (gamma - 1) / 2 * M * M)) ** ((gamma + 1) / (2 * (gamma - 1)))
}

function machSortie(eps) {
  let bas = 1
  let haut = 20
  for (let i = 0; i < 50; i++) {
    const milieu = (bas + haut) / 2
    if (rapport(milieu) < eps) bas = milieu
    else haut = milieu
  }
  return (bas + haut) / 2
}

function isp(eps) {
  const Me = machSortie(eps)
  const pr = ???
  const ve = ???
  return ve / g0
}

for (let eps = 2; eps <= 200; eps = eps + 2) {
  trace("Isp idéale (s)", eps, isp(eps))
}

print("eps = 10 :", isp(10), "s")
print("eps = 50 :", isp(50), "s")
print("eps = 200 :", isp(200), "s")
resultat("i10", isp(10))
resultat("i200", isp(200))`,
    sol: `const gamma = 1.2
const R = 400
const Tc = 3300
const g0 = 9.80665

function rapport(M) {
  return (1 / M) * ((2 / (gamma + 1)) * (1 + (gamma - 1) / 2 * M * M)) ** ((gamma + 1) / (2 * (gamma - 1)))
}

function machSortie(eps) {
  let bas = 1
  let haut = 20
  for (let i = 0; i < 50; i++) {
    const milieu = (bas + haut) / 2
    if (rapport(milieu) < eps) bas = milieu
    else haut = milieu
  }
  return (bas + haut) / 2
}

function isp(eps) {
  const Me = machSortie(eps)
  const pr = (1 + (gamma - 1) / 2 * Me * Me) ** (-gamma / (gamma - 1))
  const ve = sqrt(2 * gamma / (gamma - 1) * R * Tc * (1 - pr ** ((gamma - 1) / gamma)))
  return ve / g0
}

for (let eps = 2; eps <= 200; eps = eps + 2) {
  trace("Isp idéale (s)", eps, isp(eps))
}

print("eps = 10 :", isp(10), "s")
print("eps = 50 :", isp(50), "s")
print("eps = 200 :", isp(200), "s")
resultat("i10", isp(10))
resultat("i200", isp(200))`,
    py: `from math import sqrt
import matplotlib.pyplot as plt

gamma = 1.2
R = 400
Tc = 3300
g0 = 9.80665

def rapport(M):
    return (1 / M) * ((2 / (gamma + 1)) * (1 + (gamma - 1) / 2 * M * M)) ** ((gamma + 1) / (2 * (gamma - 1)))

def mach_sortie(eps):
    bas, haut = 1, 20
    for i in range(50):
        milieu = (bas + haut) / 2
        if rapport(milieu) < eps:
            bas = milieu
        else:
            haut = milieu
    return (bas + haut) / 2

def isp(eps):
    Me = mach_sortie(eps)
    pr = (1 + (gamma - 1) / 2 * Me * Me) ** (-gamma / (gamma - 1))
    ve = sqrt(2 * gamma / (gamma - 1) * R * Tc * (1 - pr ** ((gamma - 1) / gamma)))
    return ve / g0

rapports = list(range(2, 201, 2))
valeurs = [isp(e) for e in rapports]

print("eps = 10 :", isp(10), "s")
print("eps = 50 :", isp(50), "s")
print("eps = 200 :", isp(200), "s")

plt.plot(rapports, valeurs)
plt.xlabel("rapport de sections ε")
plt.ylabel("Isp idéale (s)")
plt.show()`,
    hints: ['Recopie la formule du rapport de pressions avec Me : (1 + (gamma - 1) / 2 * Me * Me) ** (exposant).', 'const pr = (1 + (gamma - 1) / 2 * Me * Me) ** (-gamma / (gamma - 1))', 'const ve = sqrt(2 * gamma / (gamma - 1) * R * Tc * (1 - pr ** ((gamma - 1) / gamma)))'],
    want: [['i10', 0.002, 'l’Isp pour ε = 10', 's'], ['i200', 0.002, 'l’Isp pour ε = 200', 's']],
    plot: { x: 'ε', y: 'Isp (s)' },
    learn: `<p>La courbe s’aplatit : passer de ε = 10 à 50 rapporte bien plus que passer de 50 à 200, alors que la tuyère devient énorme et lourde. Il existe une limite théorique, atteinte pour une détente infinie : <span class="fx">√(2γ/(γ−1) · R · T<sub>c</sub>)/g<sub>0</sub></span>.</p><p>Au sol, l’air extérieur limite la détente utile. Les moteurs de premier étage ont donc des tuyères courtes, ceux qui fonctionnent dans le vide de très grandes. Ce modèle idéal ignore les pertes réelles : frottements, combustion incomplète, écoulement non parallèle.</p>`
  }
];

A.LABX = Object.fromEntries(A.LAB.map(c => [c.id, c]));

A.LAB_PLAN = [
  ['Avant de coder', ['s-methode']],
  ['Les bases', ['l-chute', 'l-pas']],
  ['Simuler une fusée-sonde', ['l-allege', 'l-trainee', 'l-apogee', 'l-2d', 'l-etages']],
  ['Orbites', ['l-orbite']],
  ['Moteur idéalisé', ['l-mach', 'l-isp']],
  ['Sur ton ordinateur', ['s-python', 's-outils']]
];
}
