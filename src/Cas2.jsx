import { useMemo, useState } from 'react'
import { ResponsiveContainer, ComposedChart, LineChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine,
  BarChart, Bar, Cell, ErrorBar, LabelList } from 'recharts'
import D from './data/cas2.json'
import imgFpt from './img/c2_fpt.jpg'
import { Onglets, Kpi, Figure, Etapes, Bulle, fr, police, COULEURS as C } from './commun.jsx'

const { beta, eta_min: eta } = D.weibull
const R2 = (t) => Math.exp(-Math.pow(Math.max(t, 0) / eta, beta))
// B10 conditionnel : durée x telle que R(a + x) / R(a) = 0,9
const b10Cond = (a) => eta * Math.pow(Math.pow(a / eta, beta) - Math.log(0.9), 1 / beta) - a
const MODELES = ['Fiabilité (B10)', 'Wiener', 'SVR', 'GPR', 'Random Forest', 'LSTM', 'CNN 1D']
const COUL = { 'Fiabilité (B10)': C.gris, Wiener: C.accent, SVR: C.ambre, GPR: C.cyan, 'Random Forest': C.vert, LSTM: C.rose, 'CNN 1D': C.violet }
const METRIQUES = [
  ['rmse_min', 'RMSE (min)', 'rmse_ic95', 'plus bas = mieux', 1],
  ['mae_min', 'MAE (min)', null, 'plus bas = mieux', 1],
  ['score_phase', 'Score PHM', 'score_phase_ic95', 'plus haut = mieux', 3],
  ['score_challenge', 'Score du challenge', 'score_challenge_ic95', 'plus haut = mieux', 3],
]
const PARC = [
  ['cout_u_par_machine_an', 'Coût (u par machine et par an)', 2],
  ['pannes', 'Pannes en 5 ans', 0],
  ['arret_h_par_machine_an', 'Arrêt (h par machine et par an)', 1],
  ['disponibilite', 'Disponibilité (%)', 2],
  ['vie_perdue_moyenne_j', 'Vie perdue (jours par remplacement)', 1],
]
const COUL_PARC = { Corrective: C.gris, 'Préventive systématique': C.ambre, 'Préventive conditionnelle': C.vert, 'Préventive prévisionnelle': C.accent }

function LaboFiabilite() {
  const [a, setA] = useState(200)
  const km = useMemo(() => D.km.t.map((t, i) => ({ t, R: D.km.survie[i], ic: [D.km.bas[i], D.km.haut[i]] })), [])
  const courbe = useMemo(() => Array.from({ length: 71 }, (_, i) => ({ t: i * 10, w: R2(i * 10) })), [])
  return (
    <div className="labo">
      <div className="labo-tete"><div><h4>Fiabilité d'un roulement</h4><p>Faites glisser l'âge d'un roulement encore sain : la loi de Weibull donne sa probabilité de tenir et la durée qu'il tiendra encore avec 90 % de chances (B10 conditionnel), la prédiction utilisée tant qu'aucun défaut n'est détecté.</p></div></div>
      <div className="curseur">
        <label htmlFor="age2">Âge : <b>{a} min</b></label>
        <input id="age2" type="range" min="0" max="600" step="5" value={a} onChange={(e) => setA(+e.target.value)} />
      </div>
      <div className="graph">
        <ResponsiveContainer>
          <ComposedChart margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" />
            <XAxis type="number" dataKey="t" domain={[0, 700]} tick={police} label={{ value: 'âge (min)', position: 'insideBottomRight', offset: -2, style: police }} />
            <YAxis domain={[0, 1]} ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} tick={police} tickFormatter={(v) => fr(v, 1)} width={40} />
            <Tooltip content={<Bulle titre={(l) => `Âge ${fr(l, 0)} min`} dec={3} />} />
            <Legend wrapperStyle={police} />
            <Area data={km} dataKey="ic" name="IC 95 % de Kaplan-Meier" type="stepAfter" stroke="none" fill={C.accent} fillOpacity={0.12} isAnimationActive={false} legendType="square" />
            <Line data={km} dataKey="R" name="Kaplan-Meier (17 roulements)" type="stepAfter" stroke={C.accent} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line data={courbe} dataKey="w" name={`Weibull (β = ${fr(beta, 2)}, η = ${fr(eta, 0)} min)`} stroke={C.rouge} strokeWidth={2.5} dot={false} />
            <ReferenceLine x={a} stroke={C.encre} strokeDasharray="3 3" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="lecture-val">
        <div><div className="l">Probabilité d'être encore en marche</div><div className="v">{fr(R2(a) * 100, 1)} %</div></div>
        <div><div className="l">B10 conditionnel</div><div className="v">{fr(b10Cond(a), 0)} min</div></div>
        <div><div className="l">MTTF de la population</div><div className="v">{fr(D.weibull.mttf_min, 0)} min</div></div>
      </div>
      <p className="note">Exemple : un roulement sain de {a} minutes tiendra encore au moins {fr(b10Cond(a), 0)} minutes dans 90 % des cas. Plus il vieillit, plus cette marge diminue : c'est l'usure (β &gt; 1).</p>
    </div>
  )
}

