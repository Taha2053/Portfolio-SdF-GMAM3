import { useMemo, useState } from 'react'
import { ResponsiveContainer, ComposedChart, LineChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine,
  BarChart, Bar, Cell, ScatterChart, Scatter, ZAxis, LabelList } from 'recharts'
import D from './data/cas1.json'
import imgDashboard from './img/c1_dashboard.jpg'
import { Onglets, Kpi, Figure, Etapes, Bulle, fr, police, COULEURS as C } from './commun.jsx'

const { beta, gamma, eta } = D.w3
const R3 = (t) => (t <= gamma ? 1 : Math.exp(-Math.pow((t - gamma) / eta, beta)))
const RAPPORTS = D.rapports.map((r) => r.rapport)
const NOMS = { corrective: 'Corrective', age_fixe: 'Âge fixe (T*)', classifieur_05: 'Classifieur, 0,5', classifieur_couts: 'Classifieur, seuil de Bayes',
  lstm: 'LSTM', degradation_mediane: 'Bayésien, médiane', degradation_p10: 'Bayésien, quantile P10', parfaite: 'Décision parfaite' }
const COUL_POL = { corrective: C.gris, age_fixe: C.ambre, classifieur_05: C.cyan, classifieur_couts: C.cyan, lstm: C.vert, degradation_mediane: C.violet, degradation_p10: C.violet, parfaite: C.encre }
const ETAT_COUL = { Critique: C.rouge, Surveillance: C.ambre, Normal: C.vert }

function LaboFiabilite() {
  const [t, setT] = useState(180)
  const kmT = useMemo(() => { let r = 1; for (const p of D.km) { if (p.t <= t) r = p.R } return r }, [t])
  const survie50 = R3(t) > 1e-6 ? R3(t + 50) / R3(t) : 0
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Fiabilité de la flotte</h4><p>Faites glisser l'âge du moteur pour lire sa probabilité d'être encore en marche, selon la loi retenue et selon les données (Kaplan-Meier).</p></div>
      </div>
      <div className="curseur">
        <label htmlFor="age1">Âge : <b>{t} cycles</b></label>
        <input id="age1" type="range" min="0" max="350" step="1" value={t} onChange={(e) => setT(+e.target.value)} />
      </div>
      <div className="graph">
        <ResponsiveContainer>
          <ComposedChart margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" />
            <XAxis type="number" dataKey="t" domain={[0, 380]} ticks={[0, 50, 100, 150, 200, 250, 300, 350]} tick={police} label={{ value: 'âge (cycles)', position: 'insideBottomRight', offset: -2, style: police }} />
            <YAxis domain={[0, 1]} ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} tick={police} tickFormatter={(v) => fr(v, 1)} width={40} />
            <Tooltip content={<Bulle titre={(l) => `Âge ${fr(l, 0)} cycles`} dec={3} />} />
            <Legend wrapperStyle={police} />
            <Area data={D.km} dataKey={(p) => [p.lo, p.hi]} name="IC 95 % de Kaplan-Meier" type="stepAfter" stroke="none" fill={C.accent} fillOpacity={0.12} isAnimationActive={false} legendType="square" />
            <Line data={D.km} dataKey="R" name="Kaplan-Meier (données)" type="stepAfter" stroke={C.accent} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line data={D.courbes} dataKey="w3" name="Weibull 3P (retenue)" stroke={C.rouge} strokeWidth={2.5} dot={false} />
            <Line data={D.courbes} dataKey="w2" name="Weibull 2P (rejetée)" stroke={C.gris} strokeDasharray="5 4" dot={false} />
            <ReferenceLine x={t} stroke={C.encre} strokeDasharray="3 3" />
            <ReferenceLine x={gamma} stroke={C.ambre} strokeDasharray="2 4" label={{ value: `γ = ${fr(gamma, 1)}`, position: 'insideTopRight', style: { ...police, fill: C.ambre } }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="lecture-val">
        <div><div className="l">R({t}) selon la loi de Weibull 3P</div><div className="v">{fr(R3(t) * 100, 1)} %</div></div>
        <div><div className="l">R({t}) selon les données</div><div className="v">{fr(kmT * 100, 1)} %</div></div>
        <div><div className="l">Chance de tenir 50 cycles de plus</div><div className="v">{fr(survie50 * 100, 1)} %</div></div>
      </div>
      <p className="note">Exemple : à {t} cycles, sur 100 moteurs neufs, environ {Math.round(R3(t) * 100)} fonctionnent encore. Avant γ = {fr(gamma, 0)} cycles, aucun ne tombe en panne.</p>
    </div>
  )
}

