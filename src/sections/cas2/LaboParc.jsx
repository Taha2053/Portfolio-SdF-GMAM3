import { useState } from 'react'
import { Factory } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, Cell, LabelList, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { GraphiqueVisible } from '../../composants/ui/GraphiqueVisible.jsx'
import { Bulle, CadreBulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, AXE, GRILLE, SURVOL, COULEURS as C } from '../../theme/graphiques.js'
import { LABOS_CAS2, INSPECTION_OPTIMALE_J } from '../../contenu/cas2.js'
import { useEcranEtroit } from '../../theme/ecran.js'
import D from '../../donnees/cas2.json'

const L = LABOS_CAS2.parc
// Indicateurs du parc simulé : clé, nom, décimales
const PARC = [
  ['cout_u_par_machine_an', 'Coût (u par machine et par an)', 2],
  ['pannes', 'Pannes en 5 ans', 0],
  ['arret_h_par_machine_an', 'Arrêt (h par machine et par an)', 1],
  ['disponibilite', 'Disponibilité (%)', 2],
  ['vie_perdue_moyenne_j', 'Vie perdue (jours par remplacement)', 1],
]
const COUL_PARC = { Corrective: C.gris, 'Préventive systématique': C.ambre, 'Préventive conditionnelle': C.vert, 'Préventive prévisionnelle': C.accent }

// Parc simulé : quatre types de maintenance et coût selon l'intervalle d'inspection
export default function LaboParc() {
  const [k, setK] = useState(0)
  const etroit = useEcranEtroit()
  const [cle, nom, dec] = PARC[k]
  const donnees = Object.entries(D.parc).map(([s, v]) => ({ s, v: cle === 'disponibilite' ? v[cle] * 100 : v[cle] }))
  return (
    <CarteLabo icone={Factory} titre={L.titre} consigne={L.consigne}>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Indicateur du parc">
        {PARC.map((p, i) => <Pastille key={p[0]} actif={i === k} onClick={() => setK(i)}>{p[1]}</Pastille>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <GraphiqueVisible label={nom} hauteur={320}>
          <ResponsiveContainer>
            <BarChart data={donnees} margin={{ top: 26, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid {...GRILLE} vertical={false} />
              <XAxis {...AXE} dataKey="s" interval={0} height={etroit ? 70 : 30} angle={etroit ? -30 : 0} textAnchor={etroit ? 'end' : 'middle'} tickFormatter={(v) => v.replace('Préventive ', '')} />
              <YAxis {...AXE} width={52} domain={cle === 'disponibilite' ? [99.7, 100] : [0, 'auto']} tickFormatter={(v) => fr(v, cle === 'disponibilite' ? 2 : 0)} />
              <Tooltip content={<Bulle dec={dec} />} cursor={SURVOL} />
              <Bar dataKey="v" name={nom} radius={[8, 8, 0, 0]} animationDuration={600}>
                {donnees.map((d) => <Cell key={d.s} fill={COUL_PARC[d.s]} />)}
                <LabelList dataKey="v" position="top" formatter={(v) => fr(v, dec)} style={police} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GraphiqueVisible>
        <div className="min-w-0">
          <GraphiqueVisible label="Coût de la maintenance conditionnelle selon l’intervalle d’inspection" hauteur={320}>
            <ResponsiveContainer>
              <LineChart data={D.inspection} margin={{ top: 28, right: 12, left: -8, bottom: 0 }}>
                <CartesianGrid {...GRILLE} />
                <XAxis {...AXE} dataKey="intervalle_j" scale="log" type="number" domain={[1, 30]} ticks={D.inspection.map((p) => p.intervalle_j)} label={{ value: 'jours entre deux inspections', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis {...AXE} width={40} domain={[1.5, 5]} ticks={[2, 3, 4, 5]} tickFormatter={(v) => fr(v, 0)} />
                <Tooltip content={({ active, payload }) => active && payload?.length ? (
                  <CadreBulle titre={`Une inspection tous les ${payload[0].payload.intervalle_j} jours`}>
                    <div>Coût : <b>{fr(payload[0].payload.cout_u_par_machine_an, 2)}</b> u par machine et par an</div>
                    <div>Pannes : <b>{payload[0].payload.pannes}</b></div>
                  </CadreBulle>) : null} />
                <Line dataKey="cout_u_par_machine_an" name="Coût de la conditionnelle" stroke={C.vert} strokeWidth={2.5} dot={{ r: 4, fill: '#fff', strokeWidth: 2 }} activeDot={{ r: 6 }} animationDuration={1000} />
                <ReferenceLine x={INSPECTION_OPTIMALE_J} stroke={C.encre} strokeDasharray="3 3" label={{ value: `optimum ≈ ${INSPECTION_OPTIMALE_J} jours`, position: 'top', style: police }} />
              </LineChart>
            </ResponsiveContainer>
          </GraphiqueVisible>
          <p className="mt-3 mb-0 text-[15px] text-doux">{L.note}</p>
        </div>
      </div>
    </CarteLabo>
  )
}
