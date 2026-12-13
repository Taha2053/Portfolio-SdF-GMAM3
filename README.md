# Portfolio numérique de sûreté de fonctionnement

Module « Sûreté de fonctionnement et maintenance », GMAM 3, ENSIT, 2026–2027
Encadrant : M. Fayçal Ben Hmida

Le portfolio est une page web interactive en React. Il réunit :

1. **Ressources & Références** : sites, vidéos, logiciels et premières lectures sur l'analyse des risques, la prévention des risques et la fiabilité humaine, avec recherche, filtres et un quiz.
2. **Étude de cas 1**, réalisée par Eya Dhrif et Salma Moueddeb : indices FMDS et maintenance prédictive d'une flotte de turboréacteurs (NASA C-MAPSS FD001). Dépôt : [eyadhrif/Projet-SDF](https://github.com/eyadhrif/Projet-SDF)
3. **Étude de cas 2**, réalisée par Rami Kammoun, Farah Belghith et Selim Najjar : étude comparative de pronostic de défaillance de roulements (FEMTO-ST / PRONOSTIA). Dépôt : [Farah-Belghith2710/Comparative_Study_of_Bearing_Failure_Prognostic_Methods](https://github.com/Farah-Belghith2710/Comparative_Study_of_Bearing_Failure_Prognostic_Methods)

## Consulter le portfolio

- **Sans rien installer :** ouvrir `docs/index.html` dans un navigateur. Tout est dans ce seul fichier ; seules les vidéos YouTube et les liens externes demandent internet.
- **En ligne avec GitHub Pages :** sur GitHub, *Settings > Pages*, choisir la branche `main` et le dossier `/docs`, puis enregistrer. Le portfolio est alors publié à l'adresse `https://<utilisateur>.github.io/<nom-du-dépôt>/`.

## Ce qui est interactif

| Section | Interactions |
|---|---|
| Accueil | Frise « Deux études, une même démarche » : les résultats des deux études comparés étape par étape |
| Ressources | Recherche par mot-clé, filtres par type, vidéos lancées dans la page, quiz de 5 questions |
| Étude de cas 1 | Curseur d'âge sur la courbe de fiabilité ; suivi de chacun des 100 moteurs de test (RUL réelle, LSTM, modèle bayésien) ; coût des politiques selon le rapport Cc/Cp ; tableau triable |
| Étude de cas 2 | Curseur d'âge et B10 conditionnel ; comparaison des 7 méthodes selon 4 critères ; suivi des 11 roulements de test ; économie des stratégies ; parc simulé de 30 machines |

## Modifier le portfolio

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm run dev      # aperçu en direct sur http://localhost:5173
npm run build    # reconstruit docs/index.html
```

Les textes et les listes sont séparés du code, dans `src/contenu/` :

| Fichier | Contenu |
|---|---|
| `src/contenu/ressources.js` | Ressources des trois thèmes |
| `src/contenu/quiz.js` | Questions du quiz |
| `src/contenu/demarche.js` | Frise « Deux études, une même démarche » |
| `src/contenu/equipe.js` | Les deux groupes de l'équipe |
| `src/contenu/liens.js` | Dépôts, vidéo et rapports des deux études |

Les sections sont dans `src/sections/` (accueil, ressources, cas1, cas2), un fichier par graphique interactif.

## D'où viennent les chiffres

Le portfolio ne recalcule rien : les graphiques lisent `src/donnees/cas1.json` et `src/donnees/cas2.json`, extraits des résultats publiés par les deux dépôts. Pour les mettre à jour après une modification d'un des projets :

```bash
python scripts/extraire_donnees.py CHEMIN/Projet-SDF CHEMIN/Comparative_Study_of_Bearing_Failure_Prognostic_Methods
npm run build
```

## Structure

```
docs/index.html               portfolio construit (un seul fichier, publié par GitHub Pages)
src/main.jsx, src/App.jsx     point d'entrée ; App assemble seulement les sections
src/index.css                 styles : thème, styles actuels, utilitaires Tailwind
src/theme/                    thème bleu (theme.css, couleurs.js), style des graphiques, format fr()
src/composants/ui/            briques réutilisables (cartes, compteurs, onglets, frise…)
src/composants/mise-en-page/  navigation, barre de progression, pied de page, retour en haut
src/sections/                 accueil, ressources, cas1, cas2 et la page cachée #composants
src/contenu/                  textes et listes
src/donnees/                  données des deux études de cas
src/assets/img/               deux figures reprises des projets
scripts/extraire_donnees.py   extraction des données depuis les deux dépôts
```
