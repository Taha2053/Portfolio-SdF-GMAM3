import { useState } from 'react'
import { Apparait } from '../../composants/ui/Apparait.jsx'
import { OngletsClassiques as Onglets } from '../../composants/ui/OngletsClassiques.jsx'
import { Kpi } from '../../composants/ui/Kpi.jsx'
import { Figure } from '../../composants/ui/Figure.jsx'
import { Etapes } from '../../composants/ui/Etapes.jsx'
import { fr } from '../../theme/format.js'
import { LIENS } from '../../contenu/liens.js'
import D from '../../donnees/cas2.json'
import imgFpt from '../../assets/img/c2_fpt.jpg'
import LaboFiabilite from './LaboFiabilite.jsx'
import LaboMethodes from './LaboMethodes.jsx'
import LaboRoulement from './LaboRoulement.jsx'
import LaboEconomie from './LaboEconomie.jsx'
import LaboParc from './LaboParc.jsx'

// Étapes du travail effectué, par sprint, dépliables
const ETAPES = [
  { titre: 'Sprint 1 · Données et fiabilité', resume: 'Contrôle qualité des 24 889 fichiers, filtrage, Kaplan-Meier et Weibull avec censure.', detail: 'Filtre passe-bande de Butterworth entre 10 Hz et 10 kHz appliqué dans les deux sens. Les 6 roulements d’apprentissage sont des pannes, les 11 de test sont censurés à leur instant de troncature. B10, B50 et L10 des catalogues sont comparés.' },
  { titre: 'Sprint 2 · Santé du roulement', resume: '36 indicateurs de vibration, premier défaut par la règle des 3 σ, indicateur de santé.', detail: 'Chaque indicateur est divisé par son niveau à l’état sain, ce qui rend les trois conditions comparables. L’alarme est confirmée après 3 mesures au-dessus du seuil et annulée si le signal redescend 5 min. Le meilleur indicateur de santé est l’énergie de la bande 6,4 à 8 kHz.' },
  { titre: 'Sprint 3 · Sept modèles de RUL', resume: 'Fiabilité seule, Wiener bayésien, SVR, GPR, forêt aléatoire, LSTM, CNN 1D.', detail: 'Les hyperparamètres sont choisis par validation croisée en laissant un roulement d’apprentissage de côté à la fois. Les roulements de test ne servent jamais au réglage.' },
  { titre: 'Sprint 4 · Évaluation et décision', resume: 'Métriques, bootstrap, tests statistiques, données simulées, explicabilité, économie.', detail: 'Tests de Friedman et de Wilcoxon pour juger si les écarts sont réels, données simulées pour vérifier les méthodes là où l’on connaît la réponse, importance par permutation pour expliquer les modèles.' },
  { titre: 'Complément · Parc simulé', resume: '30 machines pendant 5 ans, quatre types de maintenance, indices FMDS.', detail: 'PRONOSTIA ne contient ni temps de réparation ni historique : un parc est simulé avec les lois estimées, et chaque intervention est écrite dans un journal de type GMAO pour calculer MTBF, MTTR et disponibilité.' },
]

