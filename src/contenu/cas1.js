import D from '../donnees/cas1.json'
import { LIENS } from './liens.js'
import { fr } from '../theme/format.js'

// Étude de cas 1 : textes de la section. Les chiffres viennent de donnees/cas1.json ;
// ceux qui n'y figurent pas (taille du jeu de données) sont définis ici, une seule fois.

// Jeu NASA C-MAPSS FD001 : 100 moteurs suivis jusqu'à la panne et 100 encore en service
export const NB_MOTEURS = 200
// Cycles de vol mesurés (apprentissage et test)
export const NB_CYCLES = 33727
// Seuil de l'état critique : RUL d'au plus 30 cycles
export const SEUIL_CRITIQUE = 30

const LSTM = D.politiques.find((p) => p.politique === 'lstm')

export const SECTION_CAS1 = {
  surtitre: 'Section 2',
  titre: 'Étude de cas 1 · Turboréacteurs',
  motCle: 'Turboréacteurs',
  intro: 'Des indices FMDS de la flotte à la décision de maintenance, moteur par moteur.',
}

export const EN_TETE_CAS1 = {
  realisePar: 'Réalisée par Eya et Selma',
  titre: 'Estimation des indices FMDS et maintenance prédictive d’une flotte de turboréacteurs',
  auteurs: 'Eya Dhrif et Salma Moueddeb',
  donnees: 'Données NASA C-MAPSS FD001',
  pastilles: ['Fiabilité avec censure', 'Weibull 3 paramètres', 'Bootstrap', 'LSTM', 'Modèle bayésien', 'Aide à la décision'],
  depot: LIENS.depotCas1,
}

// Quatre chiffres clés sous l'en-tête
export const CHIFFRES_CAS1 = [
  { cle: 'mttf', valeur: D.mttf, dec: 1, unite: 'cycles', libelle: 'MTTF (Weibull 3P)', note: `IC 95 % : ${fr(D.ic.mttf[0])} à ${fr(D.ic.mttf[1])}` },
  { cle: 'dispo', valeur: D.dispo.A * 100, dec: 2, unite: '%', libelle: 'Disponibilité intrinsèque', note: 'MTTR 17,3 h (simulé)' },
  { cle: 'rmse', valeur: D.metrics.lstm.rmse, dec: 2, unite: 'cycles', libelle: 'RMSE du LSTM', note: `contre ${fr(D.metrics.deg.rmse, 2)} en bayésien` },
  { cle: 'cout', valeur: LSTM.gain_vs_corrective, dec: 0, unite: '%', libelle: 'Baisse du coût (règle LSTM)', note: 'par rapport au correctif' },
]

export const ONGLETS_CAS1 = [['contexte', 'Contexte et objectif'], ['methode', 'Méthodologie'], ['resultats', 'Résultats interactifs'], ['conclusions', 'Conclusions']]

export const CONTEXTE_CAS1 = {
  contexte: 'Une panne de turboréacteur en service immobilise l’avion et peut mettre en jeu la sécurité ; un remplacement trop tôt gaspille une vie utile coûteuse. Le jeu public C-MAPSS de la NASA simule 200 moteurs dont un compresseur se dégrade jusqu’à la panne, avec 21 capteurs mesurés à chaque vol.',
  objectif: 'Estimer les indices FMDS de la flotte, détecter les moteurs proches de la panne, prédire leur durée de vie résiduelle (RUL) et en déduire la politique de maintenance la moins coûteuse.',
  depot: { texte: 'github.com/eyadhrif/Projet-SDF', suite: ' regroupe tout le projet : la chaîne Python, l’API, le tableau de bord React avec son assistant, les tests automatiques et les trois versions du rapport.' },
  problematique: 'À partir des seules données de capteurs, comment quantifier la fiabilité d’une flotte, en déduire une politique préventive, puis passer à une maintenance prédictive moteur par moteur ?',
  chiffres: [
    { valeur: NB_MOTEURS, libelle: 'Moteurs', note: '100 jusqu’à la panne, 100 en service' },
    { valeur: NB_CYCLES, libelle: 'Cycles de vol mesurés', note: '21 capteurs à chaque cycle' },
  ],
}

// Méthodologie : 6 étapes dépliables (l'icône est choisie dans la section)
export const ETAPES_CAS1 = [
  { titre: 'Fiabilité de la flotte', resume: 'Kaplan-Meier avec censure, quatre lois comparées, Weibull 3P retenue.', detail: 'Les 100 moteurs encore en service sont traités comme des durées censurées. Les lois exponentielle, Weibull 2P, log-normale et Weibull 3P sont comparées par le test de Kolmogorov-Smirnov et l’AIC. Les intervalles de confiance viennent de 1 000 rééchantillonnages bootstrap.' },
  { titre: 'Maintenabilité et disponibilité', resume: 'MTTR, disponibilité intrinsèque et âge optimal de remplacement.', detail: 'C-MAPSS ne contient aucun temps de réparation : ils sont simulés (loi log-normale, médiane 16 h) et signalés comme tels. L’âge optimal T* minimise le coût moyen par cycle de Barlow et Proschan.' },
  { titre: 'Indicateur de santé et détection', resume: '12 capteurs retenus, indicateur de santé, classifieur normal / critique.', detail: 'Les capteurs constants sont écartés. L’indicateur de santé vaut 1 en début de vie et 0 à la panne. Un gradient boosting classe chaque cycle comme critique si la RUL est d’au plus 30 cycles (AUC de 0,991 sur le test).' },
  { titre: 'Durée de vie résiduelle', resume: 'Un modèle bayésien interprétable et un réseau LSTM.', detail: 'Le modèle bayésien ajuste une courbe de dégradation propre à chaque moteur et donne une distribution de la RUL. Le LSTM lit une fenêtre de 30 cycles des 12 capteurs.' },
  { titre: 'Aide à la décision', resume: 'Sept politiques comparées avec un même modèle de coût.', detail: 'Au dernier cycle observé, chaque politique décide d’intervenir ou d’attendre la prochaine inspection. Une intervention coûte Cp plus la vie sacrifiée, une panne coûte Cc = 5 Cp.' },
  { titre: 'Restitution', resume: 'Tableau de bord web avec assistant, rapport en trois versions.', detail: 'Le tableau de bord React affiche tous les résultats et un assistant répond aux questions sur le projet. Chaque chiffre du rapport est produit par le code et vérifié par des tests automatiques.' },
]