function LaboMethodes() {
  const [k, setK] = useState(0)
  const [cle, nom, ic, sens, dec] = METRIQUES[k]
  const donnees = D.metriques.map((m) => ({ modele: m.modele, v: m[cle], err: ic ? [m[cle] - m[ic][0], m[ic][1] - m[cle]] : undefined }))
  const meilleur = [...donnees].sort((x, y) => (sens.startsWith('plus bas') ? x.v - y.v : y.v - x.v))[0]
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Comparer les sept méthodes</h4><p>Choisissez le critère : la précision (RMSE, MAE) ou les scores du challenge, qui pénalisent davantage les prédictions trop tardives. Les barres d'erreur sont des intervalles de confiance à 95 % par bootstrap.</p></div>
        <div className="commandes">{METRIQUES.map((m, i) => <button key={m[0]} className={`puce petit ${i === k ? 'actif' : ''}`} onClick={() => setK(i)}>{m[1]}</button>)}</div>
      </div>
      <div className="graph">
        <ResponsiveContainer>
          <BarChart data={donnees} margin={{ top: 22, right: 12, left: 0, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" vertical={false} />
            <XAxis dataKey="modele" tick={police} interval={0} height={44} angle={0} />
            <YAxis tick={police} width={48} tickFormatter={(v) => fr(v, dec === 3 ? 2 : 0)} />
            <Tooltip content={<Bulle dec={dec} />} cursor={{ fill: '#f2f4f7' }} />
            <Bar dataKey="v" name={nom} radius={[6, 6, 0, 0]} animationDuration={500}>
              {donnees.map((d) => <Cell key={d.modele} fill={COUL[d.modele]} fillOpacity={d.modele === meilleur.modele ? 1 : 0.6} />)}
              {ic && <ErrorBar dataKey="err" width={6} stroke={C.encre} strokeWidth={1} />}
              {!ic && <LabelList dataKey="v" position="top" formatter={(v) => fr(v, dec)} style={police} />}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="note">{nom}, {sens} : meilleure méthode, <b>{meilleur.modele}</b> ({fr(meilleur.v, dec)}). Les intervalles se chevauchent largement : avec 11 roulements de test, seuls les écarts avec la fiabilité seule sont significatifs.</p>
    </div>
  )
}

function LaboRoulement() {
  const noms = Object.keys(D.courbes)
  const [b, setB] = useState('Bearing1_3')
  const [actifs, setActifs] = useState(new Set(['Wiener', 'LSTM', 'Fiabilité (B10)']))
  const c = D.courbes[b]
  const serie = useMemo(() => c.t.map((t, i) => {
    const p = { t, vrai: c.vrai[i], bande: [c.bas[i], c.haut[i]] }
    MODELES.forEach((m) => { p[m] = c.pred[m][i] })
    return p
  }), [b])
  const basculer = (m) => setActifs((s) => { const n = new Set(s); n.has(m) ? n.delete(m) : n.add(m); return n })
  const k = D.metriques.length
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Suivre un roulement de test après son premier défaut</h4><p>Choisissez un roulement et les méthodes à afficher. La bande bleue est l'intervalle de prédiction à 90 % du processus de Wiener.</p></div>
        <select className="selecteur" value={b} onChange={(e) => setB(e.target.value)} aria-label="Roulement">
          {noms.map((n) => <option key={n} value={n}>{n.replace('_', ' ')} · {D.courbes[n].t.length > 20 ? 'dégradation longue' : 'défaut brutal'}</option>)}
        </select>
      </div>
      <div className="commandes" style={{ marginBottom: 8 }}>
        {MODELES.map((m) => <button key={m} className={`puce petit ${actifs.has(m) ? 'actif' : ''}`} onClick={() => basculer(m)} style={actifs.has(m) ? { borderColor: COUL[m], color: COUL[m], background: '#fff' } : {}}>{m}</button>)}
      </div>
      <div className="graph haut">
        <ResponsiveContainer>
          <ComposedChart data={serie} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" />
            <XAxis dataKey="t" type="number" domain={['dataMin', 'dataMax']} tick={police} tickFormatter={(v) => fr(v, 0)} label={{ value: 'temps (min)', position: 'insideBottomRight', offset: -2, style: police }} />
            <YAxis tick={police} width={44} label={{ value: 'RUL (min)', angle: -90, position: 'insideLeft', style: police }} />
            <Tooltip content={<Bulle titre={(l) => `t = ${fr(l, 1)} min`} dec={1} unite=" min" />} />
            <Legend wrapperStyle={police} />
            {actifs.has('Wiener') && <Area dataKey="bande" name="Intervalle 90 % (Wiener)" stroke="none" fill={C.accent} fillOpacity={0.12} isAnimationActive={false} legendType="square" />}
            <Line dataKey="vrai" name="RUL réelle" stroke={C.encre} strokeWidth={2.5} dot={false} />
            {MODELES.filter((m) => actifs.has(m)).map((m) => <Line key={m} dataKey={m} name={m} stroke={COUL[m]} strokeWidth={1.8} dot={false} />)}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <p className="note">Premier défaut détecté à {fr(c.fpt, 1)} min. Couverture de l'intervalle du Wiener sur ce roulement : {fr(D.couverture.par_roulement[noms.indexOf(b)] * 100, 0)} % (moyenne sur les {noms.length} roulements : {fr(D.couverture.moyenne * 100, 0)} %).</p>
    </div>
  )
}

