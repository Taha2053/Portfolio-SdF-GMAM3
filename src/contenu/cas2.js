import D from '../donnees/cas2.json'
import { LIENS } from './liens.js'
import { fr } from '../theme/format.js'

// Étude de cas 2 : textes de la section. Les chiffres viennent de donnees/cas2.json ;
// ceux qui n'y figurent pas sont définis ici, une seule fois.

// Fichiers de vibration du banc PRONOSTIA
export const NB_FICHIERS = 24889
// Alerte médiane avant la panne, règle des 3 σ (minutes)
export const ALERTE_MIN = 7.8
// Roulements d'apprentissage (pannes complètes) et de test (censurés)
export const NB_APPRENTISSAGE = 6
export const NB_TEST = Object.keys(D.courbes).length
// Intervalle d'inspection optimal du parc simulé (jours)
export const INSPECTION_OPTIMALE_J = 7

export const WIENER = D.metriques.find((m) => m.modele === 'Wiener')
export const FIABILITE_SEULE = D.metriques.find((m) => m.modele === 'Fiabilité (B10)')
export const WIENER_PREDICTIF = D.economie['Prédictive (Wiener)']

export const SECTION_CAS2 = {
  surtitre: 'Section 3',
  titre: 'Étude de cas 2 · Roulements',
  motCle: 'Roulements',
  intro: 'Des vibrations d’un roulement à sa durée de vie résiduelle : sept méthodes comparées, puis leur intérêt économique.',
}

export const EN_TETE_CAS2 = {
  realisePar: 'Réalisée par Rami, Farah et Selim',
  titre: 'Étude comparative de pronostic de défaillance de roulements',
  auteurs: 'Rami Kammoun, Farah Belghith et Selim Najjar',
  donnees: 'Données FEMTO-ST / PRONOSTIA (IEEE PHM 2012)',
  pastilles: ['Vibrations', 'Ondelettes', 'Processus de Wiener', 'SVR, GPR, forêt aléatoire', 'LSTM, CNN 1D', 'Parc simulé'],
  depot: LIENS.depotCas2,
}

export const CHIFFRES_CAS2 = [
  { cle: 'beta', valeur: D.weibull.beta, dec: 2, prefixe: 'β =', libelle: 'Forme de Weibull β', note: `usure ; B10 = ${fr(D.weibull.b10_min, 0)} min` },
  { cle: 'alerte', valeur: ALERTE_MIN, dec: 1, unite: 'min', libelle: 'Alerte avant la panne', note: 'médiane, règle des 3 σ' },
  { cle: 'rmse', valeur: WIENER.rmse_min, dec: 1, unite: 'min', libelle: 'RMSE du Wiener', note: `contre ${fr(FIABILITE_SEULE.rmse_min, 1)} sans capteur` },
  { cle: 'cout', valeur: WIENER_PREDICTIF.gain_vs_corrective_pct, dec: 0, unite: '%', libelle: 'Baisse du coût (Wiener prédictif)', note: 'du coût par heure, par rapport au correctif' },
]

export const ONGLETS_CAS2 = [['projet', 'Projet référencé'], ['repris', 'Ce qui a été repris'], ['travail', 'Travail effectué'], ['resultats', 'Résultats interactifs'], ['conclusions', 'Conclusions']]

export const PROJET_CAS2 = {
  depot: { texte: 'Voir le dépôt sur GitHub', suite: 'Le dépôt regroupe tout le projet : une chaîne Python en quatre sprints, 25 figures, 37 tests automatiques, un tableau de bord Streamlit de 8 pages avec sa version hors ligne, et le rapport.' },
  contexte: 'Les roulements sont partout : moteurs, pompes, réducteurs. Quand l’un casse, la machine s’arrête sans prévenir. Le banc PRONOSTIA de l’institut FEMTO-ST a usé 17 roulements réels jusqu’à la casse sous trois conditions de charge et de vitesse.',
  problematique: 'À partir des vibrations d’un roulement, peut-on prédire sa durée de vie résiduelle, avec quelle précision, et quelle famille de méthodes marche le mieux ? Et combien gagne-t-on en coût de maintenance ?',
  chiffres: [
    { valeur: D.km.t.length, libelle: 'Roulements', note: `${NB_APPRENTISSAGE} complets, ${NB_TEST} censurés` },
    { valeur: NB_FICHIERS, libelle: 'Fichiers de vibration', note: '2 accéléromètres à 25,6 kHz' },
  ],
}

