import { useId, useRef } from 'react'
import { motion } from 'motion/react'

// Onglets dont l'indicateur glisse d'un onglet à l'autre (layoutId de motion).
// Les flèches gauche et droite du clavier passent d'un onglet à l'autre.
// Sur petit écran, la barre défile horizontalement au lieu de passer à la ligne.
export function Onglets({ onglets, actif, onChange, label, className = '' }) {
  const id = useId()
  const refs = useRef([])
  const clavier = (e, i) => {
    const pas = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!pas) return
    e.preventDefault()
    const k = (i + pas + onglets.length) % onglets.length
    onChange(onglets[k][0])
    refs.current[k]?.focus()
  }
  return (
    <div role="tablist" aria-label={label} className={`inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-bordure bg-white p-1 shadow-douce [scrollbar-width:none] ${className}`}>
      {onglets.map(([cle, nom], i) => {
        const estActif = actif === cle
        return (
          <button
            key={cle}
            ref={(el) => { refs.current[i] = el }}
            type="button"
            role="tab"
            aria-selected={estActif}
            tabIndex={estActif ? 0 : -1}
            onClick={() => onChange(cle)}
            onKeyDown={(e) => clavier(e, i)}
            className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full border-0 bg-transparent px-4 py-2 text-[16px] leading-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi ${estActif ? 'text-white' : 'text-doux hover:text-nuit'}`}
          >
            {estActif && (
              <motion.span
                layoutId={`indicateur-${id}`}
                className="absolute inset-0 rounded-full bg-nuit"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <span className="relative">{nom}</span>
          </button>
        )
      })}
    </div>
  )
}
