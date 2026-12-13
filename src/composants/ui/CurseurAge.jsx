import { useId } from 'react'
import { fr } from '../../theme/format.js'

// Curseur restylé : piste en dégradé qui se remplit jusqu'au pouce, valeur affichée à droite.
// Au clavier : flèches, Origine et Fin (comportement natif du champ « range »).
export function CurseurAge({ valeur, onChange, min = 0, max = 100, pas = 1, libelle, unite, className = '' }) {
  const id = useId()
  const part = ((valeur - min) / (max - min)) * 100
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[16px] text-doux">{libelle}</label>
        <output htmlFor={id} className="text-[20px] font-bold text-nuit tabular-nums">
          {fr(valeur, 0)}{unite && <small className="ml-1 text-[15px] font-normal text-doux">{unite}</small>}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={pas}
        value={valeur}
        onChange={(e) => onChange(+e.target.value)}
        aria-valuetext={`${fr(valeur, 0)}${unite ? ` ${unite}` : ''}`}
        className="curseur-degrade"
        style={{ '--p': `${part}%` }}
      />
      <div className="flex justify-between text-[14px] text-doux tabular-nums" aria-hidden="true">
        <span>{fr(min, 0)}</span><span>{fr(max, 0)}</span>
      </div>
    </div>
  )
}