function LaboEconomie() {
  const [k, setK] = useState(3)
  const s = D.sensRapport[k]
  const strat = Object.entries(D.economie).map(([nom, v]) => ({ nom: nom.replace('Prédictive', 'Préd.'), cout: v.cout_par_heure_u, pannes: v.pannes, gain: v.gain_vs_corrective_pct }))
  return (
    <div className="labo">
      <div className="labo-tete"><div><h4>Décision de maintenance sur les 11 roulements de test</h4><p>Coût par heure de chaque stratégie, rejouée sur la vraie vie des roulements (Cp = 1 u, Cc = 5 u). Passez la souris sur une barre pour voir les pannes et la baisse du coût.</p></div></div>
      <div className="graph haut">
        <ResponsiveContainer>
          <BarChart data={strat} layout="vertical" margin={{ top: 4, right: 52, left: 8, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" horizontal={false} />
            <XAxis type="number" tick={police} label={{ value: 'coût par heure (u/h)', position: 'insideBottom', offset: -2, style: police }} height={44} />
            <YAxis type="category" dataKey="nom" tick={police} width={210} />
            <Tooltip cursor={{ fill: '#f2f4f7' }} content={({ active, payload }) => active && payload?.length ? (
              <div className="infobulle"><b>{payload[0].payload.nom}</b><div>Coût : {fr(payload[0].payload.cout, 2)} u/h</div><div>Pannes : {payload[0].payload.pannes} sur 11</div><div>Baisse du coût : {fr(payload[0].payload.gain, 0)} %</div></div>) : null} />
            <Bar dataKey="cout" radius={[0, 6, 6, 0]}>
              {strat.map((d) => <Cell key={d.nom} fill={d.nom.startsWith('Préd. (Wiener)') ? C.accent : d.nom === 'Corrective' ? C.gris : d.nom.startsWith('Idéale') ? C.encre : '#9db3cf'} />)}
              <LabelList dataKey="cout" position="right" formatter={(v) => fr(v, 2)} style={police} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="commandes" style={{ marginTop: 10 }}>
        <span style={{ color: 'var(--doux)', fontSize: 16 }}>Préventif à âge fixe, Cc / Cp =</span>
        {D.sensRapport.map((r, i) => <button key={r.cc_sur_cp} className={`puce petit ${i === k ? 'actif' : ''}`} onClick={() => setK(i)}>{fr(r.cc_sur_cp, r.cc_sur_cp % 1 ? 1 : 0)}</button>)}
      </div>
      <div className="lecture-val">
        <div><div className="l">Âge optimal T*</div><div className="v">{fr(s.t_etoile_min, 0)} min</div></div>
        <div><div className="l">Baisse théorique du coût</div><div className="v">{fr(s.gain_theorique_pct, 0)} %</div></div>
        <div><div className="l">Meilleure stratégie réaliste</div><div className="v" style={{ fontSize: 19 }}>Prédictive (Wiener), 47 %</div></div>
      </div>
    </div>
  )
}

function LaboParc() {
  const [k, setK] = useState(0)
  const [cle, nom, dec] = PARC[k]
  const donnees = Object.entries(D.parc).map(([s, v]) => ({ s, v: cle === 'disponibilite' ? v[cle] * 100 : v[cle] }))
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Parc simulé : 30 machines pendant 5 ans</h4><p>Les quatre types de maintenance de la norme NF EN 13306 appliqués aux mêmes roulements. Choisissez l'indicateur à comparer.</p></div>
      </div>
      <div className="commandes" style={{ marginBottom: 8 }}>{PARC.map((p, i) => <button key={p[0]} className={`puce petit ${i === k ? 'actif' : ''}`} onClick={() => setK(i)}>{p[1]}</button>)}</div>
      <div className="grille g2">
        <div className="graph">
          <ResponsiveContainer>
            <BarChart data={donnees} margin={{ top: 24, right: 8, left: 0, bottom: 4 }}>
              <CartesianGrid stroke="#eef0f3" vertical={false} />
              <XAxis dataKey="s" tick={police} interval={0} tickFormatter={(v) => v.replace('Préventive ', '')} />
              <YAxis tick={police} width={48} domain={cle === 'disponibilite' ? [99.7, 100] : [0, 'auto']} tickFormatter={(v) => fr(v, cle === 'disponibilite' ? 2 : 0)} />
              <Tooltip content={<Bulle dec={dec} />} cursor={{ fill: '#f2f4f7' }} />
              <Bar dataKey="v" name={nom} radius={[6, 6, 0, 0]} animationDuration={500}>
                {donnees.map((d) => <Cell key={d.s} fill={COUL_PARC[d.s]} />)}
                <LabelList dataKey="v" position="top" formatter={(v) => fr(v, dec)} style={police} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <div className="graph">
            <ResponsiveContainer>
              <LineChart data={D.inspection} margin={{ top: 26, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid stroke="#eef0f3" />
                <XAxis dataKey="intervalle_j" scale="log" type="number" domain={[1, 30]} ticks={[1, 2, 3, 5, 7, 10, 14, 21, 30]} tick={police} label={{ value: 'jours entre deux inspections', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis tick={police} width={40} domain={[1.5, 5]} ticks={[2, 3, 4, 5]} tickFormatter={(v) => fr(v, 0)} />
                <Tooltip content={({ active, payload }) => active && payload?.length ? (
                  <div className="infobulle"><b>Une inspection tous les {payload[0].payload.intervalle_j} jours</b><div>Coût : {fr(payload[0].payload.cout_u_par_machine_an, 2)} u par machine et par an</div><div>Pannes : {payload[0].payload.pannes}</div></div>) : null} />
                <Line dataKey="cout_u_par_machine_an" name="Coût de la conditionnelle" stroke={C.vert} strokeWidth={2.5} dot={{ r: 4 }} />
                <ReferenceLine x={7} stroke={C.encre} strokeDasharray="3 3" label={{ value: 'optimum ≈ 7 jours', position: 'top', style: police }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="note">Inspecter trop souvent coûte cher, trop rarement laisse passer des pannes : le minimum est autour d'une mesure par semaine.</p>
        </div>
      </div>
    </div>
  )
}

const ETAPES = [
  { titre: 'Sprint 1 · Données et fiabilité', resume: 'Contrôle qualité des 24 889 fichiers, filtrage, Kaplan-Meier et Weibull avec censure.', detail: 'Filtre passe-bande de Butterworth entre 10 Hz et 10 kHz appliqué dans les deux sens. Les 6 roulements d’apprentissage sont des pannes, les 11 de test sont censurés à leur instant de troncature. B10, B50 et L10 des catalogues sont comparés.' },
  { titre: 'Sprint 2 · Santé du roulement', resume: '36 indicateurs de vibration, premier défaut par la règle des 3 σ, indicateur de santé.', detail: 'Chaque indicateur est divisé par son niveau à l’état sain, ce qui rend les trois conditions comparables. L’alarme est confirmée après 3 mesures au-dessus du seuil et annulée si le signal redescend 5 min. Le meilleur indicateur de santé est l’énergie de la bande 6,4 à 8 kHz.' },
  { titre: 'Sprint 3 · Sept modèles de RUL', resume: 'Fiabilité seule, Wiener bayésien, SVR, GPR, forêt aléatoire, LSTM, CNN 1D.', detail: 'Les hyperparamètres sont choisis par validation croisée en laissant un roulement d’apprentissage de côté à la fois. Les roulements de test ne servent jamais au réglage.' },
  { titre: 'Sprint 4 · Évaluation et décision', resume: 'Métriques, bootstrap, tests statistiques, données simulées, explicabilité, économie.', detail: 'Tests de Friedman et de Wilcoxon pour juger si les écarts sont réels, données simulées pour vérifier les méthodes là où l’on connaît la réponse, importance par permutation pour expliquer les modèles.' },
  { titre: 'Complément · Parc simulé', resume: '30 machines pendant 5 ans, quatre types de maintenance, indices FMDS.', detail: 'PRONOSTIA ne contient ni temps de réparation ni historique : un parc est simulé avec les lois estimées, et chaque intervention est écrite dans un journal de type GMAO pour calculer MTBF, MTTR et disponibilité.' },
]

export default function Cas2() {
  const [o, setO] = useState('projet')
  const depot = 'https://github.com/Farah-Belghith2710/Comparative_Study_of_Bearing_Failure_Prognostic_Methods'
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
              <p style={{ marginTop: 0 }}><a href={depot} target="_blank" rel="noopener noreferrer">Comparative_Study_of_Bearing_Failure_Prognostic_Methods</a> regroupe tout le projet : une chaîne Python en quatre sprints, 25 figures, 37 tests automatiques, un tableau de bord Streamlit de 8 pages avec sa version hors ligne, et le rapport.</p>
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
              <Kpi libelle="Forme de Weibull β" valeur={beta} dec={2} note={`usure ; B10 = ${fr(D.weibull.b10_min, 0)} min`} />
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
              <a className="btn" href={`${depot}/blob/main/rapport/Rapport_Pronostic_Roulements.pdf`} target="_blank" rel="noopener noreferrer">Rapport</a>
              <a className="btn" href={`${depot}/tree/main/dashboard_hors_ligne`} target="_blank" rel="noopener noreferrer">Tableau de bord hors ligne</a>
            </div>
          </>
        )}
      </div>
    </article>
  )
}