// Les six sources reprises (l'icône est choisie dans la section)
export const REPRIS_CAS2 = {
  intro: 'Le projet s’appuie sur des sources publiques, qu’il cite, et construit sa propre chaîne de traitement par-dessus :',
  sources: [
    { type: 'Données', titre: 'Jeu PRONOSTIA du challenge IEEE PHM 2012', texte: 'Fichiers d’accélération téléchargés depuis un miroir GitHub du jeu officiel, avec le découpage officiel apprentissage / test et ses instants de troncature.' },
    { type: 'Protocole', titre: 'Score asymétrique du challenge FEMTO-ST', texte: 'Prévoir trop tard est pénalisé plus fort que prévoir trop tôt ; repris tel quel pour pouvoir comparer aux résultats publiés.' },
    { type: 'Méthode', titre: 'Critères de Coble et Hines', texte: 'Monotonie, tendance et pronosticabilité pour choisir les indicateurs de vibration les plus utiles.' },
    { type: 'Référence de comparaison', titre: 'Dhungana et al. (IEEE Access, 2025)', texte: 'Étude comparative récente sur PRONOSTIA, qui a inspiré l’idée d’un benchmark entre familles de méthodes.' },
    { type: 'Modèle', titre: 'Processus de Wiener bayésien', texte: 'Modèle classique de dégradation stochastique (Si et al., Zhang et al.), adapté à l’indicateur de santé du roulement.' },
    { type: 'Norme', titre: 'Chaîne de surveillance ISO 13374', texte: 'Les six blocs de la norme, de l’acquisition du signal à l’aide à la décision, structurent toute la chaîne du projet.' },
  ],
}

// Travail effectué, par sprint
export const ETAPES_CAS2 = [
  { titre: 'Sprint 1 · Données et fiabilité', resume: 'Contrôle qualité des 24 889 fichiers, filtrage, Kaplan-Meier et Weibull avec censure.', detail: 'Filtre passe-bande de Butterworth entre 10 Hz et 10 kHz appliqué dans les deux sens. Les 6 roulements d’apprentissage sont des pannes, les 11 de test sont censurés à leur instant de troncature. B10, B50 et L10 des catalogues sont comparés.' },
  { titre: 'Sprint 2 · Santé du roulement', resume: '36 indicateurs de vibration, premier défaut par la règle des 3 σ, indicateur de santé.', detail: 'Chaque indicateur est divisé par son niveau à l’état sain, ce qui rend les trois conditions comparables. L’alarme est confirmée après 3 mesures au-dessus du seuil et annulée si le signal redescend 5 min. Le meilleur indicateur de santé est l’énergie de la bande 6,4 à 8 kHz.' },
  { titre: 'Sprint 3 · Sept modèles de RUL', resume: 'Fiabilité seule, Wiener bayésien, SVR, GPR, forêt aléatoire, LSTM, CNN 1D.', detail: 'Les hyperparamètres sont choisis par validation croisée en laissant un roulement d’apprentissage de côté à la fois. Les roulements de test ne servent jamais au réglage.' },
  { titre: 'Sprint 4 · Évaluation et décision', resume: 'Métriques, bootstrap, tests statistiques, données simulées, explicabilité, économie.', detail: 'Tests de Friedman et de Wilcoxon pour juger si les écarts sont réels, données simulées pour vérifier les méthodes là où l’on connaît la réponse, importance par permutation pour expliquer les modèles.' },
  { titre: 'Complément · Parc simulé', resume: '30 machines pendant 5 ans, quatre types de maintenance, indices FMDS.', detail: 'PRONOSTIA ne contient ni temps de réparation ni historique : un parc est simulé avec les lois estimées, et chaque intervention est écrite dans un journal de type GMAO pour calculer MTBF, MTTR et disponibilité.' },
]

