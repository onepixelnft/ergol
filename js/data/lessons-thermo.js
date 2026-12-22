{
const A = window.A;
A.LESSONS = A.LESSONS || [];
A.LESSONS.push(
  {
    id: 't-temperature', mod: 'thermo', lvl: 1, t: 'Température',
    sum: 'Ce que mesure vraiment un thermomètre, et pourquoi on calcule en kelvins.',
    body: `<p>La température mesure l’agitation moyenne des molécules. Plus elles bougent vite, plus le corps est chaud. À <b>0 K</b> (−273,15 °C), le zéro absolu, l’agitation thermique est minimale : aucune température ne peut être plus basse.</p>
<h4>Kelvin et Celsius</h4>
<p><span class="fx">T(K) = T(°C) + 273,15</span>. Un écart de 1 K est égal à un écart de 1 °C. Les formules physiques (gaz parfaits, vitesse du son) exigent des <b>kelvins</b> : avec des °C, un gaz à 0 °C aurait une pression nulle, ce qui est absurde.</p>
<h4>Ordres de grandeur</h4>
<ul><li>Oxygène liquide : ≈ 90 K (−183 °C) ; hydrogène liquide : ≈ 20 K.</li>
<li>Air au sol : ≈ 288 K ; à 11 km : ≈ 217 K.</li>
<li>Gaz dans une chambre de combustion : 3 000 à 3 600 K, plus que le point de fusion de presque tous les métaux.</li></ul>`,
    quiz: [
      { q: '−183 °C en kelvins (arrondi) :', n: 90, tol: 0.01, w: '−183 + 273 = 90 K.' },
      { q: 'Un écart de 50 °C correspond à un écart de :', o: ['50 K', '323 K', '223 K'], a: 0, w: 'Les écarts sont identiques dans les deux échelles.' },
      { q: 'Pourquoi utiliser les kelvins dans pV = nRT ?', o: ['Par convention arbitraire', 'Parce que la pression est proportionnelle à la température absolue', 'Pour avoir des nombres plus grands'], a: 1, w: 'À 0 K, l’agitation et donc la pression d’un gaz parfait seraient nulles.' }
    ]
  },
  {
    id: 't-pression', mod: 'thermo', lvl: 1, t: 'Pression',
    sum: 'Une force répartie sur une surface : du réservoir à la chambre de combustion.',
    body: `<p>La pression est une force par unité de surface : <span class="fx">p = F/A</span>, en pascals (1 Pa = 1 N/m²). Dans un gaz, elle provient des chocs incessants des molécules sur les parois.</p>
<h4>Unités</h4>
<p>1 bar = 10<sup>5</sup> Pa ; 1 atm = 101 325 Pa ; 1 MPa = 10 bar. Les chambres de combustion fonctionnent typiquement entre quelques dizaines et quelques centaines de bars.</p>
<h4>Absolue ou relative ?</h4>
<p>La pression <b>absolue</b> est mesurée par rapport au vide ; la pression <b>relative</b> (ou manométrique) par rapport à l’atmosphère. Les formules de physique utilisent la pression absolue.</p>
<h4>Force sur une paroi</h4>
<p>Un réservoir à 3 bar de pression relative subit sur chaque mètre carré de paroi une force de 3 × 10<sup>5</sup> N, soit le poids d’environ 30 tonnes. C’est pourquoi les réservoirs pressurisés sont souvent des cylindres ou des sphères, formes qui répartissent bien les efforts.</p>`,
    quiz: [
      { q: '20 bar en pascals :', n: 2e6, w: '20 × 10⁵ = 2 × 10⁶ Pa.' },
      { q: 'Force exercée par 1 MPa sur 0,01 m² (N) :', n: 10000, w: 'F = p·A = 10⁶ × 0,01.' },
      { q: 'Les formules des gaz utilisent la pression :', o: ['relative', 'absolue', 'dynamique'], a: 1, w: 'Toujours absolue.' }
    ]
  },
  {
    id: 't-densite', mod: 'thermo', lvl: 1, t: 'Masse volumique',
    sum: 'Combien de kilogrammes dans un mètre cube : un enjeu majeur pour les réservoirs.',
    body: `<p><span class="fx">ρ = m/V</span>, en kg/m³. Un liquide dense permet des réservoirs petits et légers ; un liquide peu dense oblige à construire de grands volumes.</p>
<h4>Quelques valeurs</h4>
<ul><li>Eau : 1 000 kg/m³ ; oxygène liquide : ≈ 1 140 kg/m³.</li>
<li>Kérosène : ≈ 810 kg/m³ ; méthane liquide : ≈ 420 kg/m³.</li>
<li>Hydrogène liquide : ≈ 71 kg/m³, quatorze fois moins dense que l’eau.</li>
<li>Air au niveau de la mer : 1,225 kg/m³.</li></ul>
<h4>Conséquence</h4>
<p>L’hydrogène offre la meilleure Isp, mais pour emporter 10 tonnes il faut environ 140 m³ contre 12 m³ pour du kérosène. Choisir des ergols, c’est toujours un compromis entre performance et volume.</p>`,
    quiz: [
      { q: 'Volume occupé par 2 280 kg d’oxygène liquide (ρ = 1 140 kg/m³) en m³ :', n: 2, w: 'V = m/ρ.' },
      { q: 'Masse de 3 m³ de kérosène à 810 kg/m³ (kg) :', n: 2430, w: 'm = ρV.' },
      { q: 'L’hydrogène liquide est :', o: ['plus dense que l’eau', 'environ 14 fois moins dense que l’eau', 'aussi dense que le kérosène'], a: 1, w: '71 kg/m³.' }
    ]
  },
  {
    id: 't-energie', mod: 'thermo', lvl: 1, t: 'Énergie et travail',
    sum: 'Les formes de l’énergie et la façon dont une force la transfère.',
    body: `<p>L’énergie est la capacité à produire un changement. Elle se mesure en joules (J). On distingue l’énergie cinétique (mouvement), potentielle (position), thermique (agitation), chimique (liaisons) et bien d’autres.</p>
<h4>Le travail</h4>
<p>Une force qui déplace son point d’application transfère de l’énergie : <span class="fx">W = F·d·cos α</span>. Si la force est perpendiculaire au déplacement (gravité sur une orbite circulaire), elle ne travaille pas et l’énergie ne change pas.</p>
<h4>Puissance</h4>
<p>La puissance est le débit d’énergie : <span class="fx">𝒫 = W/t = F·v</span>. Un moteur-fusée de 1 MN de poussée qui éjecte ses gaz à 3 km/s produit une « puissance de jet » d’environ ½·F·v<sub>e</sub> ≈ 1,5 GW.</p>
<h4>Énergie chimique</h4>
<p>Dans un moteur, l’énergie chimique des ergols devient de l’énergie thermique (gaz très chauds) puis, dans la tuyère, de l’énergie cinétique des gaz éjectés.</p>`,
    quiz: [
      { q: 'Travail d’une force de 200 N sur 15 m dans le même sens (J) :', n: 3000, w: 'W = F·d.' },
      { q: 'Une force perpendiculaire au mouvement :', o: ['travaille au maximum', 'ne travaille pas', 'travaille négativement'], a: 1, w: 'cos 90° = 0.' },
      { q: 'Puissance pour fournir 6 000 J en 3 s (W) :', n: 2000, w: '𝒫 = W/t.' }
    ]
  },
  {
    id: 't-chaleur', mod: 'thermo', lvl: 1, t: 'Chaleur',
    sum: 'Un transfert d’énergie dû à une différence de température.',
    body: `<p>La chaleur Q est de l’énergie qui passe spontanément d’un corps chaud vers un corps froid. Elle se mesure en joules.</p>
<h4>Chauffer une masse</h4>
<p><span class="fx">Q = m·c·ΔT</span>, où c est la capacité thermique massique. Eau : 4 180 J/(kg·K) ; aluminium : 900 ; cuivre : 385.</p>
<h4>Les trois modes de transfert</h4>
<ul><li><b>Conduction</b> : à travers la matière, de proche en proche (paroi de la chambre).</li>
<li><b>Convection</b> : transportée par un fluide en mouvement (gaz chauds le long de la paroi, liquide de refroidissement).</li>
<li><b>Rayonnement</b> : par ondes électromagnétiques, même dans le vide (une tuyère rougeoyante qui rayonne vers l’espace).</li></ul>
<h4>Changements d’état</h4>
<p>Pour vaporiser un liquide, il faut fournir une chaleur latente sans que la température change. Les ergols cryogéniques s’évaporent lentement dans leurs réservoirs, ce qui impose des événements de dégazage.</p>`,
    quiz: [
      { q: 'Chaleur pour chauffer 2 kg d’eau de 10 K (J) :', n: 83600, w: '2 × 4 180 × 10.' },
      { q: 'Dans le vide spatial, le seul mode de transfert de chaleur vers l’extérieur est :', o: ['la conduction', 'la convection', 'le rayonnement'], a: 2, w: 'Il n’y a pas de matière pour conduire ou convecter.' },
      { q: 'Le refroidissement par un liquide circulant le long d’une paroi est surtout de la :', o: ['convection', 'radioactivité', 'diffraction'], a: 0, w: 'Le fluide en mouvement emporte la chaleur.' }
    ]
  },
  {
    id: 't-conservation', mod: 'thermo', lvl: 1, t: 'Conservation de l’énergie',
    sum: 'Rien ne se perd : l’énergie change seulement de forme.',
    body: `<p>Dans un système isolé, l’énergie totale reste constante. Sans frottement, l’énergie mécanique <span class="fx">E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub></span> se conserve.</p>
<h4>Exemple : chute libre</h4>
<p>Un objet lâché d’une hauteur h : <span class="fx">mgh = ½mv²</span>, donc <span class="fx">v = √(2gh)</span>. La masse disparaît ! Lâché de 20 m, un objet arrive à √(2 × 9,81 × 20) ≈ 19,8 m/s.</p>
<h4>Avec frottements</h4>
<p>Les frottements transforment de l’énergie mécanique en chaleur : l’énergie totale est conservée, mais l’énergie « utile » diminue. C’est ce qui échauffe une capsule lors de sa rentrée atmosphérique.</p>
<h4>En orbite</h4>
<p>Sur une orbite elliptique, la sonde accélère en se rapprochant de l’astre (E<sub>p</sub> diminue, E<sub>c</sub> augmente) et ralentit en s’éloignant. L’équation vis-viva traduit exactement cette conservation.</p>`,
    quiz: [
      { q: 'Vitesse d’un objet lâché de 5 m (g = 10 m/s²), en m/s :', n: 10, w: 'v = √(2 × 10 × 5) = 10 m/s.' },
      { q: 'Sur une orbite elliptique, la vitesse est maximale :', o: ['à l’apoapside (point le plus éloigné)', 'au périapside (point le plus proche)', 'partout la même'], a: 1, w: 'E_p minimale, donc E_c maximale.' },
      { q: 'Où part l’énergie perdue par frottement ?', o: ['Elle disparaît', 'En chaleur', 'En masse'], a: 1, w: 'Elle est convertie en énergie thermique.' }
    ]
  },
  {
    id: 't-debits', mod: 'thermo', lvl: 1, t: 'Débit massique et débit volumique',
    sum: 'Quantifier ce qui s’écoule à chaque seconde.',
    body: `<p>Le <b>débit volumique</b> Q<sub>v</sub> est le volume qui traverse une section par seconde : <span class="fx">Q<sub>v</sub> = A·v</span> (m³/s). Le <b>débit massique</b> ṁ est la masse correspondante : <span class="fx">ṁ = ρ·A·v = ρ·Q<sub>v</sub></span> (kg/s).</p>
<h4>Pourquoi le débit massique domine en propulsion</h4>
<p>La poussée dépend de ṁ, pas du volume. Un gaz peut changer énormément de volume en se détendant, mais sa masse est conservée : c’est donc ṁ que l’on suit de l’injecteur à la sortie de la tuyère.</p>
<h4>Conservation de la masse</h4>
<p>En régime permanent, <span class="fx">ρ<sub>1</sub>A<sub>1</sub>v<sub>1</sub> = ρ<sub>2</sub>A<sub>2</sub>v<sub>2</sub></span>. Pour un liquide (ρ constant), cela devient <span class="fx">A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub></span>.</p>`,
    quiz: [
      { q: 'Eau à 4 m/s dans une section de 0,005 m² : débit massique (kg/s) ?', n: 20, w: '1 000 × 0,005 × 4.' },
      { q: 'Un débit de 0,02 m³/s correspond à :', o: ['2 L/s', '20 L/s', '200 L/s'], a: 1, w: '1 m³ = 1 000 L.' },
      { q: 'Dans une conduite de liquide, si la section est divisée par 3, la vitesse est :', o: ['divisée par 3', 'multipliée par 3', 'inchangée'], a: 1, w: 'A₁v₁ = A₂v₂.' }
    ]
  },
  {
    id: 't-gazparfaits', mod: 'thermo', lvl: 2, t: 'Gaz parfaits',
    sum: 'Le modèle qui relie pression, volume et température.',
    body: `<p>Un gaz parfait est un gaz dont les molécules n’interagissent qu’en se heurtant. Ce modèle décrit très bien les gaz chauds et peu denses, dont les gaz de combustion.</p>
<h4>Deux écritures</h4>
<p><span class="fx">pV = nRT</span> avec R = 8,314 J/(mol·K), ou par unité de masse <span class="fx">p = ρR<sub>spec</sub>T</span> avec <span class="fx">R<sub>spec</sub> = R/M</span>.</p>
<h4>Lois particulières</h4>
<ul><li>À T constante : pV = constante (Boyle-Mariotte).</li>
<li>À V constant : p/T = constante. Chauffer un réservoir fermé augmente sa pression.</li>
<li>À p constante : V/T = constante.</li></ul>
<h4>Gaz légers, gaz rapides</h4>
<p>Les gaz de faible masse molaire (comme la vapeur d’eau issue de l’hydrogène) ont un grand R<sub>spec</sub>, donc une vitesse du son élevée et, après détente, une vitesse d’éjection élevée. C’est une raison de l’excellente Isp du couple hydrogène-oxygène.</p>`,
    quiz: [
      { q: 'Un gaz à 300 K est chauffé à 600 K à volume constant : sa pression est', o: ['doublée', 'divisée par 2', 'multipliée par 4'], a: 0, w: 'p/T constant.' },
      { q: 'R_spec de l’air (M = 0,029 kg/mol), en J/(kg·K), arrondi :', n: 287, tol: 0.01, w: '8,314 / 0,029 ≈ 287.' },
      { q: 'Pression de 1 mol de gaz à 300 K dans 0,0249 m³ (Pa, arrondi) :', n: 100168, tol: 0.01, w: 'p = nRT/V = 8,314 × 300 / 0,0249 ≈ 1,0 × 10⁵ Pa.' }
    ]
  },
  {
    id: 't-premier', mod: 'thermo', lvl: 2, t: 'Premier principe et transformations',
    sum: 'Chaleur, travail et énergie interne ; transformations isotherme et adiabatique.',
    body: `<p>Le premier principe fait le bilan d’énergie d’un système : <span class="fx">ΔU = Q − W</span>, où Q est la chaleur reçue et W le travail fourni par le système.</p>
<h4>Transformations types</h4>
<ul><li><b>Isotherme</b> : température constante.</li>
<li><b>Isobare</b> : pression constante.</li>
<li><b>Isochore</b> : volume constant (W = 0).</li>
<li><b>Adiabatique</b> : sans échange de chaleur (Q = 0) ; si elle est aussi réversible, on la dit <b>isentropique</b>.</li></ul>
<h4>Détente adiabatique</h4>
<p>Quand un gaz se détend sans recevoir de chaleur, il fournit du travail en puisant dans son énergie interne : il se refroidit. Pour un gaz parfait : <span class="fx">T<sub>2</sub>/T<sub>1</sub> = (p<sub>2</sub>/p<sub>1</sub>)<sup>(γ−1)/γ</sup></span>.</p>
<h4>L’enthalpie</h4>
<p>Pour un fluide qui s’écoule, on utilise l’enthalpie h = u + p/ρ. Dans une tuyère idéale, <span class="fx">h + v²/2</span> se conserve : la baisse d’enthalpie devient de la vitesse. C’est l’équation de l’énergie des écoulements.</p>`,
    quiz: [
      { q: 'Un gaz reçoit 500 J de chaleur et fournit 200 J de travail. ΔU (J) ?', n: 300, w: 'ΔU = Q − W.' },
      { q: 'Une transformation adiabatique est une transformation :', o: ['à température constante', 'sans échange de chaleur', 'à volume constant'], a: 1, w: 'Q = 0.' },
      { q: 'Lors d’une détente adiabatique, le gaz :', o: ['se réchauffe', 'se refroidit', 'garde sa température'], a: 1, w: 'Il puise dans son énergie interne.' }
    ]
  },
  {
    id: 't-ecoulements', mod: 'thermo', lvl: 2, t: 'Écoulements et Bernoulli',
    sum: 'Pression, vitesse et énergie le long d’une ligne de courant.',
    body: `<p>Pour un liquide sans frottement, l’énergie se conserve le long d’une ligne de courant : <span class="fx">p + ½ρv² + ρgz = constante</span>. C’est l’équation de Bernoulli.</p>
<h4>Ce qu’elle dit</h4>
<p>Quand le fluide accélère, sa pression baisse. Dans un rétrécissement (Venturi), la vitesse augmente et la pression chute. On s’en sert pour mesurer des débits.</p>
<h4>Pression statique, dynamique, totale</h4>
<p>p est la pression statique, <span class="fx">q = ½ρv²</span> la pression dynamique, et leur somme la pression totale (ou d’arrêt), mesurée par un tube de Pitot.</p>
<h4>Pertes de charge</h4>
<p>Dans la réalité, le frottement fait perdre de la pression. Dans un injecteur, une perte de pression contrôlée sert à pulvériser les ergols et à isoler les lignes d’alimentation des fluctuations de la chambre.</p>`,
    quiz: [
      { q: 'Dans un rétrécissement, un liquide :', o: ['ralentit et sa pression monte', 'accélère et sa pression baisse', 'garde sa vitesse'], a: 1, w: 'Continuité puis Bernoulli.' },
      { q: 'Pression dynamique de l’eau (1 000 kg/m³) à 10 m/s (Pa) :', n: 50000, w: '½ × 1 000 × 100.' },
      { q: 'Le tube de Pitot mesure :', o: ['la température', 'la pression totale', 'la masse volumique'], a: 1, w: 'Il arrête le fluide : p + ½ρv².' }
    ]
  },
  {
    id: 't-viscosite', mod: 'thermo', lvl: 2, t: 'Viscosité et régimes d’écoulement',
    sum: 'Le frottement interne des fluides ; laminaire ou turbulent ?',
    body: `<p>La viscosité mesure la résistance d’un fluide à l’écoulement. Le miel est très visqueux, l’air très peu. La viscosité dynamique μ s’exprime en Pa·s.</p>
<h4>Nombre de Reynolds</h4>
<p><span class="fx">Re = ρvL/μ</span> compare inertie et viscosité. Re faible : écoulement <b>laminaire</b>, en couches régulières. Re élevé : écoulement <b>turbulent</b>, avec tourbillons. Dans une conduite, la transition se situe vers Re ≈ 2 300.</p>
<h4>Couche limite</h4>
<p>Près d’une paroi, la vitesse du fluide tombe à zéro : c’est la couche limite. C’est là que se jouent le frottement et les échanges de chaleur, d’où son importance pour le refroidissement d’une chambre.</p>`,
    quiz: [
      { q: 'Re pour de l’air (ρ = 1,2, μ = 1,8 × 10⁻⁵ Pa·s) à 15 m/s sur 1 m (arrondi) :', n: 1e6, tol: 0.01, w: '1,2 × 15 × 1 / 1,8 × 10⁻⁵ = 10⁶ : turbulent.' },
      { q: 'Un Reynolds très élevé indique un écoulement :', o: ['laminaire', 'turbulent', 'immobile'], a: 1, w: 'L’inertie domine.' },
      { q: 'La vitesse du fluide contre une paroi est :', o: ['maximale', 'nulle', 'égale à la vitesse du son'], a: 1, w: 'Condition d’adhérence.' }
    ]
  },
  {
    id: 't-compressibilite', mod: 'thermo', lvl: 2, t: 'Compressibilité et vitesse du son',
    sum: 'Quand la masse volumique d’un gaz se met à varier avec sa vitesse.',
    body: `<p>Un liquide est presque incompressible ; un gaz, au contraire, change de masse volumique quand on le comprime. Tant que la vitesse reste faible devant celle du son (M &lt; 0,3), on peut négliger cet effet.</p>
<h4>Vitesse du son</h4>
<p><span class="fx">c = √(γR<sub>spec</sub>T)</span>. Elle ne dépend que de la nature du gaz et de sa température. Air à 288 K : 340 m/s. Gaz de combustion à 3 300 K : plus de 1 100 m/s.</p>
<h4>Nombre de Mach</h4>
<p><span class="fx">M = v/c</span>. Subsonique : M &lt; 1 ; transsonique : M ≈ 0,8–1,2 ; supersonique : M &gt; 1 ; hypersonique : M &gt; 5.</p>
<h4>Pourquoi c’est important</h4>
<p>Un signal de pression se propage à la vitesse du son. Un écoulement supersonique « ne sait pas » ce qui l’attend en aval : il ne peut s’adapter qu’à travers des ondes de choc.</p>`,
    quiz: [
      { q: 'Vitesse du son dans l’air à 288 K (γ = 1,4, R_spec = 287), en m/s :', n: 340, tol: 0.01, w: '√(1,4 × 287 × 288) ≈ 340.' },
      { q: 'On peut négliger la compressibilité si :', o: ['M < 0,3', 'M > 1', 'toujours pour un gaz'], a: 0, w: 'Les variations de ρ restent faibles.' },
      { q: 'Si T quadruple, la vitesse du son :', o: ['est multipliée par 4', 'double', 'ne change pas'], a: 1, w: 'c ∝ √T.' }
    ]
  },
  {
    id: 't-chocs', mod: 'thermo', lvl: 3, t: 'Ondes de choc',
    sum: 'Des discontinuités brutales de pression, de température et de vitesse.',
    body: `<p>Un objet plus rapide que le son rattrape ses propres ondes de pression : elles s’accumulent en un front très fin, l’onde de choc. À sa traversée, le gaz subit en quelques micromètres une hausse brutale de pression, de température et de densité, et ralentit.</p>
<h4>Cône de Mach</h4>
<p>Derrière un objet supersonique, les ondes forment un cône de demi-angle <span class="fx">μ = arcsin(1/M)</span>. À Mach 2, μ = 30°.</p>
<h4>Choc droit et choc oblique</h4>
<p>Un choc <b>droit</b>, perpendiculaire à l’écoulement, fait toujours passer celui-ci en subsonique. Un choc <b>oblique</b> le dévie et le ralentit moins.</p>
<h4>Dans les tuyères</h4>
<p>Une tuyère trop longue pour la pression ambiante (surdétendue) peut voir apparaître des chocs dans le jet, et parfois à l’intérieur de la tuyère : on observe alors les fameux « diamants de choc » dans le panache.</p>`,
    quiz: [
      { q: 'Demi-angle du cône de Mach à M = 2 (degrés) :', n: 30, tol: 0.01, w: 'arcsin(1/2) = 30°.' },
      { q: 'Après un choc droit, l’écoulement est :', o: ['supersonique', 'subsonique', 'immobile'], a: 1, w: 'Toujours subsonique.' },
      { q: 'À travers un choc, la température :', o: ['augmente brutalement', 'diminue', 'reste constante'], a: 0, w: 'L’énergie cinétique devient thermique.' }
    ]
  },
  {
    id: 't-supersonique', mod: 'thermo', lvl: 3, t: 'Écoulements supersoniques et tuyère',
    sum: 'Pourquoi une tuyère se resserre puis s’élargit.',
    body: `<p>Pour un gaz, la relation entre section et vitesse change de sens à Mach 1 : <span class="fx">dA/A = (M² − 1)·dv/v</span>.</p>
<ul><li>En <b>subsonique</b> (M &lt; 1) : pour accélérer, il faut <b>rétrécir</b> la section.</li>
<li>En <b>supersonique</b> (M &gt; 1) : pour accélérer encore, il faut <b>élargir</b> la section, car la densité chute plus vite que la vitesse n’augmente.</li></ul>
<h4>La tuyère de de Laval</h4>
<p>Convergente puis divergente : les gaz de la chambre accélèrent dans le convergent, atteignent exactement <b>Mach 1 au col</b> (le point le plus étroit), puis continuent d’accélérer dans le divergent jusqu’à plusieurs fois la vitesse du son.</p>
<h4>Le col bloqué</h4>
<p>Une fois le col sonique, le débit ne dépend plus de la pression en aval : on dit que le col est « amorcé » ou « bloqué ». Le débit est fixé par la pression et la température de la chambre et par la section du col.</p>
<h4>Relation section-Mach</h4>
<p>Pour un gaz parfait, le rapport A/A* (section sur section du col) ne dépend que de M et de γ. Une sortie quatre fois plus large que le col correspond, avec γ = 1,2, à environ Mach 2,8.</p>`,
    quiz: [
      { q: 'Au col d’une tuyère amorcée, le nombre de Mach vaut :', n: 1, w: 'Exactement 1.' },
      { q: 'En supersonique, pour accélérer un gaz on doit :', o: ['rétrécir la section', 'élargir la section', 'garder la section'], a: 1, w: 'dA/A = (M² − 1)dv/v avec M² − 1 > 0.' },
      { q: 'Le débit d’une tuyère amorcée dépend de la pression :', o: ['en aval', 'dans la chambre', 'ambiante uniquement'], a: 1, w: 'Les perturbations aval ne remontent pas le col.' }
    ]
  }
);
}
