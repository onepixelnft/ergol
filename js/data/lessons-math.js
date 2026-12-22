{
const A = window.A;
A.LESSONS = A.LESSONS || [];
A.LESSONS.push(
  {
    id: 'm-algebre', mod: 'maths', lvl: 1, t: 'Algèbre : les règles de base',
    sum: 'Priorités, distributivité, fractions et signes : ce qu’il faut savoir sans hésiter.',
    body: `<p>L’algèbre consiste à manipuler des lettres comme des nombres. Une lettre représente une grandeur dont on ne connaît pas encore la valeur, ou une valeur qui peut changer.</p>
<h4>Ordre des opérations</h4>
<p>On calcule d’abord les parenthèses, puis les puissances, puis multiplications et divisions (de gauche à droite), enfin additions et soustractions. Ainsi <span class="fx">2 + 3 × 4<sup>2</sup> = 2 + 3 × 16 = 50</span>.</p>
<h4>Distributivité et factorisation</h4>
<p><span class="fx">a(b + c) = ab + ac</span>. Dans l’autre sens, on factorise : <span class="fx">ṁv<sub>e</sub> + ṁu = ṁ(v<sub>e</sub> + u)</span>. Factoriser est souvent la clé pour isoler une inconnue qui apparaît deux fois.</p>
<h4>Fractions</h4>
<ul><li>Multiplier : <span class="fx"><span class="fr"><span>a</span><span>b</span></span> × <span class="fr"><span>c</span><span>d</span></span> = <span class="fr"><span>ac</span><span>bd</span></span></span></li>
<li>Diviser par une fraction, c’est multiplier par son inverse : <span class="fx"><span class="fr"><span>a</span><span>b</span></span> ÷ <span class="fr"><span>c</span><span>d</span></span> = <span class="fr"><span>ad</span><span>bc</span></span></span></li>
<li>Additionner : il faut un dénominateur commun : <span class="fx"><span class="fr"><span>1</span><span>3</span></span> + <span class="fr"><span>1</span><span>4</span></span> = <span class="fr"><span>4 + 3</span><span>12</span></span> = <span class="fr"><span>7</span><span>12</span></span></span></li></ul>
<h4>Signes</h4>
<p>Moins par moins donne plus : <span class="fx">−(a − b) = b − a</span>. Une erreur de signe est l’erreur la plus fréquente en physique : vérifie toujours le sens physique (une masse, une durée ou une température absolue ne sont jamais négatives).</p>`,
    quiz: [
      { q: 'Combien vaut 2 + 3 × 4² ?', n: 50, w: 'Puissance d’abord (16), puis 3 × 16 = 48, puis + 2.' },
      { q: 'Développer 3(x + 2) donne :', o: ['3x + 2', '3x + 6', 'x + 6', '3x + 5'], a: 1, w: 'Le 3 multiplie chaque terme : 3·x + 3·2.' },
      { q: 'Calcule 1/3 + 1/6 (réponse en fraction ou en décimal).', n: 0.5, w: '1/3 = 2/6, donc 2/6 + 1/6 = 3/6 = 1/2.' }
    ]
  },
  {
    id: 'm-equations', mod: 'maths', lvl: 1, t: 'Équations : isoler une inconnue',
    sum: 'La règle d’or : faire la même opération des deux côtés.',
    body: `<p>Une équation est une balance en équilibre. Tant que tu fais <b>la même opération des deux côtés</b>, l’égalité reste vraie. Pour isoler une inconnue, on « défait » une à une les opérations qui l’entourent, en commençant par la plus extérieure.</p>
<h4>Méthode en quatre temps</h4>
<ol><li>Repère l’inconnue et ce qui l’entoure (ce qui la multiplie, la divise, s’y ajoute…).</li>
<li>Défais d’abord les additions et soustractions, puis les multiplications et divisions, puis les puissances et racines.</li>
<li>Applique chaque opération des deux côtés.</li>
<li>Vérifie en remplaçant par des valeurs simples.</li></ol>
<h4>Exemple : isoler ṁ dans F = ṁ·v<sub>e</sub></h4>
<p>ṁ est multiplié par v<sub>e</sub>. On divise les deux côtés par v<sub>e</sub> : <span class="fx"><span class="fr"><span>F</span><span>v<sub>e</sub></span></span> = ṁ</span>. Vérification : avec F = 6 000 N et v<sub>e</sub> = 3 000 m/s, ṁ = 2 kg/s, et 2 × 3 000 = 6 000. ✓</p>
<h4>Exemple : isoler t dans v = v<sub>0</sub> + a·t</h4>
<p>On retire v<sub>0</sub> : <span class="fx">v − v<sub>0</sub> = a·t</span>, puis on divise par a : <span class="fx">t = <span class="fr"><span>v − v<sub>0</sub></span><span>a</span></span></span>.</p>
<h4>Inconnue au dénominateur</h4>
<p>Dans <span class="fx">a = <span class="fr"><span>F</span><span>m</span></span></span>, pour trouver m : multiplie par m (<span class="fx">a·m = F</span>), puis divise par a (<span class="fx">m = F/a</span>). Raccourci : le « produit en croix » échange directement a et m.</p>`,
    quiz: [
      { q: 'Dans P = m·g, comment trouver m ?', o: ['m = P·g', 'm = P/g', 'm = g/P', 'm = P − g'], a: 1, w: 'm est multiplié par g : on divise les deux côtés par g.' },
      { q: 'Résous 3x + 5 = 20.', n: 5, w: '3x = 15 puis x = 5.' },
      { q: 'Dans v = d/t, t vaut :', o: ['t = v·d', 't = d/v', 't = v/d', 't = d − v'], a: 1, w: 'Produit en croix : v·t = d, donc t = d/v.' }
    ]
  },
  {
    id: 'm-puissances', mod: 'maths', lvl: 1, t: 'Puissances de 10 et notation scientifique',
    sum: 'Écrire et calculer avec des nombres immenses ou minuscules.',
    body: `<p>En propulsion, on manipule des nombres de toutes tailles : une poussée de 7 × 10<sup>6</sup> N, une constante G = 6,67 × 10<sup>−11</sup>. La notation scientifique écrit un nombre sous la forme <span class="fx">a × 10<sup>n</sup></span> avec 1 ≤ a &lt; 10.</p>
<h4>Les trois règles à connaître par cœur</h4>
<ul><li><span class="fx">10<sup>a</sup> × 10<sup>b</sup> = 10<sup>a+b</sup></span></li>
<li><span class="fx">10<sup>a</sup> / 10<sup>b</sup> = 10<sup>a−b</sup></span></li>
<li><span class="fx">(10<sup>a</sup>)<sup>b</sup> = 10<sup>ab</sup></span></li></ul>
<h4>Calculer vite</h4>
<p>Pour <span class="fx">(3 × 10<sup>4</sup>) × (2 × 10<sup>3</sup>)</span> : on multiplie les mantisses (3 × 2 = 6) et on additionne les exposants (4 + 3 = 7) : 6 × 10<sup>7</sup>. Si la mantisse dépasse 10, on la corrige : 8 × 10<sup>3</sup> × 5 × 10<sup>2</sup> = 40 × 10<sup>5</sup> = 4 × 10<sup>6</sup>.</p>
<h4>Préfixes</h4>
<p>k = 10<sup>3</sup>, M = 10<sup>6</sup>, G = 10<sup>9</sup> ; m = 10<sup>−3</sup>, µ = 10<sup>−6</sup>, n = 10<sup>−9</sup>. Ainsi 7 MN = 7 × 10<sup>6</sup> N et 1 MPa = 10 bar.</p>
<h4>Racine d’une puissance de 10</h4>
<p>√(10<sup>2n</sup>) = 10<sup>n</sup>. Pour √(4 × 10<sup>6</sup>), on prend √4 = 2 et √10<sup>6</sup> = 10<sup>3</sup> : 2 000. Si l’exposant est impair, on le rend pair : √(9 × 10<sup>5</sup>) = √(90 × 10<sup>4</sup>) ≈ 9,5 × 10<sup>2</sup>.</p>`,
    quiz: [
      { q: 'Combien vaut 10⁵ × 10³ / 10⁴ ? (donne la valeur)', n: 1e4, w: 'Exposants : 5 + 3 − 4 = 4, soit 10⁴ = 10 000.' },
      { q: '(4 × 10³) × (5 × 10⁶) = ?', o: ['2 × 10¹⁰', '20 × 10⁹', '2 × 10⁹', '9 × 10⁹'], a: 0, w: '4 × 5 = 20 et 3 + 6 = 9 : 20 × 10⁹ = 2 × 10¹⁰ en notation scientifique.' },
      { q: '3 MPa correspondent à combien de pascals ?', n: 3e6, w: 'M = 10⁶ : 3 × 10⁶ Pa.' }
    ]
  },
  {
    id: 'm-unites', mod: 'maths', lvl: 1, t: 'Unités, conversions et analyse dimensionnelle',
    sum: 'Le système SI et la vérification des formules par les unités.',
    body: `<p>Le Système international repose sur sept unités de base ; en mécanique et thermodynamique, cinq suffisent : <b>kg, m, s, K, mol</b>. Toutes les autres en dérivent : 1 N = 1 kg·m/s², 1 Pa = 1 N/m², 1 J = 1 N·m, 1 W = 1 J/s.</p>
<h4>Toujours calculer en SI</h4>
<p>Convertis toutes les données en unités SI avant de calculer : km → m, km/h → m/s (÷ 3,6), bar → Pa (× 10<sup>5</sup>), t → kg (× 1 000), °C → K (+ 273,15), cm² → m² (× 10<sup>−4</sup>), L → m³ (× 10<sup>−3</sup>).</p>
<h4>L’analyse dimensionnelle, ton meilleur détecteur d’erreurs</h4>
<p>Les deux côtés d’une formule doivent avoir la même unité. Vérifions la traînée : <span class="fx">½ ρ v² C<sub>d</sub> A</span> → (kg/m³)·(m/s)²·m² = kg·m/s² = N. ✓ Si tu écris ρvC<sub>d</sub>A, tu obtiens kg/s : ce n’est pas une force, la formule est fausse.</p>
<p>Deux règles : on ne peut <b>additionner</b> que des grandeurs de même unité, et ce qui est dans un <b>ln, exp, sin, cos</b> doit être sans dimension. C’est pourquoi on écrit ln(m<sub>0</sub>/m<sub>f</sub>) : le rapport de deux masses n’a pas d’unité.</p>`,
    quiz: [
      { q: '72 km/h en m/s ?', n: 20, w: '72 / 3,6 = 20 m/s.' },
      { q: 'Quelle est l’unité de ṁ·v_e ?', o: ['kg·m/s', 'N', 'J', 'W'], a: 1, w: '(kg/s)·(m/s) = kg·m/s² = N : c’est bien une force.' },
      { q: '25 °C en kelvins ?', n: 298.15, tol: 0.003, w: 'T(K) = T(°C) + 273,15.' }
    ]
  },
  {
    id: 'm-fonctions', mod: 'maths', lvl: 1, t: 'Fonctions et graphiques',
    sum: 'Lire une relation entre deux grandeurs : linéaire, carrée, inverse.',
    body: `<p>Une fonction associe à chaque valeur d’entrée x une valeur de sortie f(x). En physique, chaque formule est une fonction : la traînée est une fonction de la vitesse, la gravité une fonction de l’altitude.</p>
<h4>Les formes à reconnaître</h4>
<ul><li><b>Linéaire</b> y = kx : droite passant par l’origine. Poids P = m·g.</li>
<li><b>Affine</b> y = ax + b : droite. v = v<sub>0</sub> + a·t (pente a, ordonnée à l’origine v<sub>0</sub>).</li>
<li><b>Carrée</b> y = kx² : parabole. Traînée D ∝ v², énergie E<sub>c</sub> ∝ v².</li>
<li><b>Inverse</b> y = k/x : hyperbole. Accélération a = F/m.</li>
<li><b>Inverse du carré</b> y = k/x² : gravitation.</li>
<li><b>Racine</b> y = k√x : vitesse du son c ∝ √T.</li></ul>
<h4>Pente</h4>
<p>La pente d’une droite vaut Δy/Δx. Sur un graphe v(t), la pente est l’accélération ; sur un graphe x(t), la pente est la vitesse.</p>`,
    quiz: [
      { q: 'Si y = 3x², que devient y quand x triple ?', o: ['×3', '×6', '×9', '×27'], a: 2, w: '(3x)² = 9x² : la sortie est multipliée par 9.' },
      { q: 'Sur un graphe v(t), la pente représente :', o: ['la position', 'l’accélération', 'la masse', 'la force'], a: 1, w: 'a = Δv/Δt.' },
      { q: 'La gravitation suit une loi :', o: ['linéaire', 'en racine', 'en inverse du carré', 'exponentielle'], a: 2, w: 'F = Gm₁m₂/r².' }
    ]
  },
  {
    id: 'm-geometrie', mod: 'maths', lvl: 1, t: 'Géométrie utile',
    sum: 'Aires, volumes et triangles pour les réservoirs, tuyères et trajectoires.',
    body: `<p>Les réservoirs sont des cylindres et des sphères, les sections des disques, les trajectoires des triangles de vitesses.</p>
<h4>Aires et volumes</h4>
<ul><li>Disque : <span class="fx">A = πr² = πD²/4</span></li>
<li>Sphère : volume <span class="fx">V = (4/3)πr³</span>, surface <span class="fx">4πr²</span></li>
<li>Cylindre : <span class="fx">V = πr²h</span></li>
<li>Cône : <span class="fx">V = (1/3)πr²h</span></li></ul>
<h4>Effet d’échelle</h4>
<p>Si on double toutes les dimensions d’un objet, ses surfaces sont multipliées par 4 et ses volumes par 8. Un grand réservoir est donc proportionnellement plus léger qu’un petit : c’est l’une des raisons pour lesquelles les fusées sont grandes.</p>
<h4>Triangle rectangle</h4>
<p>Pythagore : <span class="fx">c² = a² + b²</span>. Les triangles 3-4-5 et 5-12-13 sont des raccourcis précieux pour le calcul mental.</p>`,
    quiz: [
      { q: 'Aire d’un disque de diamètre 2 m (arrondi au centième) ?', n: Math.PI, tol: 0.01, w: 'r = 1 m, A = π × 1² ≈ 3,14 m².' },
      { q: 'On double le rayon d’une sphère : son volume est multiplié par', o: ['2', '4', '6', '8'], a: 3, w: 'Le volume dépend de r³ : 2³ = 8.' },
      { q: 'Hypoténuse d’un triangle de côtés 5 et 12 ?', n: 13, w: '25 + 144 = 169 = 13².' }
    ]
  },
  {
    id: 'm-trigo', mod: 'maths', lvl: 2, t: 'Trigonométrie',
    sum: 'Sinus, cosinus, tangente : décomposer une vitesse ou une force inclinée.',
    body: `<p>Dans un triangle rectangle d’angle θ : <span class="fx">cos θ = adjacent/hypoténuse</span>, <span class="fx">sin θ = opposé/hypoténuse</span>, <span class="fx">tan θ = opposé/adjacent</span>.</p>
<h4>Décomposer un vecteur</h4>
<p>Une fusée qui file à v = 1 000 m/s avec un angle θ = 30° au-dessus de l’horizontale a une composante horizontale <span class="fx">v<sub>x</sub> = v cos θ ≈ 866 m/s</span> et verticale <span class="fx">v<sub>y</sub> = v sin θ = 500 m/s</span>.</p>
<h4>Valeurs à connaître par cœur</h4>
<div class="scroll"><table><tr><th>θ</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr>
<tr><td>sin</td><td>0</td><td>0,5</td><td>0,707</td><td>0,866</td><td>1</td></tr>
<tr><td>cos</td><td>1</td><td>0,866</td><td>0,707</td><td>0,5</td><td>0</td></tr></table></div>
<h4>Degrés et radians</h4>
<p>π rad = 180°. Les formules de physique (et les calculatrices en mode « rad ») utilisent les radians. La relation fondamentale <span class="fx">sin²θ + cos²θ = 1</span> est une forme de Pythagore.</p>`,
    quiz: [
      { q: 'sin 30° vaut :', n: 0.5, w: 'Valeur remarquable : 1/2.' },
      { q: 'Une poussée de 1 000 N inclinée de 60° par rapport à l’horizontale : composante verticale (N) ?', n: 866, tol: 0.01, w: 'F sin 60° ≈ 1 000 × 0,866.' },
      { q: '90° en radians :', o: ['π/4', 'π/2', 'π', '2π'], a: 1, w: '180° = π, donc 90° = π/2.' }
    ]
  },
  {
    id: 'm-logs', mod: 'maths', lvl: 2, t: 'Logarithmes',
    sum: 'L’outil qui transforme les produits en sommes, au cœur de Tsiolkovski.',
    body: `<p>Le logarithme répond à la question : « à quelle puissance faut-il élever la base pour obtenir ce nombre ? ». log<sub>10</sub>(1 000) = 3 car 10³ = 1 000. Le logarithme népérien ln utilise la base e ≈ 2,718.</p>
<h4>Propriétés essentielles</h4>
<ul><li><span class="fx">ln(ab) = ln a + ln b</span></li>
<li><span class="fx">ln(a/b) = ln a − ln b</span></li>
<li><span class="fx">ln(a<sup>n</sup>) = n ln a</span></li>
<li><span class="fx">ln 1 = 0</span>, <span class="fx">ln e = 1</span>, <span class="fx">e<sup>ln x</sup> = x</span></li></ul>
<h4>Valeurs utiles</h4>
<p>ln 2 ≈ 0,693 ; ln 3 ≈ 1,099 ; ln 5 ≈ 1,609 ; ln 10 ≈ 2,303.</p>
<h4>Application : Tsiolkovski</h4>
<p>Δv = v<sub>e</sub> ln(m<sub>0</sub>/m<sub>f</sub>). Avec un rapport de masse de 4 : ln 4 = 2 ln 2 ≈ 1,386. Avec v<sub>e</sub> = 3 000 m/s, Δv ≈ 4 160 m/s. Passer à un rapport de 8 n’ajoute que v<sub>e</sub> ln 2 ≈ 2 080 m/s : c’est la « tyrannie de l’équation des fusées ».</p>`,
    quiz: [
      { q: 'ln(e³) = ?', n: 3, w: 'ln et exp sont réciproques.' },
      { q: 'ln 4 vaut environ (2 décimales) :', n: 1.386, tol: 0.01, w: 'ln 4 = 2 ln 2 ≈ 2 × 0,693.' },
      { q: 'ln(a) + ln(b) = ', o: ['ln(a + b)', 'ln(ab)', 'ln(a)·ln(b)', 'ln(a/b)'], a: 1, w: 'Le logarithme transforme les produits en sommes.' }
    ]
  },
  {
    id: 'm-exp', mod: 'maths', lvl: 2, t: 'Exponentielles',
    sum: 'Croissance et décroissance : atmosphère, refroidissement, masse d’ergols.',
    body: `<p>La fonction exponentielle e<sup>x</sup> est la seule fonction égale à sa propre dérivée : sa variation est proportionnelle à sa valeur. Partout où « une quantité diminue d’un même pourcentage à chaque instant », il y a une exponentielle.</p>
<h4>Règles</h4>
<ul><li><span class="fx">e<sup>a</sup> × e<sup>b</sup> = e<sup>a+b</sup></span></li>
<li><span class="fx">e<sup>−x</sup> = 1/e<sup>x</sup></span></li>
<li><span class="fx">e<sup>0</sup> = 1</span>, <span class="fx">e<sup>1</sup> ≈ 2,718</span>, <span class="fx">e<sup>2</sup> ≈ 7,39</span>, <span class="fx">e<sup>−1</sup> ≈ 0,368</span></li></ul>
<h4>Exemple : densité de l’air</h4>
<p><span class="fx">ρ = ρ<sub>0</sub> e<sup>−h/H</sup></span> avec H ≈ 8 km. À 8 km : ρ ≈ 0,37 ρ<sub>0</sub>. À 16 km : e<sup>−2</sup> ≈ 0,135. À 40 km : e<sup>−5</sup> ≈ 0,007, l’air est presque absent.</p>
<h4>Exemple : masse finale d’une fusée</h4>
<p>Tsiolkovski s’inverse en <span class="fx">m<sub>f</sub> = m<sub>0</sub> e<sup>−Δv/v<sub>e</sub></sup></span>. Si Δv = v<sub>e</sub>, il ne reste que 37 % de la masse initiale.</p>`,
    quiz: [
      { q: 'e⁰ = ?', n: 1, w: 'Toute puissance 0 vaut 1.' },
      { q: 'Si Δv = 2·vₑ, quelle fraction de m₀ reste-t-il ? (décimal)', n: Math.exp(-2), tol: 0.02, w: 'e⁻² ≈ 0,135.' },
      { q: 'e^a × e^b = ', o: ['e^(ab)', 'e^(a+b)', 'e^(a−b)', '2e^(ab)'], a: 1, w: 'On additionne les exposants.' }
    ]
  },
  {
    id: 'm-derivees', mod: 'maths', lvl: 3, t: 'Dérivées',
    sum: 'Le taux de variation instantané : vitesse, accélération, débit.',
    body: `<p>La dérivée d’une fonction mesure sa vitesse de variation à un instant donné. Si x(t) est la position, sa dérivée <span class="fx">v = dx/dt</span> est la vitesse, et la dérivée de la vitesse est l’accélération <span class="fx">a = dv/dt</span>.</p>
<h4>Dérivées usuelles</h4>
<ul><li><span class="fx">(c)′ = 0</span> (constante)</li>
<li><span class="fx">(t<sup>n</sup>)′ = n t<sup>n−1</sup></span></li>
<li><span class="fx">(e<sup>kt</sup>)′ = k e<sup>kt</sup></span></li>
<li><span class="fx">(ln t)′ = 1/t</span></li>
<li><span class="fx">(sin t)′ = cos t</span>, <span class="fx">(cos t)′ = −sin t</span></li></ul>
<h4>Exemple</h4>
<p><span class="fx">x(t) = x<sub>0</sub> + v<sub>0</sub>t + ½at²</span> donne <span class="fx">v(t) = v<sub>0</sub> + at</span>, puis <span class="fx">a(t) = a</span>. Les formules de la cinématique découlent les unes des autres par dérivation.</p>
<h4>Le débit massique est une dérivée</h4>
<p>ṁ = −dm/dt : le point au-dessus du m (notation de Newton) signifie « dérivée par rapport au temps ». Le signe moins traduit que la masse de la fusée diminue.</p>`,
    quiz: [
      { q: 'Dérivée de t³ :', o: ['3t²', 't²', '3t³', 't⁴/4'], a: 0, w: 'n tⁿ⁻¹ avec n = 3.' },
      { q: 'Si x(t) = 5t², quelle est la vitesse à t = 2 s (m/s) ?', n: 20, w: 'v = 10t = 20 m/s.' },
      { q: 'Le point dans ṁ signifie :', o: ['moyenne', 'dérivée par rapport au temps', 'vecteur', 'valeur maximale'], a: 1, w: 'Notation de Newton pour d/dt.' }
    ]
  },
  {
    id: 'm-integrales', mod: 'maths', lvl: 3, t: 'Intégrales',
    sum: 'Additionner des petites contributions : aire sous la courbe, impulsion, travail.',
    body: `<p>L’intégrale est l’opération inverse de la dérivée. Géométriquement, <span class="fx"><span class="int">∫</span><sub>a</sub><sup>b</sup> f(t) dt</span> est l’aire sous la courbe de f entre a et b.</p>
<h4>Primitives usuelles</h4>
<ul><li><span class="fx">∫ t<sup>n</sup> dt = t<sup>n+1</sup>/(n+1)</span> (n ≠ −1)</li>
<li><span class="fx">∫ 1/t dt = ln t</span></li>
<li><span class="fx">∫ e<sup>kt</sup> dt = e<sup>kt</sup>/k</span></li></ul>
<h4>Impulsion totale</h4>
<p><span class="fx">I = ∫ F(t) dt</span>. Pour une poussée constante, c’est F·t (aire d’un rectangle). Pour une poussée qui monte linéairement de 0 à F<sub>max</sub> en t secondes, c’est l’aire d’un triangle : ½ F<sub>max</sub> t.</p>
<h4>Démonstration de Tsiolkovski</h4>
<p>Pendant dt, la fusée de masse m éjecte dm à la vitesse v<sub>e</sub> : <span class="fx">m dv = −v<sub>e</sub> dm</span>, donc <span class="fx">dv = −v<sub>e</sub> dm/m</span>. En intégrant de m<sub>0</sub> à m<sub>f</sub> : <span class="fx">Δv = v<sub>e</sub> ln(m<sub>0</sub>/m<sub>f</sub>)</span>. L’intégrale de 1/m fait apparaître le logarithme.</p>`,
    quiz: [
      { q: 'Une poussée constante de 2 000 N pendant 30 s donne une impulsion de (N·s) :', n: 60000, w: 'Aire d’un rectangle : 2 000 × 30.' },
      { q: 'Primitive de t² :', o: ['2t', 't³', 't³/3', '3t³'], a: 2, w: 'tⁿ⁺¹/(n+1).' },
      { q: 'Poussée qui croît linéairement de 0 à 1 000 N en 10 s : impulsion (N·s) ?', n: 5000, w: 'Aire du triangle : ½ × 1 000 × 10.' }
    ]
  },
  {
    id: 'm-vecteurs', mod: 'maths', lvl: 2, t: 'Vecteurs',
    sum: 'Grandeurs avec une direction : forces, vitesses, accélérations.',
    body: `<p>Un vecteur possède une norme (sa longueur), une direction et un sens. Les forces, vitesses et accélérations sont des vecteurs : deux forces de 100 N peuvent s’annuler (sens opposés) ou s’additionner (même sens).</p>
<h4>Composantes</h4>
<p>Dans un repère, <span class="fx">v⃗ = (v<sub>x</sub>, v<sub>y</sub>)</span> et sa norme vaut <span class="fx">‖v⃗‖ = √(v<sub>x</sub>² + v<sub>y</sub>²)</span>.</p>
<h4>Somme des forces</h4>
<p>Le principe fondamental s’écrit <span class="fx">Σ F⃗ = m a⃗</span>. Pour une fusée qui monte verticalement : poussée vers le haut, poids et traînée vers le bas. En projetant sur l’axe vertical : <span class="fx">F − D − mg = ma</span>.</p>
<h4>Produit scalaire</h4>
<p><span class="fx">a⃗ · b⃗ = a<sub>x</sub>b<sub>x</sub> + a<sub>y</sub>b<sub>y</sub> = ‖a‖‖b‖ cos θ</span>. Le travail d’une force est un produit scalaire : W = F⃗ · d⃗.</p>`,
    quiz: [
      { q: 'Norme du vecteur (6, 8) :', n: 10, w: '√(36 + 64) = 10.' },
      { q: 'Poussée 1 000 N vers le haut, poids 600 N et traînée 100 N vers le bas : force nette (N) ?', n: 300, w: '1 000 − 600 − 100 = 300 N vers le haut.' },
      { q: 'Produit scalaire de (1, 2) et (3, 4) :', n: 11, w: '1×3 + 2×4 = 11.' }
    ]
  },
  {
    id: 'm-matrices', mod: 'maths', lvl: 3, t: 'Matrices et systèmes d’équations',
    sum: 'Résoudre plusieurs équations à la fois, faire tourner des repères.',
    body: `<p>Une matrice est un tableau de nombres qui représente une transformation linéaire ou un système d’équations.</p>
<h4>Systèmes 2 × 2</h4>
<p>Le système <span class="fx">ax + by = e</span>, <span class="fx">cx + dy = f</span> s’écrit M·X = B. Il a une solution unique si le déterminant <span class="fx">det = ad − bc</span> n’est pas nul : <span class="fx">x = (ed − bf)/det</span>, <span class="fx">y = (af − ec)/det</span>.</p>
<h4>Exemple : débits</h4>
<p>Un moteur consomme 250 kg/s au total avec un rapport de mélange O/F de 1,5, c’est-à-dire 1,5 kg de comburant par kilogramme de carburant. <span class="fx">ṁ<sub>ox</sub> + ṁ<sub>f</sub> = 250</span> et <span class="fx">ṁ<sub>ox</sub> − 1,5 ṁ<sub>f</sub> = 0</span> donnent ṁ<sub>f</sub> = 100 kg/s, ṁ<sub>ox</sub> = 150 kg/s.</p>
<h4>Rotation</h4>
<p>La matrice <span class="fx">R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]</span> fait tourner un vecteur d’un angle θ. Elle sert à passer du repère de la fusée au repère du sol.</p>`,
    quiz: [
      { q: 'Déterminant de [[2, 1], [3, 4]] :', n: 5, w: '2×4 − 1×3 = 5.' },
      { q: 'x + y = 10 et x − y = 2. x = ?', n: 6, w: 'En additionnant : 2x = 12.' },
      { q: 'ṁ total 300 kg/s, O/F = 2. Débit de comburant (kg/s) ?', n: 200, w: 'ṁ_f = 300/3 = 100, ṁ_ox = 200.' }
    ]
  },
  {
    id: 'm-calcsci', mod: 'maths', lvl: 2, t: 'Calcul scientifique et ordres de grandeur',
    sum: 'Estimer, arrondir, contrôler la plausibilité d’un résultat.',
    body: `<p>Un bon physicien sait estimer un résultat avant de le calculer. Cela permet de repérer immédiatement une erreur d’un facteur 1 000.</p>
<h4>Chiffres significatifs</h4>
<p>Un résultat ne peut pas être plus précis que les données. Avec m = 1,2 t (2 chiffres) et g = 9,81, on écrit P ≈ 1,2 × 10<sup>4</sup> N et non 11 772 N.</p>
<h4>Méthode d’estimation</h4>
<ol><li>Arrondis chaque donnée à 1 chiffre et une puissance de 10 (9,81 → 10, 3 140 → 3 × 10³).</li>
<li>Calcule mantisses et exposants séparément.</li>
<li>Compare au résultat exact : il doit être du même ordre.</li></ol>
<h4>Ordres de grandeur à connaître</h4>
<ul><li>Vitesse orbitale basse : ≈ 7,8 km/s ; libération : ≈ 11,2 km/s.</li>
<li>Δv pour l’orbite basse (avec pertes) : environ 9 à 10 km/s.</li>
<li>Isp : poudre ≈ 250 s, kérosène/oxygène ≈ 300–350 s, hydrogène/oxygène ≈ 450 s.</li>
<li>Pression atmosphérique : ≈ 10<sup>5</sup> Pa ; densité de l’air au sol : 1,2 kg/m³.</li></ul>`,
    quiz: [
      { q: 'Ordre de grandeur de 3 200 × 4 800 (puissance de 10 la plus proche) :', n: 7, w: '≈ 3 × 10³ × 5 × 10³ = 15 × 10⁶ ≈ 1,5 × 10⁷ → 10⁷.' },
      { q: 'Une Isp de 4 500 s pour un moteur chimique est :', o: ['plausible', 'beaucoup trop élevée', 'trop faible'], a: 1, w: 'Les meilleurs moteurs chimiques plafonnent autour de 450–460 s.' },
      { q: 'Vitesse orbitale basse terrestre, en km/s (arrondi) :', n: 7.8, tol: 0.03, w: 'Environ 7,8 km/s à 200–400 km.' }
    ]
  }
);
}
