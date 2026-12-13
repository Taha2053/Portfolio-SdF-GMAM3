import { useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, Cell, LabelList, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas2.json'

// Coût par heure des stratégies et âge optimal selon le rapport Cc / Cp
export default function LaboEconomie() {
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
