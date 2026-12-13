import { useMemo, useState } from 'react'
import { Cog } from 'lucide-react'
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { Selecteur } from '../../composants/ui/Selecteur.jsx'
import { GraphiqueVisible } from '../../composants/ui/GraphiqueVisible.jsx'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, AXE, GRILLE, LEGENDE, COULEURS as C } from '../../theme/graphiques.js'
import { LABOS_CAS2 } from '../../contenu/cas2.js'
import D from '../../donnees/cas2.json'
import { MODELES, COUL } from './modeles.js'

const L = LABOS_CAS2.roulement
const NOMS = Object.keys(D.courbes)
const OPTIONS = NOMS.map((n) => [n, `${n.replace('_', ' ')} · ${D.courbes[n].t.length > 20 ? 'dégradation longue' : 'défaut brutal'}`])

// Suivi d'un roulement de test après son premier défaut
export default function LaboRoulement() {
  const [b, setB] = useState(L.defaut)
  const [actifs, setActifs] = useState(() => new Set(L.actifs))
  const c = D.courbes[b]
  const serie = useMemo(() => c.t.map((t, i) => {
    const p = { t, vrai: c.vrai[i], bande: [c.bas[i], c.haut[i]] }
    MODELES.forEach((m) => { p[m] = c.pred[m][i] })
    return p
  }), [c])
  const basculer = (m) => setActifs((s) => { const n = new Set(s); n.has(m) ? n.delete(m) : n.add(m); return n })
  return (
    <CarteLabo icone={Cog} titre={L.titre} consigne={L.consigne}
      commandes={<Selecteur label="Roulement de test" valeur={b} onChange={setB} options={OPTIONS} className="w-72 max-w-full" />}>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Méthodes affichées">
        {MODELES.map((m) => <Pastille key={m} couleur={COUL[m]} actif={actifs.has(m)} onClick={() => basculer(m)}>{m}</Pastille>)}
      </div>
      <GraphiqueVisible label={`RUL du roulement ${b.replace('_', ' ')}`} hauteur={380} hauteurMobile={320}>
        <ResponsiveContainer>
          <ComposedChart data={serie} margin={{ top: 10, right: 12, left: -4, bottom: 0 }}>
            <defs>
              <linearGradient id="c2-bande" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.accent} stopOpacity={0.24} /><stop offset="1" stopColor={C.indigo} stopOpacity={0.08} /></linearGradient>
            </defs>
            <CartesianGrid {...GRILLE} />
            <XAxis {...AXE} dataKey="t" type="number" domain={['dataMin', 'dataMax']} tickFormatter={(v) => fr(v, 0)} label={{ value: 'temps (min)', position: 'insideBottomRight', offset: -2, style: police }} />
            <YAxis {...AXE} width={44} label={{ value: 'RUL (min)', angle: -90, position: 'insideLeft', offset: 14, style: police }} />
            <Tooltip content={<Bulle titre={(l) => `t = ${fr(l, 1)} min`} dec={1} unite=" min" />} />
            <Legend {...LEGENDE} />
            {actifs.has('Wiener') && <Area dataKey="bande" name="Intervalle 90 % (Wiener)" stroke="none" fill="url(#c2-bande)" legendType="square" animationDuration={700} />}
            <Line dataKey="vrai" name="RUL réelle" stroke={C.encre} strokeWidth={2.5} dot={false} animationDuration={800} />
            {MODELES.filter((m) => actifs.has(m)).map((m) => <Line key={m} dataKey={m} name={m} stroke={COUL[m]} strokeWidth={2} dot={false} animationDuration={800} />)}
          </ComposedChart>
        </ResponsiveContainer>
      </GraphiqueVisible>
      <p className="mt-3 mb-0 text-[15px] text-doux">{L.note(c.fpt, D.couverture.par_roulement[NOMS.indexOf(b)], NOMS.length, D.couverture.moyenne)}</p>
    </CarteLabo>
  )
}
