import { useState } from 'react'
import { Coins } from 'lucide-react'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { BarresClassees } from '../../composants/ui/BarresClassees.jsx'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { fr } from '../../theme/format.js'
import { LABOS_CAS2, NB_TEST, WIENER_PREDICTIF } from '../../contenu/cas2.js'
import D from '../../donnees/cas2.json'

const L = LABOS_CAS2.economie
const ton = (nom) => (nom === 'Prédictive (Wiener)' ? 'fort' : nom === 'Corrective' ? 'neutre' : nom.startsWith('Idéale') ? 'reference' : undefined)
// Stratégies classées par coût par heure ; l'infobulle donne les pannes et la baisse du coût
const LIGNES = Object.entries(D.economie)
  .map(([nom, v]) => ({ cle: nom, nom: nom.replace('Prédictive', 'Préd.'), valeur: v.cout_par_heure_u, ton: ton(nom), infobulle: `Pannes : ${v.pannes} sur ${NB_TEST} · baisse du coût : ${fr(v.gain_vs_corrective_pct, 0)} %` }))
  .sort((a, b) => a.valeur - b.valeur)

// Coût par heure des stratégies et âge optimal selon le rapport Cc / Cp
export default function LaboEconomie() {
  const [k, setK] = useState(L.rapportDefaut)
  const s = D.sensRapport[k]
  return (
    <CarteLabo icone={Coins} titre={L.titre} consigne={L.consigne}>
      <BarresClassees lignes={LIGNES} dec={2} label="Coût par heure de chaque stratégie (u/h)" />
      <p className="mt-2 mb-0 text-right text-[14px] text-doux">coût par heure (u/h) ; survolez une barre pour les pannes et la baisse du coût</p>
      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Rapport Cc / Cp du préventif à âge fixe">
        <span className="mr-1 text-[16px] text-doux">Préventif à âge fixe, Cc / Cp =</span>
        {D.sensRapport.map((r, i) => <Pastille key={r.cc_sur_cp} actif={i === k} onClick={() => setK(i)}>{fr(r.cc_sur_cp, r.cc_sur_cp % 1 ? 1 : 0)}</Pastille>)}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <CarteStat petite survol={false} libelle="Âge optimal T*" valeur={s.t_etoile_min} dec={0} unite="min" />
        <CarteStat petite survol={false} libelle="Baisse théorique du coût" valeur={s.gain_theorique_pct} dec={0} unite="%" />
        <CarteStat petite survol={false} libelle="Meilleure stratégie réaliste" texte={`Prédictive (Wiener), ${fr(WIENER_PREDICTIF.gain_vs_corrective_pct, 0)} %`} />
      </div>
    </CarteLabo>
  )
}
