import { useState } from 'react'
import { Apparait } from '../../composants/ui/Apparait.jsx'
import { OngletsClassiques as Onglets } from '../../composants/ui/OngletsClassiques.jsx'
import { Kpi } from '../../composants/ui/Kpi.jsx'
import { Figure } from '../../composants/ui/Figure.jsx'
import { Etapes } from '../../composants/ui/Etapes.jsx'
import { fr } from '../../theme/format.js'
import { LIENS } from '../../contenu/liens.js'
import D from '../../donnees/cas1.json'
import imgDashboard from '../../assets/img/c1_dashboard.jpg'
import LaboFiabilite from './LaboFiabilite.jsx'
import LaboRUL from './LaboRUL.jsx'
import LaboCouts from './LaboCouts.jsx'
import TablePolitiques from './TablePolitiques.jsx'

// Étapes de la méthodologie, dépliables
const ETAPES = [
  { titre: 'Fiabilité de la flotte', resume: 'Kaplan-Meier avec censure, quatre lois comparées, Weibull 3P retenue.', detail: 'Les 100 moteurs encore en service sont traités comme des durées censurées. Les lois exponentielle, Weibull 2P, log-normale et Weibull 3P sont comparées par le test de Kolmogorov-Smirnov et l’AIC. Les intervalles de confiance viennent de 1 000 rééchantillonnages bootstrap.' },
  { titre: 'Maintenabilité et disponibilité', resume: 'MTTR, disponibilité intrinsèque et âge optimal de remplacement.', detail: 'C-MAPSS ne contient aucun temps de réparation : ils sont simulés (loi log-normale, médiane 16 h) et signalés comme tels. L’âge optimal T* minimise le coût moyen par cycle de Barlow et Proschan.' },
  { titre: 'Indicateur de santé et détection', resume: '12 capteurs retenus, indicateur de santé, classifieur normal / critique.', detail: 'Les capteurs constants sont écartés. L’indicateur de santé vaut 1 en début de vie et 0 à la panne. Un gradient boosting classe chaque cycle comme critique si la RUL est d’au plus 30 cycles (AUC de 0,991 sur le test).' },
  { titre: 'Durée de vie résiduelle', resume: 'Un modèle bayésien interprétable et un réseau LSTM.', detail: 'Le modèle bayésien ajuste une courbe de dégradation propre à chaque moteur et donne une distribution de la RUL. Le LSTM lit une fenêtre de 30 cycles des 12 capteurs.' },
  { titre: 'Aide à la décision', resume: 'Sept politiques comparées avec un même modèle de coût.', detail: 'Au dernier cycle observé, chaque politique décide d’intervenir ou d’attendre la prochaine inspection. Une intervention coûte Cp plus la vie sacrifiée, une panne coûte Cc = 5 Cp.' },
  { titre: 'Restitution', resume: 'Tableau de bord web avec assistant, rapport en trois versions.', detail: 'Le tableau de bord React affiche tous les résultats et un assistant répond aux questions sur le projet. Chaque chiffre du rapport est produit par le code et vérifié par des tests automatiques.' },
]

