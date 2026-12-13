import { Carte } from './Carte.jsx'
import { Compteur } from './Compteur.jsx'

// Chiffre clé : icône, grand nombre animé, libellé et petite note
export function CarteStat({ icone: Icone, valeur, dec = 1, unite, libelle, note, survol = true, className = '' }) {
  return (
    <Carte survol={survol} className={`flex flex-col gap-1 p-5 ${className}`}>
      {Icone && (
        <span className="mb-2 grid size-11 place-items-center rounded-bloc bg-ciel text-roi">
          <Icone size={22} strokeWidth={1.8} aria-hidden="true" />
        </span>
      )}
      <div className="text-[34px] font-bold leading-none text-nuit tabular-nums">
        <Compteur valeur={valeur} dec={dec} />
        {unite && <small className="ml-1 text-lg font-normal text-doux">{unite}</small>}
      </div>
      <div className="text-[17px] text-texte">{libelle}</div>
      {note && <div className="text-[15px] text-doux">{note}</div>}
    </Carte>
  )
}
