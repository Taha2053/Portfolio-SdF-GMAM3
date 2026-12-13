import { Carte } from './Carte.jsx'
import { Compteur } from './Compteur.jsx'

// Chiffre clé : icône, grand nombre animé, libellé et petite note.
// « prefixe » précède le nombre (ex. « β = ») ; « texte » remplace le nombre par un mot (ex. nom d'une politique) ; « petite » : version compacte
// pour les valeurs lues sous les graphiques ; « sombre » : sur un fond bleu nuit.
export function CarteStat({ icone: Icone, valeur, dec = 1, unite, prefixe, texte, libelle, note, survol = true, petite = false, className = '' }) {
  return (
    <Carte survol={survol} className={`flex flex-col gap-1 ${petite ? 'bg-fond! p-4 shadow-none!' : 'p-5'} ${className}`}>
      {Icone && (
        <span className="mb-2 grid size-11 place-items-center rounded-bloc bg-ciel text-roi">
          <Icone size={22} strokeWidth={1.8} aria-hidden="true" />
        </span>
      )}
      {petite && <div className="text-[15px] leading-snug text-doux">{libelle}</div>}
      <div className={`${petite ? 'text-[24px]' : 'text-[34px]'} font-bold leading-tight text-nuit tabular-nums`} data-valeur>
        {prefixe && texte === undefined && <span className="mr-1.5">{prefixe}</span>}
        {texte ?? <Compteur valeur={valeur} dec={dec} />}
        {unite && texte === undefined && <small className={`ml-1 font-normal text-doux ${petite ? 'text-[15px]' : 'text-lg'}`}>{unite}</small>}
      </div>
      {!petite && <div className="text-[17px] text-texte">{libelle}</div>}
      {note && <div className="text-[15px] text-doux">{note}</div>}
    </Carte>
  )
}
