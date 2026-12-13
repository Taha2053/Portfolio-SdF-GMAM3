import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'

// Frise verticale d'étapes dépliables : numéro et icône sur une ligne qui relie les étapes,
// titre et résumé ; un clic (ou Entrée) déplie le détail avec une animation de hauteur.
// etapes : [{ titre, resume, detail, icone }]
export function FriseVerticale({ etapes, className = '' }) {
  const [ouvert, setOuvert] = useState(0)
  const reduit = useReducedMotion()
  const id = useId()
  return (
    <ol className={`relative m-0 list-none p-0 ${className}`}>
      <span className="absolute top-6 bottom-6 left-[23px] w-[2px] rounded-full bg-linear-to-b from-roi via-indigo-vif/60 to-bordure" aria-hidden="true" />
      {etapes.map((e, i) => {
        const estOuvert = ouvert === i
        const Icone = e.icone
        return (
          <li key={e.titre} className="relative pb-4 pl-16 last:pb-0">
            <span className={`absolute top-1 left-0 grid size-12 place-items-center rounded-full border-4 border-fond transition-colors duration-300 ${estOuvert ? 'fond-degrade text-white shadow-elevee' : 'bg-white text-roi shadow-douce'}`} aria-hidden="true">
              {Icone ? <Icone size={20} strokeWidth={1.9} /> : <b>{i + 1}</b>}
            </span>
            <div className={`rounded-carte border bg-white shadow-douce transition-colors duration-300 ${estOuvert ? 'border-roi/40' : 'border-bordure hover:border-roi/30'}`}>
              <button
                type="button"
                aria-expanded={estOuvert}
                aria-controls={`${id}-${i}`}
                onClick={() => setOuvert(estOuvert ? null : i)}
                className="flex w-full cursor-pointer items-start gap-3 rounded-carte border-0 bg-transparent p-4 text-left sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] text-roi">Étape {i + 1}</span>
                  <span className="block text-[19px] leading-snug font-bold text-nuit">{e.titre}</span>
                  <span className="mt-1 block text-[16px] leading-relaxed text-doux">{e.resume}</span>
                </span>
                <motion.span animate={{ rotate: estOuvert ? 180 : 0 }} transition={{ duration: reduit ? 0 : 0.3 }} className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-ciel text-roi" aria-hidden="true">
                  <ChevronDown size={18} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {estOuvert && (
                  <motion.div
                    id={`${id}-${i}`}
                    key="detail"
                    initial={reduit ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduit ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="m-0 border-t border-bordure px-4 pt-3 pb-4 text-[17px] leading-relaxed text-texte sm:px-5">{e.detail}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
