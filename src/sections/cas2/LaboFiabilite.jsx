import { useMemo, useState } from 'react'
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from 'recharts'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas2.json'

// Loi de Weibull des roulements
const { beta, eta_min: eta } = D.weibull
const R2 = (t) => Math.exp(-Math.pow(Math.max(t, 0) / eta, beta))
// B10 conditionnel : durée x telle que R(a + x) / R(a) = 0,9
const b10Cond = (a) => eta * Math.pow(Math.pow(a / eta, beta) - Math.log(0.9), 1 / beta) - a

// Curseur d'âge : fiabilité d'un roulement sain et B10 conditionnel
export default function LaboFiabilite() {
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