// Laboratoires interactifs
export const LABOS_CAS1 = {
  fiabilite: {
    titre: 'Fiabilité de la flotte',
    consigne: 'Faites glisser l’âge du moteur pour lire sa probabilité d’être encore en marche, selon la loi retenue et selon les données (Kaplan-Meier).',
    curseur: { min: 0, max: 350, defaut: 180 },
    note: (t, r, gamma) => `Exemple : à ${t} cycles, sur 100 moteurs neufs, environ ${Math.round(r * 100)} fonctionnent encore. Avant γ = ${fr(gamma, 0)} cycles, aucun ne tombe en panne.`,
  },
  rul: {
    titre: 'Suivre un moteur',
    consigne: 'Choisissez un moteur de test, ou cliquez sur un point du nuage, pour voir sa durée de vie résiduelle (RUL) prédite à chaque cycle par les deux modèles.',
    moteurDefaut: '31',
    note: 'Au-dessus de la diagonale : le modèle prédit trop tard, ce qui est le plus dangereux. Le point rouge est le moteur choisi.',
  },
  couts: {
    titre: 'Quel est le coût de chaque politique ?',
    consigne: 'Changez le rapport entre le coût d’une panne (Cc) et celui d’une intervention prévue (Cp) : le classement des politiques et l’âge optimal de remplacement se recalculent.',
    rapportDefaut: 3,
    note: (premier, dernier) => `Plus une panne coûte cher, plus il faut remplacer tôt : T* passe de ${fr(premier.T_opt, 1)} cycles (Cc/Cp = ${fr(premier.rapport, 1)}) à ${fr(dernier.T_opt, 1)} cycles (Cc/Cp = ${fr(dernier.rapport, 0)}).`,
  },
  table: {
    titre: 'Les sept politiques en détail',
    consigne: 'Cliquez sur un en-tête pour trier. Décision prise au dernier cycle observé, inspection suivante dans 30 cycles, Cc = 5 Cp.',
  },
  figure: {
    titre: 'Le tableau de bord du projet',
    consigne: 'Cliquez sur la capture pour l’agrandir.',
    alt: 'Tableau de bord du projet avec l’assistant',
    legende: 'Le tableau de bord du projet et son assistant, qui donne une définition illustrée d’un exemple chiffré ou l’état d’un moteur précis.',
  },
}

// Noms courts des politiques (graphique des coûts)
export const NOMS_POLITIQUES = {
  corrective: 'Corrective', age_fixe: 'Âge fixe (T*)', classifieur_05: 'Classifieur, 0,5', classifieur_couts: 'Classifieur, seuil de Bayes',
  lstm: 'LSTM', degradation_mediane: 'Bayésien, médiane', degradation_p10: 'Bayésien, quantile P10', parfaite: 'Décision parfaite',
}

export const CONCLUSIONS_CAS1 = {
  constats: [
    { titre: 'Une flotte qui s’use, avec une période sans panne', texte: `La loi de Weibull à trois paramètres (β = ${fr(D.w3.beta, 2)}, γ = ${fr(D.w3.gamma, 1)} cycles) est validée sur les vraies durées de vie des moteurs de test, qui n’ont servi à aucun ajustement.` },
    { titre: 'Une censure trompeuse', texte: 'Les moteurs observés longtemps sont aussi ceux qui vivent longtemps (corrélation 0,65) : ajuster la loi avec censure surestime les durées de vie, d’où le choix des seules pannes complètes.' },
    { titre: 'Le prédictif bat le préventif', texte: `Décider moteur par moteur avec le LSTM réduit le coût de ${fr(LSTM.gain_vs_corrective, 0)} %, contre ${fr(D.politiques.find((p) => p.politique === 'age_fixe').gain_vs_corrective, 0)} % pour un remplacement à âge fixe qui sacrifie des moteurs encore sains.` },
    { titre: 'Limites', texte: 'Temps de réparation et coûts simulés ; intervalles du modèle bayésien trop étroits (54 % de couverture pour 80 % visés).' },
  ],
  perspectives: 'Modèle de dégradation exponentiel ou de Wiener, intervalles calibrés, planification sur toute la vie des moteurs et extension aux sous-ensembles FD002 à FD004.',
  boutons: [
    { texte: 'Code sur GitHub', href: LIENS.depotCas1, principal: true, github: true },
    { texte: 'Vidéo de démonstration', href: LIENS.videoCas1 },
    { texte: 'Rapport (version 3)', href: LIENS.rapportCas1 },
  ],
}
