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
  }
];
}