// Carte de l'étude : contexte, méthodologie, résultats interactifs et conclusions
function Etude() {
  const [o, setO] = useState('contexte')
  return (
    <article className="carte cas">
      <div className="cas-tete">
        <div className="etiq">Réalisée par Eya et Selma</div>
        <h3>Estimation des indices FMDS et maintenance prédictive d'une flotte de turboréacteurs</h3>
        <div className="auteurs">Eya Dhrif et Salma Moueddeb · données NASA C-MAPSS FD001</div>
        <a className="lien-depot" href={LIENS.depotCas1} target="_blank" rel="noopener noreferrer">Voir le dépôt GitHub</a>
        <div className="pills"><span>Fiabilité avec censure</span><span>Weibull 3 paramètres</span><span>Bootstrap</span><span>LSTM</span><span>Modèle bayésien</span><span>Aide à la décision</span></div>
      </div>
      <div className="cas-corps">
        <Onglets label="Étude de cas 1" actif={o} onChange={setO} onglets={[['contexte', 'Contexte et objectif'], ['methode', 'Méthodologie'], ['resultats', 'Résultats interactifs'], ['conclusions', 'Conclusions']]} />

        {o === 'contexte' && (
          <div className="grille g2">
            <div>
              <div className="libelle">Contexte</div>
              <p style={{ marginTop: 0 }}>Une panne de turboréacteur en service immobilise l'avion et peut mettre en jeu la sécurité ; un remplacement trop tôt gaspille une vie utile coûteuse. Le jeu public C-MAPSS de la NASA simule 200 moteurs dont un compresseur se dégrade jusqu'à la panne, avec 21 capteurs mesurés à chaque vol.</p>
              <div className="libelle">Objectif</div>
              <p style={{ marginTop: 0 }}>Estimer les indices FMDS de la flotte, détecter les moteurs proches de la panne, prédire leur durée de vie résiduelle (RUL) et en déduire la politique de maintenance la moins coûteuse.</p>
              <div className="libelle">Le dépôt GitHub</div>
              <p style={{ marginTop: 0 }}><a href={LIENS.depotCas1} target="_blank" rel="noopener noreferrer">github.com/eyadhrif/Projet-SDF</a> regroupe tout le projet : la chaîne Python, l'API, le tableau de bord React avec son assistant, les tests automatiques et les trois versions du rapport.</p>
            </div>
            <div>
              <div className="libelle">Problématique</div>
              <div className="encadre">À partir des seules données de capteurs, comment quantifier la fiabilité d'une flotte, en déduire une politique préventive, puis passer à une maintenance prédictive moteur par moteur ?</div>
              <div className="grille g2" style={{ marginTop: 16 }}>
                <Kpi libelle="Moteurs" valeur={200} dec={0} note="100 jusqu'à la panne, 100 en service" />
                <Kpi libelle="Cycles de vol mesurés" valeur={33727} dec={0} note="21 capteurs à chaque cycle" />
              </div>
            </div>
          </div>
        )}

        {o === 'methode' && <Etapes etapes={ETAPES} />}

        {o === 'resultats' && (
          <>
            <div className="grille g4">
              <Kpi libelle="MTTF (Weibull 3P)" valeur={D.mttf} unite="cycles" note={`IC 95 % : ${fr(D.ic.mttf[0])} à ${fr(D.ic.mttf[1])}`} />
              <Kpi libelle="Disponibilité intrinsèque" valeur={D.dispo.A * 100} dec={2} unite="%" note="MTTR 17,3 h (simulé)" />
              <Kpi libelle="Meilleure RUL (LSTM)" valeur={D.metrics.lstm.rmse} dec={2} unite="cycles" note={`RMSE, contre ${fr(D.metrics.deg.rmse, 2)} en bayésien`} />
              <Kpi libelle="Baisse du coût (règle LSTM)" valeur={64.9} dec={0} unite="%" note="par rapport au correctif" />
            </div>
            <LaboFiabilite />
            <LaboRUL />
            <LaboCouts />
            <TablePolitiques />
            <div className="labo"><Figure src={imgDashboard} alt="Tableau de bord avec l'assistant" legende="Le tableau de bord du projet et son assistant, qui donne une définition illustrée d'un exemple chiffré ou l'état d'un moteur précis." /></div>
          </>
        )}

        {o === 'conclusions' && (
          <>
            <ul className="puces p-court">
              <li><strong>Une flotte qui s'use, avec une période sans panne.</strong> La loi de Weibull à trois paramètres (β = 1,83, γ = 125,2 cycles) est validée sur les vraies durées de vie des moteurs de test, qui n'ont servi à aucun ajustement.</li>
              <li><strong>Une censure trompeuse.</strong> Les moteurs observés longtemps sont aussi ceux qui vivent longtemps (corrélation 0,65) : ajuster la loi avec censure surestime les durées de vie, d'où le choix des seules pannes complètes.</li>
              <li><strong>Le prédictif bat le préventif.</strong> Décider moteur par moteur avec le LSTM réduit le coût de 65 %, contre 32 % pour un remplacement à âge fixe qui sacrifie des moteurs encore sains.</li>
              <li><strong>Limites.</strong> Temps de réparation et coûts simulés ; intervalles du modèle bayésien trop étroits (54 % de couverture pour 80 % visés).</li>
            </ul>
            <div className="encadre vert" style={{ marginTop: 18 }}>Perspectives : modèle de dégradation exponentiel ou de Wiener, intervalles calibrés, planification sur toute la vie des moteurs et extension aux sous-ensembles FD002 à FD004.</div>
            <div className="boutons">
              <a className="btn plein" href={LIENS.depotCas1} target="_blank" rel="noopener noreferrer">Code sur GitHub</a>
              <a className="btn" href={LIENS.videoCas1} target="_blank" rel="noopener noreferrer">Vidéo de démonstration</a>
              <a className="btn" href={LIENS.rapportCas1} target="_blank" rel="noopener noreferrer">Rapport (version 3)</a>
            </div>
          </>
        )}
      </div>
    </article>
  )
}

// Section 2 : étude de cas 1, réalisée par Eya et Selma
export default function Cas1() {
  return (
    <section className="bloc" id="cas1">
      <Apparait className="tete"><div className="num">Section 2</div><h2>Étude de cas 1</h2></Apparait>
      <Apparait><Etude /></Apparait>
    </section>
  )
}
