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
    id: 'l-debit', part: 'donnees', lvl: 1, t: 'Le budget de télémesure',
    sum: 'Calculer le débit et le volume des données qu’une fusée doit envoyer au sol.',
    intro: `<p>Pendant le vol, l’ordinateur de bord lit ses capteurs plusieurs fois par seconde et envoie les mesures au sol par radio : c’est la <b>télémesure</b>. Avant de choisir la radio, on calcule le <b>débit</b> nécessaire, capteur par capteur :</p>
<p class="fx big">D = n<sub>b</sub> · f<sub>e</sub></p>
<p>Un capteur qui donne des mesures de 16 bits, 200 fois par seconde, produit 3 200 bit/s. On additionne tous les capteurs, puis on ajoute un surcoût pour les en-têtes des paquets : synchronisation, numéro, heure, code de contrôle.</p>
<p>Nouveautés de JavaScript dans ce chapitre :</p>
<ul><li><code>{ nom: "GPS", bits: 96, freq: 5 }</code> est un <b>objet</b> : plusieurs valeurs nommées. On lit une valeur avec <code>c.bits</code>.</li><li><code>[ … ]</code> est une <b>liste</b>. <code>for (const c of capteurs)</code> parcourt chacun de ses éléments.</li></ul>`,
    task: `<p>Remplace les trois <code>???</code> : le débit de chaque capteur, le débit total avec 20 % de surcoût pour les paquets, puis le volume en <b>octets</b> pour 300 s de vol (1 octet = 8 bits).</p>`,
    code: `const capteurs = [
  { nom: "pression", bits: 24, freq: 50 },
  { nom: "température", bits: 16, freq: 1 },
  { nom: "accélération x", bits: 16, freq: 200 },
  { nom: "accélération y", bits: 16, freq: 200 },
  { nom: "accélération z", bits: 16, freq: 200 },
  { nom: "GPS", bits: 96, freq: 5 }
]
const surcout = 0.2
const duree = 300

let total = 0
let numero = 1
for (const c of capteurs) {
  const debit = ???
  print(c.nom, ":", debit, "bit/s")
  trace("débit (bit/s)", numero, debit)
  total = total + debit
  numero = numero + 1
}

const avecPaquets = ???
const octets = ???

print("Débit utile :", total, "bit/s")
print("Avec les en-têtes :", avecPaquets, "bit/s")
print("Volume pour", duree, "s :", octets, "octets")
resultat("total", total)
resultat("radio", avecPaquets)
resultat("octets", octets)`,
    sol: `const capteurs = [
  { nom: "pression", bits: 24, freq: 50 },
  { nom: "température", bits: 16, freq: 1 },
  { nom: "accélération x", bits: 16, freq: 200 },
  { nom: "accélération y", bits: 16, freq: 200 },
  { nom: "accélération z", bits: 16, freq: 200 },
  { nom: "GPS", bits: 96, freq: 5 }
]
const surcout = 0.2
const duree = 300

let total = 0
let numero = 1
for (const c of capteurs) {
  const debit = c.bits * c.freq
  print(c.nom, ":", debit, "bit/s")
  trace("débit (bit/s)", numero, debit)
  total = total + debit
  numero = numero + 1
}

const avecPaquets = total * (1 + surcout)
const octets = avecPaquets * duree / 8

print("Débit utile :", total, "bit/s")
print("Avec les en-têtes :", avecPaquets, "bit/s")
print("Volume pour", duree, "s :", octets, "octets")
resultat("total", total)
resultat("radio", avecPaquets)
resultat("octets", octets)`,
    py: `capteurs = [
    {"nom": "pression", "bits": 24, "freq": 50},
    {"nom": "température", "bits": 16, "freq": 1},
    {"nom": "accélération x", "bits": 16, "freq": 200},
    {"nom": "accélération y", "bits": 16, "freq": 200},
    {"nom": "accélération z", "bits": 16, "freq": 200},
    {"nom": "GPS", "bits": 96, "freq": 5},
]
surcout = 0.2
duree = 300

total = 0
for c in capteurs:
    debit = c["bits"] * c["freq"]
    print(c["nom"], ":", debit, "bit/s")
    total = total + debit

avec_paquets = total * (1 + surcout)
octets = avec_paquets * duree / 8

print("Débit utile :", total, "bit/s")
print("Avec les en-têtes :", avec_paquets, "bit/s")
print("Volume pour", duree, "s :", octets, "octets")`,
    hints: ['Le débit d’un capteur : le nombre de bits d’une mesure, multiplié par le nombre de mesures par seconde.', 'const debit = c.bits * c.freq', 'Avec 20 % de plus : total * (1 + surcout). En octets : avecPaquets * duree / 8.'],
    want: [['total', 1e-9, 'le débit utile', 'bit/s'], ['radio', 1e-9, 'le débit avec les en-têtes', 'bit/s'], ['octets', 1e-9, 'le volume', 'octets']],
    plot: { x: 'capteur n°', y: 'débit (bit/s)' },
    learn: `<p>Le total, environ 13,6 kbit/s avec les en-têtes, tient dans une petite liaison radio. Les trois accéléromètres représentent à eux seuls 85 % du débit : en pratique, on envoie au sol une version allégée, avec moins de mesures par seconde, et on garde tout sur la carte mémoire de bord. C’est la formule <span class="fx">D = N<sub>c</sub> · n<sub>b</sub> · f<sub>e</sub></span>, appliquée capteur par capteur.</p>`
  },
  {
    id: 'l-capteur', part: 'donnees', lvl: 1, t: 'Des nombres bruts aux mesures',
    sum: 'Convertir les valeurs lues par le convertisseur en tension, en pression, puis en altitude.',
    intro: `<p>Un capteur de pression ne donne pas des pascals : il fournit une tension, que le <b>convertisseur analogique-numérique</b> transforme en un nombre entier N. Sur 12 bits, N va de 0 à 4 095.</p>
<p>Le programme de bord remonte la chaîne :</p>
<p class="fx big">U = N · V<sub>ref</sub> / 2<sup>n</sup> &nbsp;&nbsp; p = k · N + p<sub>z</sub> &nbsp;&nbsp; h = H · ln(p<sub>0</sub>/p)</p>
<p>La première formule donne la tension, la deuxième applique l’<b>étalonnage</b> du capteur, la troisième transforme la pression en altitude.</p>
<ul><li><code>bruts[i]</code> lit l’élément numéro i de la liste, en comptant à partir de 0 ; <code>bruts.length</code> donne le nombre d’éléments.</li><li><code>2 ** bits</code> calcule 2 puissance bits, et <code>log(x)</code> le logarithme népérien ln(x).</li></ul>`,
    task: `<p>Une mesure par seconde a été enregistrée pendant 10 s. Complète la tension, la pression et l’altitude de chaque mesure.</p>`,
    code: `const bits = 12
const vref = 3.3
const k = 25
const pz = 10000
const p0 = 101325
const H = 8000

const bruts = [3653, 3610, 3480, 3290, 3075, 2890, 2780, 2745, 2790, 2900]

let hmax = 0
for (let i = 0; i < bruts.length; i++) {
  const N = bruts[i]
  const tension = ???
  const p = ???
  const h = ???
  print("t =", i, "s   N =", N, "  U =", tension, "V   p =", p, "Pa   h =", h, "m")
  trace("altitude (m)", i, h)
  hmax = max(hmax, h)
  resultat("u", tension)
}

print("Altitude maximale :", hmax, "m")
resultat("hmax", hmax)`,
    sol: `const bits = 12
const vref = 3.3
const k = 25
const pz = 10000
const p0 = 101325
const H = 8000

const bruts = [3653, 3610, 3480, 3290, 3075, 2890, 2780, 2745, 2790, 2900]

let hmax = 0
for (let i = 0; i < bruts.length; i++) {
  const N = bruts[i]
  const tension = N * vref / 2 ** bits
  const p = k * N + pz
  const h = H * log(p0 / p)
  print("t =", i, "s   N =", N, "  U =", tension, "V   p =", p, "Pa   h =", h, "m")
  trace("altitude (m)", i, h)
  hmax = max(hmax, h)
  resultat("u", tension)
}

print("Altitude maximale :", hmax, "m")
resultat("hmax", hmax)`,
    py: `from math import log
import matplotlib.pyplot as plt

bits = 12
vref = 3.3
k = 25
pz = 10000
p0 = 101325
H = 8000

bruts = [3653, 3610, 3480, 3290, 3075, 2890, 2780, 2745, 2790, 2900]

hmax = 0
ts, hs = [], []
for i in range(len(bruts)):
    N = bruts[i]
    tension = N * vref / 2 ** bits
    p = k * N + pz
    h = H * log(p0 / p)
    print("t =", i, "s   N =", N, "  U =", tension, "V   p =", p, "Pa   h =", h, "m")
    ts.append(i)
    hs.append(h)
    hmax = max(hmax, h)

print("Altitude maximale :", hmax, "m")

plt.plot(ts, hs, marker="o")
plt.xlabel("t (s)")
plt.ylabel("altitude (m)")
plt.show()`,
    hints: ['La tension : N multiplié par vref, divisé par 2 ** bits.', 'const p = k * N + pz', 'const h = H * log(p0 / p)'],
    want: [['hmax', 1e-6, 'l’altitude maximale', 'm'], ['u', 1e-6, 'la tension de la dernière mesure', 'V']],
    plot: { x: 't (s)', y: 'altitude (m)' },
    learn: `<p>La première mesure donne exactement 101 325 Pa, soit 0 m : le capteur a été étalonné sur le pas de tir. L’altitude maximale, environ 2 030 m, est atteinte vers t = 7 s. Une marche du convertisseur vaut 25 Pa, soit environ 2 m d’altitude près du sol : c’est la <b>résolution</b> de cet altimètre. Pour faire mieux, on prend un convertisseur avec plus de bits.</p>`
  },
  {
    id: 'l-lissage', part: 'donnees', lvl: 2, t: 'Lisser le bruit d’un capteur',
    sum: 'Réduire le bruit des mesures avec une moyenne glissante, et mesurer le gain obtenu.',
    intro: `<p>Toute mesure tremble un peu : c’est le <b>bruit</b>. Pour le réduire, on remplace chaque mesure par la moyenne de ses voisines : c’est une <b>moyenne glissante</b>. Avec n mesures, le bruit est divisé par environ √n :</p>
<p class="fx big">σ<sub>moy</sub> = σ / √n</p>
<p>Le programme fabrique d’abord des mesures d’altitude bruitées avec un générateur pseudo-aléatoire : <code>hasard()</code> donne un nombre entre 0 et 1, toujours la même suite à chaque exécution, pour que la vérification soit possible.</p>
<ul><li><code>liste.push(x)</code> ajoute x à la fin d’une liste.</li><li><code>mesures.slice(a, b)</code> extrait les éléments de a jusqu’à b, b exclu.</li><li>Une <b>fonction</b> renvoie son résultat avec <code>return</code>.</li></ul>`,
    task: `<p>Chaque point lissé est la moyenne de 9 mesures : la mesure elle-même, les 4 d’avant et les 4 d’après. Complète la fonction <code>moyenne</code>, puis l’écart au carré entre la courbe lissée et la vraie altitude. Le programme calcule ensuite le bruit avant et après lissage : l’écart quadratique moyen.</p>`,
    code: `let graine = 42
function hasard() {
  graine = (graine * 16807) % 2147483647
  return graine / 2147483647
}

const dt = 0.05
const mesures = []
const vraies = []
for (let i = 0; i < 400; i++) {
  const t = i * dt
  const vraie = 150 * t - 4.905 * t * t
  vraies.push(vraie)
  mesures.push(vraie + 20 * (hasard() - 0.5))
}

function moyenne(liste) {
  let somme = 0
  for (const x of liste) somme = somme + x
  return ???
}

let ecartBrut = 0
let ecartLisse = 0
let compte = 0
for (let i = 4; i < mesures.length - 4; i++) {
  const lisse = moyenne(mesures.slice(i - 4, i + 5))
  ecartBrut = ecartBrut + (mesures[i] - vraies[i]) ** 2
  ecartLisse = ???
  compte = compte + 1
  trace("mesure brute", i * dt, mesures[i])
  trace("moyenne glissante", i * dt, lisse)
}

const bruitBrut = sqrt(ecartBrut / compte)
const bruitLisse = sqrt(ecartLisse / compte)
print("Bruit des mesures brutes :", bruitBrut, "m")
print("Bruit après lissage :", bruitLisse, "m")
print("Bruit divisé par", bruitBrut / bruitLisse)
resultat("brut", bruitBrut)
resultat("lisse", bruitLisse)`,
    sol: `let graine = 42
function hasard() {
  graine = (graine * 16807) % 2147483647
  return graine / 2147483647
}

const dt = 0.05
const mesures = []
const vraies = []
for (let i = 0; i < 400; i++) {
  const t = i * dt
  const vraie = 150 * t - 4.905 * t * t
  vraies.push(vraie)
  mesures.push(vraie + 20 * (hasard() - 0.5))
}

function moyenne(liste) {
  let somme = 0
  for (const x of liste) somme = somme + x
  return somme / liste.length
}

let ecartBrut = 0
let ecartLisse = 0
let compte = 0
for (let i = 4; i < mesures.length - 4; i++) {
  const lisse = moyenne(mesures.slice(i - 4, i + 5))
  ecartBrut = ecartBrut + (mesures[i] - vraies[i]) ** 2
  ecartLisse = ecartLisse + (lisse - vraies[i]) ** 2
  compte = compte + 1
  trace("mesure brute", i * dt, mesures[i])
  trace("moyenne glissante", i * dt, lisse)
}

const bruitBrut = sqrt(ecartBrut / compte)
const bruitLisse = sqrt(ecartLisse / compte)
print("Bruit des mesures brutes :", bruitBrut, "m")
print("Bruit après lissage :", bruitLisse, "m")
print("Bruit divisé par", bruitBrut / bruitLisse)
resultat("brut", bruitBrut)
resultat("lisse", bruitLisse)`,
    py: `from math import sqrt
import matplotlib.pyplot as plt

graine = 42
def hasard():
    global graine
    graine = (graine * 16807) % 2147483647
    return graine / 2147483647

dt = 0.05
mesures = []
vraies = []
for i in range(400):
    t = i * dt
    vraie = 150 * t - 4.905 * t * t
    vraies.append(vraie)
    mesures.append(vraie + 20 * (hasard() - 0.5))

def moyenne(liste):
    return sum(liste) / len(liste)

ecart_brut = 0
ecart_lisse = 0
compte = 0
ts, lisses = [], []
for i in range(4, len(mesures) - 4):
    lisse = moyenne(mesures[i - 4:i + 5])
    ecart_brut = ecart_brut + (mesures[i] - vraies[i]) ** 2
    ecart_lisse = ecart_lisse + (lisse - vraies[i]) ** 2
    compte = compte + 1
    ts.append(i * dt)
    lisses.append(lisse)

bruit_brut = sqrt(ecart_brut / compte)
bruit_lisse = sqrt(ecart_lisse / compte)
print("Bruit des mesures brutes :", bruit_brut, "m")
print("Bruit après lissage :", bruit_lisse, "m")
print("Bruit divisé par", bruit_brut / bruit_lisse)

plt.plot([i * dt for i in range(400)], mesures, label="mesure brute")
plt.plot(ts, lisses, label="moyenne glissante")
plt.xlabel("t (s)")
plt.ylabel("altitude (m)")
plt.legend()
plt.show()`,
    hints: ['La moyenne : la somme divisée par le nombre d’éléments, liste.length.', 'return somme / liste.length', 'ecartLisse = ecartLisse + (lisse - vraies[i]) ** 2'],
    want: [['brut', 1e-6, 'le bruit brut', 'm'], ['lisse', 1e-6, 'le bruit après lissage', 'm']],
    plot: { x: 't (s)', y: 'altitude (m)' },
    learn: `<p>Le bruit passe d’environ 5,5 m à environ 1,8 m : 3,1 fois moins, proche de √9 = 3, comme le prévoit σ/√n. Ici, la moyenne est <b>centrée</b> : elle utilise aussi des mesures futures. Un ordinateur de bord ne connaît que le passé, et sa moyenne décale la courbe d’une demi-fenêtre. Plus la fenêtre est longue, moins il reste de bruit, mais plus le retard grandit : c’est le compromis de tout filtrage.</p>`
  },
  {
    id: 'l-detecte', part: 'donnees', lvl: 2, t: 'Détecter l’apogée en temps réel',
    sum: 'Écrire la logique d’un ordinateur de bord qui reconnaît le sommet de la trajectoire malgré le bruit.',
    intro: `<p>Au sommet de sa trajectoire, une fusée-sonde doit ouvrir son parachute. L’ordinateur de bord doit donc reconnaître l’<b>apogée</b> en direct, à partir de mesures bruitées, sans connaître la suite.</p>
<p>Une méthode classique :</p>
<ol><li>lisser les 10 dernières mesures ;</li><li>retenir l’altitude lissée la plus haute, h<sub>max</sub> ;</li><li>compter les mesures consécutives nettement sous h<sub>max</sub>, de plus de 3 m ;</li><li>déclarer l’apogée quand ce compteur atteint 5.</li></ol>
<p>Exiger plusieurs mesures d’affilée évite qu’un seul pic de bruit déclenche une fausse détection.</p>
<ul><li><code>fenetre.shift()</code> retire le premier élément d’une liste : la fenêtre glisse.</li><li><code>break</code> sort immédiatement de la boucle.</li><li><code>if … else if … else</code> enchaîne plusieurs cas.</li></ul>`,
    task: `<p>Complète la condition « nettement sous le maximum » et la mise à jour du compteur.</p>`,
    code: `let graine = 7
function hasard() {
  graine = (graine * 16807) % 2147483647
  return graine / 2147483647
}

function moyenne(liste) {
  let somme = 0
  for (const x of liste) somme = somme + x
  return somme / liste.length
}

const dt = 0.05
const marge = 3
const fenetre = []
let hmax = -1000
let compteur = 0
let tDetection = -1

for (let i = 0; i < 600; i++) {
  const t = i * dt
  const mesure = 150 * t - 4.905 * t * t + 20 * (hasard() - 0.5)
  fenetre.push(mesure)
  if (fenetre.length > 10) fenetre.shift()
  const lisse = moyenne(fenetre)
  trace("altitude lissée (m)", t, lisse)

  if (lisse > hmax) {
    hmax = lisse
    compteur = 0
  } else if (???) {
    compteur = ???
  } else {
    compteur = 0
  }

  if (compteur >= 5) {
    tDetection = t
    break
  }
}

print("Apogée détectée à t =", tDetection, "s")
print("Altitude maximale lissée :", hmax, "m")
print("Vraie apogée à t =", 150 / 9.81, "s")
resultat("t", tDetection)
resultat("hmax", hmax)`,
    sol: `let graine = 7
function hasard() {
  graine = (graine * 16807) % 2147483647
  return graine / 2147483647
}

function moyenne(liste) {
  let somme = 0
  for (const x of liste) somme = somme + x
  return somme / liste.length
}

const dt = 0.05
const marge = 3
const fenetre = []
let hmax = -1000
let compteur = 0
let tDetection = -1

for (let i = 0; i < 600; i++) {
  const t = i * dt
  const mesure = 150 * t - 4.905 * t * t + 20 * (hasard() - 0.5)
  fenetre.push(mesure)
  if (fenetre.length > 10) fenetre.shift()
  const lisse = moyenne(fenetre)
  trace("altitude lissée (m)", t, lisse)

  if (lisse > hmax) {
    hmax = lisse
    compteur = 0
  } else if (lisse < hmax - marge) {
    compteur = compteur + 1
  } else {
    compteur = 0
  }

  if (compteur >= 5) {
    tDetection = t
    break
  }
}

print("Apogée détectée à t =", tDetection, "s")
print("Altitude maximale lissée :", hmax, "m")
print("Vraie apogée à t =", 150 / 9.81, "s")
resultat("t", tDetection)
resultat("hmax", hmax)`,
    py: `graine = 7
def hasard():
    global graine
    graine = (graine * 16807) % 2147483647
    return graine / 2147483647

def moyenne(liste):
    return sum(liste) / len(liste)

dt = 0.05
marge = 3
fenetre = []
hmax = -1000
compteur = 0
t_detection = -1

for i in range(600):
    t = i * dt
    mesure = 150 * t - 4.905 * t * t + 20 * (hasard() - 0.5)
    fenetre.append(mesure)
    if len(fenetre) > 10:
        fenetre.pop(0)
    lisse = moyenne(fenetre)

    if lisse > hmax:
        hmax = lisse
        compteur = 0
    elif lisse < hmax - marge:
        compteur = compteur + 1
    else:
        compteur = 0

    if compteur >= 5:
        t_detection = t
        break

print("Apogée détectée à t =", t_detection, "s")
print("Altitude maximale lissée :", hmax, "m")
print("Vraie apogée à t =", 150 / 9.81, "s")`,
    hints: ['« Nettement sous le maximum » : lisse < hmax - marge.', 'Dans ce cas, le compteur augmente de 1 : compteur = compteur + 1.'],
    want: [['t', 1e-6, 'l’instant de détection', 's'], ['hmax', 1e-6, 'l’altitude maximale lissée', 'm']],
    plot: { x: 't (s)', y: 'altitude (m)' },
    learn: `<p>La vraie apogée a lieu à t = 150/9,81 ≈ 15,3 s. La détection arrive à 16,1 s, environ 0,8 s plus tard : c’est le prix de la sécurité contre le bruit. Les ordinateurs de vol réels combinent en plus l’accéléromètre et une minuterie de secours, pour ne jamais rater l’ouverture du parachute.</p>`
  },
  {
    id: 'l-paquet', part: 'donnees', lvl: 3, t: 'Fabriquer un paquet de télémesure',
    sum: 'Coder des mesures en octets, ajouter un code de contrôle, puis décoder et rejeter un paquet abîmé.',
    intro: `<p>La radio transmet des <b>octets</b> : des nombres entiers de 0 à 255. Pour envoyer une altitude de 1 234,5 m, on la transforme d’abord en entier (12 345 décimètres), puis on la coupe en deux octets :</p>
<p class="fx big">fort = ⌊x / 256⌋ &nbsp;&nbsp; faible = x mod 256 &nbsp;&nbsp; x = fort · 256 + faible</p>
<p>Deux octets codent un entier de 0 à 65 535. Pour une vitesse qui peut être négative, on ajoute 32 768 avant de coder, et on le retire au décodage.</p>
<p>Le paquet complet contient un octet de <b>synchronisation</b> (170) pour repérer le début, un numéro de paquet, les mesures, puis un <b>code de contrôle</b> : la somme des octets modulo 256. Si un octet est abîmé pendant le trajet, la somme ne correspond plus et le sol rejette le paquet.</p>
<ul><li><code>floor(x)</code> arrondit vers le bas, <code>a % b</code> donne le reste de la division de a par b.</li><li><code>[a, ...liste]</code> crée une nouvelle liste : a, suivi de tous les éléments de <code>liste</code>.</li><li><code>!==</code> signifie « différent de », et <code>null</code> veut dire « rien ».</li></ul>`,
    task: `<p>Complète les deux octets dans <code>versOctets</code>, puis la condition qui rejette un paquet dont le code de contrôle ne correspond pas.</p>`,
    code: `function versOctets(entier) {
  const fort = ???
  const faible = ???
  return [fort, faible]
}

function depuisOctets(fort, faible) {
  return fort * 256 + faible
}

function controle(octets) {
  let s = 0
  for (const o of octets) s = s + o
  return s % 256
}

function encoder(numero, altitude, vitesse) {
  const a = round(altitude * 10)
  const v = round(vitesse * 10) + 32768
  const corps = [numero, ...versOctets(a), ...versOctets(v)]
  return [170, ...corps, controle(corps)]
}

function decoder(paquet) {
  if (paquet[0] !== 170) return null
  const corps = paquet.slice(1, paquet.length - 1)
  if (???) return null
  return {
    numero: corps[0],
    altitude: depuisOctets(corps[1], corps[2]) / 10,
    vitesse: (depuisOctets(corps[3], corps[4]) - 32768) / 10
  }
}

const paquet = encoder(7, 1234.5, -56.7)
print("Paquet envoyé :", paquet.join(" "))
for (let i = 0; i < paquet.length; i++) trace("octets du paquet", i, paquet[i])

const recu = decoder(paquet)
print("Décodé : paquet", recu.numero, ", altitude", recu.altitude, "m, vitesse", recu.vitesse, "m/s")

const abime = paquet.slice()
abime[3] = abime[3] + 1
const rejete = decoder(abime) === null
print("Paquet abîmé :", rejete ? "rejeté" : "accepté, l'erreur est passée inaperçue")

resultat("alt", recu.altitude)
resultat("vit", recu.vitesse)
resultat("controle", paquet[paquet.length - 1])
resultat("rejet", rejete ? 1 : 0)`,
    sol: `function versOctets(entier) {
  const fort = floor(entier / 256)
  const faible = entier % 256
  return [fort, faible]
}

function depuisOctets(fort, faible) {
  return fort * 256 + faible
}

function controle(octets) {
  let s = 0
  for (const o of octets) s = s + o
  return s % 256
}

function encoder(numero, altitude, vitesse) {
  const a = round(altitude * 10)
  const v = round(vitesse * 10) + 32768
  const corps = [numero, ...versOctets(a), ...versOctets(v)]
  return [170, ...corps, controle(corps)]
}

function decoder(paquet) {
  if (paquet[0] !== 170) return null
  const corps = paquet.slice(1, paquet.length - 1)
  if (controle(corps) !== paquet[paquet.length - 1]) return null
  return {
    numero: corps[0],
    altitude: depuisOctets(corps[1], corps[2]) / 10,
    vitesse: (depuisOctets(corps[3], corps[4]) - 32768) / 10
  }
}

const paquet = encoder(7, 1234.5, -56.7)
print("Paquet envoyé :", paquet.join(" "))
for (let i = 0; i < paquet.length; i++) trace("octets du paquet", i, paquet[i])

const recu = decoder(paquet)
print("Décodé : paquet", recu.numero, ", altitude", recu.altitude, "m, vitesse", recu.vitesse, "m/s")

const abime = paquet.slice()
abime[3] = abime[3] + 1
const rejete = decoder(abime) === null
print("Paquet abîmé :", rejete ? "rejeté" : "accepté, l'erreur est passée inaperçue")

resultat("alt", recu.altitude)
resultat("vit", recu.vitesse)
resultat("controle", paquet[paquet.length - 1])
resultat("rejet", rejete ? 1 : 0)`,
    py: `def vers_octets(entier):
    return [entier // 256, entier % 256]

def depuis_octets(fort, faible):
    return fort * 256 + faible

def controle(octets):
    return sum(octets) % 256

def encoder(numero, altitude, vitesse):
    a = round(altitude * 10)
    v = round(vitesse * 10) + 32768
    corps = [numero] + vers_octets(a) + vers_octets(v)
    return bytes([170] + corps + [controle(corps)])

def decoder(paquet):
    if paquet[0] != 170:
        return None
    corps = paquet[1:-1]
    if controle(corps) != paquet[-1]:
        return None
    return {
        "numero": corps[0],
        "altitude": depuis_octets(corps[1], corps[2]) / 10,
        "vitesse": (depuis_octets(corps[3], corps[4]) - 32768) / 10,
    }

paquet = encoder(7, 1234.5, -56.7)
print("Paquet envoyé :", list(paquet))
recu = decoder(paquet)
print("Décodé :", recu)

abime = bytearray(paquet)
abime[3] = abime[3] + 1
print("Paquet abîmé :", "rejeté" if decoder(abime) is None else "accepté")`,
    hints: ['L’octet fort : floor(entier / 256). L’octet faible : le reste, entier % 256.', 'Pour vérifier, on recalcule controle(corps) et on le compare au dernier octet : paquet[paquet.length - 1].', 'if (controle(corps) !== paquet[paquet.length - 1]) return null'],
    want: [['alt', 1e-9, 'l’altitude décodée', 'm'], ['vit', 1e-9, 'la vitesse décodée', 'm/s'], ['controle', 1e-9, 'le code de contrôle', ''], ['rejet', 1e-9, 'le rejet du paquet abîmé (1 si rejeté)', '']],
    plot: { x: 'position dans le paquet', y: 'valeur de l’octet' },
    learn: `<p>7 octets suffisent pour une altitude au décimètre près et une vitesse au décimètre par seconde près. Le code de contrôle par somme est simple mais imparfait : deux erreurs qui se compensent passent inaperçues. Les vraies liaisons utilisent un <b>CRC</b>, un calcul plus élaboré qui repère presque toutes les erreurs, et souvent des codes correcteurs qui réparent les octets abîmés. Les programmeurs écrivent aussi <code>x &gt;&gt; 8</code> et <code>x &amp; 255</code> : c’est la même chose que ⌊x / 256⌋ et x mod 256, avec des opérations directement sur les bits.</p>`
  },
  {
    id: 'l-liaison', part: 'donnees', lvl: 3, t: 'Jusqu’où porte la radio ?',
    sum: 'Faire le bilan de liaison en décibels et trouver la portée de la télémesure.',
    intro: `<p>Le signal radio s’affaiblit avec la distance. Pour savoir jusqu’où la télémesure sera reçue, on fait un <b>bilan de liaison</b> en décibels : on additionne les gains et on retranche les pertes.</p>
<p class="fx big">P<sub>r</sub> = P<sub>e</sub> + G<sub>e</sub> + G<sub>r</sub> − pertes − L<sub>el</sub></p>
<p>Les puissances sont en <b>dBm</b> : 0 dBm = 1 mW et P(dBm) = 10·log<sub>10</sub>(P / 0,001 W). L’affaiblissement en espace libre vaut <span class="fx">L<sub>el</sub> = 20·log<sub>10</sub>(4πd/λ)</span>.</p>
<p>Le récepteur a une <b>sensibilité</b> : la puissance la plus faible qu’il sait décoder. La <b>marge</b> est l’écart entre la puissance reçue et cette sensibilité. On garde au moins 10 dB de marge pour encaisser une antenne mal orientée ou des interférences.</p>
<ul><li><code>log10(x)</code> est le logarithme décimal et <code>PI</code> vaut π.</li></ul>`,
    task: `<p>Complète la puissance émise en dBm et l’affaiblissement en espace libre. La boucle teste toutes les distances de 1 à 300 km et retient la plus grande qui garde 10 dB de marge.</p>`,
    code: `const f = 433e6
const c = 299792458
const Pe = 0.1
const Ge = 0
const Gr = 10
const pertes = 3
const sensibilite = -110
const margeVoulue = 10

const lam = c / f
const PeDbm = ???
let portee = 0

for (let d = 1000; d <= 300000; d = d + 1000) {
  const L = ???
  const Pr = PeDbm + Ge + Gr - pertes - L
  const marge = Pr - sensibilite
  trace("marge (dB)", d / 1000, marge)
  if (marge >= margeVoulue) portee = d
}

print("Longueur d'onde :", lam, "m")
print("Puissance émise :", PeDbm, "dBm")
print("Portée avec", margeVoulue, "dB de marge :", portee / 1000, "km")
resultat("pe", PeDbm)
resultat("portee", portee)`,
    sol: `const f = 433e6
const c = 299792458
const Pe = 0.1
const Ge = 0
const Gr = 10
const pertes = 3
const sensibilite = -110
const margeVoulue = 10

const lam = c / f
const PeDbm = 10 * log10(Pe / 0.001)
let portee = 0

for (let d = 1000; d <= 300000; d = d + 1000) {
  const L = 20 * log10(4 * PI * d / lam)
  const Pr = PeDbm + Ge + Gr - pertes - L
  const marge = Pr - sensibilite
  trace("marge (dB)", d / 1000, marge)
  if (marge >= margeVoulue) portee = d
}

print("Longueur d'onde :", lam, "m")
print("Puissance émise :", PeDbm, "dBm")
print("Portée avec", margeVoulue, "dB de marge :", portee / 1000, "km")
resultat("pe", PeDbm)
resultat("portee", portee)`,
    py: `from math import log10, pi
import matplotlib.pyplot as plt

f = 433e6
c = 299792458
Pe = 0.1
Ge = 0
Gr = 10
pertes = 3
sensibilite = -110
marge_voulue = 10

lam = c / f
Pe_dbm = 10 * log10(Pe / 0.001)
portee = 0
ds, marges = [], []

for d in range(1000, 300001, 1000):
    L = 20 * log10(4 * pi * d / lam)
    Pr = Pe_dbm + Ge + Gr - pertes - L
    marge = Pr - sensibilite
    ds.append(d / 1000)
    marges.append(marge)
    if marge >= marge_voulue:
        portee = d

print("Longueur d'onde :", lam, "m")
print("Puissance émise :", Pe_dbm, "dBm")
print("Portée avec", marge_voulue, "dB de marge :", portee / 1000, "km")

plt.plot(ds, marges)
plt.xlabel("distance (km)")
plt.ylabel("marge (dB)")
plt.show()`,
    hints: ['P(dBm) = 10 × log10(P / 0,001) : const PeDbm = 10 * log10(Pe / 0.001)', 'const L = 20 * log10(4 * PI * d / lam)'],
    want: [['pe', 1e-9, 'la puissance émise', 'dBm'], ['portee', 1e-9, 'la portée', 'm']],
    plot: { x: 'distance (km)', y: 'marge (dB)' },
    learn: `<p>Avec seulement 0,1 W, la portée dépasse 120 km. La courbe montre la règle à retenir : <b>doubler la distance coûte 6 dB</b>. Pour doubler la portée, il faut 4 fois plus de puissance, ou une antenne plus directive au sol, souvent plus simple. C’est exactement le même calcul pour les sondes interplanétaires, avec des antennes de 70 m et des récepteurs ultra-sensibles.</p>`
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
  ['Programmer les données de vol', ['s-telemesure', 'l-debit', 'l-capteur', 'l-lissage', 'l-detecte', 's-radio', 'l-paquet', 'l-liaison']],
  ['Simuler une fusée-sonde', ['l-allege', 'l-trainee', 'l-apogee', 'l-2d', 'l-etages']],
  ['Orbites', ['l-orbite']],
  ['Moteur idéalisé', ['l-mach', 'l-isp']],
  ['Sur ton ordinateur', ['s-python', 's-outils']]
];
}
