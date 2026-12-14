# Portfolio numérique de sûreté de fonctionnement

Module « Sûreté de fonctionnement et maintenance », GMAM 3, ENSIT, 2026–2027. Encadrant : M. Fayçal Ben Hmida.

- **Site en ligne :** https://eyadhrif.github.io/Portfolio-SdF-GMAM3/
- **Sans connexion ni installation :** télécharger [`portfolio_hors_ligne.html`](portfolio_hors_ligne.html) et l'ouvrir dans un navigateur. Tout tient dans ce fichier ; seules les vidéos YouTube et les liens externes demandent internet.

## Les trois sections

1. **Ressources & Références** : 36 ressources (sites, vidéos, logiciels, premières lectures) sur l'analyse des risques, la prévention des risques et la fiabilité humaine, chacune marquée « Découverte » ou « Approfondissement », et un quiz de 5 questions.
2. **Étude de cas 1 · Turboréacteurs**, réalisée par Eya Dhrif et Salma Moueddeb : indices FMDS et maintenance prédictive d'une flotte de turboréacteurs, données NASA C-MAPSS FD001. Dépôt : [eyadhrif/Projet-SDF](https://github.com/eyadhrif/Projet-SDF)
3. **Étude de cas 2 · Roulements**, réalisée par Rami Kammoun, Farah Belghith et Selim Najjar : étude comparative de pronostic de défaillance de roulements, données FEMTO-ST / PRONOSTIA. Dépôt : [Farah-Belghith2710/Comparative_Study_of_Bearing_Failure_Prognostic_Methods](https://github.com/Farah-Belghith2710/Comparative_Study_of_Bearing_Failure_Prognostic_Methods). La section se termine par « Les deux études face à face » : tableau comparatif, matrice forces, faiblesses, pistes, risques, et tableau des limites.

## Ce qui est interactif

| Section | Interactions |
|---|---|
| Accueil | Chiffres animés, courbe de Weibull qui se dessine, frise « Deux études, une même démarche » |
| Ressources | Cartes de thème, recherche sans accents ni majuscules (raccourci `/`), filtres par type, vidéos lues dans une fenêtre, quiz avec score |
| Étude de cas 1 | Curseur d'âge sur la fiabilité de la flotte ; suivi de chacun des 100 moteurs de test (RUL réelle, LSTM, modèle bayésien, nuage cliquable) ; coût des politiques selon le rapport Cc/Cp ; tableau triable ; capture agrandissable |
| Étude de cas 2 | Curseur d'âge et B10 conditionnel ; comparaison des 7 méthodes selon 4 critères ; suivi des 11 roulements de test avec méthodes activables ; économie des stratégies ; parc simulé de 30 machines ; figure agrandissable |

Tout se pilote au clavier (flèches dans les onglets, Échap ferme les fenêtres). Si le système demande de réduire les animations, tout s'affiche directement.

## Installation et commandes

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm run dev               # aperçu en direct sur http://localhost:5173/Portfolio-SdF-GMAM3/
npm run build             # site pour GitHub Pages dans dist/ (non versionné)
npm run build:hors-ligne  # fichier autonome portfolio_hors_ligne.html à la racine
npm test                  # tests Playwright à 1440 px et à 390 px
```

Avant le premier `npm test`, installer le navigateur des tests : `npx playwright install chromium`.

Les tests construisent le site, le servent sur le port 4173 et vérifient : aucune erreur dans la console ni débordement horizontal, la navigation vers les trois sections, la recherche « Reason » et les filtres, la fenêtre vidéo (Échap), le quiz jusqu'au score, chaque onglet des deux études, les curseurs d'âge, le choix d'un moteur et d'un roulement, les chiffres clés comparés aux fichiers JSON, et l'affichage avec les animations réduites.

## Deux constructions, un seul code

`vite.config.js` choisit selon le mode :

- **Site en ligne** (`npm run build`) : fichiers séparés, servis sous `/Portfolio-SdF-GMAM3/`. Le navigateur met en cache le code et les images.
- **Fichier hors ligne** (`npm run build:hors-ligne`) : `vite-plugin-singlefile` intègre le code, les styles et les images dans un seul HTML, avec des chemins relatifs. Le fichier est plus lourd, mais il s'ouvre par double clic, sans serveur.

## Publication

- `.github/workflows/ci.yml` : à chaque push et pull request, `npm ci`, les deux constructions et les tests.
- `.github/workflows/deploiement.yml` : à chaque push sur `main`, construction puis publication sur GitHub Pages.

À faire une seule fois sur GitHub : **Settings > Pages > Source : GitHub Actions**.

## Arborescence

```
src/
  main.jsx, App.jsx, index.css      point d'entrée, ordre des sections, styles
  theme/                            thème bleu (theme.css, couleurs.js), éléments HTML (base.css),
                                    style des graphiques (graphiques.js), nombres à la française (format.js)
  composants/ui/                    composants réutilisables : cartes, compteurs, onglets, curseur, fenêtre modale…
  composants/mise-en-page/          navigation, barre de progression, pied de page, retour en haut
  contenu/                          tous les textes : ressources, quiz, équipe, liens, textes des études, comparatif
  donnees/                          cas1.json et cas2.json, résultats extraits des deux dépôts
  sections/accueil|ressources|cas1|cas2/
                                    une section par dossier, un fichier par graphique interactif
  sections/commun/Etude.jsx         mise en page commune aux deux études
  sections/composants/              page cachée #composants qui montre chaque composant
  assets/img/                       captures des deux projets
scripts/extraire_donnees.py         régénère src/donnees/ depuis les deux dépôts
scripts/hors_ligne.mjs              copie le fichier unique en portfolio_hors_ligne.html
tests/portfolio.spec.js             tests Playwright
```

La page `#composants` (`…/Portfolio-SdF-GMAM3/#composants`) n'est liée nulle part ; elle sert de référence en développement.

## D'où viennent les chiffres

Le portfolio ne recalcule rien. Les graphiques et les chiffres clés lisent `src/donnees/cas1.json` et `src/donnees/cas2.json`, extraits des résultats publiés par les deux dépôts ; les rares valeurs absentes de ces fichiers (taille des jeux de données, par exemple) sont définies une seule fois dans `src/contenu/cas1.js` et `src/contenu/cas2.js`. Pour les mettre à jour après une modification d'un des projets :

```bash
python scripts/extraire_donnees.py CHEMIN/Projet-SDF CHEMIN/Comparative_Study_of_Bearing_Failure_Prognostic_Methods
npm run build && npm run build:hors-ligne
```

## Contribuer

Voir [CONTRIBUER.md](CONTRIBUER.md).

## Pile technique

React 18, Vite, Tailwind CSS 4, motion (animations), lucide-react (icônes), recharts (graphiques), vite-plugin-singlefile (fichier hors ligne), Playwright (tests).
