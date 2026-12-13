import CAS1 from '../donnees/cas1.json'
import CAS2 from '../donnees/cas2.json'
import { fr } from '../theme/format.js'
import { NB_MOTEURS } from './cas1.js'
import { ALERTE_MIN, NB_APPRENTISSAGE, NB_TEST, WIENER, WIENER_PREDICTIF } from './cas2.js'

// « Les deux études face à face » : uniquement des chiffres et des constats déjà présents
// dans les données et dans les conclusions des deux études.

const LSTM_C1 = CAS1.politiques.find((p) => p.politique === 'lstm')

export const EN_TETE_FACE = {
  surtitre: 'Synthèse',
  titre: 'Les deux études face à face',
  motCle: 'face à face',
  intro: 'Une même démarche, de la fiabilité à la décision, appliquée à deux équipements très différents : ce qui se ressemble, ce qui diffère, et ce qui reste à corriger.',
}

export const COLONNES_FACE = ['Turboréacteurs', 'Roulements']

// Lignes du tableau comparatif : [critère, turboréacteurs, roulements]
export const LIGNES_FACE = [
  { critere: 'Données', c1: 'NASA C-MAPSS FD001, moteurs simulés', c2: 'FEMTO-ST / PRONOSTIA, roulements réels usés sur banc' },
  { critere: 'Nombre d’équipements', c1: `${fr(NB_MOTEURS, 0)} moteurs`, c2: `${CAS2.km.t.length} roulements (${NB_APPRENTISSAGE} d’apprentissage, ${NB_TEST} de test)` },
  { critere: 'Loi de fiabilité retenue', c1: `Weibull à 3 paramètres (β = ${fr(CAS1.w3.beta, 2)}, γ = ${fr(CAS1.w3.gamma, 1)} cycles)`, c2: `Weibull (β = ${fr(CAS2.weibull.beta, 2)}, η = ${fr(CAS2.weibull.eta_min, 0)} min)` },
  { critere: 'Meilleur modèle de RUL', c1: `LSTM, RMSE ${fr(CAS1.metrics.lstm.rmse, 2)} cycles`, c2: `Processus de Wiener, RMSE ${fr(WIENER.rmse_min, 1)} min` },
  { critere: 'Baisse du coût de la meilleure stratégie', c1: `${fr(LSTM_C1.gain_vs_corrective, 0)} % (règle LSTM)`, c2: `${fr(WIENER_PREDICTIF.gain_vs_corrective_pct, 0)} % (Wiener prédictif)` },
  { critere: 'Limite principale', c1: 'Temps de réparation et coûts simulés ; intervalles trop étroits', c2: `Seulement ${NB_APPRENTISSAGE} roulements d’apprentissage ; intervalles trop étroits` },
]

// Matrice forces, faiblesses, pistes, risques : reformulation des conclusions des deux études
export const MATRICE = [
  { cle: 'forces', titre: 'Forces', points: [
    `Le prédictif bat le préventif : −${fr(LSTM_C1.gain_vs_corrective, 0)} % de coût avec le LSTM sur les moteurs, −${fr(WIENER_PREDICTIF.gain_vs_corrective_pct, 0)} % avec le Wiener sur les roulements.`,
    'Loi de Weibull 3P validée sur des moteurs de test qui n’ont servi à aucun ajustement.',
    'Toutes les méthodes fondées sur les vibrations battent la fiabilité seule.',
    'Le Wiener : le plus précis, le plus simple à expliquer, et il donne un intervalle.',
  ] },
  { cle: 'faiblesses', titre: 'Faiblesses', points: [
    `Intervalles trop étroits : ${fr(CAS2.couverture.moyenne * 100, 0)} % de couverture dans les deux études.`,
    `Seulement ${NB_APPRENTISSAGE} roulements d’apprentissage, des défauts souvent brutaux.`,
    `Avec ${NB_TEST} roulements de test, les écarts entre les meilleures méthodes ne sont pas significatifs.`,
  ] },
  { cle: 'pistes', titre: 'Pistes', points: [
    'Intervalles calibrés, dans les deux études.',
    'Moteurs : modèle de dégradation exponentiel ou de Wiener, planification sur toute la vie, sous-ensembles FD002 à FD004.',
    'Roulements : seuil appris par condition opératoire, autres réseaux (GRU, TCN), température comme covariable.',
  ] },
  { cle: 'risques', titre: 'Risques', points: [
    'Coûts et temps de réparation simulés : les gains en coût reposent sur ces hypothèses.',
    'Prédire trop tard est le plus dangereux ; des intervalles trop étroits donnent une fausse assurance.',
    'Une censure trompeuse : ajuster la loi avec censure surestime les durées de vie des moteurs.',
    'Aucun vrai historique de maintenance pour les roulements : le parc est simulé.',
  ] },
]

// Limites des deux études et leur impact
export const LIMITES = [
  { limite: 'Intervalles de prédiction trop étroits', detail: `${fr(CAS2.couverture.moyenne * 100, 0)} % de couverture dans les deux études`, etudes: 'Les deux', impact: 'eleve' },
  { limite: 'Peu de roulements d’apprentissage', detail: `${NB_APPRENTISSAGE} roulements complets seulement`, etudes: 'Roulements', impact: 'eleve' },
  { limite: 'Hypothèses de coûts et de temps de réparation simulées', detail: 'Aucun temps de réparation dans C-MAPSS ni dans PRONOSTIA', etudes: 'Les deux', impact: 'moyen' },
  { limite: 'Une seule condition opératoire pour C-MAPSS FD001', detail: 'Extension aux sous-ensembles FD002 à FD004 à faire', etudes: 'Turboréacteurs', impact: 'moyen' },
  { limite: 'Défauts souvent brutaux', detail: `Alerte médiane ${fr(ALERTE_MIN, 1)} min avant la panne`, etudes: 'Roulements', impact: 'moyen' },
  { limite: 'Censure trompeuse', detail: 'Corrigée en ajustant la loi sur les seules pannes complètes', etudes: 'Turboréacteurs', impact: 'faible' },
]

export const IMPACTS = { eleve: ['Impact élevé', 'critique'], moyen: ['Impact moyen', 'surveillance'], faible: ['Impact faible', 'bon'] }
