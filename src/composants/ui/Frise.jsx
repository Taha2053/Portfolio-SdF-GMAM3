import { motion } from 'motion/react'

// Frise d'étapes numérotées : des cercles reliés par une ligne qui se remplit
// jusqu'à l'étape active. Cliquer sur un cercle change d'étape.
// Sur téléphone, seul le nom de l'étape active est écrit, sous la frise (les autres restent lus par les lecteurs d'écran).
export function Frise({ etapes, actif, onChange, label = 'Étapes' }) {
  const n = etapes.length
  const bord = `calc(100% / ${2 * n})` // centre du premier et du dernier cercle
  return (
    <div>
      <div role="tablist" aria-label={label} className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        <div className="absolute top-[19px] h-[3px] rounded-full bg-bordure" style={{ left: bord, right: bord }} aria-hidden="true">
          <motion.div
            className="h-full rounded-full fond-degrade"
            initial={false}
            animate={{ width: `${n > 1 ? (actif / (n - 1)) * 100 : 0}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {etapes.map((e, i) => {
          const etat = i === actif ? 'actif' : i < actif ? 'passe' : 'futur'
          return (
            <button
              key={e.titre}
              type="button"
              role="tab"
              aria-selected={i === actif}
              onClick={() => onChange(i)}
              className="group relative flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent px-1 focus-visible:outline-none"
            >
              <motion.span
                className={`grid size-10 place-items-center rounded-full border-2 text-[17px] tabular-nums transition-colors duration-300 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-roi ${
                  etat === 'actif' ? 'border-transparent fond-degrade text-white shadow-douce' : etat === 'passe' ? 'border-roi bg-white text-roi' : 'border-bordure bg-white text-doux'}`}
                animate={{ scale: etat === 'actif' ? 1.12 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                {i + 1}
              </motion.span>
              <span className={`max-sm:sr-only text-center text-[15px] leading-tight ${etat === 'actif' ? 'font-bold text-nuit' : 'text-doux'}`}>{e.titre}</span>
            </button>
          )
        })}
      </div>
    <div className="mt-3 text-center text-[16px] font-bold text-nuit sm:hidden" aria-hidden="true">{etapes[actif]?.titre}</div>
    </div>
  )
}