export const LABOS_CAS2 = {
  fiabilite: {
    titre: 'Fiabilité d’un roulement',
    consigne: 'Faites glisser l’âge d’un roulement encore sain : la loi de Weibull donne sa probabilité de tenir et la durée qu’il tiendra encore avec 90 % de chances (B10 conditionnel), la prédiction utilisée tant qu’aucun défaut n’est détecté.',
    curseur: { min: 0, max: 600, pas: 5, defaut: 200 },
    note: (a, b10) => `Exemple : un roulement sain de ${a} minutes tiendra encore au moins ${fr(b10, 0)} minutes dans 90 % des cas. Plus il vieillit, plus cette marge diminue : c’est l’usure (β > 1).`,
  },
  figure: {
    titre: 'Détection du premier défaut',
    consigne: 'Cliquez sur la figure pour l’agrandir.',
    alt: 'Détection du premier défaut par la règle des 3 sigma',
    legende: 'Détection du premier défaut : les fausses alarmes passagères (en gris) sont annulées, seule l’alarme qui dure est retenue.',
  },
  methodes: {
    titre: 'Comparer les sept méthodes',
    consigne: 'Choisissez le critère : la précision (RMSE, MAE) ou les scores du challenge, qui pénalisent davantage les prédictions trop tardives. Les barres d’erreur sont des intervalles de confiance à 95 % par bootstrap.',
    note: (nom, sens, modele, valeur) => `${nom}, ${sens} : meilleure méthode, ${modele} (${valeur}). Les intervalles se chevauchent largement : avec ${NB_TEST} roulements de test, seuls les écarts avec la fiabilité seule sont significatifs.`,
  },
  roulement: {
    titre: 'Suivre un roulement de test après son premier défaut',
    consigne: 'Choisissez un roulement et les méthodes à afficher. La bande bleue est l’intervalle de prédiction à 90 % du processus de Wiener.',
    defaut: 'Bearing1_3',
    actifs: ['Wiener', 'LSTM', 'Fiabilité (B10)'],
    note: (fpt, couv, n, moyenne) => `Premier défaut détecté à ${fr(fpt, 1)} min. Couverture de l’intervalle du Wiener sur ce roulement : ${fr(couv * 100, 0)} % (moyenne sur les ${n} roulements : ${fr(moyenne * 100, 0)} %).`,
  },
  economie: {
    titre: `Décision de maintenance sur les ${NB_TEST} roulements de test`,
    consigne: 'Coût par heure de chaque stratégie, rejouée sur la vraie vie des roulements (Cp = 1 u, Cc = 5 u). Changez le rapport Cc / Cp pour lire l’âge optimal du préventif à âge fixe.',
    rapportDefaut: 3,
  },
  parc: {
    titre: 'Parc simulé : 30 machines pendant 5 ans',
    consigne: 'Les quatre types de maintenance de la norme NF EN 13306 appliqués aux mêmes roulements. Choisissez l’indicateur à comparer.',
    note: 'Inspecter trop souvent coûte cher, trop rarement laisse passer des pannes : le minimum est autour d’une mesure par semaine.',
  },
}

export const CONCLUSIONS_CAS2 = {
  constats: [
    { titre: 'Les capteurs changent tout après le premier défaut', texte: `Toutes les méthodes fondées sur les vibrations battent la fiabilité seule (RMSE de 16 à 23 min contre ${fr(FIABILITE_SEULE.rmse_min, 0)} min).` },
    { titre: 'Le Wiener offre le meilleur compromis', texte: `Le plus précis, le plus simple à expliquer, et il donne un intervalle ; le LSTM est le plus prudent. Avec ${NB_TEST} roulements de test, les écarts entre ces méthodes ne sont pas significatifs.` },
    { titre: 'Surveiller divise le coût par deux', texte: `Sur le parc simulé, la maintenance conditionnelle coûte ${fr(D.parc['Préventive conditionnelle'].cout_u_par_machine_an, 2)} unités par machine et par an contre ${fr(D.parc.Corrective.cout_u_par_machine_an, 2)} en corrective, avec une disponibilité de ${fr(D.parc['Préventive conditionnelle'].disponibilite * 100, 2)} %.` },
    { titre: 'Limites', texte: `Seulement ${NB_APPRENTISSAGE} roulements d’apprentissage, des défauts souvent brutaux, et un seuil de défaillance appris sur trop peu de roulements, qui rend les intervalles trop étroits.` },
  ],
  perspectives: 'Seuil appris par condition opératoire, intervalles calibrés, autres réseaux (GRU, TCN), température comme covariable et vrai historique de maintenance.',
  boutons: [
    { texte: 'Code sur GitHub', href: LIENS.depotCas2, principal: true, github: true },
    { texte: 'Rapport', href: LIENS.rapportCas2 },
    { texte: 'Tableau de bord hors ligne', href: LIENS.tableauHorsLigneCas2 },
  ],
}
