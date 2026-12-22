{
const A = window.A;
A.LESSONS = A.LESSONS || [];
A.LESSONS.push(
  {
    id: 'c-atomes', mod: 'moteur', lvl: 1, t: 'Atomes, protons, neutrons et masse molaire',
    sum: 'Pourquoi la masse des atomes décide en grande partie de la vitesse des gaz éjectés.',
    body: `<p>Tout ergol est fait d’atomes. Un atome possède un <b>noyau</b>, formé de <b>protons</b> (charge +) et de <b>neutrons</b> (sans charge), entouré d’<b>électrons</b> très légers.</p>
<h4>Ce qui compte pour la masse</h4>
<p>Un proton et un neutron pèsent chacun environ <b>1 unité de masse atomique</b> (u ≈ 1,66 × 10⁻²⁷ kg). Un électron est 1 836 fois plus léger. On retient donc :</p>
<p class="fx big">A = Z + N</p>
<p>Z est le nombre de protons (il définit l’élément), N le nombre de neutrons et A le <b>nombre de masse</b>. Un atome de nombre de masse A pèse environ A grammes par mole.</p>
<div class="scroll"><table><tr><th>Élément</th><th>Protons Z</th><th>Neutrons N</th><th>A</th></tr>
<tr><td>Hydrogène H</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>Carbone C</td><td>6</td><td>6</td><td>12</td></tr>
<tr><td>Azote N</td><td>7</td><td>7</td><td>14</td></tr>
<tr><td>Oxygène O</td><td>8</td><td>8</td><td>16</td></tr>
<tr><td>Xénon Xe</td><td>54</td><td>77</td><td>131</td></tr></table></div>
<h4>Masse molaire d’une molécule</h4>
<p>On additionne les atomes : H₂O = 2 × 1 + 16 = <b>18 g/mol</b>, CO₂ = 12 + 2 × 16 = <b>44 g/mol</b>, H₂ = <b>2 g/mol</b>. Dans les formules de physique, on l’exprime en kg/mol : 18 g/mol = 0,018 kg/mol.</p>
<h4>Pourquoi c’est décisif pour une fusée</h4>
<p>À une même température, les molécules légères bougent plus vite : leur vitesse moyenne varie comme <span class="fx">√(T/M)</span>. Une tuyère transforme cette agitation en vitesse d’ensemble. Des gaz d’échappement légers, riches en H₂O et en H₂, sortent donc plus vite que des gaz lourds riches en CO₂. C’est la première raison de la domination de l’hydrogène.</p>
<h4>La mole</h4>
<p>Une mole contient 6,022 × 10²³ entités. La quantité de matière vaut <span class="fx">n = m/M</span> : elle permet de « compter » les molécules qui réagissent.</p>`,
    quiz: [
      { q: 'Un atome d’oxygène a 8 protons et 8 neutrons. Quel est son nombre de masse ?', n: 16, tol: 1e-9, w: 'A = Z + N = 8 + 8 = 16.' },
      { q: 'Quelle est la masse molaire de CO₂ en g/mol ? (C : A = 12, O : A = 16)', n: 44, tol: 1e-9, w: '12 + 2 × 16 = 44 g/mol.' },
      { q: 'Pourquoi néglige-t-on les électrons dans la masse d’un atome ?', o: ['Ils n’ont pas de masse', 'Ils sont environ 1 836 fois plus légers qu’un proton', 'Ils sont dans le noyau'], a: 1, w: 'Leur masse existe mais elle est minuscule devant celle des nucléons.' },
      { q: 'À température égale, quels gaz sortent le plus vite d’une tuyère ?', o: ['Les gaz de plus grande masse molaire', 'Les gaz de plus faible masse molaire', 'La masse molaire ne joue pas'], a: 1, w: 'La vitesse varie comme √(T/M).' },
      { q: 'Combien de moles dans 0,36 kg d’eau (M = 0,018 kg/mol) ?', n: 20, tol: 1e-6, w: 'n = m/M = 0,36 / 0,018 = 20 mol.' }
    ]
  },
  {
    id: 'c-combustion', mod: 'moteur', lvl: 2, t: 'L’énergie d’une combustion',
    sum: 'Enthalpies de formation, énergie par kilogramme et rapport de mélange stœchiométrique.',
    body: `<p>Une combustion casse des liaisons chimiques et en forme d’autres, plus solides. La différence d’énergie est libérée sous forme de chaleur : c’est elle qui chauffe les gaz de la chambre.</p>
<h4>L’enthalpie de réaction</h4>
<p class="fx big">ΔH<sub>r</sub> = H<sub>prod</sub> − H<sub>réac</sub></p>
<p>On additionne les <b>enthalpies de formation</b> tabulées, chacune multipliée par son coefficient dans l’équation. Les corps simples (H₂, O₂) valent 0. Valeurs usuelles : H₂O gaz −241,8 kJ/mol, CO₂ −393,5 kJ/mol, CH₄ −74,6 kJ/mol.</p>
<p>Exemple, méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O. ΔH = (−393,5 − 2 × 241,8) − (−74,6) ≈ <b>−802 kJ/mol</b>. Le signe moins indique une énergie libérée.</p>
<h4>Ce qui compte : l’énergie par kilogramme</h4>
<p>Une fusée emporte de la masse, pas des moles. On divise la chaleur dégagée par la masse qui réagit : <span class="fx">q = Q<sub>r</sub>/M</span>. Hydrogène-oxygène : ≈ 13,4 MJ/kg. Méthane-oxygène : ≈ 10 MJ/kg. Kérosène-oxygène : ≈ 9,8 MJ/kg.</p>
<p>Si toute cette énergie devenait du mouvement, on aurait <span class="fx">v<sub>e</sub> = √(2q)</span> : environ 5 200 m/s pour l’hydrogène. C’est un plafond théorique ; un vrai moteur en atteint environ 85 % dans le vide.</p>
<h4>Le rapport de mélange stœchiométrique</h4>
<p>L’équation équilibrée dit combien de comburant il faut : <span class="fx">O/F = n<sub>ox</sub>·M<sub>ox</sub> / (n<sub>f</sub>·M<sub>f</sub>)</span>. Pour 2 H₂ + O₂ : 32/4 = 8. Pour CH₄ + 2 O₂ : 64/16 = 4.</p>
<p>Les moteurs tournent pourtant volontairement <b>riches en carburant</b> : l’hydrogène en excès ne brûle pas, mais il allège énormément les gaz (H₂ ne pèse que 2 g/mol). La température baisse un peu, la masse molaire baisse beaucoup : √(T/M) augmente, et les parois chauffent moins.</p>`,
    quiz: [
      { q: 'Pour H₂ + ½ O₂ → H₂O (gaz), avec ΔH<sub>f</sub>(H₂O) = −241,8 kJ/mol, que vaut ΔH<sub>r</sub> en kJ/mol ?', n: -241.8, tol: 0.002, w: 'Produits − réactifs = −241,8 − 0 = −241,8 kJ/mol.' },
      { q: 'Que signifie un ΔH<sub>r</sub> négatif ?', o: ['La réaction absorbe de la chaleur', 'La réaction libère de la chaleur', 'La réaction est impossible'], a: 1, w: 'Les produits sont plus stables : l’énergie en trop est libérée.' },
      { q: 'Rapport O/F stœchiométrique de CH₄ + 2 O₂ (M(CH₄) = 16, M(O₂) = 32 g/mol) ?', n: 4, tol: 1e-6, w: '2 × 32 / 16 = 4.' },
      { q: 'Vitesse maximale théorique pour q = 8 × 10⁶ J/kg, en m/s ?', n: 4000, tol: 0.01, w: 'vₑ = √(2q) = √(1,6 × 10⁷) = 4 000 m/s.' },
      { q: 'Pourquoi les moteurs à hydrogène tournent-ils avec un excès d’hydrogène ?', o: ['Pour économiser l’oxygène, plus cher', 'Parce que l’hydrogène en excès allège les gaz et augmente √(T/M)', 'Pour que le moteur démarre plus vite'], a: 1, w: 'La masse molaire baisse plus que la température : la vitesse d’éjection augmente.' }
    ]
  },
  {
    id: 'c-choix', mod: 'moteur', lvl: 3, t: 'Choisir les meilleurs ergols',
    sum: 'Température, masse molaire, densité, stockage : comment les ingénieurs comparent les couples d’ergols.',
    body: `<p>Il n’existe pas de « meilleur ergol » dans l’absolu : il existe le meilleur ergol <b>pour un étage donné</b>. Les ingénieurs comparent plusieurs critères.</p>
<h4>1. La vitesse d’éjection : chaud et léger</h4>
<p>La formule idéale d’une tuyère montre que <span class="fx">v<sub>e</sub> ∝ √(T<sub>c</sub>/M)</span>. Pour comparer deux couples, à tuyère identique : <span class="fx">v<sub>e2</sub>/v<sub>e1</sub> = √(T<sub>2</sub>/T<sub>1</sub> · M<sub>1</sub>/M<sub>2</sub>)</span>.</p>
<h4>2. La densité : la taille des réservoirs</h4>
<p>La masse volumique moyenne <span class="fx">ρ = (1 + O/F) / (O/F/ρ<sub>ox</sub> + 1/ρ<sub>f</sub>)</span> fixe le volume des réservoirs. Des réservoirs plus grands pèsent plus lourd et subissent plus de traînée. D’où l’<b>impulsion volumique</b> <span class="fx">I<sub>d</sub> = ρ·I<sub>sp</sub></span>.</p>
<h4>Valeurs théoriques typiques des manuels</h4>
<p class="mute">Chambre ≈ 69 bar, détente jusqu’à 1 bar. Ordres de grandeur publics, arrondis.</p>
<div class="scroll"><table><tr><th>Couple</th><th>O/F</th><th>T<sub>c</sub></th><th>M des gaz</th><th>γ</th><th>ρ moyen</th><th>Isp (niveau de la mer)</th></tr>
<tr><td>Oxygène + hydrogène</td><td>≈ 4</td><td>≈ 3 000 K</td><td>≈ 9 g/mol</td><td>1,26</td><td>≈ 280 kg/m³</td><td>≈ 390 s</td></tr>
<tr><td>Oxygène + méthane</td><td>≈ 3,2</td><td>≈ 3 530 K</td><td>≈ 20,6 g/mol</td><td>1,20</td><td>≈ 810 kg/m³</td><td>≈ 311 s</td></tr>
<tr><td>Oxygène + kérosène</td><td>≈ 2,6</td><td>≈ 3 680 K</td><td>≈ 22 g/mol</td><td>1,22</td><td>≈ 1 020 kg/m³</td><td>≈ 300 s</td></tr>
<tr><td>Peroxyde d’azote + MMH</td><td>≈ 2,2</td><td>≈ 3 400 K</td><td>≈ 21,5 g/mol</td><td>1,25</td><td>≈ 1 200 kg/m³</td><td>≈ 289 s</td></tr></table></div>
<h4>3. Ce que les formules ne disent pas</h4>
<ul><li><b>Température de stockage</b> : l’hydrogène liquide est à −253 °C, l’oxygène à −183 °C ; il faut isoler les réservoirs, et les ergols s’évaporent.</li>
<li><b>Stockabilité</b> : les ergols hypergoliques se conservent des années, idéal pour les satellites et les sondes, mais ils sont très toxiques.</li>
<li><b>Réutilisation</b> : le kérosène laisse des suies dans le moteur ; le méthane brûle presque proprement.</li>
<li><b>Coût et production</b> : le méthane pourrait même être fabriqué sur Mars à partir de CO₂ et d’eau.</li></ul>
<h4>Conclusion</h4>
<p>Premiers étages : on privilégie la densité et la poussée (kérosène, méthane). Étages supérieurs : on privilégie l’Isp (hydrogène). Satellites : on privilégie la stockabilité, ou la propulsion électrique, dont l’Isp est 10 fois plus élevée mais la poussée minuscule.</p>`,
    quiz: [
      { q: 'Quel couple a la meilleure Isp ?', o: ['Oxygène + kérosène', 'Oxygène + hydrogène', 'Peroxyde d’azote + MMH'], a: 1, w: 'Ses gaz très légers (M ≈ 9 g/mol) sortent le plus vite.' },
      { q: 'Pourquoi le kérosène reste-t-il intéressant pour un premier étage ?', o: ['Il a la meilleure Isp', 'Il est dense : impulsion volumique bien plus élevée', 'Il ne nécessite pas d’oxygène'], a: 1, w: 'ρ·Isp ≈ 307 000 contre ≈ 110 000 pour l’hydrogène.' },
      { q: 'Avec T₁ = 3 600 K, M₁ = 0,022 kg/mol et T₂ = 3 600 K, M₂ = 0,011 kg/mol, que vaut vₑ₂/vₑ₁ ?', n: Math.SQRT2, tol: 0.01, w: '√(1 × 2) ≈ 1,41.' },
      { q: 'Quelle est l’impulsion volumique d’un couple de ρ = 800 kg/m³ et Isp = 300 s (en kg·s/m³) ?', n: 240000, tol: 0.005, w: 'I<sub>d</sub> = ρ·Isp = 800 × 300 = 240 000.' },
      { q: 'Quel est le principal défaut des ergols hypergoliques ?', o: ['Ils sont cryogéniques', 'Ils sont très toxiques', 'Ils ne s’enflamment pas'], a: 1, w: 'Ils sont stockables et s’enflamment seuls, mais leur toxicité impose de lourdes précautions.' }
    ]
  }
);
A.LX = Object.fromEntries(A.LESSONS.map(l => [l.id, l]));
}
