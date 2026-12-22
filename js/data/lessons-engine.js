{
const A = window.A;
A.LESSONS = A.LESSONS || [];
A.LESSONS.push(
  {
    id: 'e-principe', mod: 'moteur', lvl: 1, t: 'Le principe d’une fusée',
    sum: 'Action et réaction : pourquoi une fusée avance aussi dans le vide.',
    body: `<p>Une fusée ne « s’appuie » pas sur l’air. Elle éjecte de la matière vers l’arrière à très grande vitesse ; d’après la troisième loi de Newton, la matière éjectée exerce sur la fusée une force égale et opposée : la <b>poussée</b>.</p>
<h4>Conservation de la quantité de mouvement</h4>
<p>Avant l’allumage, la quantité de mouvement totale est nulle. Si une masse dm part vers l’arrière à la vitesse v<sub>e</sub>, la fusée de masse m gagne une vitesse dv telle que <span class="fx">m·dv = v<sub>e</sub>·dm</span>. Cela fonctionne parfaitement dans le vide ; l’air, au contraire, gêne (traînée, pression ambiante).</p>
<h4>Le moteur à ergols liquides en une phrase</h4>
<p>On stocke un carburant et un comburant liquides, on les envoie sous pression dans une chambre où ils brûlent, et on accélère les gaz chauds dans une tuyère pour les éjecter le plus vite possible.</p>
<h4>Chaîne des énergies</h4>
<p>Énergie chimique → énergie thermique (combustion) → énergie cinétique des gaz (tuyère) → quantité de mouvement de la fusée.</p>`,
    quiz: [
      { q: 'Une fusée peut-elle accélérer dans le vide ?', o: ['Non, il faut de l’air pour pousser', 'Oui, grâce à l’action-réaction', 'Seulement avec des ailes'], a: 1, w: 'La poussée vient de la matière éjectée, pas de l’air.' },
      { q: 'Quel organe transforme l’énergie thermique des gaz en vitesse ?', o: ['Le réservoir', 'La tuyère', 'L’injecteur'], a: 1, w: 'La détente dans la tuyère accélère les gaz.' },
      { q: 'La poussée dans le vide est, par rapport au niveau de la mer :', o: ['plus faible', 'plus élevée', 'identique'], a: 1, w: 'Le terme (pₑ − pₐ)·Aₑ augmente quand pₐ diminue.' }
    ]
  },
  {
    id: 'e-ergols', mod: 'moteur', lvl: 1, t: 'Carburant et comburant',
    sum: 'Les ergols : qui brûle, qui fait brûler, et ce que l’on gagne à chaque choix.',
    body: `<p>Une combustion a besoin d’un <b>carburant</b> (réducteur, qui brûle) et d’un <b>comburant</b> (oxydant, qui fait brûler). Dans l’espace, il n’y a pas d’oxygène : la fusée emporte les deux. On les appelle les <b>ergols</b>.</p>
<h4>Couples courants (ordres de grandeur publics)</h4>
<div class="scroll"><table><tr><th>Couple</th><th>Isp dans le vide</th><th>Atouts</th><th>Contraintes</th></tr>
<tr><td>Kérosène / oxygène liquide</td><td>≈ 330–360 s</td><td>dense, stockage simple du carburant</td><td>suies, oxygène cryogénique</td></tr>
<tr><td>Méthane / oxygène liquide</td><td>≈ 350–380 s</td><td>combustion propre, réutilisable</td><td>deux ergols cryogéniques</td></tr>
<tr><td>Hydrogène / oxygène liquide</td><td>≈ 450–465 s</td><td>meilleure Isp chimique</td><td>très peu dense, très froid</td></tr>
<tr><td>Ergols stockables (hypergoliques)</td><td>≈ 310–340 s</td><td>s’enflamment au contact, stockables longtemps</td><td>très toxiques</td></tr></table></div>
<h4>Le rapport de mélange</h4>
<p>On ne mélange pas forcément dans les proportions chimiques exactes. Un léger excès de carburant donne souvent des gaz plus légers et une meilleure Isp, tout en abaissant la température.</p>
<h4>Densité contre performance</h4>
<p>Une meilleure Isp ne suffit pas : des ergols peu denses imposent des réservoirs plus gros et plus lourds. Les premiers étages privilégient souvent la densité, les étages supérieurs l’Isp.</p>`,
    quiz: [
      { q: 'Le comburant est :', o: ['l’ergol qui brûle', 'l’ergol qui fait brûler (oxydant)', 'le gaz de pressurisation'], a: 1, w: 'Ex. : l’oxygène liquide.' },
      { q: 'Quel couple offre la meilleure Isp chimique ?', o: ['Kérosène/oxygène', 'Hydrogène/oxygène', 'Ergols hypergoliques'], a: 1, w: 'Environ 450 s et plus.' },
      { q: 'Pourquoi une fusée emporte-t-elle son comburant ?', o: ['Pour aller plus vite', 'Parce qu’il n’y a pas d’oxygène dans l’espace', 'Pour refroidir le moteur'], a: 1, w: 'Elle doit fonctionner hors de l’atmosphère.' }
    ]
  },
  {
    id: 'e-reservoirs', mod: 'moteur', lvl: 1, t: 'Les réservoirs d’ergols',
    sum: 'Stocker de grandes quantités de liquides, souvent cryogéniques, avec une structure légère.',
    body: `<p>Les réservoirs représentent l’essentiel du volume d’une fusée. Ils doivent être légers (chaque kilo de structure réduit le Δv), résister à la pression interne et aux efforts du vol.</p>
<h4>Pressurisation</h4>
<p>On maintient un gaz au-dessus du liquide (le « ciel gazeux »), souvent de l’hélium ou de l’ergol vaporisé. Cette pression pousse le liquide vers les conduites et raidit la structure, comme une canette de soda fermée est plus rigide qu’une canette ouverte.</p>
<h4>Cryogénie</h4>
<p>L’oxygène, le méthane et l’hydrogène liquides sont très froids : il faut isoler les réservoirs, gérer l’évaporation et les contractions thermiques des matériaux.</p>
<h4>Phénomènes de vol</h4>
<ul><li><b>Ballottement</b> : le liquide bouge et perturbe le pilotage ; des cloisons anti-ballottement le calment.</li>
<li><b>Microgravité</b> : en apesanteur, le liquide flotte. Avant de rallumer un moteur, on doit le ramener au fond du réservoir (petite poussée de tassement).</li>
<li><b>Vortex</b> : un tourbillon à la sortie peut aspirer du gaz dans la conduite.</li></ul>`,
    quiz: [
      { q: 'À quoi sert le gaz de pressurisation ?', o: ['À brûler avec le carburant', 'À pousser le liquide vers la sortie et raidir la structure', 'À refroidir la tuyère'], a: 1, w: 'Il maintient la pression du réservoir.' },
      { q: 'En microgravité, avant un rallumage, il faut :', o: ['vider le réservoir', 'ramener le liquide au fond par une petite accélération', 'chauffer les ergols'], a: 1, w: 'Sinon la pompe aspirerait du gaz.' },
      { q: 'Pourquoi alléger les réservoirs ?', o: ['Pour réduire la masse finale et augmenter le Δv', 'Pour réduire l’Isp', 'Pour augmenter la traînée'], a: 0, w: 'm_f plus faible → ln(m₀/m_f) plus grand.' }
    ]
  },
  {
    id: 'e-alimentation', mod: 'moteur', lvl: 2, t: 'Systèmes d’alimentation',
    sum: 'Comment amener les ergols à la chambre à une pression supérieure à celle de la combustion.',
    body: `<p>Pour entrer dans la chambre, les ergols doivent arriver à une pression supérieure à celle qui y règne. Deux grandes familles existent.</p>
<h4>Alimentation par pression</h4>
<p>Les réservoirs eux-mêmes sont fortement pressurisés et poussent directement les ergols. C’est simple et fiable, mais les réservoirs doivent être épais donc lourds : réservé aux petits moteurs (étages supérieurs, contrôle d’attitude).</p>
<h4>Alimentation par pompes</h4>
<p>Des réservoirs légers à basse pression alimentent des <b>turbopompes</b> : une turbine, entraînée par des gaz chauds, fait tourner des pompes qui élèvent fortement la pression des ergols. C’est la solution des grands moteurs.</p>
<h4>Le défi des pompes</h4>
<p>À l’entrée d’une pompe, si la pression locale tombe sous la pression de vapeur du liquide, des bulles se forment puis implosent : c’est la <b>cavitation</b>, qui fait chuter le débit et abîme les aubes. La pressurisation des réservoirs sert aussi à l’éviter.</p>
<h4>Vannes et séquences</h4>
<p>Des vannes commandent l’ouverture et l’arrêt. L’ordre et le moment d’ouverture (la séquence de démarrage) sont essentiels pour un allumage doux.</p>`,
    quiz: [
      { q: 'Pourquoi l’alimentation par pression convient-elle mal aux grands moteurs ?', o: ['Elle est trop complexe', 'Les réservoirs doivent être épais et lourds', 'Elle ne fonctionne pas dans le vide'], a: 1, w: 'Haute pression sur un grand volume = paroi épaisse.' },
      { q: 'La cavitation se produit quand :', o: ['la pression locale passe sous la pression de vapeur', 'le liquide est trop froid', 'la turbine tourne trop lentement'], a: 0, w: 'Des bulles de vapeur se forment.' },
      { q: 'Dans une turbopompe, la turbine est entraînée par :', o: ['un moteur électrique toujours', 'des gaz chauds', 'la traînée'], a: 1, w: 'Sauf dans les cycles à pompe électrique.' }
    ]
  },
  {
    id: 'e-injecteurs', mod: 'moteur', lvl: 2, t: 'Les injecteurs',
    sum: 'Pulvériser et mélanger les ergols pour une combustion rapide et stable.',
    body: `<p>La plaque d’injection, au sommet de la chambre, introduit les ergols. Son rôle : les <b>atomiser</b> en fines gouttelettes, les <b>mélanger</b> dans les bonnes proportions et les répartir uniformément.</p>
<h4>Familles d’injecteurs (principes)</h4>
<ul><li><b>À jets impactants</b> : des jets se croisent et se brisent mutuellement.</li>
<li><b>Coaxiaux</b> : un ergol au centre, l’autre en anneau autour ; très utilisés avec l’hydrogène.</li>
<li><b>À aiguille (pintle)</b> : un injecteur central unique, qui permet de moduler la poussée.</li></ul>
<h4>Pourquoi une perte de pression ?</h4>
<p>Les injecteurs imposent une chute de pression volontaire : elle accélère les ergols (meilleure atomisation) et découple l’alimentation des fluctuations de la chambre.</p>
<h4>Instabilités de combustion</h4>
<p>La combustion peut entrer en résonance avec l’acoustique de la chambre, comme un instrument de musique. Ces oscillations peuvent détruire un moteur en une fraction de seconde. Leur maîtrise est l’un des problèmes les plus difficiles de la discipline.</p>`,
    quiz: [
      { q: 'Le rôle principal de l’injecteur est :', o: ['accélérer les gaz à Mach 3', 'atomiser et mélanger les ergols', 'stocker les ergols'], a: 1, w: 'Une bonne atomisation donne une combustion rapide et complète.' },
      { q: 'Les instabilités de combustion sont dangereuses car :', o: ['elles réduisent la couleur de la flamme', 'elles peuvent entrer en résonance et détruire le moteur', 'elles refroidissent la chambre'], a: 1, w: 'Couplage combustion-acoustique.' },
      { q: 'La perte de pression dans l’injecteur sert notamment à :', o: ['découpler l’alimentation des fluctuations de la chambre', 'réduire la poussée', 'chauffer les ergols'], a: 0, w: 'Elle amortit les perturbations.' }
    ]
  },
  {
    id: 'e-chambre', mod: 'moteur', lvl: 2, t: 'Chambre de combustion, pression et température',
    sum: 'L’endroit où l’énergie chimique devient des gaz à très haute température et pression.',
    body: `<p>Dans la chambre, les ergols brûlent et produisent des gaz à plusieurs milliers de kelvins. La pression de chambre p<sub>c</sub> est un paramètre central : à débit donné, une pression élevée permet un moteur plus compact et de meilleures performances.</p>
<h4>Ce qui fixe la pression</h4>
<p>La chambre est un volume qui se remplit par l’injecteur et se vide par le col de la tuyère. À l’équilibre, le débit qui entre égale le débit qui sort : <span class="fx">ṁ = p<sub>c</sub>A<sub>t</sub>/c*</span>. La vitesse caractéristique c* résume la qualité de la combustion.</p>
<h4>Temps de séjour</h4>
<p>Les gouttelettes doivent avoir le temps de s’évaporer et de brûler avant d’atteindre le col. La longueur et le volume de la chambre sont choisis pour cela ; trop courte, la combustion est incomplète, trop longue, la chambre est lourde et difficile à refroidir.</p>
<h4>Températures extrêmes</h4>
<p>Les gaz dépassent la température de fusion des parois. Celles-ci ne survivent que grâce au refroidissement et à une fine couche plus froide près de la paroi.</p>`,
    quiz: [
      { q: 'Quelle relation fixe le débit d’une chambre en équilibre ?', o: ['ṁ = p_c·A_t/c*', 'ṁ = F·v_e', 'ṁ = ρ/V'], a: 0, w: 'Le débit sortant par le col égale le débit injecté.' },
      { q: 'Une chambre trop courte provoque :', o: ['une combustion incomplète', 'une Isp infinie', 'une pression nulle'], a: 0, w: 'Les gouttes n’ont pas le temps de brûler.' },
      { q: 'c* = 1 800 m/s, p_c = 6 × 10⁶ Pa, A_t = 0,03 m². Débit (kg/s) ?', n: 100, w: '6 × 10⁶ × 0,03 / 1 800 = 100 kg/s.' }
    ]
  },
  {
    id: 'e-combustion', mod: 'moteur', lvl: 2, t: 'La combustion',
    sum: 'Une réaction chimique très rapide qui libère de l’énergie et produit des gaz légers.',
    body: `<p>La combustion est une réaction d’oxydoréduction. Pour l’hydrogène : <span class="fx">2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O</span> + énergie. Pour le méthane : <span class="fx">CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O</span>.</p>
<h4>Stœchiométrie</h4>
<p>Le mélange stœchiométrique contient exactement l’oxygène nécessaire pour tout brûler. Pour H<sub>2</sub>/O<sub>2</sub>, c’est 8 kg d’oxygène par kg d’hydrogène (O/F = 8). Les moteurs fonctionnent en général plus « riches », vers 5 à 6.</p>
<h4>Ce qui fait une bonne Isp</h4>
<p>La vitesse d’éjection augmente avec la température des gaz et diminue avec leur masse molaire : en gros <span class="fx">v<sub>e</sub> ∝ √(T/M)</span>. Il faut des gaz chauds et légers.</p>
<h4>Dissociation</h4>
<p>À très haute température, une partie des molécules se casse (H<sub>2</sub>O → H + OH…), ce qui absorbe de l’énergie. Pendant la détente dans la tuyère, elles se recombinent partiellement et restituent cette énergie.</p>`,
    quiz: [
      { q: 'O/F stœchiométrique de H₂/O₂ (en masse) :', n: 8, w: '4 g de H₂ pour 32 g de O₂.' },
      { q: 'La vitesse d’éjection augmente si les gaz sont :', o: ['froids et lourds', 'chauds et légers', 'froids et légers'], a: 1, w: 'vₑ ∝ √(T/M).' },
      { q: 'Produits de la combustion du méthane avec l’oxygène :', o: ['CO₂ et H₂O', 'H₂ et O₂', 'CH₄ et N₂'], a: 0, w: 'CH₄ + 2O₂ → CO₂ + 2H₂O.' }
    ]
  },
  {
    id: 'e-tuyere', mod: 'moteur', lvl: 2, t: 'La tuyère',
    sum: 'Convergent, col, divergent : transformer la chaleur en vitesse.',
    body: `<p>La tuyère de de Laval accélère les gaz de la chambre jusqu’à une vitesse supersonique. Dans le <b>convergent</b>, l’écoulement subsonique accélère ; au <b>col</b>, il atteint Mach 1 ; dans le <b>divergent</b>, il continue d’accélérer en se détendant et en se refroidissant.</p>
<h4>Adaptation</h4>
<p>La tuyère est dite <b>adaptée</b> quand la pression de sortie p<sub>e</sub> égale la pression ambiante p<sub>a</sub>.</p>
<ul><li><b>Sous-détendue</b> (p<sub>e</sub> &gt; p<sub>a</sub>) : le jet s’épanouit en sortie ; une tuyère plus longue aurait récupéré plus de poussée.</li>
<li><b>Surdétendue</b> (p<sub>e</sub> &lt; p<sub>a</sub>) : l’air ambiant comprime le jet ; si l’écart est trop grand, le jet peut se décoller de la paroi.</li></ul>
<h4>Le compromis du premier étage</h4>
<p>Au sol, l’atmosphère limite le rapport de sections ε. Dans le vide, on peut détendre beaucoup plus : les moteurs d’étage supérieur ont des divergents immenses. Des solutions comme les tuyères à double galbe ou l’aérospike visent à s’adapter à l’altitude.</p>`,
    quiz: [
      { q: 'Au col d’une tuyère amorcée :', o: ['M = 0', 'M = 1', 'M = 3'], a: 1, w: 'Le col est sonique.' },
      { q: 'Si pₑ < pₐ, la tuyère est :', o: ['adaptée', 'sous-détendue', 'surdétendue'], a: 2, w: 'Les gaz sont trop détendus pour l’ambiance.' },
      { q: 'Pourquoi les moteurs d’étage supérieur ont-ils de grands divergents ?', o: ['Pour la beauté', 'Parce que dans le vide on peut détendre davantage les gaz', 'Pour réduire la masse'], a: 1, w: 'pₐ ≈ 0, aucun risque de décollement.' }
    ]
  },
  {
    id: 'e-refroidissement', mod: 'moteur', lvl: 3, t: 'Le refroidissement',
    sum: 'Faire survivre des parois à des gaz plus chauds que leur point de fusion.',
    body: `<p>Le flux de chaleur est maximal près du col, où les gaz sont denses et rapides. Plusieurs stratégies, souvent combinées, protègent les parois.</p>
<h4>Refroidissement régénératif</h4>
<p>Un ergol circule dans des canaux creusés dans la paroi avant d’être injecté. Il absorbe la chaleur, qui n’est pas perdue puisqu’elle retourne dans la chambre : d’où le nom « régénératif ».</p>
<h4>Refroidissement par film</h4>
<p>On injecte un peu d’ergol le long de la paroi pour créer un film plus froid entre les gaz chauds et le métal. Cela coûte un peu d’Isp.</p>
<h4>Refroidissement radiatif</h4>
<p>La paroi, en matériau réfractaire, chauffe jusqu’à rougir et évacue sa chaleur par rayonnement. Fréquent pour les extensions de tuyère et les petits moteurs.</p>
<h4>Ablation</h4>
<p>Un matériau se consume lentement et emporte la chaleur en se dégradant. Simple, mais à usage unique.</p>`,
    quiz: [
      { q: 'Où le flux thermique est-il le plus élevé ?', o: ['À la sortie du divergent', 'Près du col', 'Dans les réservoirs'], a: 1, w: 'Gaz denses et rapides au col.' },
      { q: 'Le refroidissement régénératif utilise :', o: ['un ergol circulant dans la paroi', 'de l’eau embarquée', 'un ventilateur'], a: 0, w: 'La chaleur repart dans la chambre avec l’ergol.' },
      { q: 'Le refroidissement radiatif évacue la chaleur par :', o: ['conduction', 'rayonnement', 'convection forcée'], a: 1, w: 'La paroi incandescente rayonne.' }
    ]
  },
  {
    id: 'e-thermo', mod: 'moteur', lvl: 3, t: 'La thermodynamique du moteur',
    sum: 'Le moteur-fusée comme une machine thermique ouverte.',
    body: `<p>Un moteur-fusée est une machine thermique : il reçoit l’énergie de la combustion et la convertit en énergie cinétique du jet. Dans une tuyère idéale (adiabatique, sans frottement), l’enthalpie totale se conserve : <span class="fx">h<sub>c</sub> = h<sub>e</sub> + v<sub>e</sub>²/2</span>.</p>
<h4>Vitesse d’éjection idéale</h4>
<p>Pour un gaz parfait, la vitesse de sortie vaut <span class="fx">v<sub>e</sub> = √( 2γ/(γ−1) · R<sub>spec</sub>T<sub>c</sub> · [1 − (p<sub>e</sub>/p<sub>c</sub>)<sup>(γ−1)/γ</sup>] )</span>.</p>
<p>Elle montre trois leviers : une température de chambre élevée, un gaz léger (R<sub>spec</sub> grand) et un rapport de détente p<sub>c</sub>/p<sub>e</sub> grand. Le crochet tend vers 1 quand la détente est infinie : il existe une vitesse maximale théorique.</p>
<h4>Rendement</h4>
<p>Toute l’énergie ne devient pas de la vitesse : les gaz sortent encore chauds, et une détente infinie demanderait une tuyère infinie. Le rendement thermique réel d’un moteur-fusée reste pourtant élevé comparé à beaucoup de moteurs.</p>`,
    quiz: [
      { q: 'Dans une tuyère idéale, ce qui se conserve est :', o: ['la température', 'l’enthalpie totale h + v²/2', 'la pression'], a: 1, w: 'Équation de l’énergie des écoulements.' },
      { q: 'Lequel n’augmente PAS la vitesse d’éjection ?', o: ['Une température de chambre plus élevée', 'Des gaz plus lourds', 'Une détente plus grande'], a: 1, w: 'Des gaz lourds ont un R_spec plus faible.' },
      { q: 'Si la détente était infinie, vₑ :', o: ['serait infinie', 'tendrait vers une limite finie', 'serait nulle'], a: 1, w: 'Le crochet tend vers 1.' }
    ]
  },
  {
    id: 'e-architectures', mod: 'moteur', lvl: 3, t: 'Les architectures de moteurs',
    sum: 'Les grands cycles thermodynamiques et leurs compromis.',
    body: `<p>Le « cycle » d’un moteur décrit d’où vient l’énergie qui entraîne les pompes, et ce que deviennent les gaz qui ont traversé la turbine.</p>
<ul><li><b>Alimentation par pression</b> : pas de pompe, réservoirs pressurisés. Simple, faible pression de chambre.</li>
<li><b>Générateur de gaz</b> : une petite partie des ergols brûle dans un générateur qui entraîne la turbine ; ces gaz sont rejetés à part. Simple et robuste, mais une partie des ergols est « perdue ».</li>
<li><b>Combustion étagée</b> : les gaz de la turbine (pré-brûleur) sont réinjectés dans la chambre principale. Aucune perte, pressions de chambre élevées, mais grande complexité.</li>
<li><b>Expandeur</b> : l’ergol de refroidissement, réchauffé par la paroi, se vaporise et entraîne la turbine. Élégant et fiable, mais limité en taille car la chaleur récupérable croît moins vite que les besoins.</li>
<li><b>Pompe électrique</b> : des moteurs électriques et des batteries entraînent les pompes. Simple à piloter, mais les batteries sont lourdes.</li></ul>
<h4>Comment choisir ?</h4>
<p>C’est un compromis entre performance (Isp, pression de chambre), masse, coût, fiabilité et réutilisabilité. Le schéma interactif ci-dessus montre chaque architecture.</p>`,
    quiz: [
      { q: 'Dans un cycle à générateur de gaz, les gaz de la turbine sont :', o: ['réinjectés dans la chambre', 'rejetés à part', 'stockés'], a: 1, w: 'C’est la petite perte de ce cycle.' },
      { q: 'Le cycle qui réinjecte les gaz du pré-brûleur dans la chambre :', o: ['Expandeur', 'Combustion étagée', 'Pression'], a: 1, w: 'Aucune perte d’ergols.' },
      { q: 'Le cycle expandeur utilise pour entraîner la turbine :', o: ['un ergol réchauffé par la paroi', 'des batteries', 'de l’hélium'], a: 0, w: 'La chaleur de refroidissement devient travail.' }
    ]
  }
);
A.LX = Object.fromEntries(A.LESSONS.map(l => [l.id, l]));
}
