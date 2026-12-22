{
const A = window.A;

A.UNITS = [
  { id: 'calcul', n: 'Outils de calcul', d: 'Puissances de 10, notation scientifique, fractions, conversions : la boîte à outils de tout calcul de physique.', f: ['circle', 'pythagore'], l: ['m-algebre', 'm-puissances', 'm-unites'], p: [], m: ['sci', 'conv'] },
  { id: 'dynamique', n: 'Forces et mouvement', d: 'Newton, poids, accélération : comment une force change une vitesse.', f: ['newton', 'accel', 'weight', 'velocity'], l: ['m-equations', 'm-vecteurs'], p: ['p-voiture', 'p-poids-lune', 'p-ascenseur'] },
  { id: 'cinematique', n: 'Cinématique', d: 'Position, vitesse, accélération constante et chute libre.', f: ['position', 'torricelli', 'avgspeed'], l: ['m-fonctions', 'm-derivees'], p: ['p-chute', 'p-freinage'] },
  { id: 'poussee', n: 'Poussée et impulsion spécifique', d: 'Le cœur de la propulsion : éjecter de la masse vite pour pousser.', f: ['thrust', 'isp', 'veisp', 'mdotsum', 'burntime', 'impulse'], l: ['e-principe', 'e-ergols'], p: ['p-poussee', 'p-isp', 'p-impulsion'] },
  { id: 'deltav', n: 'Δv et équation de Tsiolkovski', d: 'Combien de vitesse une fusée peut gagner, et pourquoi il faut des étages.', f: ['tsiolkovsky', 'massratio', 'propmass', 'totimpulse', 'dvsum', 'structcoef', 'payload'], l: ['m-logs', 'm-exp'], p: ['p-tsiolkovsky', 'p-etages', 'p-ergols-requis'] },
  { id: 'vol', n: 'Fusée en vol', d: 'Rapport poussée/poids, accélération réelle, pertes par gravité.', f: ['twr', 'rocketacc', 'gravloss', 'gravh'], l: ['m-integrales'], p: ['p-decollage', 'p-acceleration-vol', 'p-pertes'] },
  { id: 'aero', n: 'Aérodynamique', d: 'Traînée, pression dynamique, Mach et densité de l’air.', f: ['drag', 'dynpress', 'mach', 'sound', 'baro'], l: ['t-ecoulements', 't-chocs'], p: ['p-trainee', 'p-maxq', 'p-mach'] },
  { id: 'energie', n: 'Énergie et travail', d: 'Énergies cinétique et potentielle, travail, puissance, conservation.', f: ['kinetic', 'potential', 'work', 'power', 'momentum', 'impmom', 'jetpower'], l: ['t-energie', 't-conservation'], p: ['p-energie-orbite', 'p-puissance-jet'] },
  { id: 'gaz', n: 'Gaz et thermodynamique', d: 'Température, pression, gaz parfaits, premier principe, détente.', f: ['idealgas', 'idealrho', 'rspec', 'heat', 'firstlaw', 'efficiency', 'gammadef', 'mayer'], l: ['t-temperature', 't-pression', 't-chaleur', 't-gazparfaits', 't-premier'], p: ['p-reservoir', 'p-chauffe'] },
  { id: 'fluides', n: 'Mécanique des fluides', d: 'Débits, continuité, Bernoulli, viscosité, compressibilité.', f: ['density', 'pressure', 'massflow', 'volflow', 'continuity', 'bernoulli', 'hydro', 'reynolds'], l: ['t-debits', 't-viscosite', 't-compressibilite'], p: ['p-conduite', 'p-reservoir-fond'] },
  { id: 'tuyere', n: 'Chambre et tuyère', d: 'Combustion, détente isentropique, écoulement supersonique.', f: ['thrustp', 'arearatio', 'cstar', 'cf', 'mixture', 'isentropic', 'stagnation'], l: ['e-chambre', 'e-tuyere', 't-supersonique', 'e-refroidissement'], p: ['p-tuyere-altitude', 'p-detente'] },
  { id: 'ergols', n: 'Chimie des ergols', d: 'Protons, neutrons, masse molaire, énergie de combustion : comment choisir les meilleurs ergols.', f: ['massnum', 'molar', 'moles', 'reacenth', 'specen', 'vemax', 'ofstoich', 'bulkrho', 'densimp', 'velratio', 'veideal', 'ionv', 'emc2'], l: ['c-atomes', 'c-combustion', 'c-choix'], p: ['p-eau', 'p-methane', 'p-choix'] },
  { id: 'donnees', n: 'Données et télémesure', d: 'Capteurs, conversion, débit, paquets et radio : comment une fusée envoie ses mesures au sol, et comment le programmer.', f: ['datarate', 'datavol', 'nyquist', 'adcres', 'calib', 'noiseavg', 'altbaro', 'lightdelay', 'wavelength', 'decibel', 'fspl', 'friis', 'shannon', 'doppler', 'ohm', 'elecpower', 'autonomy'], l: ['s-telemesure', 's-radio'], p: ['p-telemesure', 'p-liaison'], s: ['l-debit', 'l-capteur', 'l-lissage', 'l-detecte', 'l-paquet', 'l-liaison'] },
  { id: 'orbite', n: 'Mécanique orbitale', d: 'Gravitation, vitesse orbitale, libération, période, vis-viva.', f: ['gravitation', 'gmu', 'centripetal', 'vcirc', 'vesc', 'period', 'visviva', 'hohmann'], l: ['m-trigo', 'm-matrices'], p: ['p-iss', 'p-liberation', 'p-geo', 'p-hohmann'] },
  { id: 'simu', n: 'Simuler sur ordinateur', d: 'Coder tes propres simulations de chute, de fusée, d’orbite et de tuyère, puis passer à Python.', f: ['rocketacc', 'drag', 'tsiolkovsky', 'vcirc'], l: ['s-methode', 's-python', 's-outils'], p: [], s: ['l-chute', 'l-pas', 'l-allege', 'l-trainee', 'l-apogee', 'l-2d', 'l-etages', 'l-orbite', 'l-mach', 'l-isp'] }
];

const mastered = (s, n) => Object.keys(s.srs).filter(id => {
  const r = s.srs[id];
  return r.ok + r.ko && r.i >= 3;
}).length >= n;
const examPerfect = s => s.exams.some(e => e.n >= 10 && e.score === e.n);

A.ESSENTIAL = ['thrust', 'isp', 'impulse', 'tsiolkovsky', 'newton', 'accel', 'velocity', 'position', 'torricelli', 'weight', 'kinetic', 'rocketacc', 'twr', 'drag', 'mach', 'density', 'pressure', 'sound'];
A.BADGES = [
  { id: 'code1', n: 'Premier programme', d: 'Réussir un premier chapitre du labo de programmation.', test: s => Object.keys(s.done.lab || {}).length >= 1 },
  { id: 'codeall', n: 'Ingénieur numérique', d: 'Réussir tous les chapitres du labo de programmation.', test: s => A.LAB && Object.keys(s.done.lab || {}).length >= A.LAB.length },
  { id: 'first', n: 'Allumage', d: 'Répondre correctement à une première question.', test: s => s.cnt.ok >= 1 },
  { id: 'f10', n: 'Bibliothécaire', d: 'Étudier 10 formules différentes.', test: s => Object.values(s.srs).filter(r => r.ok + r.ko).length >= 10 },
  { id: 'ess', n: 'Les essentielles', d: 'Apprendre les ' + A.ESSENTIAL.length + ' formules essentielles.', test: s => A.ESSENTIAL.every(id => s.srs[id] && s.srs[id].ok + s.srs[id].ko) },
  { id: 'allf', n: 'Formulaire complet', d: 'Apprendre toutes les formules.', test: s => A.FORMULAS.every(f => s.srs[f.id] && s.srs[f.id].ok + s.srs[f.id].ko) },
  { id: 'm5', n: 'Mémoire de vol', d: 'Ancrer 5 formules (intervalle de révision ≥ 3 jours).', test: s => mastered(s, 5) },
  { id: 'm25', n: 'Formulaire vivant', d: 'Ancrer 25 formules.', test: s => mastered(s, 25) },
  { id: 'm60', n: 'Encyclopédie', d: 'Ancrer 60 formules.', test: s => mastered(s, 60) },
  { id: 's3', n: 'Trois jours d’affilée', d: 'Série de 3 jours consécutifs.', test: s => s.streak.best >= 3 },
  { id: 's7', n: 'Semaine complète', d: 'Série de 7 jours consécutifs.', test: s => s.streak.best >= 7 },
  { id: 's30', n: 'Mois en orbite', d: 'Série de 30 jours consécutifs.', test: s => s.streak.best >= 30 },
  { id: 'c100', n: 'Cent cartes', d: 'Réviser 100 flashcards.', test: s => s.cnt.cards >= 100 },
  { id: 'fast', n: 'Calculateur éclair', d: '15 bonnes réponses en un défi de 60 secondes.', test: s => s.cnt.fastest >= 15 },
  { id: 'p1', n: 'Premier problème', d: 'Résoudre un problème complet.', test: s => Object.keys(s.done.problems).length >= 1 },
  { id: 'p10', n: 'Ingénieur de vol', d: 'Résoudre 10 problèmes différents.', test: s => Object.keys(s.done.problems).length >= 10 },
  { id: 'l10', n: 'Lecteur assidu', d: 'Terminer 10 leçons.', test: s => Object.keys(s.done.lessons).length >= 10 },
  { id: 'sims', n: 'Expérimentateur', d: 'Explorer toutes les simulations.', test: s => Object.keys(s.done.sims).length >= (A.SIMS ? A.SIMS.length : 8) },
  { id: 'parts', n: 'Mécanicien', d: 'Étudier chaque organe du moteur-fusée.', test: s => Object.keys(s.done.parts).length >= 10 },
  { id: 'perfect', n: 'Sans faute', d: 'Obtenir 100 % à un examen d’au moins 10 questions.', test: examPerfect },
  { id: 'e50', n: 'Marathon', d: 'Réussir un examen de 50 questions (≥ 70 %).', test: s => s.exams.some(e => e.n >= 50 && e.score / e.n >= 0.7) },
  { id: 'r1', n: 'Intermédiaire', d: 'Valider l’examen du rang Intermédiaire.', test: s => s.rank >= 1 },
  { id: 'r2', n: 'Avancé', d: 'Valider l’examen du rang Avancé.', test: s => s.rank >= 2 },
  { id: 'r3', n: 'Expert', d: 'Valider l’examen du rang Expert.', test: s => s.rank >= 3 },
  { id: 'tutor', n: 'Curieux', d: 'Poser une question au professeur.', test: s => s.cnt.tutor >= 1 }
];

A.learned = id => { const r = A.st.srs[id]; return !!(r && r.ok + r.ko); };
A.essentialOrder = () => {
  const order = A.UNITS.flatMap(u => u.f);
  return A.ESSENTIAL.slice().sort((a, b) => (order.indexOf(a) + 1 || 999) - (order.indexOf(b) + 1 || 999));
};
A.nextFormula = cur => {
  const order = [...new Set([...A.essentialOrder(), ...A.UNITS.flatMap(u => u.f), ...A.FORMULAS.map(f => f.id)])];
  return order.find(id => id !== cur && !A.learned(id)) || null;
};

A.unitProgress = u => {
  const s = A.st;
  const fm = u.f.length ? u.f.reduce((a, id) => a + A.mastery(id), 0) / u.f.length / 100 : 1;
  const ld = u.l.length ? u.l.filter(id => s.done.lessons[id]).length / u.l.length : 1;
  const pd = u.p.length ? u.p.filter(id => s.done.problems[id]).length / u.p.length : 1;
  const sd = u.s ? u.s.filter(id => s.done.lab[id]).length / u.s.length : 1;
  const ex = s.done.units[u.id] ? 1 : 0;
  const all = u.s ? 0.15 * fm + 0.15 * ld + 0.5 * sd + 0.2 * ex : 0.35 * fm + 0.25 * ld + 0.2 * pd + 0.2 * ex;
  return { fm, ld, pd, sd, ex, all };
};

A.nextStep = () => {
  const s = A.st;
  const due = A.dueList();
  const start = s.profile.start || 0;
  for (let i = 0; i < A.UNITS.length; i++) {
    const u = A.UNITS[i];
    if (s.done.units[u.id]) continue;
    if (i < start && !due.length) continue;
    const l = u.l.find(id => !s.done.lessons[id]);
    const sx = (u.s || []).find(id => !s.done.lab[id]);
    if (sx && A.LABX[sx] && (!l || u.l.indexOf(l) > 0)) return { u, kind: 'labo', id: sx, label: 'Labo : ' + A.LABX[sx].t, href: '#labo-' + sx };
    if (l && A.LX[l]) return { u, kind: 'lecon', id: l, label: 'Leçon : ' + A.LX[l].t, href: '#lecon-' + l };
    const f = u.f.find(id => !s.srs[id]);
    if (f) return { u, kind: 'formule', id: f, label: 'Formule : ' + A.FX[f].name, href: '#formule-' + f };
    if (due.length >= 5) return { u, kind: 'cartes', label: 'Réviser ' + due.length + ' formules dues', href: '#cartes' };
    const p = u.p.find(id => !s.done.problems[id]);
    if (p && A.PX[p]) return { u, kind: 'probleme', id: p, label: 'Problème : ' + A.PX[p].t, href: '#probleme-' + p };
    const weak = u.f.find(id => A.mastery(id) < 40);
    if (weak) return { u, kind: 'manip', id: weak, label: 'S’entraîner : ' + A.FX[weak].name, href: '#manip-' + weak };
    return { u, kind: 'examen', label: 'Contrôle de l’unité « ' + u.n + ' »', href: '#examen-u-' + u.id };
  }
  return { u: null, kind: 'examen', label: 'Examen de validation de rang', href: '#examen-rang' };
};
}
