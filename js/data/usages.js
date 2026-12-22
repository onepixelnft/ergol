{
const A = window.A;

A.USES = {
  thrust: [
    ['Moteur de lanceur', 'Un moteur qui éjecte 300 kg de gaz par seconde à 3 000 m/s pousse avec 900 000 N, de quoi soulever environ 90 tonnes.'],
    ['Lance à incendie', 'Une lance qui projette 20 kg d’eau par seconde à 25 m/s subit un recul de 20 × 25 = 500 N : c’est pour cela qu’il faut la tenir fermement.'],
    ['Ballon de baudruche', 'Lâché sans être noué, le ballon file vers l’avant parce que l’air s’échappe vers l’arrière : le même principe qu’un moteur-fusée, avec un débit minuscule.']
  ],
  isp: [
    ['Comparer deux moteurs', 'Un moteur oxygène-hydrogène atteint environ 450 s dans le vide, un moteur oxygène-kérosène plutôt 300 à 350 s : le premier tire plus de poussée de chaque kilogramme d’ergols.'],
    ['Propulseurs à poudre', 'Les propulseurs d’appoint à poudre des lanceurs ont une I<sub>sp</sub> d’environ 250 à 280 s : moins efficaces, mais ils donnent une énorme poussée au décollage.'],
    ['Propulsion électrique', 'Un propulseur ionique de sonde spatiale dépasse 3 000 s : très économe, mais sa poussée ne vaut que le poids de quelques feuilles de papier.']
  ],
  veisp: [
    ['De la fiche technique au calcul', 'Une fiche moteur annonce I<sub>sp</sub> = 311 s : la vitesse d’éjection vaut 311 × 9,81 ≈ 3 050 m/s, la valeur à mettre dans l’équation de Tsiolkovski.'],
    ['Ordre de grandeur', 'I<sub>sp</sub> = 450 s correspond à des gaz éjectés à environ 4 400 m/s, près de 13 fois la vitesse du son dans l’air.']
  ],
  impulse: [
    ['Moteurs de modélisme', 'La lettre d’un moteur de fusée de modélisme indique son impulsion totale : un moteur C fournit entre 5 et 10 N·s, un moteur D entre 10 et 20 N·s.'],
    ['Coup de pied dans un ballon', 'Un pied qui pousse avec 1 000 N pendant 0,01 s donne 10 N·s, assez pour lancer un ballon de 0,45 kg à environ 22 m/s.'],
    ['Propulseur d’appoint', 'Un gros propulseur à poudre qui pousse en moyenne 4 MN pendant 120 s délivre une impulsion de près de 500 MN·s.']
  ],
  tsiolkovsky: [
    ['Rejoindre l’orbite', 'L’orbite basse demande environ 9,4 km/s de Δv, pertes comprises. Avec v<sub>e</sub> = 3 000 m/s, il faut m<sub>0</sub>/m<sub>f</sub> = e<sup>9,4/3</sup> ≈ 23 : la fusée doit être faite à plus de 95 % d’ergols. D’où les étages.'],
    ['Manœuvre d’un satellite', 'Un satellite de 1 000 kg dont le moteur éjecte à 3 000 m/s brûle environ 33 kg d’ergols pour changer sa vitesse de 100 m/s.']
  ],
  thrustp: [
    ['Même moteur, deux altitudes', 'Le moteur principal de la navette spatiale (RS-25) poussait environ 1,86 MN au niveau de la mer et 2,28 MN dans le vide : la différence vient du terme (p<sub>e</sub> − p<sub>a</sub>)·A<sub>e</sub>.'],
    ['Pourquoi de grandes tuyères là-haut', 'Dans le vide, p<sub>a</sub> = 0 : les moteurs d’étage supérieur ont donc de très grandes tuyères, qui détendent les gaz au maximum.']
  ],
  massratio: [
    ['Premier étage de Saturn V', 'L’étage pesait environ 2 300 t plein et 130 t vide : un rapport de masse proche de 17 pour l’étage seul.'],
    ['Une canette de soda', 'Pleine, une canette de 33 cl pèse environ 345 g ; vide, environ 15 g. Son rapport de masse, environ 23, est celui qu’il faudrait à une fusée à un seul étage pour atteindre l’orbite.']
  ],
  propmass: [
    ['Satellite géostationnaire', 'Pour corriger sa position de 50 m/s par an pendant 15 ans, soit 750 m/s, un satellite de 3 000 kg (v<sub>e</sub> = 3 000 m/s) emporte 3 000 × (1 − e<sup>−0,25</sup>) ≈ 660 kg d’ergols.'],
    ['Étage supérieur', 'Pour ajouter 4 km/s à un étage de 20 t avec v<sub>e</sub> = 4 400 m/s, il faut environ 12 t d’ergols, soit 60 % de sa masse.']
  ],
  burntime: [
    ['Premier étage', 'Un étage qui contient 400 t d’ergols et en consomme 2,5 t par seconde brûle pendant 160 s, un peu moins de 3 minutes.'],
    ['Moteur de modélisme', 'Un petit moteur contenant 10 g de poudre qui en brûle 6 g par seconde fonctionne environ 1,7 s.']
  ],
  mdotsum: [
    ['Bilan d’un moteur', 'Un moteur qui consomme 180 kg/s d’oxygène liquide et 70 kg/s de kérosène avale 250 kg d’ergols par seconde, un quart de tonne.'],
    ['Prévoir les réservoirs', 'À 250 kg/s pendant 150 s, il faut embarquer 37,5 t d’ergols.']
  ],
  mixture: [
    ['Oxygène et kérosène', 'Ces moteurs fonctionnent vers O/F ≈ 2,3 à 2,7 : pour 1 kg de kérosène, ils brûlent environ 2,5 kg d’oxygène.'],
    ['Oxygène et hydrogène', 'Ces moteurs fonctionnent vers O/F ≈ 5 à 6. L’hydrogène est pourtant si peu dense que son réservoir reste le plus gros des deux.']
  ],
  cstar: [
    ['Juger la combustion', 'Les ingénieurs comparent la c* mesurée à sa valeur théorique : l’écart indique la qualité de la combustion, indépendamment de la tuyère.'],
    ['Comparer des ergols', 'c* vaut environ 1 800 m/s pour l’oxygène-kérosène et 2 300 m/s pour l’oxygène-hydrogène : plus elle est grande, plus les gaz produits sont énergétiques.']
  ],
  cf: [
    ['Séparer chambre et tuyère', 'F = C<sub>F</sub> · p<sub>c</sub> · A<sub>t</sub> : c* juge la combustion, C<sub>F</sub> juge la tuyère. Un C<sub>F</sub> de 1,8 signifie que la tuyère multiplie par 1,8 la force « pression × col ».'],
    ['Effet de l’altitude', 'Une même tuyère a un C<sub>F</sub> plus élevé dans le vide qu’au sol, car l’air ambiant ne freine plus la sortie des gaz.']
  ],
  arearatio: [
    ['Moteurs de premier étage', 'Les moteurs qui démarrent au sol ont en général un rapport de sections de 15 à 40 : au-delà, le jet risquerait de décoller des parois au niveau de la mer.'],
    ['Moteurs d’étage supérieur', 'Faits pour le vide, ils dépassent souvent ε = 100, voire 200, d’où leurs immenses tuyères en forme de cloche.']
  ],
  totimpulse: [
    ['Capacité d’un étage', 'Un étage de 100 t d’ergols avec une I<sub>sp</sub> de 300 s peut délivrer 300 × 9,81 × 100 000 ≈ 294 MN·s.'],
    ['Moteur de modélisme', '12 g de poudre noire (I<sub>sp</sub> ≈ 80 s) fournissent environ 9,4 N·s : c’est un moteur de classe C.']
  ],
  newton: [
    ['Pousser une voiture en panne', 'Avec une force nette de 500 N, une voiture de 1 000 kg prend une accélération de 0,5 m/s².'],
    ['Décollage d’une fusée', 'La poussée tire vers le haut, le poids vers le bas : c’est leur somme qui fixe l’accélération de la fusée.'],
    ['Ascenseur', 'Quand l’ascenseur démarre vers le haut, le plancher doit te pousser plus fort que ton poids : tu te sens plus lourd.']
  ],
  accel: [
    ['Voiture de sport', 'Une voiture de 1 500 kg poussée par une force nette de 7 500 N accélère à 5 m/s² : 0 à 100 km/h en environ 5,6 s.'],
    ['Propulseur ionique', '0,1 N sur une sonde de 1 000 kg ne donne que 0,0001 m/s². Mais au bout d’un an de poussée continue, cela fait plus de 3 km/s.']
  ],
  velocity: [
    ['Freinage', 'Une voiture à 25 m/s (90 km/h) qui freine à −5 m/s² s’arrête en 5 s.'],
    ['Montée d’une fusée', 'Une fusée qui accélère en moyenne à 15 m/s² atteint 1 800 m/s au bout de 2 minutes.']
  ],
  position: [
    ['Chute d’un caillou', 'Lâché du haut d’une falaise, un caillou tombe de ½ × 9,81 × 3² ≈ 44 m en 3 s, si l’on néglige l’air.'],
    ['Décollage d’un avion', 'Un avion qui part de l’arrêt et accélère à 2,5 m/s² parcourt 1 125 m en 30 s.']
  ],
  torricelli: [
    ['Distance de freinage', 'À 30 m/s (108 km/h) avec un freinage de −7 m/s², une voiture s’arrête en 30²/(2 × 7) ≈ 64 m.'],
    ['Vitesse d’impact', 'Un objet lâché de 20 m de haut touche le sol à √(2 × 9,81 × 20) ≈ 19,8 m/s, environ 71 km/h.']
  ],
  weight: [
    ['Astronaute sur la Lune', 'Avec sa combinaison, un astronaute de 120 kg pèse 1 177 N sur Terre mais 194 N sur la Lune (g = 1,62 m/s²). Sa masse, elle, ne change pas.'],
    ['Lanceur au décollage', 'Une fusée de 550 t pèse environ 5,4 MN : ses moteurs doivent pousser plus fort que cela pour simplement quitter le sol.']
  ],
  kinetic: [
    ['Sécurité routière', 'Une voiture de 1 200 kg à 50 km/h possède 116 kJ ; à 100 km/h, 463 kJ. Quatre fois plus pour une vitesse doublée, d’où des chocs bien plus graves.'],
    ['Débris spatial', 'Un éclat d’aluminium de 10 g à 10 km/s transporte 500 kJ, autant qu’une voiture lancée à plus de 100 km/h.'],
    ['Station spatiale', 'L’ISS, environ 420 t à 7,66 km/s, possède une énergie cinétique de l’ordre de 12 000 GJ : il faut la dissiper lors d’une rentrée.']
  ],
  potential: [
    ['Barrage hydroélectrique', 'Chaque mètre cube d’eau (1 000 kg) qui tombe de 100 m libère 1 000 × 9,81 × 100 ≈ 1 MJ.'],
    ['Monter un étage', 'Monter 3 m d’escaliers quand on pèse 70 kg demande au moins 2 060 J.']
  ],
  work: [
    ['Pousser un chariot', 'Pousser un chariot avec 50 N sur 20 m demande un travail de 1 000 J.'],
    ['Poussée d’une fusée', 'Un moteur qui pousse avec 1 MN pendant que la fusée monte de 10 km fournit un travail de 10 GJ.']
  ],
  power: [
    ['Monter des escaliers', 'Fournir ces 2 060 J en 4 s, c’est développer environ 515 W.'],
    ['Moteur de voiture', 'Un moteur de 100 kW fournit 100 000 J chaque seconde, environ 136 chevaux.']
  ],
  momentum: [
    ['Recul d’un canon', 'Un projectile de 10 kg tiré à 500 m/s emporte 5 000 kg·m/s : le canon de 2 000 kg recule à 2,5 m/s.'],
    ['Fusée', 'Même principe : les gaz éjectés vers l’arrière emportent de la quantité de mouvement, et la fusée en gagne autant vers l’avant.']
  ],
  impmom: [
    ['Correction d’orbite', 'Un satellite de 500 kg dont le moteur pousse 20 N pendant 100 s gagne 20 × 100/500 = 4 m/s.'],
    ['Airbag', 'L’airbag allonge la durée du choc : pour arrêter la même vitesse, une durée plus longue signifie une force plus faible sur le passager.']
  ],
  centripetal: [
    ['Virage en voiture', 'À 20 m/s dans un virage de 50 m de rayon, l’accélération vaut 8 m/s², presque 1 g : ce sont les pneus qui doivent la fournir.'],
    ['Station spatiale', 'Pour l’ISS (7,66 km/s, r ≈ 6 780 km), v²/r ≈ 8,7 m/s² : exactement la gravité à cette altitude. La station est en chute libre permanente.']
  ],
  avgspeed: [
    ['Trajet en voiture', '300 km en 3 h donnent une vitesse moyenne de 100 km/h, soit 27,8 m/s.'],
    ['Tour de la Terre', 'L’ISS parcourt son orbite d’environ 42 500 km en 92 minutes : 7,7 km/s de moyenne.']
  ],
  rocketacc: [
    ['Au décollage', 'Une fusée de 500 t poussée par 7 MN, sans traînée au départ : a = 7 000 000/500 000 − 9,81 ≈ 4,2 m/s².'],
    ['En fin de combustion', 'La même poussée sur la fusée allégée à 150 t donne a ≈ 37 m/s² : l’accélération grimpe au fil du vol parce que la masse diminue.']
  ],
  twr: [
    ['Décollera-t-elle ?', 'Avec un rapport poussée/poids de 1,3, la fusée décolle. À 0,9, elle reste clouée au pas de tir, quelle que soit la quantité d’ergols.'],
    ['Lanceurs réels', 'Les lanceurs décollent en général avec un rapport entre 1,2 et 1,5 : assez pour monter, sans accélération trop brutale.'],
    ['Sur la Lune', 'Avec g = 1,62 m/s², un moteur modeste suffit pour dépasser un rapport de 1 : c’est pourquoi les modules lunaires restaient petits.']
  ],
  gravh: [
    ['Station spatiale', 'À 400 km d’altitude, g vaut encore 9,81 × (6 371/6 771)² ≈ 8,7 m/s², près de 90 % de sa valeur au sol. Les astronautes flottent parce qu’ils tombent, pas parce que la gravité disparaît.'],
    ['Satellites géostationnaires', 'À 35 786 km d’altitude, g ne vaut plus que 0,22 m/s² environ.']
  ],
  gravloss: [
    ['Monter vite', 'Une montée verticale de 150 s coûte jusqu’à 9,81 × 150 ≈ 1 470 m/s : chaque seconde passée à lutter contre la gravité consomme des ergols.'],
    ['Bilan réel', 'Un lanceur orbital perd en pratique environ 1 à 1,5 km/s par gravité, car il s’incline progressivement vers l’horizontale.']
  ],
  drag: [
    ['Cycliste', 'Un cycliste (C<sub>d</sub>·A ≈ 0,3 m²) subit environ 18 N de traînée à 10 m/s, et 74 N à 20 m/s : vitesse doublée, traînée quadruplée.'],
    ['Parachute', 'Un parachute de 50 m² (C<sub>d</sub> ≈ 1,3) freine un parachutiste de 100 kg jusqu’à environ 5 m/s, une vitesse d’atterrissage supportable.'],
    ['Fusée', 'À Mach 1 dans un air dense, une fusée de 3,7 m de diamètre subirait plusieurs centaines de kilonewtons de traînée.']
  ],
  mach: [
    ['Avion de ligne', 'Vers 11 km d’altitude, le son va à 295 m/s : un avion à 250 m/s vole à Mach 0,85.'],
    ['Concorde', 'Concorde volait en croisière à Mach 2, environ 2 150 km/h.'],
    ['Rentrée atmosphérique', 'Une capsule qui revient de l’orbite entre dans l’atmosphère vers Mach 25 : l’air comprimé devant elle devient incandescent.']
  ],
  dynpress: [
    ['Max-Q', 'Les lanceurs passent leur Max-Q, souvent autour de 30 à 35 kPa, environ une minute après le décollage.'],
    ['Main par la fenêtre', 'À 130 km/h (36 m/s), l’air exerce sur la main une pression dynamique d’environ 800 Pa.']
  ],
  lift: [
    ['Avion de ligne', 'Un A320 d’environ 70 t tient en l’air parce que ses 122 m² d’ailes produisent une portance égale à son poids, environ 690 kN.'],
    ['Navette spatiale', 'Pendant sa rentrée, la navette utilisait la portance pour planer jusqu’à la piste, sans moteur.']
  ],
  reynolds: [
    ['Eau dans un tuyau', 'De l’eau à 1 m/s dans un tuyau de 2 cm : Re = 1 000 × 1 × 0,02/0,001 = 20 000. L’écoulement est turbulent (au-delà d’environ 2 300).'],
    ['Soufflerie', 'Pour qu’une maquette se comporte comme le vrai véhicule, on cherche à reproduire son nombre de Reynolds en jouant sur la vitesse ou la pression.']
  ],
  baro: [
    ['Sommet de l’Everest', 'À 8 850 m, le modèle donne ρ ≈ 1,225 × e<sup>−8850/8500</sup> ≈ 0,43 kg/m³, à peine plus du tiers de la valeur au niveau de la mer.'],
    ['Fusée en montée', 'À 30 km, ce modèle donne un air plus de 30 fois moins dense qu’au sol, et il l’est encore moins en réalité : la traînée y devient faible.']
  ],
  density: [
    ['Ergols', 'L’oxygène liquide a une masse volumique de 1 141 kg/m³, l’hydrogène liquide seulement 71 kg/m³ : pour la même masse, l’hydrogène occupe 16 fois plus de volume.'],
    ['Ça flotte ?', 'Un objet flotte dans l’eau si sa masse volumique est inférieure à 1 000 kg/m³ : le bois (≈ 600 kg/m³) flotte, l’acier (≈ 7 850 kg/m³) coule.']
  ],
  pressure: [
    ['Talon aiguille', 'Une personne de 60 kg sur un talon de 1 cm² exerce près de 6 MPa sur le sol, bien plus qu’un éléphant sur ses larges pattes.'],
    ['Réservoir pressurisé', 'À 3 bar (300 000 Pa), chaque mètre carré de paroi subit 300 kN, comme si 30 tonnes étaient posées dessus.']
  ],
  sound: [
    ['Air ambiant', 'À 20 °C (293 K), le son va à √(1,4 × 287 × 293) ≈ 343 m/s.'],
    ['Haute altitude', 'À 11 km, où il fait −56 °C (217 K), il ne va plus qu’à 295 m/s : Mach 1 y correspond à une vitesse plus faible qu’au sol.'],
    ['Chambre de combustion', 'Dans des gaz de combustion à plus de 3 000 K, le son dépasse 1 000 m/s.']
  ],
  rspec: [
    ['Air', 'Pour l’air (M = 0,029 kg/mol) : R<sub>spec</sub> = 8,314/0,029 ≈ 287 J/(kg·K), la valeur utilisée partout en aéronautique.'],
    ['Hydrogène', 'Pour le dihydrogène (M ≈ 0,002 kg/mol), R<sub>spec</sub> ≈ 4 100 J/(kg·K) : les gaz légers permettent des vitesses d’éjection élevées.']
  ],
  idealgas: [
    ['Pneu sur l’autoroute', 'Un pneu gonflé à 20 °C voit sa pression absolue augmenter d’environ 7 % quand il chauffe à 40 °C (313/293 ≈ 1,07).'],
    ['Bouteille d’hélium', '400 mol d’hélium dans 50 L à 293 K sont à p = 400 × 8,314 × 293/0,05 ≈ 195 bar. Ce type de bouteille sert à pressuriser les réservoirs.']
  ],
  idealrho: [
    ['Air au niveau de la mer', 'À 101 325 Pa et 288 K : ρ = 101 325/(287 × 288) ≈ 1,225 kg/m³, la valeur standard.'],
    ['Montgolfière', 'Chauffé à 100 °C (373 K), l’air est environ 23 % moins dense qu’à 15 °C : c’est ce qui fait monter le ballon.']
  ],
  heat: [
    ['Bouilloire', 'Chauffer 1 L d’eau de 20 à 100 °C demande 1 × 4 186 × 80 ≈ 335 kJ.'],
    ['Refroidir un moteur', 'Le carburant qui circule autour de la chambre absorbe la chaleur des parois : plus son débit et sa capacité thermique sont grands, plus il en emporte.']
  ],
  firstlaw: [
    ['Pompe à vélo', 'En comprimant l’air rapidement, tu lui fournis du travail sans qu’il ait le temps d’évacuer de la chaleur : son énergie interne augmente et la pompe chauffe.'],
    ['Détente dans une tuyère', 'Dans la tuyère, les gaz se détendent et fournissent du travail : leur énergie interne baisse, ils refroidissent fortement tout en accélérant.']
  ],
  efficiency: [
    ['Moteur de voiture', 'Un moteur à essence transforme environ 30 % de l’énergie du carburant en travail ; le reste part en chaleur.'],
    ['Centrale électrique', 'Une centrale thermique moderne atteint environ 40 à 60 % de rendement selon sa technologie.']
  ],
  isentropic: [
    ['Effet de foehn', 'L’air qui redescend d’une montagne se comprime sans échanger de chaleur : il se réchauffe, ce qui donne un vent chaud et sec en vallée.'],
    ['Tuyère', 'Des gaz à 3 300 K qui se détendent de 70 bar à 1 bar avec γ = 1,2 ressortent vers 3 300 × (1/70)<sup>0,2/1,2</sup> ≈ 1 630 K.']
  ],
  stagnation: [
    ['Nez de Concorde', 'À Mach 2 dans un air à 217 K, T<sub>0</sub> = 217 × (1 + 0,2 × 4) ≈ 390 K, plus de 110 °C. Concorde s’allongeait sensiblement en vol à cause de cet échauffement.'],
    ['Rentrée atmosphérique', 'À Mach 25, la formule donne plus de 25 000 K. Le gaz réel se dissocie et absorbe une partie de cette énergie, mais le bouclier thermique reste indispensable.']
  ],
  mayer: [
    ['Air', 'Pour l’air, c<sub>v</sub> ≈ 718 J/(kg·K) et R<sub>spec</sub> = 287 J/(kg·K) : c<sub>p</sub> ≈ 1 005 J/(kg·K).'],
    ['Calculs de tuyère', 'Connaître c<sub>p</sub> et c<sub>v</sub> donne γ, indispensable pour la vitesse du son et la détente des gaz.']
  ],
  gammadef: [
    ['Air et hélium', 'Pour l’air, γ = 1 005/718 ≈ 1,40. Pour un gaz monoatomique comme l’hélium, γ ≈ 1,67.'],
    ['Gaz de combustion', 'Les gaz chauds d’un moteur-fusée ont un γ proche de 1,2 : leurs molécules complexes stockent de l’énergie dans leurs vibrations.']
  ],
  massflow: [
    ['Robinet', 'Un robinet de 1 cm² de section d’où l’eau sort à 2 m/s débite 1 000 × 0,0001 × 2 = 0,2 kg/s, soit 12 L par minute.'],
    ['Conduite d’alimentation', 'Dans une conduite de 20 cm de diamètre, de l’oxygène liquide à 10 m/s représente environ 360 kg/s.']
  ],
  volflow: [
    ['Baignoire', 'Avec un débit de 0,25 L/s, une baignoire de 150 L se remplit en 10 minutes.'],
    ['Rivière', 'Une rivière de 20 m² de section qui coule à 1,5 m/s débite 30 m³/s.']
  ],
  continuity: [
    ['Pouce sur le tuyau', 'Boucher la moitié de la sortie d’un tuyau d’arrosage double la vitesse de l’eau : la même quantité doit passer par une section deux fois plus petite.'],
    ['Convergent d’une tuyère', 'Dans la partie qui se rétrécit, les gaz accélèrent jusqu’à atteindre Mach 1 au col.']
  ],
  bernoulli: [
    ['Pulvérisateur', 'Dans un pulvérisateur de parfum, l’air rapide crée une dépression qui aspire le liquide.'],
    ['Cavitation', 'Là où un liquide accélère, sa pression baisse. Si elle descend trop bas, il se met à bouillir : c’est la cavitation, l’ennemie des pompes.']
  ],
  hydro: [
    ['Plongée', 'À 10 m sous l’eau, p = 101 325 + 1 000 × 9,81 × 10 ≈ 2 bar : le double de la surface.'],
    ['Réservoir accéléré', 'Au fond d’un réservoir d’oxygène liquide de 30 m de haut, sous une accélération de 3 g, la colonne de liquide ajoute 1 141 × 29,4 × 30 ≈ 10 bar.']
  ],
  gravitation: [
    ['Terre et Lune', 'La Terre attire la Lune avec une force d’environ 2 × 10<sup>20</sup> N.'],
    ['Deux personnes', 'Deux personnes de 70 kg à 1 m l’une de l’autre s’attirent avec 3 × 10<sup>−7</sup> N : totalement imperceptible.']
  ],
  gmu: [
    ['Altitude de l’ISS', 'Avec μ = 3,986 × 10<sup>14</sup> m³/s² et r = 6 771 km : g ≈ 8,7 m/s².'],
    ['Mars', 'Sur Mars (μ ≈ 4,28 × 10<sup>13</sup> m³/s², rayon 3 390 km), g ≈ 3,7 m/s².']
  ],
  vcirc: [
    ['Station spatiale', 'À 400 km d’altitude (r = 6 771 km) : v ≈ 7 670 m/s, plus de 27 000 km/h.'],
    ['Satellite géostationnaire', 'À 42 164 km du centre de la Terre, v ≈ 3,07 km/s : plus loin, donc plus lent.'],
    ['La Lune', 'La Lune tourne autour de la Terre à environ 1 km/s.']
  ],
  vesc: [
    ['Quitter la Terre', 'Depuis le sol : √(2 × 3,986 × 10<sup>14</sup>/6,371 × 10<sup>6</sup>) ≈ 11,2 km/s.'],
    ['Quitter la Lune', 'Sur la Lune, elle n’est que de 2,4 km/s : c’est pourquoi le module lunaire Apollo pouvait en repartir avec un petit moteur.']
  ],
  period: [
    ['Station spatiale', 'À 400 km d’altitude, T ≈ 5 550 s, environ 92 minutes : les astronautes voient environ 16 levers de Soleil par jour.'],
    ['Orbite géostationnaire', 'Pour une période de 23 h 56 min, il faut un demi-grand axe de 42 164 km : le satellite semble alors immobile dans le ciel.']
  ],
  visviva: [
    ['Vers l’orbite géostationnaire', 'Pour passer d’une orbite basse à l’orbite géostationnaire, vis-viva donne les vitesses de l’ellipse de transfert : il faut environ 2,4 km/s de poussée au départ, puis 1,5 km/s à l’arrivée.'],
    ['Comète', 'Sur son orbite très allongée, une comète va beaucoup plus vite près du Soleil qu’au loin : vis-viva donne sa vitesse en tout point.']
  ],
  pythagore: [
    ['Drone', 'Un drone qui se déplace de 300 m vers l’est puis de 400 m vers le nord se trouve à 500 m de son point de départ.'],
    ['Échelle', 'Une échelle de 5 m posée à 3 m du mur atteint une hauteur de 4 m.']
  ],
  vecnorm: [
    ['Fusée inclinée', 'Une fusée qui monte à 300 m/s tout en avançant à 400 m/s à l’horizontale va à 500 m/s.'],
    ['Avion et vent', 'Un avion à 200 m/s avec un vent de travers de 20 m/s se déplace par rapport au sol à environ 201 m/s.']
  ],
  component: [
    ['Ballon frappé', 'Un ballon frappé à 20 m/s avec un angle de 30° avance horizontalement à 20 × cos 30° ≈ 17,3 m/s.'],
    ['Fusée qui bascule', 'Une fusée à 1 000 m/s, inclinée à 60° au-dessus de l’horizontale, n’a que 1 000 × cos 60° = 500 m/s de vitesse horizontale.']
  ],
  disc: [
    ['Atteindra-t-il 50 m ?', 'Lancé vers le haut à 30 m/s, un objet atteint-il 50 m ? On résout −4,9t² + 30t − 50 = 0 : Δ = 900 − 980 &lt; 0, donc non.'],
    ['Deux passages', 'Si Δ &gt; 0, les deux solutions donnent l’instant où l’objet passe à cette hauteur en montant, puis en redescendant.']
  ],
  circle: [
    ['Section d’un lanceur', 'Un lanceur de 3,7 m de diamètre présente une section de π × 1,85² ≈ 10,8 m², qui entre dans le calcul de sa traînée.'],
    ['Pizza', 'Une pizza de 40 cm a presque deux fois plus de surface qu’une de 30 cm : 1 257 cm² contre 707 cm².']
  ],
  sphere: [
    ['Réservoir sphérique', 'Un réservoir sphérique de 1 m de rayon contient 4/3 × π × 1³ ≈ 4,19 m³, soit 4 190 L.'],
    ['La Terre', 'Avec un rayon de 6 371 km, la Terre a un volume d’environ 1,08 × 10<sup>21</sup> m³.']
  ],
  cylinder: [
    ['Réservoir de fusée', 'Un réservoir cylindrique de 3,7 m de diamètre et 20 m de haut contient π × 1,85² × 20 ≈ 215 m³ : environ 245 t d’oxygène liquide.'],
    ['Canette', 'Le cylindre qui enveloppe une canette (6,6 cm de diamètre, 12 cm de haut) a un volume d’environ 0,41 L.']
  ],
  decay: [
    ['Carbone 14', 'Le carbone 14 perd la moitié de ses atomes en 5 730 ans : c’est ce qui permet de dater des objets anciens.'],
    ['Médicament', 'Éliminé avec k = 0,1 par heure, un médicament voit sa concentration divisée par environ 2,7 toutes les 10 heures.'],
    ['Atmosphère', 'La masse volumique de l’air décroît elle aussi de façon exponentielle avec l’altitude.']
  ],
  massnum: [
    ['Hydrogène', '1 proton et 0 neutron : A = 1. C’est l’atome le plus léger de l’Univers, la raison pour laquelle l’hydrogène est le roi de l’Isp.'],
    ['Oxygène et carbone', 'Oxygène : 8 protons + 8 neutrons = 16. Carbone : 6 + 6 = 12. Ce sont les briques du kérosène, du méthane et de leurs gaz brûlés.'],
    ['Xénon', '54 protons + 77 neutrons = 131 : un atome lourd, choisi pour les propulseurs ioniques des satellites.']
  ],
  molar: [
    ['Vapeur d’eau', 'H₂O : 2 × 1 + 16 = 18 g/mol. C’est le seul gaz rejeté par un moteur hydrogène-oxygène brûlant exactement à la stœchiométrie.'],
    ['Dioxyde de carbone', 'CO₂ : 12 + 2 × 16 = 44 g/mol, plus de deux fois plus lourd que l’eau : les moteurs à kérosène rejettent des gaz plus lourds, donc plus lents.'],
    ['Méthane', 'CH₄ : 12 + 4 × 1 = 16 g/mol, le carburant des nouveaux moteurs réutilisables.']
  ],
  moles: [
    ['Réservoir d’hydrogène', '100 kg d’hydrogène (M = 0,002 kg/mol) représentent 50 000 moles de H₂, qu’il faudra associer à 25 000 moles de O₂.'],
    ['Verre d’eau', '18 g d’eau, soit une gorgée, contiennent exactement 1 mole, environ 6 × 10²³ molécules.']
  ],
  reacenth: [
    ['Méthane et oxygène', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O : (−393,5 − 2 × 241,8) − (−74,6) ≈ −802 kJ par mole de méthane brûlée.'],
    ['Hydrogène et oxygène', 'H₂ + ½ O₂ → H₂O (gaz) : −241,8 − 0 = −241,8 kJ/mol. Les réactifs étant des corps simples, leur enthalpie de formation est nulle.']
  ],
  specen: [
    ['Hydrogène et oxygène', '241 800 J/mol divisés par 0,018 kg/mol (une mole d’eau formée) donnent environ 13,4 MJ par kilogramme de mélange.'],
    ['Méthane et oxygène', '802 000 J/mol pour 80 g de mélange (16 g de méthane + 64 g d’oxygène) : environ 10 MJ/kg.'],
    ['Comparaison', 'Une batterie lithium-ion stocke environ 0,9 MJ/kg : plus de dix fois moins que des ergols. C’est pourquoi les fusées restent chimiques.']
  ],
  vemax: [
    ['Hydrogène et oxygène', '√(2 × 13,4 × 10⁶) ≈ 5 200 m/s au maximum. Le meilleur moteur réel, dans le vide, atteint environ 4 450 m/s.'],
    ['Méthane et oxygène', '√(2 × 10 × 10⁶) ≈ 4 500 m/s au maximum, contre environ 3 700 m/s pour un vrai moteur dans le vide.']
  ],
  veideal: [
    ['Kérosène et oxygène', 'T<sub>c</sub> ≈ 3 680 K, M ≈ 22 g/mol, γ ≈ 1,22, détente de 69 bar à 1 bar : vₑ ≈ 2 850 m/s, soit environ 290 s d’Isp au niveau de la mer.'],
    ['Hydrogène et oxygène', 'T<sub>c</sub> ≈ 3 000 K mais M ≈ 9 g/mol : avec la même détente, vₑ ≈ 3 950 m/s. La faible masse molaire l’emporte sur la température.']
  ],
  velratio: [
    ['Hydrogène contre kérosène', '√(3 000/3 680 × 22/9) ≈ 1,4 : les gaz de l’hydrogène sortent environ 40 % plus vite.'],
    ['Méthane contre kérosène', '√(3 530/3 680 × 22/20,6) ≈ 1,01 : un gain faible. Le méthane est surtout choisi parce qu’il brûle proprement, ce qui facilite la réutilisation.']
  ],
  ofstoich: [
    ['Méthane', 'CH₄ + 2 O₂ : 64 g d’oxygène pour 16 g de méthane, O/F = 4. Les moteurs réels tournent vers 3,2 à 3,6.'],
    ['Hydrogène', '2 H₂ + O₂ : 32 g d’oxygène pour 4 g d’hydrogène, O/F = 8. Les moteurs réels tournent vers 5 à 6, riches en hydrogène.'],
    ['Kérosène', 'Modélisé par (CH₂)ₙ : CH₂ + 1,5 O₂ donne O/F ≈ 48/14 ≈ 3,4. Les moteurs réels tournent vers 2,3 à 2,7.']
  ],
  bulkrho: [
    ['Kérosène et oxygène', 'O/F = 2,6, ρ<sub>ox</sub> = 1 141 et ρ<sub>f</sub> = 810 kg/m³ : environ 1 020 kg/m³, à peu près la densité de l’eau.'],
    ['Hydrogène et oxygène', 'O/F = 4, ρ<sub>f</sub> = 71 kg/m³ : environ 280 kg/m³ seulement. Le réservoir d’hydrogène d’un étage cryogénique est bien plus grand que celui d’oxygène.']
  ],
  densimp: [
    ['Premier étage', 'Kérosène : 1 025 × 300 ≈ 307 000 kg·s/m³. Hydrogène : 280 × 390 ≈ 110 000. Pour un volume de réservoirs limité, le kérosène pousse presque 3 fois plus.'],
    ['Étage supérieur', 'Là-haut, c’est la masse qui compte, pas le volume : la meilleure Isp de l’hydrogène reprend l’avantage.']
  ],
  ionv: [
    ['Propulseur ionique au xénon', 'A = 131, U = 1 000 V : v ≈ 38 km/s, soit une Isp d’environ 3 900 s, plus de dix fois celle d’un moteur chimique.'],
    ['Krypton', 'A = 84, moins cher que le xénon : sous la même tension, ses ions sortent √(131/84) ≈ 1,25 fois plus vite.']
  ],
  jetpower: [
    ['Moteur de premier étage', '250 kg/s à 3 000 m/s : ½ × 250 × 3 000² ≈ 1,1 GW, autant qu’un réacteur nucléaire.'],
    ['Propulseur ionique', '6 mg/s de xénon à 30 km/s : environ 2,7 kW seulement. D’où une poussée de l’ordre du dixième de newton.']
  ],
  emc2: [
    ['Un gramme de masse', '0,001 kg × (3 × 10⁸ m/s)² = 9 × 10¹³ J : l’énergie d’environ 6 700 tonnes de mélange hydrogène-oxygène.'],
    ['Fusée nucléaire thermique', 'Un réacteur chauffe de l’hydrogène pur, très léger, jusqu’à environ 2 500 K : Isp ≈ 850 à 900 s, près de deux fois celle des meilleurs moteurs chimiques.']
  ],
  dvsum: [
    ['Rejoindre l’orbite basse', 'Environ 7,8 km/s de vitesse orbitale + 1,5 km/s de pertes par gravité et traînée ≈ 9,4 km/s.'],
    ['Aller sur la Lune', 'Orbite basse ≈ 9,4 km/s, puis injection vers la Lune ≈ 3,1 km/s, puis mise en orbite lunaire ≈ 0,9 km/s : plus de 13 km/s au total.']
  ],
  payload: [
    ['Lanceur moyen', '22 t en orbite basse pour environ 550 t au décollage : λ ≈ 22/528 ≈ 0,04.'],
    ['Vers l’orbite géostationnaire', 'Le même lanceur n’emporte que 5 à 8 t vers l’orbite de transfert : λ ≈ 0,01, car le Δv demandé est plus grand.']
  ],
  structcoef: [
    ['Étage à kérosène', '4 t de structure pour 40 t d’ergols : ε<sub>s</sub> ≈ 0,09.'],
    ['Pourquoi c’est crucial', 'Avec ε<sub>s</sub> = 0,1 et vₑ = 3 000 m/s, un seul étage plafonne à environ 3 000 × ln(10) ≈ 6,9 km/s sans charge utile : pas assez pour l’orbite.']
  ],
  hohmann: [
    ['Vers l’orbite géostationnaire', 'Depuis 400 km (r₁ = 6 778 km) vers r₂ = 42 164 km : première poussée ≈ 2,4 km/s.'],
    ['Remonter la station spatiale', 'Pour passer de 400 à 410 km, la poussée n’est que d’environ 3 m/s : les petits moteurs suffisent.']
  ],
  datarate: [
    ['Fusée-sonde étudiante', '8 voies (pression, 3 accélérations, 3 rotations, température) sur 16 bits à 50 Hz : 8 × 16 × 50 = 6 400 bit/s, qu’une petite radio transmet sans peine.'],
    ['Et la vidéo ?', 'Une vidéo HD compressée demande environ 5 000 000 bit/s, près de 800 fois plus. On l’enregistre à bord, et on n’envoie au sol qu’une image dégradée.']
  ],
  datavol: [
    ['Carte mémoire de bord', '6 400 bit/s pendant 2 h (attente sur le pas de tir et vol) : 46 millions de bits, soit environ 5,8 Mo.'],
    ['Images de Mars', 'Un orbiteur qui transmet à 2 Mbit/s pendant 8 h envoie 5,8 × 10¹⁰ bits, environ 7,2 Go par jour.']
  ],
  nyquist: [
    ['Vibrations du moteur', 'Pour étudier des vibrations jusqu’à 2 000 Hz, il faut au moins 4 000 mesures par seconde. On en prend souvent 10 000 ou plus.'],
    ['Altitude', 'L’altitude d’une fusée-sonde change lentement : 10 à 20 mesures par seconde suffisent.']
  ],
  adcres: [
    ['Carte Arduino', '10 bits sur 5 V : 1 024 marches de 4,9 mV chacune.'],
    ['Convertisseur 16 bits', '16 bits sur 3,3 V : 65 536 marches d’environ 50 µV, 64 fois plus fin qu’un convertisseur 10 bits sur la même plage.']
  ],
  calib: [
    ['Deux points d’étalonnage', 'Au banc : N = 1 000 pour 35 000 Pa et N = 3 600 pour 100 000 Pa. Pente k = 65 000 / 2 600 = 25 Pa par unité, puis p<sub>z</sub> = 35 000 − 25 × 1 000 = 10 000 Pa.'],
    ['Sonde de température', 'Même principe : une droite mesurée dans la glace fondante (0 °C) et dans l’eau bouillante (100 °C) convertit le nombre brut en degrés.']
  ],
  noiseavg: [
    ['Altimètre', 'Une mesure seule tremble de ±2 m. La moyenne de 4 mesures ne tremble plus que de ±1 m.'],
    ['Astrophotographie', 'Empiler 100 photos du même ciel divise le bruit par 10 : des galaxies invisibles sur une seule image apparaissent.']
  ],
  altbaro: [
    ['Apogée d’une fusée-sonde', 'p<sub>0</sub> = 101 325 Pa au sol, 89 900 Pa au sommet : h = 8 000 × ln(101 325 / 89 900) ≈ 957 m.'],
    ['Avion de ligne', 'À 11 000 m, la pression vaut environ 22 600 Pa. Le modèle donne 12 000 m : environ 9 % d’écart, car l’air réel se refroidit avec l’altitude.']
  ],
  lightdelay: [
    ['La Lune', '384 400 km : 1,28 s. Les conversations avec les astronautes d’Apollo avaient près de 3 s de blanc entre question et réponse.'],
    ['Mars', 'Entre 55 et 400 millions de km : de 3 à 22 minutes. Les rovers martiens conduisent seuls entre deux séries d’ordres.'],
    ['Satellite géostationnaire', '36 000 km : 0,12 s par trajet. Un appel téléphonique par satellite a environ 0,5 s de délai aller-retour.']
  ],
  wavelength: [
    ['Bande S', '2,2 GHz, la fréquence classique de la télémesure : λ ≈ 13,6 cm.'],
    ['Radio FM', '100 MHz : λ = 3 m. D’où les longues antennes des autoradios d’autrefois.'],
    ['Bande Ka', '32 GHz, utilisée pour les sondes lointaines : λ ≈ 9,4 mm. Des ondes courtes permettent des faisceaux très étroits.']
  ],
  decibel: [
    ['Doubler la puissance', '10 × log(2) ≈ 3 dB. Passer un émetteur de 1 W à 2 W ne rapporte que 3 dB.'],
    ['Câble d’antenne', 'Une perte de 30 dB ne laisse passer qu’un millième de la puissance : on garde les câbles courts.']
  ],
  fspl: [
    ['Fusée-sonde à 10 km', 'À 433 MHz (λ = 0,69 m) : 20 × log(4π × 10 000 / 0,69) ≈ 105 dB de perte.'],
    ['Depuis Mars', 'En bande X (8,4 GHz, λ = 3,6 cm) à 2,25 × 10¹¹ m : environ 278 dB. Le signal arrive 10²⁷ fois plus faible qu’il n’est parti.']
  ],
  friis: [
    ['Télémesure de fusée-sonde', '0,1 W à 433 MHz, antennes de gains 1 et 10, à 20 km : environ 7,6 × 10⁻¹² W reçus, soit −81 dBm. Un bon petit récepteur capte des signaux plus de 1 000 fois plus faibles.'],
    ['Écouter les sondes lointaines', 'Le réseau d’antennes de l’espace lointain utilise des paraboles de 34 à 70 m : leur gain dépasse 10⁷ et compense en partie l’immense distance.']
  ],
  shannon: [
    ['Signal noyé dans le bruit', 'Avec S/N = 1, le bruit est aussi fort que le signal : C = B, soit 1 bit par hertz de bande au maximum.'],
    ['Wi-Fi', '20 MHz de bande et S/N = 1 000 : C ≈ 20 × 10⁶ × log₂(1 001) ≈ 200 Mbit/s au maximum.']
  ],
  doppler: [
    ['Satellite en orbite basse', 'À 7,5 km/s, un émetteur radioamateur à 437 MHz se décale jusqu’à environ ±10 kHz pendant un passage : il faut ajuster la fréquence.'],
    ['Mesurer la vitesse d’une sonde', 'En mesurant ce décalage à une fraction de hertz près, on connaît la vitesse d’une sonde lointaine au millimètre par seconde près.']
  ],
  ohm: [
    ['Voyant lumineux', 'Pour limiter le courant d’une LED à 15 mA quand il reste 3 V à absorber : R = 3 / 0,015 = 200 Ω.'],
    ['Lire la tension d’une batterie', 'Une batterie de 8,4 V et un convertisseur limité à 3,3 V : 20 kΩ et 10 kΩ en série laissent passer 8,4 / 30 000 = 0,28 mA, et la seconde résistance ne voit que 10 000 × 0,00028 = 2,8 V.']
  ],
  elecpower: [
    ['Ordinateur de bord', 'Un petit microcontrôleur sous 3,3 V qui tire 50 mA consomme 0,165 W.'],
    ['Émetteur radio', 'Un émetteur qui rayonne 1 W en consomme souvent 3 W : son rendement tourne autour de 30 %.']
  ],
  autonomy: [
    ['Petite batterie', '3,7 V et 2 A·h : 7,4 Wh, soit 26 640 J. À 0,5 W, elle tient 53 280 s, presque 15 h.'],
    ['Satellite à l’ombre', 'En orbite basse, un satellite passe environ 35 min à l’ombre de la Terre à chaque tour. Pour 100 W consommés, la batterie doit fournir 210 000 J (58 Wh) à chaque passage.']
  ]
};
}
