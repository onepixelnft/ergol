# Ergol, école de propulsion

Application d'apprentissage de la physique, des mathématiques et de la propulsion spatiale.

## Lancer

Double-cliquer sur `index.html`. Il n'y a ni installation, ni serveur, ni compilation. La progression est enregistrée dans le navigateur. Depuis **Réglages**, on peut la copier ou l'importer au format JSON.

## Mettre en ligne sur GitHub Pages

1. Créer un dépôt public vide sur GitHub, par exemple `ergol`.
2. Envoyer le projet :

   ```sh
   git remote add origin https://github.com/<compte>/ergol.git
   git push -u origin main
   ```

3. Sur GitHub, ouvrir **Settings → Pages**. Dans **Build and deployment**, choisir **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`, et enregistrer.
4. Au bout d'une à deux minutes, l'application est en ligne à l'adresse `https://<compte>.github.io/ergol/`.

Chaque `git push` sur `main` met le site à jour. Le fichier `.nojekyll` demande à GitHub de servir les fichiers tels quels.

## Installer comme une application

La version en ligne s'installe sur téléphone, tablette ou ordinateur et fonctionne ensuite sans connexion :

- **iPhone ou iPad (Safari)** : bouton Partager, puis « Sur l'écran d'accueil ».
- **Android (Chrome)** : menu ⋮, puis « Installer l'application ».
- **Ordinateur (Chrome ou Edge)** : bouton « Installer l'application » dans le menu d'Ergol, ou icône d'installation dans la barre d'adresse.

`manifest.webmanifest` décrit l'application : nom, icônes, couleurs et raccourcis. `sw.js` garde une copie de tous les fichiers pour le mode hors ligne. Il va toujours chercher la version la plus récente quand la connexion est disponible. Après l'ajout d'un nouveau fichier JavaScript, il faut aussi l'ajouter à la liste `FILES` de `sw.js`.

La progression reste propre à chaque appareil et à chaque navigateur. Pour la transférer, utiliser **Réglages → Copier mes données**, puis **Importer**.

## Organisation

| Dossier | Rôle |
|---|---|
| `js/engine.js` | Analyse des expressions, calcul, analyse dimensionnelle, affichage mathématique, isolement d'une variable |
| `js/formula.js` | Compilation des formules, résolution, corrections étape par étape |
| `js/gen.js` | Générateurs de questions : cartes, calcul mental, manipulation, examens, test de positionnement |
| `js/store.js` | Sauvegarde, XP, niveaux, séries, badges, répétition espacée |
| `js/ui.js` | Composants partagés : question, indices, graphiques, icônes, routeur |
| `js/views/` | Écrans de l'application (`hubs.js` : pages Apprendre, S'entraîner et Simuler ; `lab.js` : labo de simulation) |
| `js/data/` | Tout le contenu pédagogique |
| `manifest.webmanifest`, `sw.js`, `icons/` | Application installable et mode hors ligne |

## Ajouter du contenu

Tout le contenu se trouve dans `js/data/`. Une entrée ajoutée apparaît automatiquement dans la bibliothèque, les cartes, les exercices, les examens et le professeur.

### Une formule (`js/data/formulas.js`)

```js
{
  id: 'thrust', cat: 'propulsion', lvl: 1, name: 'Poussée d’un moteur-fusée',
  eq: 'F = mdot*ve', ex: { mdot: 250, ve: 3000 },
  use: 'À quoi elle sert.',
  sens: 'Ce qu’elle signifie physiquement.',
  err: ['Erreur fréquente 1', 'Erreur fréquente 2']
}
```

- `eq` s'écrit en texte, sous la forme `variable = expression`.
- Les variables doivent exister dans `js/data/vars.js`, avec leur symbole, leur nom, leur unité et leur plage de valeurs.
- L'exemple résolu, les exercices et les variantes isolées sont générés à partir de `eq` et `ex`.
- Une formule dont les unités sont incohérentes est détectée par la vérification dimensionnelle.
- Ses exemples concrets d'utilisation se placent dans `js/data/usages.js`, sous le même `id` : `thrust: [['Titre', 'Situation réelle chiffrée.'], …]`. Ils s'affichent dans l'apprentissage en 3 étapes, la fiche complète et le professeur.

### Une leçon (`js/data/lessons-*.js`)

```js
{
  id: 'm-algebre', mod: 'maths', lvl: 1, t: 'Titre', sum: 'Résumé',
  body: `<p>Contenu HTML</p>`,
  quiz: [
    { q: 'Question à choix', o: ['A', 'B', 'C'], a: 0, w: 'Explication' },
    { q: 'Question numérique', n: 42, tol: 0.01, w: 'Explication' }
  ]
}
```

### Un problème (`js/data/problems.js`)

```js
{
  id: 'p-exemple', topic: 'acceleration', lvl: 1, t: 'Titre',
  gen: R => {
    const m = R.pick([800, 1000]), F = R.pick([2400, 3000]);
    return {
      ctx: `Énoncé avec ${m} kg et ${F} N.`,
      steps: [{ q: 'Accélération ?', a: F / m, u: 'm/s²', f: 'accel', how: 'a = F/m' }]
    };
  }
}
```

`R.pick` tire des valeurs au hasard : chaque clic sur « Nouvelles valeurs » produit donc un nouvel exercice.

### Un chapitre du labo (`js/data/lab.js`)

```js
{
  id: 'l-chute', part: 'bases', lvl: 1, t: 'Titre', sum: 'Résumé',
  intro: `<p>Explication</p>`, task: `<p>Consigne</p>`,
  code: `let v = 0\nv = ???`,
  sol: `let v = 0\nv = v - 9.81 * 0.1\nresultat("v", v)`,
  py: `v = 0\nv = v - 9.81 * 0.1`,
  hints: ['Indice 1', 'Indice 2'],
  want: [['v', 0.01, 'la vitesse', 'm/s']],
  plot: { x: 't (s)', y: 'v (m/s)' },
  learn: `<p>À retenir</p>`
}
```

- Le code de l'élève s'exécute dans un worker isolé, interrompu au bout de 4 s.
- On y dispose de `print`, `trace(nom, x, y)`, `resultat(nom, valeur)` et des fonctions mathématiques (`sqrt`, `exp`, `log`, `PI`…).
- La vérification exécute `sol`, puis compare chaque clé de `want` avec la tolérance relative indiquée.
- L'ordre des chapitres et des leçons du labo est défini dans `A.LAB_PLAN`.

### Le parcours (`js/data/path.js`)

Le parcours est découpé en unités, et chaque unité liste ses formules, ses leçons et ses problèmes. Les badges sont définis dans le même fichier.
