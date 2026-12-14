import CAS1 from '../donnees/cas1.json'
import CAS2 from '../donnees/cas2.json'
import { RESSOURCES } from './ressources.js'
import { NB_MOTEURS } from './cas1.js'
import { LIENS } from './liens.js'

// Textes et chiffres de l'accueil.
// Les chiffres sont lus dans les données des deux études ; ceux qui n'y figurent pas sont définis ici.

// Jeu NASA C-MAPSS FD001 : nombre de moteurs défini avec les textes de l'étude de cas 1
export const NB_TURBOREACTEURS = NB_MOTEURS
// Banc PRONOSTIA : un roulement par durée de la courbe de Kaplan-Meier
export const NB_ROULEMENTS = CAS2.km.t.length
// Modèles de RUL comparés sur les moteurs : LSTM et modèle bayésien
const MODELES_RUL_CAS1 = ['lstm', 'deg'].filter((k) => k in CAS1.metrics)
// Politiques de maintenance comparées (la décision parfaite n'est qu'une borne de référence)
const POLITIQUES = CAS1.politiques.filter((p) => p.politique !== 'parfaite')

export const HEROS = {
  badge: 'ENSIT · GMAM 3 · 2026–2027',
  titre: 'La sûreté de fonctionnement, de la donnée à la décision',
  motCle: 'de la donnée à la décision',
  intro: 'Deux études de maintenance prédictive, sur une flotte de turboréacteurs et sur des roulements réels, et des ressources pour découvrir l’analyse des risques, la prévention des risques et la fiabilité humaine.',
  boutons: [
    { texte: 'Explorer les études', href: '#cas1' },
    { texte: 'Voir les ressources', href: '#ressources' },
  ],
}

export const CHIFFRES_HEROS = [
  { valeur: NB_TURBOREACTEURS + NB_ROULEMENTS, libelle: 'équipements étudiés', note: `${NB_TURBOREACTEURS} turboréacteurs et ${NB_ROULEMENTS} roulements` },
  { valeur: MODELES_RUL_CAS1.length + CAS2.metriques.length, libelle: 'modèles de RUL comparés', note: `${MODELES_RUL_CAS1.length} sur les moteurs, ${CAS2.metriques.length} sur les roulements` },
  { valeur: POLITIQUES.length, libelle: 'politiques de maintenance', note: 'comparées sur les moteurs de test' },
  { valeur: RESSOURCES.length, libelle: 'ressources', note: 'sites, vidéos, logiciels, lectures' },
]

// Composition animée du héros : courbe de fiabilité des turboréacteurs et cartes flottantes
const WIENER = CAS2.metriques.find((m) => m.modele === 'Wiener')
export const COMPOSITION_HEROS = {
  courbe: {
    titre: 'Fiabilité de la flotte de turboréacteurs',
    weibull: CAS1.courbes.map((p) => [p.t, p.w3]),
    kaplanMeier: CAS1.km.map((p) => [p.t, p.R]),
    beta: CAS1.w3.beta,
    mttf: CAS1.mttf,
  },
  mttf: { valeur: CAS1.mttf, dec: 1, unite: 'cycles', libelle: 'MTTF des turboréacteurs' },
  rmseWiener: { valeur: WIENER.rmse_min, dec: 1, unite: 'min', libelle: 'RMSE du Wiener, roulements' },
  disponibilite: { valeur: CAS1.dispo.A * 100, dec: 2, libelle: 'Disponibilité intrinsèque des turboréacteurs' },
}

// Chiffres clés en anneaux
const LSTM = CAS1.politiques.find((p) => p.politique === 'lstm')
const WIENER_PREDICTIF = CAS2.economie['Prédictive (Wiener)']
export const EN_TETE_ANNEAUX = {
  surtitre: 'Chiffres clés',
  titre: 'Les résultats en un coup d’œil',
  motCle: 'en un coup d’œil',
  intro: 'Quatre résultats tirés des données des deux études : ce que la flotte garantit, ce que la prédiction fait gagner, et la limite qui reste à corriger.',
}
export const ANNEAUX = [
  { valeur: CAS1.dispo.A * 100, dec: 2, couleur: 'degrade', libelle: 'Disponibilité intrinsèque des turboréacteurs', etude: 'Étude de cas 1' },
  { valeur: LSTM.gain_vs_corrective, dec: 0, couleur: 'bon', libelle: 'Baisse du coût avec la règle LSTM, par rapport au correctif', etude: 'Étude de cas 1' },
  { valeur: WIENER_PREDICTIF.gain_vs_corrective_pct, dec: 0, couleur: 'bon', libelle: 'Baisse du coût par heure avec le Wiener prédictif (roulements)', etude: 'Étude de cas 2' },
  { valeur: CAS2.couverture.moyenne * 100, dec: 0, couleur: 'surveillance', libelle: 'Couverture réelle des intervalles de prédiction', etude: 'Les deux études',
    note: 'Objectif : 80 % (étude 1) ou 90 % (étude 2). Les intervalles sont trop étroits.' },
]

// Sommaire : les trois sections du portfolio
export const EN_TETE_SOMMAIRE = {
  surtitre: 'Sommaire',
  titre: 'Trois sections à parcourir',
  motCle: 'Trois sections',
}
export const SOMMAIRE = [
  { numero: '01', href: '#ressources', titre: 'Ressources & Références', phrase: 'Analyse des risques, prévention des risques et fiabilité humaine : recherche, filtres, vidéos et un quiz pour se tester.' },
  { numero: '02', href: '#cas1', titre: 'Étude de cas 1', phrase: 'Turboréacteurs NASA C-MAPSS : indices FMDS et maintenance prédictive. Réalisée par Eya et Selma.' },
  { numero: '03', href: '#cas2', titre: 'Étude de cas 2', phrase: 'Roulements FEMTO-ST / PRONOSTIA : étude comparative de pronostic. Réalisée par Rami, Farah et Selim.' },
]

// Pied de page
export const PIED = {
  module: 'Portfolio numérique du module « Sûreté de fonctionnement et maintenance », GMAM 3, ENSIT, année 2026–2027.',
  sections: [['#ressources', 'Ressources & Références'], ['#cas1', 'Étude de cas 1 · Turboréacteurs'], ['#cas2', 'Étude de cas 2 · Roulements']],
  depots: [[LIENS.depotPortfolio, 'Ce portfolio'], [LIENS.depotCas1, 'Étude de cas 1 · Projet-SDF'], [LIENS.depotCas2, 'Étude de cas 2 · roulements']],
  mention: 'Portfolio numérique · Sûreté de fonctionnement et maintenance · GMAM 3 · ENSIT · 2026–2027',
}
