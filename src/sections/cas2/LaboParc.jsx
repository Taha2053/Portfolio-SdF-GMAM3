import { useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, Cell, LabelList, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas2.json'

// Indicateurs du parc simulé : clé, nom, décimales
const PARC = [
  ['cout_u_par_machine_an', 'Coût (u par machine et par an)', 2],
  ['pannes', 'Pannes en 5 ans', 0],
  ['arret_h_par_machine_an', 'Arrêt (h par machine et par an)', 1],
  ['disponibilite', 'Disponibilité (%)', 2],
  ['vie_perdue_moyenne_j', 'Vie perdue (jours par remplacement)', 1],
]
const COUL_PARC = { Corrective: C.gris, 'Préventive systématique': C.ambre, 'Préventive conditionnelle': C.vert, 'Préventive prévisionnelle': C.accent }

// Parc simulé de 30 machines : quatre types de maintenance et intervalle d'inspection
export default function LaboParc() {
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
