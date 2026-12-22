{
const A = window.A = window.A || {};

A.CATS = [
  { id: 'propulsion', n: 'Propulsion' },
  { id: 'mecanique', n: 'Mécanique' },
  { id: 'fusee', n: 'Mouvement d’une fusée' },
  { id: 'aero', n: 'Aérodynamique' },
  { id: 'generale', n: 'Physique générale' },
  { id: 'thermo', n: 'Thermodynamique' },
  { id: 'fluides', n: 'Mécanique des fluides' },
  { id: 'orbital', n: 'Mécanique orbitale' },
  { id: 'ergols', n: 'Chimie des ergols' },
  { id: 'donnees', n: 'Données et télémesure' },
  { id: 'maths', n: 'Mathématiques' }
];

A.FORMULAS = [
  {
    id: 'thrust', cat: 'propulsion', lvl: 1, name: 'Poussée d’un moteur-fusée',
    eq: 'F = mdot*ve', v: { F: { n: 'Poussée' } }, ex: { mdot: 250, ve: 3000 },
    use: 'Calculer la force produite par un moteur à partir de la quantité de gaz éjectée chaque seconde et de leur vitesse.',
    sens: 'Le moteur pousse les gaz vers l’arrière ; par réaction (3ᵉ loi de Newton), les gaz poussent la fusée vers l’avant. Plus on éjecte de masse par seconde, et plus vite, plus la poussée est grande.',
    err: ['Confondre la masse (kg) avec le débit massique (kg/s).', 'Utiliser une vitesse en km/s sans la convertir en m/s.', 'Oublier que cette forme néglige le terme de pression (pₑ − pₐ)·Aₑ, inclus dans la vitesse effective vₑ.']
  },
  {
    id: 'isp', cat: 'propulsion', lvl: 1, name: 'Impulsion spécifique',
    eq: 'Isp = F/(mdot*g0)', v: { F: { n: 'Poussée' } }, ex: { F: 735000, mdot: 250 },
    use: 'Mesurer l’efficacité d’un moteur : combien de secondes 1 kg d’ergols peut fournir une poussée égale à son propre poids terrestre.',
    sens: 'C’est la « consommation » d’un moteur à l’envers : plus l’Isp est élevée, moins il faut d’ergols pour la même poussée. On divise par g₀ pour obtenir des secondes, une unité identique dans tous les systèmes d’unités.',
    err: ['Diviser par la gravité locale g au lieu de la constante g₀ = 9,80665 m/s².', 'Croire que l’Isp dépend de la taille du moteur : elle dépend surtout des ergols et de la tuyère.', 'Oublier que l’Isp est en secondes et non en m/s.']
  },
  {
    id: 'veisp', cat: 'propulsion', lvl: 1, name: 'Vitesse d’éjection et Isp',
    eq: 've = Isp*g0', ex: { Isp: 311 },
    use: 'Passer de l’impulsion spécifique (en s) à la vitesse d’éjection effective (en m/s), indispensable pour l’équation de Tsiolkovski.',
    sens: 'Isp et vₑ décrivent la même chose : l’une en secondes, l’autre en mètres par seconde. Il suffit de multiplier par g₀ ≈ 9,81.',
    err: ['Multiplier par 10 au lieu de 9,81 quand on veut un résultat précis.', 'Oublier la conversion et mettre une Isp en secondes dans Tsiolkovski.']
  },
  {
    id: 'impulse', cat: 'propulsion', lvl: 2, name: 'Impulsion totale',
    eq: 'I = F*t', disp: 'I = <span class="int">∫</span> F(t) <span class="fn">d</span>t', v: { F: { n: 'Poussée' }, t: { n: 'Durée de poussée' } }, ex: { F: 50000, t: 120 },
    use: 'Quantifier l’effet total d’une poussée dans le temps. Pour une poussée constante, l’intégrale devient simplement F × t.',
    sens: 'L’intégrale additionne la poussée à chaque instant : c’est l’aire sous la courbe F(t). Une petite poussée longtemps peut valoir une grande poussée brève.',
    err: ['Utiliser F × t quand la poussée varie beaucoup : il faut alors l’aire sous la courbe.', 'Confondre impulsion totale (N·s) et impulsion spécifique (s).'],
    note: 'Les exercices utilisent le cas d’une poussée constante, où ∫F dt = F·t.'
  },
  {
    id: 'tsiolkovsky', cat: 'propulsion', lvl: 2, name: 'Équation de Tsiolkovski',
    eq: 'dv = ve*ln(m0/mf)', ex: { ve: 3000, m0: 5000, mf: 1500 },
    use: 'Calculer le gain de vitesse qu’une fusée peut obtenir en brûlant ses ergols, sans gravité ni frottement.',
    sens: 'La fusée accélère en se débarrassant de masse. Le logarithme montre que les derniers kilos d’ergols coûtent très cher : doubler le rapport de masse n’ajoute qu’une quantité fixe de Δv (vₑ·ln 2).',
    err: ['Écrire m_f/m₀ au lieu de m₀/m_f : le logarithme devient négatif.', 'Utiliser log (base 10) au lieu de ln (base e).', 'Prendre la masse d’ergols pour m_f : m_f est la masse restante après combustion.']
  },
  {
    id: 'thrustp', cat: 'propulsion', lvl: 3, name: 'Poussée avec terme de pression',
    eq: 'F = mdot*ve + (pe - pa)*Ae', v: { F: { n: 'Poussée' }, ve: { n: 'Vitesse réelle des gaz en sortie' } }, ex: { mdot: 250, ve: 2900, pe: 70000, pa: 101325, Ae: 1.2 },
    use: 'Comprendre pourquoi la poussée d’un même moteur augmente quand la fusée monte et que la pression ambiante diminue.',
    sens: 'Au jet s’ajoute un effet de pression sur la sortie de la tuyère. Si les gaz sortent à une pression plus basse que l’air ambiant, ce terme est négatif ; dans le vide (pₐ = 0), il est maximal.',
    err: ['Inverser pₑ − pₐ.', 'Oublier d’utiliser des pascals (1 bar = 10⁵ Pa).', 'Prendre la section du col au lieu de la section de sortie.']
  },
  {
    id: 'massratio', cat: 'propulsion', lvl: 1, name: 'Rapport de masse',
    eq: 'Rm = m0/mf', ex: { m0: 5000, mf: 1500 },
    use: 'Résumer en un nombre la part d’ergols d’un véhicule. Il entre directement dans Tsiolkovski.',
    sens: 'Un rapport de 4 signifie que les trois quarts de la masse au départ sont des ergols. Les lanceurs orbitaux ont des rapports de masse par étage autour de 5 à 15.',
    err: ['Calculer m_f/m₀ (nombre inférieur à 1).', 'Oublier que m₀ inclut les ergols.']
  },
  {
    id: 'propmass', cat: 'propulsion', lvl: 3, name: 'Masse d’ergols nécessaire',
    eq: 'mp = m0*(1 - exp(-dv/ve))', ex: { m0: 10000, dv: 3000, ve: 3200 },
    use: 'Trouver quelle masse d’ergols il faut emporter pour obtenir un Δv donné, à partir de la masse initiale.',
    sens: 'C’est Tsiolkovski retourné : m_f = m₀·e^(−Δv/vₑ), donc les ergols valent m₀ − m_f. La fraction d’ergols grimpe très vite quand Δv dépasse vₑ.',
    err: ['Oublier le signe moins dans l’exponentielle.', 'Utiliser 10^x au lieu de eˣ.']
  },
  {
    id: 'burntime', cat: 'propulsion', lvl: 1, name: 'Durée de combustion',
    eq: 'tb = mp/mdot', ex: { mp: 30000, mdot: 250 },
    use: 'Estimer combien de temps un moteur peut fonctionner avec la masse d’ergols disponible.',
    sens: 'Si l’on vide un réservoir de m_p kilos à raison de ṁ kilos par seconde, il se vide en m_p/ṁ secondes.',
    err: ['Multiplier au lieu de diviser.', 'Utiliser la masse totale de la fusée au lieu de la masse d’ergols.']
  },
  {
    id: 'mdotsum', cat: 'propulsion', lvl: 1, name: 'Débit total d’ergols',
    eq: 'mdot = mox + mfu', ex: { mox: 180, mfu: 70 },
    use: 'Additionner le débit de comburant et le débit de carburant pour obtenir le débit total qui sort de la tuyère.',
    sens: 'Tout ce qui entre dans la chambre finit par sortir : la conservation de la masse impose ṁ = ṁ_ox + ṁ_f.',
    err: ['Oublier l’un des deux ergols.']
  },
  {
    id: 'mixture', cat: 'propulsion', lvl: 2, name: 'Rapport de mélange',
    eq: 'OF = mox/mfu', ex: { mox: 180, mfu: 70 },
    use: 'Décrire la proportion de comburant par rapport au carburant, en masse.',
    sens: 'Un rapport O/F de 2,6 signifie 2,6 kg de comburant pour 1 kg de carburant. Il influence la température de combustion et l’Isp.',
    err: ['Le calculer en volume au lieu de la masse.', 'L’inverser (F/O).']
  },
  {
    id: 'cstar', cat: 'propulsion', lvl: 3, name: 'Vitesse caractéristique',
    eq: 'cstar = pc*At/mdot', ex: { pc: 7000000, At: 0.05, mdot: 200 },
    use: 'Évaluer la qualité de la combustion indépendamment de la tuyère.',
    sens: 'c* mesure la pression qu’une combustion parvient à maintenir pour un débit et un col donnés. Elle dépend surtout des ergols et du rendement de la chambre.',
    err: ['Utiliser la section de sortie au lieu du col.', 'Mettre la pression en bar.']
  },
  {
    id: 'cf', cat: 'propulsion', lvl: 3, name: 'Coefficient de poussée',
    eq: 'CF = F/(pc*At)', v: { F: { n: 'Poussée', r: [5e4, 2e6] } }, ex: { F: 600000, pc: 7000000, At: 0.05 },
    use: 'Mesurer l’amplification de poussée apportée par la tuyère.',
    sens: 'Sans tuyère, la poussée serait de l’ordre de p_c·A_t. La tuyère divergente transforme la pression en vitesse et multiplie cette valeur par C_F (souvent 1,3 à 1,9).',
    err: ['Confondre C_F (sans unité) avec c* (en m/s).']
  },
  {
    id: 'arearatio', cat: 'propulsion', lvl: 2, name: 'Rapport de sections de tuyère',
    eq: 'eps = Ae/At', ex: { Ae: 1.2, At: 0.05 },
    use: 'Décrire la forme d’une tuyère : combien de fois la sortie est plus grande que le col.',
    sens: 'Plus ε est grand, plus les gaz se détendent et accélèrent. Les tuyères pour le vide ont des ε bien plus grands que celles qui fonctionnent au niveau de la mer.',
    err: ['Comparer des diamètres au lieu de surfaces : un diamètre ×2 donne une surface ×4.']
  },
  {
    id: 'totimpulse', cat: 'propulsion', lvl: 2, name: 'Impulsion totale et Isp',
    eq: 'I = Isp*g0*mp', ex: { Isp: 300, mp: 1000 },
    use: 'Estimer l’impulsion totale que peut fournir une masse d’ergols donnée.',
    sens: 'Chaque kilogramme d’ergols apporte Isp·g₀ newtons-secondes. C’est la définition même de l’impulsion spécifique.',
    err: ['Oublier g₀.']
  },

  {
    id: 'newton', cat: 'mecanique', lvl: 1, name: 'Principe fondamental de la dynamique',
    eq: 'F = m*a', disp: 'ΣF = m<span class="jx"></span>a', v: { F: { n: 'Somme des forces (résultante)' } }, ex: { m: 1200, a: 3 },
    use: 'Relier les forces appliquées à un objet et l’accélération qu’il subit. C’est la base de toute la mécanique.',
    sens: 'Une force nette fait varier la vitesse. À force égale, un objet deux fois plus lourd accélère deux fois moins.',
    err: ['Ne prendre qu’une force au lieu de la somme vectorielle de toutes les forces.', 'Mettre la masse en tonnes ou en grammes.']
  },
  {
    id: 'accel', cat: 'mecanique', lvl: 1, name: 'Accélération à partir de la force',
    eq: 'a = F/m', v: { F: { n: 'Force résultante' } }, ex: { F: 3600, m: 1200 },
    use: 'Calculer l’accélération quand on connaît la force nette et la masse.',
    sens: 'C’est la deuxième loi de Newton lue « à l’envers » : la force par kilogramme.',
    err: ['Multiplier au lieu de diviser.']
  },
  {
    id: 'velocity', cat: 'mecanique', lvl: 1, name: 'Vitesse en accélération constante',
    eq: 'v = v0 + a*t', ex: { v0: 20, a: 3, t: 15 },
    use: 'Trouver la vitesse après une durée t quand l’accélération est constante.',
    sens: 'Chaque seconde ajoute a mètres par seconde à la vitesse. Au bout de t secondes, on a ajouté a·t.',
    err: ['Oublier la vitesse initiale.', 'Utiliser cette formule quand l’accélération varie (fusée qui s’allège).']
  },
  {
    id: 'position', cat: 'mecanique', lvl: 2, name: 'Position en accélération constante',
    eq: 'x = x0 + v0*t + 1/2*a*t^2', ex: { x0: 0, v0: 20, a: 3, t: 15 },
    use: 'Trouver la position d’un objet après un temps t, avec vitesse initiale et accélération constante.',
    sens: 'Le terme v₀t est le trajet « à vitesse constante » ; le terme ½at² est le trajet supplémentaire dû à l’accélération. Il croît comme le carré du temps.',
    err: ['Oublier le ½.', 'Oublier de mettre t au carré.']
  },
  {
    id: 'torricelli', cat: 'mecanique', lvl: 2, name: 'Relation vitesse-distance',
    eq: 'v = sqrt(v0^2 + 2*a*dx)', disp: 'v<sup>2</sup> = v<sub>0</sub><sup>2</sup> + 2a(x − x<sub>0</sub>)', ex: { v0: 20, a: 3, dx: 500 },
    use: 'Relier vitesse et distance parcourue sans connaître la durée.',
    sens: 'On élimine t entre les deux équations précédentes. Utile pour une piste de décollage ou une distance de freinage.',
    err: ['Oublier la racine carrée à la fin.', 'Additionner v₀ au lieu de v₀².']
  },
  {
    id: 'weight', cat: 'mecanique', lvl: 1, name: 'Poids',
    eq: 'P = m*g', ex: { m: 1200, g: 9.81 },
    use: 'Calculer la force d’attraction exercée par une planète sur une masse.',
    sens: 'La masse ne change pas d’une planète à l’autre ; le poids, si. Sur la Lune (g ≈ 1,62), un objet pèse environ 6 fois moins.',
    err: ['Confondre masse (kg) et poids (N).', 'Dire « je pèse 70 kg » : c’est une masse, le poids vaut environ 687 N.']
  },
  {
    id: 'kinetic', cat: 'mecanique', lvl: 1, name: 'Énergie cinétique',
    eq: 'Ec = 1/2*m*v^2', ex: { m: 1200, v: 300 },
    use: 'Calculer l’énergie liée au mouvement d’un objet.',
    sens: 'L’énergie croît comme le carré de la vitesse : rouler deux fois plus vite demande quatre fois plus d’énergie. C’est pourquoi l’orbite (≈ 7,8 km/s) est si coûteuse.',
    err: ['Oublier le ½.', 'Oublier le carré sur v.', 'Exprimer v en km/h.']
  },
  {
    id: 'potential', cat: 'mecanique', lvl: 1, name: 'Énergie potentielle de pesanteur',
    eq: 'Ep = m*g*h', ex: { m: 1200, g: 9.81, h: 1000 },
    use: 'Calculer l’énergie stockée par un objet en hauteur, près de la surface.',
    sens: 'Monter de h mètres contre la pesanteur demande un travail m·g·h, qu’on peut récupérer en redescendant.',
    err: ['L’utiliser pour des altitudes orbitales, où g diminue fortement.']
  },
  {
    id: 'work', cat: 'mecanique', lvl: 1, name: 'Travail d’une force',
    eq: 'W = F*d', v: { F: { n: 'Force (dans le sens du déplacement)' } }, ex: { F: 500, d: 40 },
    use: 'Calculer l’énergie transférée par une force sur un déplacement dans la même direction.',
    sens: 'Pousser plus fort ou plus longtemps (en distance) transfère plus d’énergie. Si la force est inclinée d’un angle α, on utilise F·d·cos α.',
    err: ['Oublier l’angle entre la force et le déplacement.']
  },
  {
    id: 'power', cat: 'mecanique', lvl: 1, name: 'Puissance',
    eq: 'Pw = W/t', ex: { W: 20000, t: 10 },
    use: 'Mesurer la vitesse à laquelle de l’énergie est transférée.',
    sens: 'Un watt est un joule par seconde. Pour une force F à vitesse v, la puissance vaut aussi F·v.',
    err: ['Confondre puissance (W) et énergie (J ou kWh).']
  },
  {
    id: 'momentum', cat: 'mecanique', lvl: 1, name: 'Quantité de mouvement',
    eq: 'pq = m*v', ex: { m: 1200, v: 300 },
    use: 'Décrire « l’élan » d’un objet. Sa conservation explique le recul d’une fusée.',
    sens: 'Dans un système isolé, la quantité de mouvement totale est conservée : les gaz partent en arrière, la fusée part en avant.',
    err: ['Oublier que c’est un vecteur : le sens compte.']
  },
  {
    id: 'impmom', cat: 'mecanique', lvl: 2, name: 'Théorème de l’impulsion',
    eq: 'dv = F*dt/m', disp: 'F<span class="jx"></span>Δt = m<span class="jx"></span>Δv', ex: { F: 2000, dt: 30, m: 1200 },
    use: 'Relier une force appliquée pendant une durée et la variation de vitesse qu’elle produit.',
    sens: 'C’est Newton écrit avec des variations : l’impulsion reçue (F·Δt) égale la variation de quantité de mouvement (m·Δv).',
    err: ['Utiliser la masse de départ quand la masse change beaucoup (fusée) : il faut alors Tsiolkovski.']
  },
  {
    id: 'centripetal', cat: 'mecanique', lvl: 2, name: 'Accélération centripète',
    eq: 'a = v^2/r', ex: { v: 7670, r: 6771000 },
    use: 'Calculer l’accélération nécessaire pour suivre une trajectoire circulaire.',
    sens: 'Tourner, c’est accélérer vers le centre, même à vitesse constante. En orbite, c’est la gravité qui fournit exactement cette accélération.',
    err: ['Utiliser l’altitude au lieu de la distance au centre.']
  },
  {
    id: 'avgspeed', cat: 'mecanique', lvl: 1, name: 'Vitesse moyenne',
    eq: 'v = d/t', ex: { d: 3000, t: 120 },
    use: 'Calculer une vitesse à partir d’une distance et d’une durée.',
    sens: 'Distance parcourue par unité de temps. Pour convertir des m/s en km/h, on multiplie par 3,6.',
    err: ['Mélanger km et s, ou m et h.']
  },

  {
    id: 'rocketacc', cat: 'fusee', lvl: 2, name: 'Accélération d’une fusée en montée verticale',
    eq: 'a = (F - D)/m - g', v: { F: { n: 'Poussée', r: [2e5, 2e6] }, D: { r: [0, 5e4] }, m: { r: [10000, 60000] }, g: { r: [9.7, 9.82] } }, ex: { F: 900000, D: 20000, m: 50000, g: 9.81 },
    use: 'Calculer l’accélération réelle d’une fusée qui monte : la poussée, freinée par la traînée et la pesanteur.',
    sens: 'La poussée nette (F − D) divisée par la masse donne l’accélération « moteur », dont on retire g. Comme m diminue pendant le vol, l’accélération augmente.',
    err: ['Oublier de retrancher g.', 'Ajouter la traînée au lieu de la soustraire en montée.', 'Garder la masse de départ pendant tout le vol.']
  },
  {
    id: 'twr', cat: 'fusee', lvl: 1, name: 'Rapport poussée/poids',
    eq: 'TWR = F/(m*g)', v: { F: { n: 'Poussée', r: [2e5, 2e6] }, m: { r: [10000, 80000] }, g: { r: [9.7, 9.82] } }, ex: { F: 900000, m: 50000, g: 9.81 },
    use: 'Savoir si une fusée peut décoller (rapport supérieur à 1) et avec quelle vivacité.',
    sens: 'Ψ < 1 : la fusée reste au sol. Les lanceurs décollent souvent avec un rapport de 1,2 à 1,6 : assez pour monter vite, sans structure trop lourde.',
    err: ['Comparer la poussée à la masse au lieu du poids.']
  },
  {
    id: 'gravh', cat: 'fusee', lvl: 3, name: 'Gravité en fonction de l’altitude',
    eq: 'g = g0*(Rt/(Rt + h))^2', v: { h: { r: [0, 2e6] } }, ex: { h: 400000 },
    use: 'Corriger la pesanteur pour une altitude élevée.',
    sens: 'La gravité décroît comme l’inverse du carré de la distance au centre. À 400 km d’altitude, elle vaut encore environ 89 % de sa valeur au sol : en orbite, on est en chute libre, pas sans gravité.',
    err: ['Utiliser l’altitude seule au lieu de R_T + h.', 'Oublier le carré.']
  },
  {
    id: 'gravloss', cat: 'fusee', lvl: 2, name: 'Pertes par gravité (montée verticale)',
    eq: 'dvg = g*tb', v: { g: { r: [9.7, 9.82] } }, ex: { g: 9.81, tb: 150 },
    use: 'Estimer la vitesse « perdue » à lutter contre la pesanteur pendant une combustion verticale.',
    sens: 'Tant que la fusée monte à la verticale, chaque seconde de combustion coûte environ g m/s. C’est pourquoi une combustion rapide et une trajectoire qui s’incline vite sont avantageuses.',
    err: ['Penser que les pertes disparaissent en accélérant plus lentement : c’est l’inverse.'],
    note: 'Approximation pour une montée verticale ; une trajectoire inclinée perd g·sin(angle) par seconde.'
  },

  {
    id: 'drag', cat: 'aero', lvl: 2, name: 'Traînée aérodynamique',
    eq: 'D = 1/2*rho*v^2*Cd*A', v: { v: { r: [10, 800] }, A: { r: [0.5, 15] } }, ex: { rho: 1.225, v: 300, Cd: 0.5, A: 10 },
    use: 'Calculer la force de frottement de l’air sur un véhicule.',
    sens: 'La traînée croît comme le carré de la vitesse : à vitesse doublée, traînée ×4. Elle diminue avec l’altitude car l’air se raréfie (ρ baisse).',
    err: ['Oublier le ½ ou le carré sur v.', 'Utiliser la surface latérale au lieu de la surface frontale.']
  },
  {
    id: 'mach', cat: 'aero', lvl: 1, name: 'Nombre de Mach',
    eq: 'M = v/c', ex: { v: 680, c: 340 },
    use: 'Comparer une vitesse à la vitesse du son locale : subsonique (M < 1), supersonique (M > 1).',
    sens: 'Mach 2 signifie deux fois la vitesse du son à l’endroit où l’on vole. Comme c dépend de la température, une même vitesse ne donne pas le même Mach à toutes les altitudes.',
    err: ['Utiliser 340 m/s partout : en altitude il fait plus froid et c est plus faible.']
  },
  {
    id: 'dynpress', cat: 'aero', lvl: 2, name: 'Pression dynamique',
    eq: 'q = 1/2*rho*v^2', v: { v: { r: [10, 800] } }, ex: { rho: 0.4, v: 450 },
    use: 'Mesurer l’intensité des efforts aérodynamiques. Son maximum en vol s’appelle le « Max-Q ».',
    sens: 'La vitesse augmente pendant la montée tandis que l’air se raréfie : q passe par un maximum, moment où la structure est la plus sollicitée.',
    err: ['Confondre pression dynamique et pression statique.']
  },
  {
    id: 'lift', cat: 'aero', lvl: 2, name: 'Portance',
    eq: 'L = 1/2*rho*v^2*Cl*A', v: { v: { r: [10, 300] } }, ex: { rho: 1.225, v: 70, Cl: 1.2, A: 30 },
    use: 'Calculer la force perpendiculaire à l’écoulement qui soutient une aile.',
    sens: 'Même forme que la traînée : la portance est un effort aérodynamique proportionnel à la pression dynamique et à la surface.',
    err: ['Prendre C_L constant quel que soit l’angle d’attaque.']
  },
  {
    id: 'reynolds', cat: 'aero', lvl: 3, name: 'Nombre de Reynolds',
    eq: 'Re = rho*v*Lc/visc', v: { v: { r: [1, 300] } }, ex: { rho: 1.225, v: 50, Lc: 2, visc: 1.8e-5 },
    use: 'Prévoir si un écoulement sera plutôt laminaire (Re faible) ou turbulent (Re élevé).',
    sens: 'Il compare les effets d’inertie aux effets de viscosité. Dans les conduites, la transition vers la turbulence se fait vers Re ≈ 2 300.',
    err: ['Confondre viscosité dynamique μ (Pa·s) et viscosité cinématique ν (m²/s).']
  },
  {
    id: 'baro', cat: 'aero', lvl: 3, name: 'Atmosphère exponentielle',
    eq: 'rho = rho0*exp(-h/H)', v: { h: { r: [0, 60000] } }, ex: { rho0: 1.225, h: 16000, H: 8000 },
    use: 'Estimer la masse volumique de l’air en fonction de l’altitude.',
    sens: 'Tous les H mètres (environ 8 km), la densité est divisée par e ≈ 2,72. À 16 km, il ne reste qu’environ 13,5 % de l’air au sol.',
    err: ['Oublier le signe moins.', 'Utiliser cette loi très haut : c’est un modèle simplifié.']
  },

  {
    id: 'density', cat: 'generale', lvl: 1, name: 'Masse volumique',
    eq: 'rho = m/V', v: { rho: { r: [100, 8000] }, m: { r: [1, 5000] }, V: { r: [0.01, 5] } }, ex: { m: 1140, V: 1 },
    use: 'Relier la masse d’une substance au volume qu’elle occupe.',
    sens: 'L’oxygène liquide a une masse volumique d’environ 1 140 kg/m³, l’hydrogène liquide seulement 71 kg/m³ : il faut des réservoirs énormes pour l’hydrogène.',
    err: ['Confondre litres et m³ (1 m³ = 1 000 L).']
  },
  {
    id: 'pressure', cat: 'generale', lvl: 1, name: 'Pression',
    eq: 'p = F/A', ex: { F: 50000, A: 0.25 },
    use: 'Calculer la force exercée par unité de surface.',
    sens: '1 Pa = 1 N/m², une pression minuscule. La pression atmosphérique vaut environ 101 325 Pa, soit 1,013 bar.',
    err: ['Oublier de convertir des cm² en m² (1 cm² = 10⁻⁴ m²).', 'Confondre bar et Pa.']
  },
  {
    id: 'sound', cat: 'generale', lvl: 2, name: 'Vitesse du son dans un gaz',
    eq: 'c = sqrt(gamma*Rspec*T)', v: { T: { r: [200, 3500] }, Rspec: { r: [200, 600] } }, ex: { gamma: 1.4, Rspec: 287, T: 288 },
    use: 'Calculer la vitesse du son, nécessaire pour obtenir le nombre de Mach.',
    sens: 'Le son se propage plus vite dans un gaz chaud et léger. Dans l’air à 15 °C, c ≈ 340 m/s ; dans des gaz de combustion très chauds, plus de 1 000 m/s.',
    err: ['Mettre la température en °C au lieu de kelvins.', 'Utiliser la constante universelle R au lieu de R_spec.']
  },
  {
    id: 'rspec', cat: 'generale', lvl: 2, name: 'Constante spécifique d’un gaz',
    eq: 'Rspec = R/Mm', ex: { Mm: 0.029 },
    use: 'Passer de la constante universelle R à la constante propre à un gaz.',
    sens: 'Plus un gaz est léger (petite masse molaire), plus R_spec est grand. Pour l’air, R_spec ≈ 287 J/(kg·K).',
    err: ['Mettre la masse molaire en g/mol au lieu de kg/mol.']
  },

  {
    id: 'idealgas', cat: 'thermo', lvl: 2, name: 'Loi des gaz parfaits',
    eq: 'p = n*R*T/V', disp: 'p<span class="jx"></span>V = n<span class="jx"></span>R<span class="jx"></span>T', ex: { n: 40, T: 300, V: 1 },
    use: 'Relier pression, volume, température et quantité de gaz.',
    sens: 'À volume fixe, chauffer un gaz augmente sa pression. C’est le principe de la pressurisation des réservoirs et de la chambre de combustion.',
    err: ['Utiliser des °C au lieu de kelvins.', 'Utiliser des litres au lieu de m³.']
  },
  {
    id: 'idealrho', cat: 'thermo', lvl: 2, name: 'Gaz parfait (forme massique)',
    eq: 'p = rho*Rspec*T', v: { rho: { r: [0.1, 30] }, Rspec: { r: [200, 600] } }, ex: { rho: 1.225, Rspec: 287, T: 288 },
    use: 'Version pratique de la loi des gaz parfaits pour l’aérodynamique et les écoulements.',
    sens: 'On divise pV = nRT par la masse : la masse volumique remplace n/V, R_spec remplace R.',
    err: ['Mélanger R et R_spec.']
  },
  {
    id: 'heat', cat: 'thermo', lvl: 1, name: 'Chaleur et variation de température',
    eq: 'Q = m*cm*dT', v: { m: { r: [0.1, 100] } }, ex: { m: 2, cm: 4180, dT: 30 },
    use: 'Calculer l’énergie nécessaire pour chauffer une masse d’une certaine variation de température.',
    sens: 'L’eau a une capacité thermique très élevée : il faut beaucoup d’énergie pour la chauffer. C’est aussi pour cela que des ergols servent de fluide de refroidissement.',
    err: ['Confondre ΔT en K et en °C : un écart de 1 K vaut un écart de 1 °C, donc ici pas de conversion.']
  },
  {
    id: 'firstlaw', cat: 'thermo', lvl: 2, name: 'Premier principe de la thermodynamique',
    eq: 'dU = Q - W', v: { Q: { r: [1e4, 1e7] }, W: { r: [10, 9e3] } }, ex: { Q: 50000, W: 20000 },
    use: 'Faire le bilan d’énergie d’un système : la chaleur reçue moins le travail fourni change son énergie interne.',
    sens: 'L’énergie ne se crée pas : ce qu’un gaz reçoit en chaleur sert soit à le chauffer, soit à produire du travail (pousser un piston, se détendre dans une tuyère).',
    err: ['Se tromper de convention de signe : ici W est le travail fourni par le système.']
  },
  {
    id: 'efficiency', cat: 'thermo', lvl: 1, name: 'Rendement',
    eq: 'eta = W/Q', v: { W: { r: [10, 1e6] }, Q: { r: [2e6, 1e7] } }, ex: { W: 30000, Q: 100000 },
    use: 'Mesurer quelle part de l’énergie fournie devient de l’énergie utile.',
    sens: 'Un rendement est toujours inférieur à 1 (100 %) : une partie de l’énergie part toujours en chaleur.',
    err: ['Donner un rendement supérieur à 100 %.']
  },
  {
    id: 'isentropic', cat: 'thermo', lvl: 4, name: 'Relation isentropique',
    eq: 'T2 = T1*(p2/p1)^((gamma - 1)/gamma)', v: { T1: { r: [2000, 3500] }, p1: { r: [5e6, 2e7] }, p2: { r: [1e4, 1e6] } }, ex: { T1: 3200, p1: 7000000, p2: 70000, gamma: 1.2 },
    use: 'Calculer comment la température d’un gaz chute quand il se détend sans échange de chaleur ni frottement, comme dans une tuyère idéale.',
    sens: 'En se détendant, le gaz transforme son énergie thermique en vitesse : il se refroidit fortement. C’est l’essence même de la tuyère.',
    err: ['Mettre γ/(γ − 1) au lieu de (γ − 1)/γ.', 'Utiliser des pressions relatives au lieu de pressions absolues.']
  },
  {
    id: 'stagnation', cat: 'thermo', lvl: 3, name: 'Température d’arrêt',
    eq: 'T0 = T*(1 + (gamma - 1)/2*M^2)', ex: { T: 220, gamma: 1.4, M: 3 },
    use: 'Calculer la température qu’atteint un gaz ramené à vitesse nulle, par exemple au nez d’un véhicule supersonique.',
    sens: 'L’énergie cinétique du gaz se retrouve en chaleur quand il est freiné. À Mach 3, l’air à −53 °C peut dépasser 300 °C au point d’arrêt.',
    err: ['Oublier le carré sur M.']
  },
  {
    id: 'mayer', cat: 'thermo', lvl: 3, name: 'Relation de Mayer',
    eq: 'cp = cv + Rspec', v: { Rspec: { r: [200, 4200] } }, ex: { cv: 718, Rspec: 287 },
    use: 'Relier les deux capacités thermiques d’un gaz parfait.',
    sens: 'À pression constante, le gaz se dilate et fournit du travail : il faut plus de chaleur pour le chauffer qu’à volume constant.',
    err: ['Inverser c_p et c_v.']
  },
  {
    id: 'gammadef', cat: 'thermo', lvl: 2, name: 'Indice adiabatique',
    eq: 'gamma = cp/cv', v: { cp: { r: [900, 1100] }, cv: { r: [650, 800] } }, ex: { cp: 1005, cv: 718 },
    use: 'Caractériser un gaz : γ ≈ 1,4 pour l’air, environ 1,15 à 1,25 pour des gaz de combustion.',
    sens: 'γ dit comment un gaz réagit à la compression. Il intervient dans la vitesse du son et toutes les relations isentropiques.',
    err: ['Faire c_v/c_p : γ est toujours supérieur à 1.']
  },

  {
    id: 'massflow', cat: 'fluides', lvl: 1, name: 'Débit massique',
    eq: 'mdot = rho*A*v', v: { rho: { r: [50, 1200] }, A: { r: [0.001, 0.1] }, v: { r: [1, 40] } }, ex: { rho: 1000, A: 0.01, v: 5 },
    use: 'Calculer la masse de fluide qui traverse une section chaque seconde.',
    sens: 'Imagine une tranche de fluide de surface A qui avance de v mètres chaque seconde : son volume est A·v, sa masse ρ·A·v.',
    err: ['Utiliser le diamètre au lieu de la surface.']
  },
  {
    id: 'volflow', cat: 'fluides', lvl: 1, name: 'Débit volumique',
    eq: 'Qv = A*v', v: { A: { r: [0.001, 1] }, v: { r: [0.1, 40] } }, ex: { A: 0.01, v: 5 },
    use: 'Calculer le volume qui traverse une section chaque seconde.',
    sens: 'Relié au débit massique par ṁ = ρ·Q_v.',
    err: ['Confondre m³/s et L/s (1 m³/s = 1 000 L/s).']
  },
  {
    id: 'continuity', cat: 'fluides', lvl: 2, name: 'Équation de continuité (incompressible)',
    eq: 'v2 = A1*v1/A2', disp: 'A<sub>1</sub><span class="jx"></span>v<sub>1</sub> = A<sub>2</sub><span class="jx"></span>v<sub>2</sub>', ex: { A1: 0.02, v1: 3, A2: 0.005 },
    use: 'Prévoir la vitesse d’un liquide quand la section d’une conduite change.',
    sens: 'Ce qui entre doit sortir : si la conduite rétrécit, le fluide accélère. Attention, pour un gaz supersonique dans une tuyère, c’est l’inverse.',
    err: ['L’appliquer à un gaz très compressible.']
  },
  {
    id: 'bernoulli', cat: 'fluides', lvl: 3, name: 'Équation de Bernoulli',
    eq: 'p2 = p1 + 1/2*rho*(v1^2 - v2^2)', disp: 'p<sub>1</sub> + <span class="fr"><span>1</span><span>2</span></span>ρ<span class="jx"></span>v<sub>1</sub><sup>2</sup> = p<sub>2</sub> + <span class="fr"><span>1</span><span>2</span></span>ρ<span class="jx"></span>v<sub>2</sub><sup>2</sup>', v: { rho: { r: [500, 1200] }, v1: { r: [1, 10] }, v2: { r: [1, 15] }, p1: { r: [2e5, 5e5] } }, ex: { p1: 300000, rho: 1000, v1: 3, v2: 12 },
    use: 'Relier pression et vitesse le long d’un écoulement de liquide sans frottement.',
    sens: 'Quand un fluide accélère, sa pression baisse. C’est le principe du tube de Venturi et l’une des raisons des pertes de charge dans les injecteurs.',
    err: ['L’appliquer à travers une pompe ou avec du frottement.', 'Oublier le ½.'],
    tg: ['p2', 'p1']
  },
  {
    id: 'hydro', cat: 'fluides', lvl: 1, name: 'Pression hydrostatique',
    eq: 'p = p0 + rho*g*h', v: { rho: { r: [500, 1200] }, h: { r: [0.1, 30] }, g: { r: [9.7, 30] } }, ex: { p0: 101325, rho: 1140, g: 9.81, h: 10 },
    use: 'Calculer la pression au fond d’un liquide, par exemple au bas d’un réservoir.',
    sens: 'Le poids de la colonne de liquide au-dessus s’ajoute à la pression de surface. Pendant l’accélération d’une fusée, ce poids apparent augmente.',
    err: ['Oublier la pression de surface p₀.']
  },

  {
    id: 'gravitation', cat: 'orbital', lvl: 2, name: 'Loi de la gravitation universelle',
    eq: 'F = G*m1*m2/r^2', v: { F: { n: 'Force gravitationnelle' } }, ex: { m1: 5.97e24, m2: 1000, r: 6771000 },
    use: 'Calculer l’attraction entre deux masses.',
    sens: 'Toute masse attire toute autre masse. Doubler la distance divise la force par 4.',
    err: ['Prendre l’altitude au lieu de la distance entre les centres.']
  },
  {
    id: 'gmu', cat: 'orbital', lvl: 2, name: 'Gravité à une distance r',
    eq: 'g = mu/r^2', ex: { mu: 3.986e14, r: 6771000 },
    use: 'Calculer l’accélération de pesanteur à une distance r du centre d’un astre.',
    sens: 'μ = G·M regroupe la constante et la masse de l’astre ; on le connaît beaucoup plus précisément que G et M séparément.',
    err: ['Oublier le carré sur r.']
  },
  {
    id: 'vcirc', cat: 'orbital', lvl: 2, name: 'Vitesse orbitale circulaire',
    eq: 'v = sqrt(mu/r)', ex: { mu: 3.986e14, r: 6771000 },
    use: 'Calculer la vitesse nécessaire pour rester en orbite circulaire à une distance r.',
    sens: 'En orbite, on tombe en permanence mais on avance assez vite pour que le sol « se dérobe » sous soi. Plus on est loin, plus l’orbite est lente.',
    err: ['Utiliser l’altitude au lieu de R + h.']
  },
  {
    id: 'vesc', cat: 'orbital', lvl: 2, name: 'Vitesse de libération',
    eq: 'v = sqrt(2*mu/r)', ex: { mu: 3.986e14, r: 6371000 },
    use: 'Calculer la vitesse minimale pour échapper définitivement à l’attraction d’un astre.',
    sens: 'Elle vaut √2 fois la vitesse circulaire. Depuis la surface de la Terre, environ 11,2 km/s.',
    err: ['Oublier le facteur 2.']
  },
  {
    id: 'period', cat: 'orbital', lvl: 3, name: 'Période orbitale (3ᵉ loi de Kepler)',
    eq: 'Tp = 2*pi*sqrt(sma^3/mu)', ex: { sma: 6771000, mu: 3.986e14 },
    use: 'Calculer la durée d’une révolution autour d’un astre.',
    sens: 'Le carré de la période est proportionnel au cube de la taille de l’orbite. L’ISS fait le tour de la Terre en environ 92 minutes.',
    err: ['Oublier le cube sur a.', 'Confondre demi-grand axe et altitude.']
  },
  {
    id: 'visviva', cat: 'orbital', lvl: 4, name: 'Équation vis-viva',
    eq: 'v = sqrt(mu*(2/r - 1/sma))', v: { r: { r: [6.6e6, 8e6] }, sma: { r: [7e6, 2.5e7] } }, ex: { mu: 3.986e14, r: 6771000, sma: 10000000 },
    use: 'Calculer la vitesse en tout point d’une orbite elliptique.',
    sens: 'C’est la conservation de l’énergie mécanique en orbite. Si r = a, on retrouve la vitesse circulaire ; si a → ∞, la vitesse de libération.',
    err: ['Confondre r (position actuelle) et a (taille de l’orbite).'],
    tg: ['v', 'mu']
  },

  {
    id: 'pythagore', cat: 'maths', lvl: 1, name: 'Théorème de Pythagore',
    eq: 'hc = sqrt(ha^2 + hb^2)', disp: 'c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>', ex: { ha: 3, hb: 4 },
    use: 'Calculer la longueur d’un côté d’un triangle rectangle, ou la norme d’un vecteur.',
    sens: 'Le carré construit sur l’hypoténuse a la même aire que les deux autres carrés réunis.',
    err: ['Additionner a + b au lieu de a² + b².', 'L’utiliser dans un triangle non rectangle.']
  },
  {
    id: 'vecnorm', cat: 'maths', lvl: 1, name: 'Norme d’un vecteur vitesse',
    eq: 'v = sqrt(vx^2 + vy^2)', ex: { vx: 300, vy: 400 },
    use: 'Combiner deux composantes perpendiculaires en une vitesse totale.',
    sens: 'C’est Pythagore appliqué à un vecteur : utile pour une fusée qui monte en s’inclinant.',
    err: ['Additionner simplement les composantes.']
  },
  {
    id: 'component', cat: 'maths', lvl: 2, name: 'Projection d’un vecteur',
    eq: 'vx = v*cos(theta*pi/180)', disp: 'v<sub>x</sub> = v<span class="jx"></span><span class="fn">cos</span> θ', ex: { v: 1000, theta: 60 },
    use: 'Trouver la composante horizontale d’une vitesse inclinée d’un angle θ par rapport à l’horizontale.',
    sens: 'Le cosinus mesure « combien » du vecteur pointe dans la direction choisie : 1 à 0°, 0 à 90°.',
    err: ['Confondre sin et cos.', 'Calculer avec une calculatrice en radians alors que l’angle est en degrés.'],
    note: 'Dans le champ de réponse, l’angle est en degrés : la formule tape cos(theta*pi/180).'
  },
  {
    id: 'disc', cat: 'maths', lvl: 2, name: 'Discriminant d’un trinôme',
    eq: 'disc = qb^2 - 4*qa*qc', ex: { qa: 1, qb: 5, qc: 6 },
    use: 'Savoir combien de solutions a l’équation ax² + bx + c = 0 : deux si Δ > 0, une si Δ = 0, aucune réelle si Δ < 0.',
    sens: 'Les solutions sont x = (−b ± √Δ) / (2a). Δ détermine si la racine carrée existe.',
    err: ['Oublier le 4.', 'Se tromper de signe quand b est négatif : (−5)² = 25.'],
    tg: ['disc', 'qa', 'qc']
  },
  {
    id: 'circle', cat: 'maths', lvl: 1, name: 'Aire d’un disque',
    eq: 'A = pi*rr^2', ex: { rr: 0.5 },
    use: 'Calculer la surface d’une section circulaire : conduite, col de tuyère, surface frontale d’une fusée.',
    sens: 'Doubler le rayon multiplie l’aire par 4. Avec le diamètre D, A = πD²/4.',
    err: ['Utiliser le diamètre à la place du rayon.']
  },
  {
    id: 'sphere', cat: 'maths', lvl: 1, name: 'Volume d’une sphère',
    eq: 'V = 4/3*pi*rr^3', ex: { rr: 1.5 },
    use: 'Calculer le volume d’un réservoir sphérique.',
    sens: 'Le volume croît comme le cube du rayon : un réservoir de rayon double contient 8 fois plus.',
    err: ['Écrire 4πr² (c’est la surface de la sphère).']
  },
  {
    id: 'cylinder', cat: 'maths', lvl: 1, name: 'Volume d’un cylindre',
    eq: 'V = pi*rr^2*h', v: { h: { r: [0.5, 40] } }, ex: { rr: 1.5, h: 10 },
    use: 'Calculer le volume d’un réservoir cylindrique.',
    sens: 'Aire de la base multipliée par la hauteur.',
    err: ['Oublier le carré sur r.']
  },
  {
    id: 'decay', cat: 'maths', lvl: 3, name: 'Décroissance exponentielle',
    eq: 'Nn = N0*exp(-k*t)', ex: { N0: 1000, k: 0.1, t: 10 },
    use: 'Décrire une quantité qui diminue d’un même pourcentage à chaque instant.',
    sens: 'La fonction exponentielle est partout en physique : densité de l’air, refroidissement, radioactivité. Au bout de t = 1/λ, il reste 1/e ≈ 37 %.',
    err: ['Écrire N₀·e^(λt) : la quantité exploserait au lieu de diminuer.']
  },
  {
    id: 'massnum', cat: 'ergols', lvl: 1, name: 'Nombre de masse d’un atome',
    eq: 'Am = Zp + Nneu', ex: { Zp: 8, Nneu: 8 },
    use: 'Trouver la masse d’un atome à partir de ses protons et de ses neutrons : un atome de nombre de masse A pèse environ A grammes par mole.',
    sens: 'Le noyau contient presque toute la masse de l’atome. Protons et neutrons pèsent chacun environ 1 unité de masse atomique ; les électrons sont 1 836 fois plus légers et comptent à peine. L’hydrogène (1 proton, 0 neutron) est l’atome le plus léger : c’est la base de son avantage en propulsion.',
    err: ['Ajouter les électrons : leur masse est négligeable.', 'Confondre Z (protons, qui définit l’élément) et A (protons + neutrons, qui donne la masse).']
  },
  {
    id: 'molar', cat: 'ergols', lvl: 2, name: 'Masse molaire d’une molécule',
    eq: 'Mm = (na*Aa + nb*Ab)*Mu', v: { Mm: { n: 'Masse molaire de la molécule', r: [0.002, 0.07] } }, ex: { na: 2, Aa: 1, nb: 1, Ab: 16 },
    use: 'Calculer la masse d’une mole d’une molécule (H₂O, CO₂, CH₄…) en additionnant les nombres de masse de ses atomes.',
    sens: 'Pour H₂O : 2 atomes d’hydrogène (A = 1) et 1 atome d’oxygène (A = 16) donnent 18 g/mol, soit 0,018 kg/mol. Plus les molécules éjectées sont légères, plus elles sortent vite de la tuyère à température égale.',
    err: ['Oublier de multiplier par le nombre d’atomes (le « 2 » de H₂).', 'Laisser le résultat en g/mol dans une formule qui attend des kg/mol (diviser par 1 000).']
  },
  {
    id: 'moles', cat: 'ergols', lvl: 1, name: 'Quantité de matière',
    eq: 'n = m/Mm', v: { m: { r: [0.01, 100] } }, ex: { m: 36, Mm: 0.018 },
    use: 'Compter les molécules (en moles) contenues dans une masse donnée : indispensable pour équilibrer une réaction de combustion.',
    sens: 'Une mole, c’est 6,022 × 10²³ entités. Diviser la masse par la masse molaire donne le nombre de moles : 36 kg d’eau, c’est 2 000 moles.',
    err: ['Mélanger g et kg : 36 g d’eau font 2 mol, 36 kg en font 2 000.', 'Multiplier au lieu de diviser par la masse molaire.']
  },
  {
    id: 'reacenth', cat: 'ergols', lvl: 3, name: 'Enthalpie de réaction',
    eq: 'dHr = Hp - Hre', ex: { Hp: -877100, Hre: -74600 },
    use: 'Calculer l’énergie libérée par une combustion à partir des enthalpies de formation tabulées des produits et des réactifs.',
    sens: 'ΔH<sub>r</sub> est négatif pour une combustion : les produits (H₂O, CO₂) sont plus stables que les réactifs, et la différence d’énergie part en chaleur. Les corps simples (H₂, O₂) ont une enthalpie de formation nulle. Exemple : CH₄ + 2 O₂ → CO₂ + 2 H₂O donne ΔH ≈ −802 kJ/mol.',
    err: ['Inverser l’ordre (réactifs − produits) : le signe devient faux.', 'Oublier de multiplier chaque enthalpie de formation par son coefficient dans l’équation (le « 2 » de 2 H₂O).']
  },
  {
    id: 'specen', cat: 'ergols', lvl: 2, name: 'Énergie chimique par kilogramme',
    eq: 'qm = Qr/Mm', v: { Mm: { n: 'Masse molaire du mélange qui réagit', r: [0.01, 0.2] } }, ex: { Qr: 241800, Mm: 0.018 },
    use: 'Comparer les ergols sur la quantité d’énergie que contient chaque kilogramme emporté.',
    sens: 'Une fusée paie chaque kilogramme : ce qui compte, c’est l’énergie par kilogramme d’ergols. Hydrogène + oxygène libèrent environ 13,4 MJ/kg, méthane + oxygène environ 10 MJ/kg.',
    err: ['Diviser par la masse molaire du seul carburant : il faut toute la masse qui réagit, comburant compris.', 'Garder des kJ/mol sans les convertir en J/mol.']
  },
  {
    id: 'vemax', cat: 'ergols', lvl: 2, name: 'Vitesse d’éjection maximale théorique',
    eq: 've = sqrt(2*qm)', v: { ve: { n: 'Vitesse d’éjection maximale théorique' } }, ex: { qm: 13400000 },
    use: 'Trouver la limite absolue d’un couple d’ergols si toute son énergie chimique devenait de l’énergie cinétique des gaz.',
    sens: 'On écrit ½·v² = q pour 1 kg de gaz. Pour hydrogène + oxygène : √(2 × 13,4 × 10⁶) ≈ 5 200 m/s. Un vrai moteur n’atteint qu’environ 4 400 m/s dans le vide : une partie de l’énergie reste dans la chaleur des gaz qui sortent.',
    err: ['Oublier le facteur 2 sous la racine.', 'Croire qu’un moteur réel atteint cette vitesse : c’est un plafond.']
  },
  {
    id: 'veideal', cat: 'ergols', lvl: 4, name: 'Vitesse d’éjection idéale d’une tuyère',
    eq: 've = sqrt(2*gamma/(gamma - 1)*R*Tc/Mm*(1 - (pe/pc)^((gamma - 1)/gamma)))',
    v: { ve: { n: 'Vitesse d’éjection idéale' }, Mm: { n: 'Masse molaire des gaz brûlés', r: [0.008, 0.026] }, gamma: { r: [1.18, 1.3] }, pe: { r: [5e4, 1.1e5] }, pc: { r: [3e6, 1e7] } },
    ex: { gamma: 1.22, Tc: 3676, Mm: 0.0222, pe: 101325, pc: 6900000 },
    use: 'Relier directement le choix des ergols (température de combustion T<sub>c</sub>, masse molaire M des gaz) à la vitesse d’éjection, donc à l’Isp.',
    sens: 'C’est la formule clé du choix des ergols : v<sub>e</sub> grandit comme √(T<sub>c</sub>/M). Des gaz très chauds et très légers sortent le plus vite. L’hydrogène gagne parce que ses gaz brûlés sont très légers (M ≈ 9 g/mol), même s’ils sont un peu moins chauds.',
    err: ['Mettre M en g/mol au lieu de kg/mol : le résultat est 31 fois trop petit.', 'Inverser pₑ/p<sub>c</sub> : le rapport doit être inférieur à 1.', 'Oublier que c’est un modèle idéal : les vrais moteurs font quelques pour cent de moins.']
  },
  {
    id: 'velratio', cat: 'ergols', lvl: 2, name: 'Comparer deux couples d’ergols',
    eq: 'vr = sqrt(T2/T1*Mm1/Mm2)', v: { T1: { n: 'Température de combustion du couple 1', r: [2800, 3700] }, T2: { n: 'Température de combustion du couple 2', r: [2800, 3700] } }, ex: { T1: 3680, Mm1: 0.022, T2: 3000, Mm2: 0.009 },
    use: 'Estimer de tête quel couple d’ergols donne la plus grande vitesse d’éjection, à tuyère identique.',
    sens: 'Comme v<sub>e</sub> ∝ √(T<sub>c</sub>/M), le rapport des vitesses ne dépend que des températures et des masses molaires. Kérosène (3 680 K, 22 g/mol) contre hydrogène (3 000 K, 9 g/mol) : √(0,815 × 2,44) ≈ 1,4. Les vraies Isp diffèrent un peu moins (≈ 1,3) car γ change aussi.',
    err: ['Mettre les masses molaires dans le même sens que les températures : M est au dénominateur pour le couple 2.', 'Oublier la racine carrée.']
  },
  {
    id: 'ofstoich', cat: 'ergols', lvl: 3, name: 'Rapport de mélange stœchiométrique',
    eq: 'OF = nox*Mox/(nfu*Mfu)', v: { OF: { n: 'Rapport de mélange stœchiométrique (O/F)' } }, ex: { nox: 2, Mox: 0.032, nfu: 1, Mfu: 0.016 },
    use: 'Trouver la proportion exacte de comburant et de carburant pour qu’ils brûlent entièrement, d’après l’équation de la réaction.',
    sens: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O : 2 × 32 g d’oxygène pour 16 g de méthane, soit O/F = 4. Pour 2 H₂ + O₂ : 32/4 = 8. Les moteurs fonctionnent volontairement « riches » en carburant (O/F ≈ 5 à 6 pour l’hydrogène) : le carburant en excès allège les gaz et refroidit la chambre.',
    err: ['Prendre les coefficients sans les multiplier par les masses molaires.', 'Croire que le mélange stœchiométrique donne la meilleure Isp : l’optimum est souvent un peu riche en carburant.']
  },
  {
    id: 'bulkrho', cat: 'ergols', lvl: 3, name: 'Masse volumique moyenne des ergols',
    eq: 'rho = (1 + OF)/(OF/rhoox + 1/rhofu)', v: { rho: { n: 'Masse volumique moyenne des ergols', r: [60, 1500] }, OF: { r: [2, 6] } }, ex: { OF: 2.6, rhoox: 1141, rhofu: 810 },
    use: 'Savoir quel volume de réservoirs il faut pour une masse d’ergols donnée.',
    sens: 'On additionne les volumes : pour 1 kg de carburant et O/F kg de comburant, le volume vaut O/F/ρ<sub>ox</sub> + 1/ρ<sub>f</sub>. Kérosène + oxygène : ≈ 1 020 kg/m³. Hydrogène + oxygène : ≈ 280 kg/m³ seulement, d’où les énormes réservoirs d’hydrogène.',
    err: ['Faire la moyenne simple des deux masses volumiques : il faut pondérer par les masses et additionner les volumes.', 'Oublier le « 1 + » du numérateur (la masse du carburant).']
  },
  {
    id: 'densimp', cat: 'ergols', lvl: 2, name: 'Impulsion volumique',
    eq: 'Id = rho*Isp', v: { rho: { n: 'Masse volumique moyenne des ergols', r: [250, 1300] } }, ex: { rho: 1025, Isp: 300 },
    use: 'Comparer des ergols quand c’est le volume des réservoirs qui limite, comme pour un premier étage.',
    sens: 'L’Isp mesure l’efficacité par kilogramme, I<sub>d</sub> par mètre cube. Hydrogène : 280 × 390 ≈ 110 000. Kérosène : 1 025 × 300 ≈ 307 000. Le kérosène est presque 3 fois meilleur par litre de réservoir. C’est pour ça que tant de premiers étages brûlent du kérosène ou du méthane, et les étages supérieurs de l’hydrogène.',
    err: ['Conclure qu’un ergol est « le meilleur » d’après la seule Isp.', 'Utiliser la masse volumique d’un seul des deux ergols.']
  },
  {
    id: 'ionv', cat: 'ergols', lvl: 4, name: 'Vitesse d’un ion accéléré',
    eq: 'v = sqrt(2*e0*U/(Am*u))', v: { v: { n: 'Vitesse de l’ion en sortie', r: [1e4, 1e5] }, Am: { n: 'Nombre de masse de l’ion (protons + neutrons)', r: [4, 132] } }, ex: { U: 1000, Am: 131 },
    use: 'Calculer la vitesse d’éjection d’un propulseur ionique, qui accélère des ions avec une tension électrique au lieu de brûler des ergols.',
    sens: 'L’ion gagne l’énergie e·U et la transforme en ½·m·v². Sa masse vaut A × u : protons et neutrons fixent donc directement la vitesse. Le xénon (54 protons, 77 neutrons, A = 131) sous 1 000 V sort à environ 38 km/s, soit une Isp d’environ 3 900 s. Un ion plus léger irait plus vite, mais le xénon, lourd et facile à ioniser, donne plus de poussée par watt.',
    err: ['Oublier de multiplier A par u = 1,66 × 10⁻²⁷ kg.', 'Confondre la tension (en volts) avec l’énergie (en joules) : il faut multiplier par la charge e.']
  },
  {
    id: 'jetpower', cat: 'propulsion', lvl: 2, name: 'Puissance du jet',
    eq: 'Pw = 1/2*mdot*ve^2', v: { Pw: { n: 'Puissance du jet', r: [1e3, 1e10] } }, ex: { mdot: 250, ve: 3000 },
    use: 'Mesurer la puissance mécanique emportée chaque seconde par les gaz éjectés.',
    sens: 'C’est l’énergie cinétique ½·m·v² éjectée chaque seconde. Un moteur de 250 kg/s à 3 000 m/s développe environ 1,1 GW, la puissance d’une grosse centrale électrique. C’est aussi pourquoi la propulsion électrique, limitée à quelques kilowatts, ne produit qu’une poussée minuscule.',
    err: ['Oublier le ½.', 'Oublier le carré sur la vitesse.']
  },
  {
    id: 'emc2', cat: 'ergols', lvl: 3, name: 'Équivalence masse-énergie',
    eq: 'En = dm*c0^2', ex: { dm: 0.001 },
    use: 'Comparer l’énergie chimique à l’énergie nucléaire, qui convertit une petite partie de la masse des noyaux en énergie.',
    sens: 'Une réaction chimique change la masse de moins d’un milliardième ; la fission d’un noyau d’uranium en convertit près de 0,1 %. Un gramme de masse transformée libère 9 × 10¹³ J. C’est l’idée des fusées nucléaires thermiques : un réacteur chauffe de l’hydrogène, éjecté à plus de 8 km/s (Isp ≈ 850 à 900 s).',
    err: ['Oublier le carré sur c.', 'Croire que toute la masse du combustible devient de l’énergie : seule une infime fraction Δm disparaît.']
  },
  {
    id: 'dvsum', cat: 'fusee', lvl: 1, name: 'Budget de Δv',
    eq: 'dv = dv1 + dv2', v: { dv: { n: 'Δv total' } }, ex: { dv1: 3500, dv2: 5900 },
    use: 'Additionner les Δv de plusieurs étages ou de plusieurs manœuvres pour vérifier qu’une mission est possible.',
    sens: 'Les Δv s’additionnent : c’est la « monnaie » de toute mission spatiale. Atteindre l’orbite basse demande environ 9,4 km/s, pertes comprises. Passer ensuite à l’orbite géostationnaire demande environ 3,9 km/s de plus.',
    err: ['Additionner des vitesses d’éjection au lieu des Δv.', 'Oublier les pertes par gravité et par traînée dans le budget.']
  },
  {
    id: 'payload', cat: 'fusee', lvl: 2, name: 'Rapport de charge utile',
    eq: 'lam = mpl/(m0 - mpl)', v: { m0: { r: [1e5, 8e5] } }, ex: { mpl: 20000, m0: 550000 },
    use: 'Mesurer quelle part de la masse d’une fusée est réellement utile : le satellite ou la capsule.',
    sens: 'Pour l’orbite basse, un lanceur ne place qu’environ 2 à 4 % de sa masse au décollage. Le reste, ce sont surtout des ergols : c’est la conséquence directe de l’équation de Tsiolkovski.',
    err: ['Diviser par m₀ au lieu de (m₀ − m<sub>u</sub>) : c’est une autre définition, la fraction de charge utile.']
  },
  {
    id: 'structcoef', cat: 'fusee', lvl: 2, name: 'Indice structural d’un étage',
    eq: 'es = ms/(ms + mp)', ex: { ms: 4000, mp: 40000 },
    use: 'Juger la légèreté d’un étage : quelle fraction de sa masse est de la structure (réservoirs, moteurs, tuyauterie).',
    sens: 'Plus l’indice est petit, plus l’étage est efficace. Les bons étages descendent vers 0,05 à 0,1. Un étage à hydrogène est plus lourd en structure, car il lui faut de grands réservoirs isolés.',
    err: ['Diviser par la masse d’ergols seule.', 'Compter la charge utile dans la structure.']
  },
  {
    id: 'hohmann', cat: 'orbital', lvl: 4, name: 'Transfert de Hohmann (première poussée)',
    eq: 'dv = sqrt(mu/r1)*(sqrt(2*r2/(r1 + r2)) - 1)', v: { dv: { n: 'Δv de la première poussée' } }, ex: { mu: 3.986e14, r1: 6778000, r2: 42164000 },
    use: 'Calculer la poussée nécessaire pour quitter une orbite circulaire et partir sur l’ellipse qui mène à une orbite plus haute.',
    sens: 'On accélère au périgée pour allonger l’orbite jusqu’au rayon visé. Depuis l’orbite de l’ISS vers l’orbite géostationnaire : environ 2,4 km/s. Une seconde poussée à l’arrivée (≈ 1,5 km/s) rend l’orbite circulaire.',
    err: ['Oublier le « − 1 » : on calcule une variation de vitesse, pas une vitesse.', 'Utiliser des altitudes au lieu de rayons mesurés depuis le centre de la Terre.']
  },
  {
    id: 'datarate', cat: 'donnees', lvl: 1, name: 'Débit de télémesure',
    eq: 'Db = Ncap*nbit*fe', ex: { Ncap: 12, nbit: 16, fe: 100 },
    use: 'Calculer combien de bits par seconde la fusée doit envoyer au sol pour transmettre toutes ses mesures.',
    sens: 'Chaque capteur produit une mesure de n<sub>b</sub> bits, f<sub>e</sub> fois par seconde. 12 capteurs sur 16 bits à 100 Hz donnent 19 200 bit/s. En pratique, on ajoute 10 à 30 % pour les en-têtes, l’heure et les codes de contrôle des paquets.',
    err: ['Confondre bits et octets : 1 octet = 8 bits.', 'Oublier une voie de mesure (l’heure, l’état des batteries…).']
  },
  {
    id: 'datavol', cat: 'donnees', lvl: 1, name: 'Volume de données enregistrées',
    eq: 'Qd = Db*t', v: { t: { r: [10, 7200] } }, ex: { Db: 19200, t: 600 },
    use: 'Dimensionner la mémoire de bord, ou le temps nécessaire pour transmettre un fichier.',
    sens: 'Un débit tenu pendant une durée donne un volume : 19 200 bit/s pendant 10 min font 11,5 millions de bits, soit environ 1,4 Mo. Pour obtenir des octets, on divise par 8.',
    err: ['Oublier de diviser par 8 pour passer en octets.', 'Mélanger minutes et secondes.']
  },
  {
    id: 'nyquist', cat: 'donnees', lvl: 2, name: 'Fréquence d’échantillonnage minimale',
    eq: 'fe = 2*fmax', v: { fe: { n: 'Fréquence d’échantillonnage minimale' } }, ex: { fmax: 50 },
    use: 'Choisir à quelle cadence lire un capteur pour ne rien perdre du phénomène mesuré.',
    sens: 'C’est le théorème de Nyquist-Shannon : pour capturer une vibration de 50 Hz, il faut au moins 100 mesures par seconde. En dessous, le signal est déformé (repliement de spectre). On prend en pratique 5 à 10 fois f<sub>max</sub>.',
    err: ['Échantillonner exactement à f<sub>max</sub> : on ne voit plus du tout la vibration.', 'Croire que la limite de Nyquist suffit en pratique : on garde une marge.']
  },
  {
    id: 'adcres', cat: 'donnees', lvl: 2, name: 'Résolution d’un convertisseur analogique-numérique',
    eq: 'qv = Vref/2^nadc', ex: { Vref: 3.3, nadc: 12 },
    use: 'Savoir quelle plus petite variation de tension un capteur numérisé peut distinguer.',
    sens: 'Un convertisseur de n bits découpe sa plage de tension en 2<sup>n</sup> marches. Sur 12 bits et 3,3 V : 4 096 marches de 0,8 mV. Chaque bit en plus divise la marche par 2.',
    err: ['Écrire 2·n au lieu de 2<sup>n</sup>.', 'Oublier que la plage commence à 0 V et finit à V<sub>ref</sub>.']
  },
  {
    id: 'calib', cat: 'donnees', lvl: 2, name: 'Étalonnage linéaire d’un capteur',
    eq: 'pm = kc*Nadc + pz', ex: { kc: 25, Nadc: 3600, pz: 10000 },
    use: 'Transformer la valeur brute lue par le convertisseur en une vraie grandeur physique, ici une pression.',
    sens: 'Le capteur ne donne qu’un nombre entier N. L’étalonnage, mesuré au banc avec deux pressions connues, fournit la pente k et le décalage p<sub>z</sub>. Le programme de bord applique cette droite à chaque mesure : 25 × 3 600 + 10 000 = 100 000 Pa.',
    err: ['Oublier le décalage p<sub>z</sub>.', 'Utiliser l’étalonnage d’un autre capteur : chaque capteur a le sien.']
  },
  {
    id: 'noiseavg', cat: 'donnees', lvl: 3, name: 'Réduire le bruit en moyennant',
    eq: 'sigm = sig/sqrt(nm)', ex: { sig: 4, nm: 16 },
    use: 'Prévoir combien une moyenne de plusieurs mesures réduit le bruit d’un capteur.',
    sens: 'Le bruit aléatoire se compense en partie : moyenner n mesures divise le bruit par √n. 16 mesures d’un altimètre à ±4 m donnent ±1 m. Mais la moyenne retarde aussi l’information : il faut attendre les n mesures.',
    err: ['Diviser par n au lieu de √n.', 'Croire que la moyenne corrige une erreur systématique (un décalage) : elle ne réduit que le bruit aléatoire.']
  },
  {
    id: 'altbaro', cat: 'donnees', lvl: 3, name: 'Altitude d’après la pression (altimètre)',
    eq: 'h = H*ln(p0/p)', v: { h: { n: 'Altitude estimée', r: [0, 30000] }, p: { n: 'Pression mesurée', r: [1e4, 1e5] } }, ex: { H: 8000, p0: 101325, p: 50000 },
    use: 'Calculer l’altitude d’une fusée à partir de son capteur de pression, comme le fait un altimètre de bord.',
    sens: 'C’est l’atmosphère exponentielle retournée : p = p<sub>0</sub>·e<sup>−h/H</sup> donne h = H·ln(p<sub>0</sub>/p). À 50 000 Pa, la moitié de la pression au sol, on est vers 5,6 km. On mesure p<sub>0</sub> sur le pas de tir juste avant le lancement.',
    err: ['Inverser p et p<sub>0</sub> : l’altitude devient négative.', 'Oublier que ce modèle simplifié s’écarte de quelques pour cent de l’atmosphère réelle.']
  },
  {
    id: 'lightdelay', cat: 'donnees', lvl: 1, name: 'Délai de transmission radio',
    eq: 't = d/c0', v: { t: { n: 'Délai de transmission', r: [1e-4, 1500] }, d: { n: 'Distance entre l’émetteur et le récepteur', r: [1e4, 4e11] } }, ex: { d: 2.25e11 },
    use: 'Savoir combien de temps un message radio met à arriver, de la fusée, d’une sonde ou d’un rover.',
    sens: 'Les ondes radio voyagent à la vitesse de la lumière, 300 000 km/s. Depuis la Lune : 1,3 s. Depuis Mars, entre 3 et 22 minutes : impossible de piloter un rover en direct, il doit se débrouiller seul.',
    err: ['Oublier de convertir les kilomètres en mètres.', 'Oublier qu’un aller-retour (question puis réponse) prend deux fois ce temps.']
  },
  {
    id: 'wavelength', cat: 'donnees', lvl: 1, name: 'Longueur d’onde d’une onde radio',
    eq: 'lw = c0/fr', ex: { fr: 2.2e9 },
    use: 'Relier la fréquence d’une liaison radio à la taille de son onde, qui fixe la taille des antennes.',
    sens: 'En bande S (2,2 GHz), l’onde mesure 13,6 cm. Une antenne simple mesure environ une demi-longueur d’onde. Plus la fréquence est haute, plus les antennes sont petites et plus elles peuvent concentrer le signal.',
    err: ['Oublier les puissances de 10 de « giga » (10⁹) et « méga » (10⁶).']
  },
  {
    id: 'decibel', cat: 'donnees', lvl: 2, name: 'Rapport de puissances en décibels',
    eq: 'GdB = 10*log(Pe2/Pe1)', ex: { Pe2: 100, Pe1: 1 },
    use: 'Exprimer des rapports de puissance immenses avec de petits nombres qu’on additionne au lieu de multiplier.',
    sens: 'Le décibel est un logarithme : +3 dB double la puissance, +10 dB la multiplie par 10, −20 dB la divise par 100. Un bilan de liaison radio n’est alors qu’une addition de gains et de pertes.',
    err: ['Utiliser 20·log pour des puissances : 20·log sert aux tensions et aux amplitudes.', 'Additionner des watts et des décibels.']
  },
  {
    id: 'fspl', cat: 'donnees', lvl: 3, name: 'Affaiblissement en espace libre',
    eq: 'Lfs = 20*log(4*pi*d/lw)', v: { d: { n: 'Distance entre les antennes', r: [100, 4e8] } }, ex: { d: 100000, lw: 0.136 },
    use: 'Calculer combien un signal radio s’affaiblit en se dispersant sur la distance, avant même tout obstacle.',
    sens: 'Le signal s’étale sur une sphère de plus en plus grande : sa puissance décroît comme 1/d². En dB : doubler la distance coûte 6 dB. À 100 km en bande S, la perte est déjà d’environ 140 dB : le récepteur capte 10⁻¹⁴ de la puissance émise.',
    err: ['Prendre 10·log au lieu de 20·log : le rapport est élevé au carré.', 'Mélanger kilomètres et mètres.']
  },
  {
    id: 'friis', cat: 'donnees', lvl: 4, name: 'Équation de Friis (puissance reçue)',
    eq: 'Prx = Ptx*Gt*Gr*(lw/(4*pi*d))^2', v: { d: { n: 'Distance entre les antennes', r: [1000, 4e8] } }, ex: { Ptx: 2, Gt: 2, Gr: 100, lw: 0.136, d: 100000 },
    use: 'Prévoir la puissance qui arrive sur l’antenne du sol, pour savoir jusqu’où la télémesure sera reçue.',
    sens: 'La puissance émise est concentrée par les antennes (gains G) puis diluée par la distance. 2 W émis, antennes de gains 2 et 100, 100 km : environ 4,7 × 10⁻¹² W reçus. Le récepteur doit dépasser son bruit avec une marge.',
    err: ['Oublier le carré.', 'Mettre des gains en dB dans la formule linéaire.']
  },
  {
    id: 'shannon', cat: 'donnees', lvl: 4, name: 'Débit maximal d’un canal (Shannon)',
    eq: 'Cs = Bw*ln(1 + snr)/ln(2)', ex: { Bw: 100000, snr: 15 },
    use: 'Connaître le débit maximal qu’une liaison radio peut transmettre sans erreur, selon sa bande et son rapport signal sur bruit.',
    sens: 'C = B·log<sub>2</sub>(1 + S/N). Avec 100 kHz de bande et un signal 15 fois plus fort que le bruit : 400 000 bit/s au mieux. Doubler la bande double le débit ; doubler la puissance ne rajoute qu’environ 1 bit par hertz.',
    err: ['Mettre S/N en décibels dans la formule : il faut le rapport sans unité.', 'Croire qu’on peut dépasser cette limite avec un meilleur codage : c’est un plafond.']
  },
  {
    id: 'doppler', cat: 'donnees', lvl: 3, name: 'Décalage Doppler',
    eq: 'dfr = fr*v/c0', v: { v: { n: 'Vitesse d’éloignement ou de rapprochement', r: [10, 11000] } }, ex: { fr: 2.2e9, v: 7500 },
    use: 'Corriger la fréquence reçue d’un émetteur rapide, et mesurer sa vitesse grâce à ce décalage.',
    sens: 'Un émetteur qui s’éloigne semble émettre plus grave, et plus aigu s’il se rapproche. À 7,5 km/s en bande S, le décalage atteint 55 kHz : la station sol doit suivre la fréquence. On s’en sert aussi pour mesurer la vitesse des sondes très précisément.',
    err: ['Utiliser la vitesse totale au lieu de la vitesse le long de la ligne de visée.']
  },
  {
    id: 'ohm', cat: 'donnees', lvl: 1, name: 'Loi d’Ohm',
    eq: 'Uel = Rel*Iel', ex: { Rel: 220, Iel: 0.015 },
    use: 'Relier tension, résistance et courant dans les circuits de l’avionique : capteurs, allumeurs, voyants.',
    sens: 'Une résistance freine le courant : pour une même tension, plus R est grande, plus I est faible. 220 Ω parcourus par 15 mA : 3,3 V à leurs bornes.',
    err: ['Oublier de convertir les milliampères en ampères.']
  },
  {
    id: 'elecpower', cat: 'donnees', lvl: 1, name: 'Puissance électrique',
    eq: 'Pw = Uel*Iel', v: { Pw: { n: 'Puissance électrique consommée', r: [0.01, 500] } }, ex: { Uel: 7.4, Iel: 0.5 },
    use: 'Calculer ce que consomme un équipement de bord : ordinateur, émetteur radio, caméra.',
    sens: 'Un émetteur alimenté en 7,4 V qui tire 0,5 A consomme 3,7 W. On additionne les puissances de tous les équipements pour dimensionner la batterie.',
    err: ['Confondre la puissance (en W) et l’énergie (en J ou en Wh).']
  },
  {
    id: 'autonomy', cat: 'donnees', lvl: 2, name: 'Autonomie d’une batterie',
    eq: 't = Eb/Pw', v: { t: { n: 'Autonomie', r: [60, 1e5] }, Pw: { n: 'Puissance consommée', r: [0.5, 100] } }, ex: { Eb: 133200, Pw: 3.7 },
    use: 'Vérifier que l’avionique tiendra pendant l’attente sur le pas de tir, le vol et la récupération.',
    sens: 'Une batterie de 7,4 V et 5 A·h stocke 7,4 × 5 = 37 Wh, soit 37 × 3 600 = 133 200 J. À 3,7 W, elle tient 36 000 s, soit 10 heures. On garde une marge, car le froid réduit la capacité.',
    err: ['Oublier de convertir les wattheures en joules (× 3 600).', 'Oublier l’attente avant le décollage, souvent plus longue que le vol.']
  }
];
}
