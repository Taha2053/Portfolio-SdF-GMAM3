import { useMemo, useState } from 'react'
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from 'recharts'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas1.json'

// Loi de Weibull à 3 paramètres retenue pour la flotte
const { beta, gamma, eta } = D.w3
const R3 = (t) => (t <= gamma ? 1 : Math.exp(-Math.pow((t - gamma) / eta, beta)))

// Curseur d'âge : fiabilité selon la loi retenue et selon les données (Kaplan-Meier)
export default function LaboFiabilite() {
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