// Carte de l'étude : projet référencé, sources reprises, travail, résultats interactifs et conclusions
function Etude() {
  const [o, setO] = useState('projet')
  const depot = LIENS.depotCas2
  return (
    <article className="carte cas">
      <div className="cas-tete">
        <div className="etiq">Réalisée par Rami, Farah et Selim</div>
        <h3>Étude comparative de pronostic de défaillance de roulements</h3>
        <div className="auteurs">Rami Kammoun, Farah Belghith et Selim Najjar · données FEMTO-ST / PRONOSTIA (IEEE PHM 2012)</div>
        <a className="lien-depot" href={depot} target="_blank" rel="noopener noreferrer">Voir le dépôt GitHub</a>
        <div className="pills"><span>Vibrations</span><span>Ondelettes</span><span>Processus de Wiener</span><span>SVR, GPR, forêt aléatoire</span><span>LSTM, CNN 1D</span><span>Parc simulé</span></div>
      </div>
      <div className="cas-corps">
        <Onglets label="Étude de cas 2" actif={o} onChange={setO} onglets={[['projet', 'Projet référencé'], ['repris', 'Ce qui a été repris'], ['travail', 'Travail effectué'], ['resultats', 'Résultats interactifs'], ['conclusions', 'Conclusions']]} />

        {o === 'projet' && (
          <div className="grille g2">
            <div>
              <div className="libelle">Le dépôt GitHub</div>
              <p style={{ marginTop: 0 }}><a href={depot} target="_blank" rel="noopener noreferrer" style={{ overflowWrap: 'anywhere' }}>Comparative_Study_of_Bearing_Failure_Prognostic_Methods</a> regroupe tout le projet : une chaîne Python en quatre sprints, 25 figures, 37 tests automatiques, un tableau de bord Streamlit de 8 pages avec sa version hors ligne, et le rapport.</p>
              <div className="libelle">Contexte</div>
              <p style={{ marginTop: 0 }}>Les roulements sont partout : moteurs, pompes, réducteurs. Quand l'un casse, la machine s'arrête sans prévenir. Le banc PRONOSTIA de l'institut FEMTO-ST a usé 17 roulements réels jusqu'à la casse sous trois conditions de charge et de vitesse.</p>
            </div>
            <div>
              <div className="libelle">Problématique</div>
              <div className="encadre">À partir des vibrations d'un roulement, peut-on prédire sa durée de vie résiduelle, avec quelle précision, et quelle famille de méthodes marche le mieux ? Et combien gagne-t-on en coût de maintenance ?</div>
              <div className="grille g2" style={{ marginTop: 16 }}>
                <Kpi libelle="Roulements" valeur={17} dec={0} note="6 complets, 11 censurés" />
                <Kpi libelle="Fichiers de vibration" valeur={24889} dec={0} note="2 accéléromètres à 25,6 kHz" />
              </div>
            </div>
          </div>
        )}

        {o === 'repris' && (
          <>
            <p className="p-court" style={{ marginTop: 0 }}>Le projet s'appuie sur des sources publiques, qu'il cite, et construit sa propre chaîne de traitement par-dessus :</p>
            <div className="grille g2">
              {[
                ['Données', 'Jeu PRONOSTIA du challenge IEEE PHM 2012', "Fichiers d'accélération téléchargés depuis un miroir GitHub du jeu officiel, avec le découpage officiel apprentissage / test et ses instants de troncature."],
                ['Protocole', 'Score asymétrique du challenge FEMTO-ST', 'Prévoir trop tard est pénalisé plus fort que prévoir trop tôt ; repris tel quel pour pouvoir comparer aux résultats publiés.'],
                ['Méthode', 'Critères de Coble et Hines', 'Monotonie, tendance et pronosticabilité pour choisir les indicateurs de vibration les plus utiles.'],
                ['Référence de comparaison', 'Dhungana et al. (IEEE Access, 2025)', "Étude comparative récente sur PRONOSTIA, qui a inspiré l'idée d'un benchmark entre familles de méthodes."],
                ['Modèle', 'Processus de Wiener bayésien', "Modèle classique de dégradation stochastique (Si et al., Zhang et al.), adapté à l'indicateur de santé du roulement."],
                ['Norme', 'Chaîne de surveillance ISO 13374', "Les six blocs de la norme, de l'acquisition du signal à l'aide à la décision, structurent toute la chaîne du projet."],
              ].map(([t, s, d]) => <div className="res" key={s}><span className="type">{t}</span><strong>{s}</strong><span className="d">{d}</span></div>)}
            </div>
          </>
        )}

        {o === 'travail' && <Etapes etapes={ETAPES} />}

        {o === 'resultats' && (
          <>
            <div className="grille g4">
              <Kpi libelle="Forme de Weibull β" valeur={D.weibull.beta} dec={2} note={`usure ; B10 = ${fr(D.weibull.b10_min, 0)} min`} />
              <Kpi libelle="Alerte avant la panne" valeur={7.8} unite="min" note="médiane, règle des 3 σ" />
              <Kpi libelle="Meilleure RMSE (Wiener)" valeur={16.4} unite="min" note="contre 44,4 sans capteur" />
              <Kpi libelle="Baisse du coût (Wiener prédictif)" valeur={47} dec={0} unite="%" note="du coût par heure, par rapport au correctif" />
            </div>
            <LaboFiabilite />
            <div className="labo"><Figure src={imgFpt} alt="Détection du premier défaut par la règle des 3 sigma" legende="Détection du premier défaut : les fausses alarmes passagères (en gris) sont annulées, seule l'alarme qui dure est retenue." /></div>
            <LaboMethodes />
            <LaboRoulement />
            <LaboEconomie />
            <LaboParc />
          </>
        )}

        {o === 'conclusions' && (
          <>
            <ul className="puces p-court">
              <li><strong>Les capteurs changent tout après le premier défaut.</strong> Toutes les méthodes fondées sur les vibrations battent la fiabilité seule (RMSE de 16 à 23 min contre 44 min).</li>
              <li><strong>Le Wiener offre le meilleur compromis.</strong> Le plus précis, le plus simple à expliquer, et il donne un intervalle ; le LSTM est le plus prudent. Avec 11 roulements de test, les écarts entre ces méthodes ne sont pas significatifs.</li>
              <li><strong>Surveiller divise le coût par deux.</strong> Sur le parc simulé, la maintenance conditionnelle coûte 2,04 unités par machine et par an contre 4,23 en corrective, avec une disponibilité de 99,94 %.</li>
              <li><strong>Limites.</strong> Seulement 6 roulements d'apprentissage, des défauts souvent brutaux, et un seuil de défaillance appris sur trop peu de roulements, qui rend les intervalles trop étroits.</li>
            </ul>
            <div className="encadre vert" style={{ marginTop: 18 }}>Perspectives : seuil appris par condition opératoire, intervalles calibrés, autres réseaux (GRU, TCN), température comme covariable et vrai historique de maintenance.</div>
            <div className="boutons">
              <a className="btn plein" href={depot} target="_blank" rel="noopener noreferrer">Code sur GitHub</a>
              <a className="btn" href={LIENS.rapportCas2} target="_blank" rel="noopener noreferrer">Rapport</a>
              <a className="btn" href={LIENS.tableauHorsLigneCas2} target="_blank" rel="noopener noreferrer">Tableau de bord hors ligne</a>
            </div>
          </>
        )}
      </div>
    </article>
  )
}

// Section 3 : étude de cas 2, réalisée par Rami, Farah et Selim
export default function Cas2() {
  return (
    <section className="bloc" id="cas2">
      <Apparait className="tete"><div className="num">Section 3</div><h2>Étude de cas 2</h2></Apparait>
      <Apparait><Etude /></Apparait>
    </section>
  )
}
