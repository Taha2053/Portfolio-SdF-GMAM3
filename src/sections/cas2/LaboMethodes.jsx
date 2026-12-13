import { useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, Cell, ErrorBar, LabelList, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas2.json'
import { COUL } from './modeles.js'

// Critères de comparaison : clé, nom, intervalle de confiance, sens, décimales
const METRIQUES = [
  ['rmse_min', 'RMSE (min)', 'rmse_ic95', 'plus bas = mieux', 1],
  ['mae_min', 'MAE (min)', null, 'plus bas = mieux', 1],
  ['score_phase', 'Score PHM', 'score_phase_ic95', 'plus haut = mieux', 3],
  ['score_challenge', 'Score du challenge', 'score_challenge_ic95', 'plus haut = mieux', 3],
]

// Comparaison des sept méthodes selon le critère choisi
export default function LaboMethodes() {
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
