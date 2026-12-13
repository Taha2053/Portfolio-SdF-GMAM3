import { useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, Table2 } from 'lucide-react'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { Badge } from '../../composants/ui/Badge.jsx'
import { fr } from '../../theme/format.js'
import { LABOS_CAS1 } from '../../contenu/cas1.js'
import D from '../../donnees/cas1.json'

const L = LABOS_CAS1.table
const COLONNES = [['defaillances', 'Pannes'], ['inutiles', 'Interventions inutiles'], ['vie_sacrifiee', 'Vie sacrifiée'], ['cout', 'Coût (Cp)']]
// Couleur du badge de baisse du coût : plus de la moitié en vert, un tiers et plus en orange, sinon gris-rouge
const tonBaisse = (g) => (g >= 50 ? 'bon' : g >= 30 ? 'surveillance' : 'critique')

// Tableau triable des politiques : en-tête collant, tri au clic avec flèche, ligne LSTM mise en valeur
export default function TablePolitiques() {
  const [tri, setTri] = useState({ k: 'cout', asc: true })
  const lignes = [...D.politiques].sort((a, b) => (tri.asc ? 1 : -1) * (a[tri.k] - b[tri.k]))
  const entete = (k, nom) => {
    const actif = tri.k === k
    const Fleche = !actif ? ArrowUpDown : tri.asc ? ArrowUp : ArrowDown
    return (
      <th key={k} scope="col" aria-sort={actif ? (tri.asc ? 'ascending' : 'descending') : 'none'} className="sticky top-0 z-10 bg-white px-3 py-3 text-right font-normal">
        <button type="button" onClick={() => setTri({ k, asc: actif ? !tri.asc : true })}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-full border-0 bg-transparent px-1 text-[15px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-roi ${actif ? 'text-roi' : 'text-doux hover:text-nuit'}`}>
          {nom}<Fleche size={14} aria-hidden="true" />
        </button>
      </th>
    )
  }
  return (
    <CarteLabo icone={Table2} titre={L.titre} consigne={L.consigne}>
      <div className="max-h-[460px] overflow-auto rounded-bloc border border-bordure" tabIndex={0} role="region" aria-label={L.titre}>
        <table className="w-full min-w-[760px] border-collapse text-[16px]">
          <thead className="shadow-[0_1px_0_var(--color-bordure)]">
            <tr>
              <th scope="col" className="sticky top-0 z-10 bg-white px-3 py-3 text-left text-[15px] font-normal text-doux">Politique</th>
              {COLONNES.map(([k, n]) => entete(k, n))}
              <th scope="col" className="sticky top-0 z-10 bg-white px-3 py-3 text-right text-[15px] font-normal whitespace-nowrap text-doux">IC 95 %</th>
              {entete('gain_vs_corrective', 'Baisse du coût')}
            </tr>
          </thead>
          <tbody>
            {lignes.map((p) => {
              const fort = p.politique === 'lstm'
              return (
                <tr key={p.politique} className={`border-t border-bordure transition-colors ${fort ? 'bg-ciel font-bold text-nuit' : 'hover:bg-fond'}`}>
                  <td className={`px-3 py-2.5 ${fort ? 'border-l-4 border-roi' : ''}`}>{p.nom}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{p.defaillances}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{p.inutiles}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fr(p.vie_sacrifiee, 0)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fr(p.cout, 1)}</td>
                  <td className="px-3 py-2.5 text-right whitespace-nowrap tabular-nums">{fr(p.cout_ic[0], 1)} à {fr(p.cout_ic[1], 1)}</td>
                  <td className="px-3 py-2.5 text-right">{p.gain_vs_corrective > 0 ? <Badge ton={tonBaisse(p.gain_vs_corrective)}>{fr(p.gain_vs_corrective, 0)} %</Badge> : <span className="text-doux">—</span>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </CarteLabo>
  )
}
