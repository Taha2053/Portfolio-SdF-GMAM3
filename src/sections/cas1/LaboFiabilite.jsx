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
import { LABOS_CAS1 } from '../../contenu/cas1.js'
import D from '../../donnees/cas1.json'

const L = LABOS_CAS1.fiabilite
// Loi de Weibull à 3 paramètres retenue pour la flotte
const { beta, gamma, eta } = D.w3
const R3 = (t) => (t <= gamma ? 1 : Math.exp(-Math.pow((t - gamma) / eta, beta)))
const KM = D.km.map((p) => ({ ...p, ic: [p.lo, p.hi] }))

// Curseur d'âge : fiabilité selon la loi retenue et selon les données (Kaplan-Meier)
export default function LaboFiabilite() {
  const [t, setT] = useState(L.curseur.defaut)
  const kmT = useMemo(() => { let r = 1; for (const p of D.km) { if (p.t <= t) r = p.R } return r }, [t])
  const survie50 = R3(t) > 1e-6 ? R3(t + 50) / R3(t) : 0
  return (
    <CarteLabo icone={Activity} titre={L.titre} consigne={L.consigne}>
      <CurseurAge libelle="Âge du moteur" unite="cycles" valeur={t} onChange={setT} min={L.curseur.min} max={L.curseur.max} className="mb-4 max-w-xl" />
      <GraphiqueVisible label={L.titre} hauteur={340}>
        <ResponsiveContainer>
          <ComposedChart margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="c1-ic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.accent} stopOpacity={0.22} /><stop offset="1" stopColor={C.indigo} stopOpacity={0.08} /></linearGradient>
            </defs>
            <CartesianGrid {...GRILLE} />
            <XAxis {...AXE} type="number" dataKey="t" domain={[0, 380]} ticks={[0, 50, 100, 150, 200, 250, 300, 350]} label={{ value: 'âge (cycles)', position: 'insideBottomRight', offset: -2, style: police }} />
            <YAxis {...AXE} domain={[0, 1]} ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} tickFormatter={(v) => fr(v, 1)} width={40} />
            <Tooltip content={<Bulle titre={(l) => `Âge ${fr(l, 0)} cycles`} dec={3} />} />
            <Legend {...LEGENDE} />
            <Area data={KM} dataKey="ic" name="IC 95 % de Kaplan-Meier" type="stepAfter" stroke="none" fill="url(#c1-ic)" legendType="square" animationDuration={900} />
            <Line data={D.km} dataKey="R" name="Kaplan-Meier (données)" type="stepAfter" stroke={C.accent} strokeWidth={2} dot={false} animationDuration={1200} />
            <Line data={D.courbes} dataKey="w3" name="Weibull 3P (retenue)" stroke={C.indigo} strokeWidth={3} dot={false} animationDuration={1400} />
            <Line data={D.courbes} dataKey="w2" name="Weibull 2P (rejetée)" stroke={C.gris} strokeDasharray="5 4" strokeWidth={2} dot={false} animationDuration={1400} />
            <ReferenceLine x={t} stroke={C.encre} strokeDasharray="3 3" />
            <ReferenceLine x={gamma} stroke={C.ambre} strokeDasharray="2 4" label={{ value: `γ = ${fr(gamma, 1)}`, position: 'insideTopRight', style: { ...police, fill: C.ambre } }} />
          </ComposedChart>
        </ResponsiveContainer>
      </GraphiqueVisible>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <CarteStat petite survol={false} libelle={`R(${t}) selon la loi de Weibull 3P`} valeur={R3(t) * 100} dec={1} unite="%" />
        <CarteStat petite survol={false} libelle={`R(${t}) selon les données`} valeur={kmT * 100} dec={1} unite="%" />
        <CarteStat petite survol={false} libelle="Chance de tenir 50 cycles de plus" valeur={survie50 * 100} dec={1} unite="%" />
      </div>
      <p className="mt-3 mb-0 text-[15px] text-doux">{L.note(t, R3(t), gamma)}</p>
    </CarteLabo>
  )
}
