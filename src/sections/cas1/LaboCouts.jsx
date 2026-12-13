import { useState } from 'react'
import { Coins } from 'lucide-react'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { BarresClassees } from '../../composants/ui/BarresClassees.jsx'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { fr } from '../../theme/format.js'
import { LABOS_CAS1, NOMS_POLITIQUES } from '../../contenu/cas1.js'
import D from '../../donnees/cas1.json'

const L = LABOS_CAS1.couts
const TON = { lstm: 'fort', corrective: 'neutre', parfaite: 'reference' }

// Coût de chaque politique selon le rapport Cc / Cp : les barres se réordonnent en douceur
export default function LaboCouts() {
  const [k, setK] = useState(L.rapportDefaut)
  const row = D.rapports[k]
  const lignes = Object.keys(NOMS_POLITIQUES)
    .map((p) => ({ cle: p, nom: NOMS_POLITIQUES[p], valeur: row[p], ton: TON[p] }))
    .sort((a, b) => a.valeur - b.valeur)
  const meilleure = lignes.find((l) => l.cle !== 'parfaite')
  return (
    <CarteLabo icone={Coins} titre={L.titre} consigne={L.consigne}>
      <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Rapport Cc / Cp">
        <span className="mr-1 text-[16px] text-doux">Cc / Cp =</span>
        {D.rapports.map((r, i) => <Pastille key={r.rapport} actif={i === k} onClick={() => setK(i)}>{fr(r.rapport, r.rapport % 1 ? 1 : 0)}</Pastille>)}
      </div>
      <BarresClassees lignes={lignes} dec={1} label="Coût total sur les 100 moteurs de test, en unités de Cp" />
      <p className="mt-2 mb-0 text-right text-[14px] text-doux">coût total sur les 100 moteurs de test (unités de Cp)</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <CarteStat petite survol={false} libelle="Âge optimal de remplacement T*" valeur={row.T_opt} dec={1} unite="cycles" />
        <CarteStat petite survol={false} libelle="Politique la moins chère (réaliste)" texte={meilleure.nom} />
        <CarteStat petite survol={false} libelle="Baisse du coût LSTM / correctif" valeur={(1 - row.lstm / row.corrective) * 100} dec={0} unite="%" />
      </div>
      <p className="mt-3 mb-0 text-[15px] text-doux">{L.note(D.rapports[0], D.rapports[D.rapports.length - 1])}</p>
    </CarteLabo>
  )
}
