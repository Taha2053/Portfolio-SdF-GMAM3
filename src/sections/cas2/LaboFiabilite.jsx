import { useMemo, useState } from 'react'
import { Activity } from 'lucide-react'
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from 'recharts'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { CurseurAge } from '../../composants/ui/CurseurAge.jsx'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { GraphiqueVisible } from '../../composants/ui/GraphiqueVisible.jsx'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, AXE, GRILLE, LEGENDE, COULEURS as C } from '../../theme/graphiques.js'
import { LABOS_CAS2 } from '../../contenu/cas2.js'
import D from '../../donnees/cas2.json'

const L = LABOS_CAS2.fiabilite
// Loi de Weibull des roulements
const { beta, eta_min: eta } = D.weibull
const R2 = (t) => Math.exp(-Math.pow(Math.max(t, 0) / eta, beta))
// B10 conditionnel : durée x telle que R(a + x) / R(a) = 0,9
const b10Cond = (a) => eta * Math.pow(Math.pow(a / eta, beta) - Math.log(0.9), 1 / beta) - a
const KM = D.km.t.map((t, i) => ({ t, R: D.km.survie[i], ic: [D.km.bas[i], D.km.haut[i]] }))
const COURBE = Array.from({ length: 71 }, (_, i) => ({ t: i * 10, w: R2(i * 10) }))

// Curseur d'âge : fiabilité d'un roulement sain et B10 conditionnel
export default function LaboFiabilite() {
  const [a, setA] = useState(L.curseur.defaut)
  const b10 = useMemo(() => b10Cond(a), [a])
  return (
    <CarteLabo icone={Activity} titre={L.titre} consigne={L.consigne}>
      <CurseurAge libelle="Âge du roulement" unite="min" valeur={a} onChange={setA} min={L.curseur.min} max={L.curseur.max} pas={L.curseur.pas} className="mb-4 max-w-xl" />
      <GraphiqueVisible label={L.titre} hauteur={340}>
        <ResponsiveContainer>
          <ComposedChart margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="c2-ic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.accent} stopOpacity={0.22} /><stop offset="1" stopColor={C.indigo} stopOpacity={0.08} /></linearGradient>
            </defs>
            <CartesianGrid {...GRILLE} />
            <XAxis {...AXE} type="number" dataKey="t" domain={[0, 700]} label={{ value: 'âge (min)', position: 'insideBottomRight', offset: -2, style: police }} />
            <YAxis {...AXE} domain={[0, 1]} ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} tickFormatter={(v) => fr(v, 1)} width={40} />
            <Tooltip content={<Bulle titre={(l) => `Âge ${fr(l, 0)} min`} dec={3} />} />
            <Legend {...LEGENDE} />
            <Area data={KM} dataKey="ic" name="IC 95 % de Kaplan-Meier" type="stepAfter" stroke="none" fill="url(#c2-ic)" legendType="square" animationDuration={900} />
            <Line data={KM} dataKey="R" name={`Kaplan-Meier (${D.km.t.length} roulements)`} type="stepAfter" stroke={C.accent} strokeWidth={2} dot={false} animationDuration={1200} />
            <Line data={COURBE} dataKey="w" name={`Weibull (β = ${fr(beta, 2)}, η = ${fr(eta, 0)} min)`} stroke={C.indigo} strokeWidth={3} dot={false} animationDuration={1400} />
            <ReferenceLine x={a} stroke={C.encre} strokeDasharray="3 3" />
          </ComposedChart>
        </ResponsiveContainer>
      </GraphiqueVisible>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <CarteStat petite survol={false} libelle="Probabilité d’être encore en marche" valeur={R2(a) * 100} dec={1} unite="%" />
        <CarteStat petite survol={false} libelle="B10 conditionnel" valeur={b10} dec={0} unite="min" />
        <CarteStat petite survol={false} libelle="MTTF de la population" valeur={D.weibull.mttf_min} dec={0} unite="min" />
      </div>
      <p className="mt-3 mb-0 text-[15px] text-doux">{L.note(a, b10)}</p>
    </CarteLabo>
  )
}
