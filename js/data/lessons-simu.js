{
const A = window.A;
A.LESSONS = A.LESSONS || [];
A.LESSONS.push(
  {
    id: 's-methode', mod: 'simu', lvl: 1, t: 'Comment un ordinateur simule une fusée',
    sum: 'État, pas de temps, méthode d’Euler et vérification : les idées de toute simulation.',
    body: `<p>Une équation comme <span class="fx">a = F/m − g</span> dit comment la vitesse <i>change</i>. Quand la poussée, la masse, la gravité et l’air varient tous en même temps, on ne sait plus résoudre le problème à la main. L’ordinateur le contourne : il avance le temps par petits pas.</p>
<h4>L’état du système</h4>
<p>À chaque instant, la fusée est décrite par quelques nombres : le temps t, l’altitude h, la vitesse v et la masse m. C’est son <b>état</b>. Simuler, c’est calculer l’état suivant à partir de l’état actuel, encore et encore.</p>
<h4>La méthode d’Euler</h4>
<p>Pendant un pas de temps très court <span class="fx">dt</span>, on fait comme si l’accélération restait constante :</p>
<p class="fx big">v ← v + a · dt &nbsp;&nbsp; h ← h + v · dt &nbsp;&nbsp; m ← m − ṁ · dt</p>
<p>On répète ces lignes dans une <b>boucle</b>. Avec dt = 0,01 s, 100 s de vol représentent 10 000 pas, soit une fraction de seconde pour un ordinateur.</p>
<h4>Le choix du pas de temps</h4>
<p>Euler commet une petite erreur à chaque pas, car en réalité l’accélération change pendant dt. Diviser dt par 10 divise l’erreur par 10 environ : on dit que la méthode est « d’ordre 1 ». Les logiciels professionnels utilisent des méthodes plus fines, comme <b>Runge-Kutta d’ordre 4</b> (RK4). Elle évalue l’accélération quatre fois par pas, et diviser dt par 10 divise alors l’erreur par 10 000.</p>
<h4>Vérifier une simulation</h4>
<ul><li><b>Cas connu :</b> sans air ni gravité, la vitesse finale doit valoir <span class="fx">v<sub>e</sub> ln(m<sub>0</sub>/m<sub>f</sub>)</span>.</li><li><b>Convergence :</b> en divisant dt par 2, le résultat ne doit presque plus changer.</li><li><b>Conservation :</b> en orbite sans frottement, l’énergie doit rester constante.</li><li><b>Ordres de grandeur et unités :</b> 10<sup>6</sup> m/s pour une fusée-sonde trahit une erreur.</li></ul>
<h4>Les ingrédients d’une simulation de vol</h4>
<p>Une simulation de vol combine plusieurs modèles :</p>
<ul><li>un modèle de <b>poussée</b> et de débit ;</li><li>un modèle d’<b>atmosphère</b>, qui donne ρ selon l’altitude ;</li><li>un modèle <b>aérodynamique</b>, avec le coefficient C<sub>d</sub> ;</li><li>un modèle de <b>gravité</b>, constante ou en 1/r² ;</li><li>un <b>intégrateur</b>, comme Euler ou RK4.</li></ul>
<p>Le résultat ne vaut pas mieux que le plus faible de ces modèles.</p>`,
    quiz: [
      { q: 'Avec la méthode d’Euler, comment calcule-t-on la nouvelle vitesse ?', o: ['v + a · dt', 'v · dt', 'a + v · dt', 'v / dt'], a: 0, w: 'Pendant dt, l’accélération change la vitesse de a · dt.' },
      { q: 'On divise le pas de temps par 10 avec la méthode d’Euler. L’erreur est environ…', o: ['divisée par 10', 'divisée par 100', 'inchangée', 'multipliée par 10'], a: 0, w: 'Euler est d’ordre 1 : l’erreur est proportionnelle à dt.' },
      { q: 'Avec dt = 0,01 s, combien de pas faut-il pour simuler 120 s de vol ?', n: 12000, tol: 0.001, w: '120 / 0,01 = 12 000 pas.' },
      { q: 'Quel test permet de vérifier une simulation d’orbite sans frottement ?', o: ['L’énergie mécanique reste constante', 'La vitesse reste nulle', 'La masse augmente', 'L’altitude augmente sans cesse'], a: 0, w: 'Sans frottement, la somme des énergies cinétique et potentielle se conserve. Une dérive révèle une erreur numérique.' }
    ]
  },
  {
    id: 's-python', mod: 'simu', lvl: 2, t: 'Simuler sur ton ordinateur avec Python',
    sum: 'Installer Python, lancer un premier programme et traduire tes simulations du labo.',
    body: `<p>Python est le langage le plus utilisé pour le calcul scientifique. Il est gratuit et s’appuie sur trois bibliothèques incontournables : <b>numpy</b> pour les calculs, <b>matplotlib</b> pour les graphiques et <b>scipy</b> pour les méthodes numériques.</p>
<h4>Installer Python</h4>
<ol><li>Télécharge Python 3 sur <b>python.org</b> et installe-le. Sous Windows, coche la case « Add python.exe to PATH » au début de l’installation.</li><li>Ouvre un terminal : sous Windows, l’« Invite de commandes » ou PowerShell. Tape <code>pip install numpy matplotlib scipy</code>.</li><li>Installe un éditeur de code. <b>Thonny</b> est très simple pour débuter, <b>VS Code</b> plus complet.</li><li>Crée un fichier <code>fusee.py</code>, colles-y le code Python d’un chapitre réussi du labo, puis enregistre.</li><li>Lance-le avec <code>python fusee.py</code>. Une fenêtre affiche la courbe.</li></ol>
<h4>De JavaScript à Python</h4>
<table><thead><tr><th>Dans le labo (JavaScript)</th><th>En Python</th></tr></thead><tbody>
<tr><td><code>let v = 0</code></td><td><code>v = 0</code></td></tr>
<tr><td><code>while (h &gt; 0) { … }</code></td><td><code>while h &gt; 0:</code> puis les lignes décalées de 4 espaces</td></tr>
<tr><td><code>if (m &gt; mf) { … } else { … }</code></td><td><code>if m &gt; mf:</code> … <code>else:</code> …</td></tr>
<tr><td><code>a || b</code>, <code>a &amp;&amp; b</code></td><td><code>a or b</code>, <code>a and b</code></td></tr>
<tr><td><code>sqrt</code>, <code>exp</code>, <code>log</code>, <code>PI</code></td><td><code>from math import sqrt, exp, log, pi</code></td></tr>
<tr><td><code>function f(x) { return … }</code></td><td><code>def f(x):</code> puis <code>return …</code></td></tr>
<tr><td><code>trace("v", t, v)</code></td><td>on remplit deux listes, puis <code>plt.plot(ts, vs)</code></td></tr>
</tbody></table>
<p>En Python, ce sont les <b>décalages</b> (l’indentation) qui délimitent les blocs, là où JavaScript utilise des accolades.</p>
<h4>Aller plus loin : laisser scipy choisir les pas</h4>
<p>Au lieu d’écrire la boucle toi-même, tu peux décrire comment l’état évolue, puis laisser <code>solve_ivp</code> intégrer avec une méthode de Runge-Kutta à pas adaptatif :</p>
<pre class="code">from scipy.integrate import solve_ivp
import matplotlib.pyplot as plt

g, F, ve, m0, mf = 9.81, 25000, 2000, 1000, 400
mdot = F / ve

def derivees(t, etat):
    h, v, m = etat
    if m &gt; mf:
        return [v, F / m - g, -mdot]
    return [v, -g, 0]

sol = solve_ivp(derivees, [0, 48], [0, 0, m0], max_step=0.1)
plt.plot(sol.t, sol.y[1])
plt.xlabel("t (s)")
plt.ylabel("v (m/s)")
plt.show()</pre>
<p>La fonction <code>derivees</code> renvoie la variation de chaque grandeur de l’état : <span class="fx">dh/dt = v</span>, <span class="fx">dv/dt = a</span> et <span class="fx">dm/dt = −ṁ</span>.</p>`,
    quiz: [
      { q: 'Quelle commande installe numpy et matplotlib ?', o: ['pip install numpy matplotlib', 'python numpy matplotlib', 'install numpy', 'npm install numpy'], a: 0, w: 'pip est le gestionnaire de bibliothèques de Python.' },
      { q: 'En Python, qu’est-ce qui délimite le contenu d’une boucle while ?', o: ['Le décalage des lignes (indentation)', 'Des accolades { }', 'Le mot end', 'Des points-virgules'], a: 0, w: 'Les lignes du bloc sont décalées de 4 espaces sous la ligne while … :' },
      { q: 'Que fait solve_ivp de scipy ?', o: ['Il intègre des équations différentielles en choisissant lui-même les pas de temps', 'Il dessine des graphiques', 'Il installe Python', 'Il convertit les unités'], a: 0, w: 'On lui donne les dérivées de l’état ; il applique une méthode de Runge-Kutta à pas adaptatif.' }
    ]
  },
  {
    id: 's-outils', mod: 'simu', lvl: 3, t: 'Les logiciels des ingénieurs',
    sum: 'Ce que font les grands outils de simulation, et par où commencer.',
    body: `<p>Les simulations du labo reprennent les principes de logiciels bien plus complets. Voici les familles d’outils qu’utilisent les équipes étudiantes et les ingénieurs.</p>
<h4>Trajectoires de fusées</h4>
<ul><li><b>OpenRocket</b> : logiciel gratuit pour les fusées de modélisme et les fusées expérimentales. On y dessine la fusée, il calcule sa stabilité (position du centre de gravité par rapport au centre de poussée aérodynamique), puis simule le vol jusqu’au parachute.</li><li><b>RocketPy</b> : bibliothèque Python libre. Elle simule les trajectoires avec six degrés de liberté et peut utiliser des prévisions météo réelles.</li></ul>
<h4>Orbites et missions</h4>
<ul><li><b>GMAT</b> (NASA, libre) : planification de missions spatiales, manœuvres orbitales, transferts et rendez-vous.</li></ul>
<h4>Combustion et performances théoriques</h4>
<ul><li><b>CEA</b> (NASA) : calcule l’équilibre chimique des gaz brûlés. Il donne leur température, leur composition et les performances idéales qui en découlent. C’est l’outil de référence des cours de propulsion.</li></ul>
<h4>Écoulements et structures</h4>
<ul><li>La <b>CFD</b> (mécanique des fluides numérique, par exemple avec le logiciel libre OpenFOAM) découpe l’espace en millions de petites cellules, le maillage, et y résout les équations des fluides. Très puissante, elle est aussi très coûteuse et délicate à valider.</li><li>Les <b>éléments finis</b> font de même pour les contraintes dans les structures.</li></ul>
<h4>Trois notions à connaître</h4>
<ul><li><b>Degrés de liberté :</b> une simulation à 3 degrés de liberté ne suit que la position de la fusée. À 6 degrés de liberté, elle suit aussi son orientation : tangage, lacet et roulis.</li><li><b>Monte-Carlo :</b> on relance la simulation des centaines de fois en tirant au hasard le vent, la poussée ou la masse, dans leurs marges d’incertitude. On obtient ainsi la dispersion des résultats, par exemple la zone de retombée.</li><li><b>Validation :</b> une simulation n’est crédible qu’une fois comparée à des mesures réelles, issues d’essais ou de vols.</li></ul>
<h4>Par où commencer</h4>
<p>Termine le labo. Reproduis ensuite ses chapitres en Python sur ton ordinateur, puis enrichis-les : gravité en 1/r², vent, méthode RK4. Découvre ensuite OpenRocket, puis RocketPy. Ces outils servent à analyser et à comprendre. Toute activité réelle de propulsion se pratique dans un cadre encadré, comme un club ou une école, avec ses règles de sécurité.</p>`,
    quiz: [
      { q: 'Une simulation « à 6 degrés de liberté » calcule…', o: ['la position et l’orientation de la fusée', 'seulement l’altitude', 'six fusées à la fois', 'six étages'], a: 0, w: 'Trois coordonnées de position et trois angles d’orientation.' },
      { q: 'À quoi sert une analyse de Monte-Carlo ?', o: ['Estimer la dispersion des résultats en relançant la simulation avec des paramètres tirés au hasard', 'Calculer une seule trajectoire exacte', 'Accélérer le calcul', 'Remplacer les essais en vol'], a: 0, w: 'On obtient une distribution de résultats, par exemple une zone de retombée probable.' },
      { q: 'Quel type d’outil calcule la température et la composition des gaz de combustion ?', o: ['Un code d’équilibre chimique comme CEA', 'Un logiciel de dessin', 'Un tableur de budget', 'Un code d’orbite comme GMAT'], a: 0, w: 'CEA résout l’équilibre chimique des produits de combustion.' }
    ]
  }
);
}