function LaboCouts() {
  const [k, setK] = useState(3)
  const row = D.rapports[k]
  const barres = Object.keys(NOMS).map((p) => ({ p, nom: NOMS[p], cout: row[p] })).sort((a, b) => a.cout - b.cout)
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Quel est le coût de chaque politique ?</h4><p>Changez le rapport entre le coût d'une panne (Cc) et celui d'une intervention prévue (Cp) : le classement des politiques et l'âge optimal de remplacement se recalculent.</p></div>
      </div>
      <div className="commandes" style={{ marginBottom: 10 }}>
        <span style={{ color: 'var(--doux)', fontSize: 16 }}>Cc / Cp =</span>
        {RAPPORTS.map((r, i) => <button key={r} className={`puce petit ${i === k ? 'actif' : ''}`} onClick={() => setK(i)}>{fr(r, r % 1 ? 1 : 0)}</button>)}
      </div>
      <div className="graph haut">
        <ResponsiveContainer>
          <BarChart data={barres} layout="vertical" margin={{ top: 4, right: 56, left: 8, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" horizontal={false} />
            <XAxis type="number" tick={police} label={{ value: 'coût total sur les 100 moteurs de test (unités de Cp)', position: 'insideBottom', offset: -2, style: police }} height={44} />
            <YAxis type="category" dataKey="nom" tick={police} width={170} />
            <Tooltip content={<Bulle dec={1} unite=" Cp" />} cursor={{ fill: '#f2f4f7' }} />
            <Bar dataKey="cout" name="Coût" radius={[0, 6, 6, 0]} animationDuration={500}>
              {barres.map((b) => <Cell key={b.p} fill={COUL_POL[b.p]} />)}
              <LabelList dataKey="cout" position="right" formatter={(v) => fr(v, 1)} style={police} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="lecture-val">
        <div><div className="l">Âge optimal de remplacement T*</div><div className="v">{fr(row.T_opt, 1)} cycles</div></div>
        <div><div className="l">Politique la moins chère (réaliste)</div><div className="v" style={{ fontSize: 19 }}>{barres.filter((b) => b.p !== 'parfaite')[0].nom}</div></div>
        <div><div className="l">Baisse du coût LSTM / correctif</div><div className="v">{fr((1 - row.lstm / row.corrective) * 100, 0)} %</div></div>
      </div>
      <p className="note">Plus une panne coûte cher, plus il faut remplacer tôt : T* passe de {fr(D.rapports[0].T_opt, 1)} cycles (Cc/Cp = 1,5) à {fr(D.rapports[D.rapports.length - 1].T_opt, 1)} cycles (Cc/Cp = 20).</p>
    </div>
  )
}

function LaboRUL() {
  const [m, setM] = useState('31')
  const [modele, setModele] = useState('lstm')
  const ligne = D.table.find((r) => String(r.unit) === m)
  const serie = useMemo(() => D.moteurs[m].s.map(([c, vrai, lstm, deg]) => ({ c, vrai, lstm, deg })), [m])
  const nuage = D.table.map((r) => ({ vrai: r.true, pred: r[modele], unit: r.unit, etat: r.state }))
  const critiques = D.table.filter((r) => r.state === 'Critique').map((r) => r.unit)
  const aleatoire = () => setM(String(1 + Math.floor(Math.random() * 100)))
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Suivre un moteur</h4><p>Choisissez un moteur de test, ou cliquez sur un point du nuage, pour voir sa durée de vie résiduelle (RUL) prédite à chaque cycle par les deux modèles.</p></div>
        <div className="commandes">
          <select className="selecteur" value={m} onChange={(e) => setM(e.target.value)} aria-label="Moteur">
            {D.table.map((r) => <option key={r.unit} value={r.unit}>Moteur {r.unit} · {r.state}</option>)}
          </select>
          <button className="puce petit" onClick={aleatoire}>Au hasard</button>
          <button className="puce petit" onClick={() => setM(String(critiques[Math.floor(Math.random() * critiques.length)]))}>Un moteur critique</button>
        </div>
      </div>
      <div className="grille g2">
        <div>
          <div className="graph">
            <ResponsiveContainer>
              <LineChart data={serie} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid stroke="#eef0f3" />
                <XAxis dataKey="c" type="number" domain={['dataMin', 'dataMax']} tick={police} label={{ value: 'cycle', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis tick={police} width={40} />
                <Tooltip content={<Bulle titre={(l) => `Cycle ${l}`} dec={0} unite=" cycles" />} />
                <Legend wrapperStyle={police} />
                <Line dataKey="vrai" name="RUL réelle" stroke={C.encre} strokeWidth={2} dot={false} />
                <Line dataKey="lstm" name="LSTM" stroke={C.vert} strokeWidth={2} dot={false} connectNulls />
                <Line dataKey="deg" name="Bayésien" stroke={C.violet} strokeWidth={2} dot={false} connectNulls />
                <ReferenceLine y={30} stroke={C.rouge} strokeDasharray="4 4" label={{ value: 'seuil critique (30)', position: 'insideTopRight', style: { ...police, fill: C.rouge } }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="lecture-val">
            <div><div className="l">État au dernier cycle</div><div className="v" style={{ color: ETAT_COUL[ligne.state] }}>{ligne.state}</div></div>
            <div><div className="l">RUL réelle</div><div className="v">{ligne.true} cycles</div></div>
            <div><div className="l">LSTM / bayésien</div><div className="v">{fr(ligne.lstm, 0)} / {fr(ligne.deg, 0)}</div></div>
          </div>
        </div>
        <div>
          <div className="commandes" style={{ marginBottom: 6 }}>
            <button className={`puce petit ${modele === 'lstm' ? 'actif' : ''}`} onClick={() => setModele('lstm')}>LSTM (RMSE {fr(D.metrics.lstm.rmse, 2)})</button>
            <button className={`puce petit ${modele === 'deg' ? 'actif' : ''}`} onClick={() => setModele('deg')}>Bayésien (RMSE {fr(D.metrics.deg.rmse, 2)})</button>
          </div>
          <div className="graph">
            <ResponsiveContainer>
              <ScatterChart margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid stroke="#eef0f3" />
                <XAxis type="number" dataKey="vrai" name="RUL réelle" domain={[0, 200]} tick={police} label={{ value: 'RUL réelle', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis type="number" dataKey="pred" name="RUL prédite" domain={[0, 200]} tick={police} width={40} />
                <ZAxis range={[46, 46]} />
                <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 200, y: 200 }]} stroke={C.gris} strokeDasharray="4 4" />
                <Tooltip cursor={false} content={({ active, payload }) => active && payload?.length ? (
                  <div className="infobulle"><b>Moteur {payload[0].payload.unit}</b><div>RUL réelle : {payload[0].payload.vrai}</div><div>RUL prédite : {fr(payload[0].payload.pred, 0)}</div></div>) : null} />
                <Scatter data={nuage} onClick={(p) => setM(String(p.unit))} cursor="pointer">
                  {nuage.map((p) => <Cell key={p.unit} fill={String(p.unit) === m ? C.rouge : modele === 'lstm' ? C.vert : C.violet} fillOpacity={String(p.unit) === m ? 1 : 0.55} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="note">Au-dessus de la diagonale : le modèle prédit trop tard, ce qui est le plus dangereux. Le point rouge est le moteur choisi.</p>
        </div>
      </div>
    </div>
  )
}

function TablePolitiques() {
  const [tri, setTri] = useState({ k: 'cout', asc: true })
  const lignes = [...D.politiques].sort((a, b) => (tri.asc ? 1 : -1) * (a[tri.k] - b[tri.k]))
  const th = (k, nom) => <th className="n tri" onClick={() => setTri({ k, asc: tri.k === k ? !tri.asc : true })}>{nom}{tri.k === k ? (tri.asc ? ' ↑' : ' ↓') : ''}</th>
  return (
    <div className="labo">
      <div className="labo-tete"><div><h4>Les sept politiques en détail</h4><p>Cliquez sur un en-tête pour trier. Décision prise au dernier cycle observé, inspection suivante dans 30 cycles, Cc = 5 Cp.</p></div></div>
      <div className="table-defile">
        <table>
          <thead><tr><th>Politique</th>{th('defaillances', 'Pannes')}{th('inutiles', 'Interventions inutiles')}{th('vie_sacrifiee', 'Vie sacrifiée')}{th('cout', 'Coût (Cp)')}<th className="n">IC 95 %</th>{th('gain_vs_corrective', 'Baisse du coût')}</tr></thead>
          <tbody>
            {lignes.map((p) => (
              <tr key={p.politique} className={p.politique === 'lstm' ? 'fort' : ''}>
                <td>{p.nom}</td><td className="n">{p.defaillances}</td><td className="n">{p.inutiles}</td><td className="n">{fr(p.vie_sacrifiee, 0)}</td>
                <td className="n">{fr(p.cout, 1)}</td><td className="n">{fr(p.cout_ic[0], 1)} à {fr(p.cout_ic[1], 1)}</td><td className="n">{fr(p.gain_vs_corrective, 0)} %</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const ETAPES = [
  { titre: 'Fiabilité de la flotte', resume: 'Kaplan-Meier avec censure, quatre lois comparées, Weibull 3P retenue.', detail: 'Les 100 moteurs encore en service sont traités comme des durées censurées. Les lois exponentielle, Weibull 2P, log-normale et Weibull 3P sont comparées par le test de Kolmogorov-Smirnov et l’AIC. Les intervalles de confiance viennent de 1 000 rééchantillonnages bootstrap.' },
  { titre: 'Maintenabilité et disponibilité', resume: 'MTTR, disponibilité intrinsèque et âge optimal de remplacement.', detail: 'C-MAPSS ne contient aucun temps de réparation : ils sont simulés (loi log-normale, médiane 16 h) et signalés comme tels. L’âge optimal T* minimise le coût moyen par cycle de Barlow et Proschan.' },
  { titre: 'Indicateur de santé et détection', resume: '12 capteurs retenus, indicateur de santé, classifieur normal / critique.', detail: 'Les capteurs constants sont écartés. L’indicateur de santé vaut 1 en début de vie et 0 à la panne. Un gradient boosting classe chaque cycle comme critique si la RUL est d’au plus 30 cycles (AUC de 0,991 sur le test).' },
  { titre: 'Durée de vie résiduelle', resume: 'Un modèle bayésien interprétable et un réseau LSTM.', detail: 'Le modèle bayésien ajuste une courbe de dégradation propre à chaque moteur et donne une distribution de la RUL. Le LSTM lit une fenêtre de 30 cycles des 12 capteurs.' },
  { titre: 'Aide à la décision', resume: 'Sept politiques comparées avec un même modèle de coût.', detail: 'Au dernier cycle observé, chaque politique décide d’intervenir ou d’attendre la prochaine inspection. Une intervention coûte Cp plus la vie sacrifiée, une panne coûte Cc = 5 Cp.' },
  { titre: 'Restitution', resume: 'Tableau de bord web avec assistant, rapport en trois versions.', detail: 'Le tableau de bord React affiche tous les résultats et un assistant répond aux questions sur le projet. Chaque chiffre du rapport est produit par le code et vérifié par des tests automatiques.' },
]

export default function Cas1() {
  const [o, setO] = useState('contexte')
  return (
    <article className="carte cas">
      <div className="cas-tete">
        <div className="etiq">Réalisée par Eya et Selma</div>
        <h3>Estimation des indices FMDS et maintenance prédictive d'une flotte de turboréacteurs</h3>
        <div className="auteurs">Eya Dhrif et Salma Moueddeb · données NASA C-MAPSS FD001</div>
        <a className="lien-depot" href="https://github.com/eyadhrif/Projet-SDF" target="_blank" rel="noopener noreferrer">Voir le dépôt GitHub</a>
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
              <p style={{ marginTop: 0 }}><a href="https://github.com/eyadhrif/Projet-SDF" target="_blank" rel="noopener noreferrer">github.com/eyadhrif/Projet-SDF</a> regroupe tout le projet : la chaîne Python, l'API, le tableau de bord React avec son assistant, les tests automatiques et les trois versions du rapport.</p>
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
              <a className="btn plein" href="https://github.com/eyadhrif/Projet-SDF" target="_blank" rel="noopener noreferrer">Code sur GitHub</a>
              <a className="btn" href="https://drive.google.com/file/d/1X8rRw4OmpUqVoP-P19fEIVJWgGQjN9gK/view?usp=sharing" target="_blank" rel="noopener noreferrer">Vidéo de démonstration</a>
              <a className="btn" href="https://github.com/eyadhrif/Projet-SDF/blob/main/report/Rapport_FMDS_V3.pdf" target="_blank" rel="noopener noreferrer">Rapport (version 3)</a>
            </div>
          </>
        )}
      </div>
    </article>
  )
}
