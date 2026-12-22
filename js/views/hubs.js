{
const A = window.A;
const { esc, icon } = A.ui;

const bar = (v, n) => '<span class="tbar"><i style="width:' + Math.round(100 * v / Math.max(1, n)) + '%"></i></span><span class="tnum">' + v + ' / ' + n + '</span>';
const tile = (href, ic, t, p, foot = '') => '<a class="tile big" href="' + href + '">' + icon(ic) + '<h3>' + t + '</h3><p>' + p + '</p>' + (foot ? '<div class="tfoot">' + foot + '</div>' : '') + '</a>';
const head = (t, p) => '<div class="head"><div><h1>' + t + '</h1><p>' + p + '</p></div></div>';
const lessonsOf = mod => {
  const ls = A.LESSONS.filter(l => l.mod === mod);
  return [ls.filter(l => A.st.done.lessons[l.id]).length, ls.length];
};

A.route('apprendre', el => {
  const s = A.st;
  const ess = A.essentialOrder();
  const got = ess.filter(A.learned).length;
  const [mD, mN] = lessonsOf('maths'), [tD, tN] = lessonsOf('thermo'), [eD, eN] = lessonsOf('moteur');
  el.innerHTML = head('Apprendre', 'Les cours et les formules, à ton rythme. Chaque leçon se termine par un petit quiz.') +
    '<div class="grid hub two">' +
    tile('#formules', 'sigma', 'Formules', 'Commence par les ' + ess.length + ' essentielles. Chacune s’apprend en 3 petites étapes, sans rien taper.', bar(got, ess.length)) +
    tile('#maths', 'fn', 'Mathématiques', 'Puissances, équations, logarithmes, dérivées, vecteurs : les outils indispensables.', bar(mD, mN)) +
    tile('#thermo', 'thermo', 'Thermo et fluides', 'Pression, température, gaz, débits, écoulements supersoniques.', bar(tD, tN)) +
    tile('#moteur', 'engine', 'Moteur-fusée', 'Un schéma interactif pour comprendre chaque organe, et le cours complet.', bar(eD, eN)) +
    '</div>';
});

A.route('entrainer', el => {
  const s = A.st;
  const due = A.dueList().length;
  el.innerHTML = head('S’entraîner', 'Pour retenir, calculer vite et résoudre des problèmes. Choisis une activité.') +
    '<div class="grid hub">' +
    tile('#cartes', 'cards', 'Cartes mémoire', due ? due + ' formule' + (due > 1 ? 's' : '') + ' à réviser aujourd’hui. Les formules difficiles reviennent plus souvent.' : 'Apprendre les formules par cœur. Les formules difficiles reviennent plus souvent.') +
    tile('#calcul', 'bolt', 'Calcul mental', 'Calculer vite et juste, de tête, du niveau débutant au niveau expert.') +
    tile('#manip', 'eq', 'Manipuler les formules', 'Isoler une inconnue, vérifier les unités, repérer les erreurs.') +
    tile('#problemes', 'target', 'Problèmes spatiaux', 'Des situations réalistes, corrigées pas à pas.', bar(Object.keys(s.done.problems).length, A.PROBLEMS.length)) +
    tile('#examens', 'check', 'Examens et défis', 'Contrôles notés sur 20, défis chronométrés, épreuves sans calculatrice.') +
    '</div>';
});

A.route('simuler', el => {
  const s = A.st;
  const done = A.labDone();
  el.innerHTML = head('Simuler', 'Observer la physique en action, puis apprendre à écrire tes propres simulations.') +
    '<a class="panel labfeat" href="#labo">' + icon('code') + '<div><h2>Labo de programmation</h2><p>Apprends à programmer le traitement et l’envoi des données de vol, puis à simuler une fusée, une orbite et une tuyère, pas à pas, sans savoir programmer au départ. Tu repars avec la version Python pour ton ordinateur.</p><div class="tfoot">' + bar(done, A.LAB.length) + '</div></div><span class="btn">' + (done ? 'Continuer' : 'Commencer') + '</span></a>' +
    '<h2 style="margin-top:26px">Expériences interactives</h2><p class="mute" style="margin-top:-6px">Bouge les curseurs et observe ce qui change.</p>' +
    '<div class="grid">' + A.SIMS.map(x => '<a class="tile" href="#sim-' + x.id + '">' + icon('orbit') + '<h3>' + esc(x.n) + '</h3><p>' + esc(x.d) + '</p>' + (s.done.sims[x.id] ? '<p style="color:var(--cy);margin-top:6px">explorée</p>' : '') + '</a>').join('') + '</div>';
});
}
