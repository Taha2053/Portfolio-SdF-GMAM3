import { useState } from 'react'
import { ChartColumn } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, Cell, ErrorBar, LabelList, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { GraphiqueVisible } from '../../composants/ui/GraphiqueVisible.jsx'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, AXE, GRILLE, SURVOL, COULEURS as C } from '../../theme/graphiques.js'
import { LABOS_CAS2 } from '../../contenu/cas2.js'
import { useEcranEtroit } from '../../theme/ecran.js'
import D from '../../donnees/cas2.json'
import { COUL } from './modeles.js'

const L = LABOS_CAS2.methodes
// Critères de comparaison : clé, nom, intervalle de confiance, sens, décimales
const METRIQUES = [
  ['rmse_min', 'RMSE (min)', 'rmse_ic95', 'plus bas = mieux', 1],
  ['mae_min', 'MAE (min)', null, 'plus bas = mieux', 1],
  ['score_phase', 'Score PHM', 'score_phase_ic95', 'plus haut = mieux', 3],
  ['score_challenge', 'Score du challenge', 'score_challenge_ic95', 'plus haut = mieux', 3],
]
// Nom court sur l'axe (téléphone)
const court = (m) => m.replace('Fiabilité (B10)', 'Fiabilité').replace('Random Forest', 'Forêt')

// Comparaison des sept méthodes selon le critère choisi, barres avec intervalles de confiance
export default function LaboMethodes() {
  const [k, setK] = useState(0)
  const etroit = useEcranEtroit()
  const [cle, nom, ic, sens, dec] = METRIQUES[k]
  const donnees = D.metriques.map((m) => ({ modele: m.modele, v: m[cle], err: ic ? [m[cle] - m[ic][0], m[ic][1] - m[cle]] : undefined }))
  const meilleur = [...donnees].sort((x, y) => (sens.startsWith('plus bas') ? x.v - y.v : y.v - x.v))[0]
  return (
    <CarteLabo icone={ChartColumn} titre={L.titre} consigne={L.consigne}>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Critère de comparaison">
        {METRIQUES.map((m, i) => <Pastille key={m[0]} actif={i === k} onClick={() => setK(i)}>{m[1]}</Pastille>)}
      </div>
      <GraphiqueVisible label={`${nom} des sept méthodes`} hauteur={340}>
        <ResponsiveContainer>
          <BarChart data={donnees} margin={{ top: 24, right: 8, left: -8, bottom: 0 }}>
            <defs>
              {D.metriques.map((m, i) => (
                <linearGradient key={m.modele} id={`c2-m${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={COUL[m.modele]} stopOpacity={1} /><stop offset="1" stopColor={COUL[m.modele]} stopOpacity={0.55} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid {...GRILLE} vertical={false} />
            <XAxis {...AXE} dataKey="modele" interval={0} height={etroit ? 62 : 40} angle={etroit ? -40 : 0} textAnchor={etroit ? 'end' : 'middle'} tickFormatter={court} />
            <YAxis {...AXE} width={48} tickFormatter={(v) => fr(v, dec === 3 ? 2 : 0)} />
            <Tooltip content={<Bulle dec={dec} />} cursor={SURVOL} />
            <Bar dataKey="v" name={nom} radius={[8, 8, 0, 0]} animationDuration={600}>
              {donnees.map((d, i) => <Cell key={d.modele} fill={`url(#c2-m${i})`} fillOpacity={d.modele === meilleur.modele ? 1 : 0.55} />)}
              {ic && <ErrorBar dataKey="err" width={8} stroke={C.encre} strokeWidth={1.2} />}
              {!ic && <LabelList dataKey="v" position="top" formatter={(v) => fr(v, dec)} style={police} />}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GraphiqueVisible>
      <p className="mt-3 mb-0 text-[15px] text-doux">{L.note(nom, sens, meilleur.modele, fr(meilleur.v, dec))}</p>
    </CarteLabo>
  )
}
