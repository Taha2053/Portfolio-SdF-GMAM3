import { motion, useReducedMotion } from 'motion/react'
import { SearchX } from 'lucide-react'
import { Bouton } from './Bouton.jsx'

// Message illustré quand une liste est vide : pictogramme dans des cercles, titre, texte et une action
export function EtatVide({ icone: Icone = SearchX, titre, texte, action, onAction, className = '' }) {
  const reduit = useReducedMotion()
  return (
    <motion.div
      initial={reduit ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      role="status"
      className={`flex flex-col items-center rounded-carte border border-dashed border-roi/30 bg-white/70 px-6 py-12 text-center ${className}`}
    >
      <span className="relative grid size-28 place-items-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-ciel" />
        <span className="absolute inset-3 rounded-full border-2 border-dashed border-roi/25" />
        <span className="relative grid size-16 place-items-center rounded-full fond-degrade text-white shadow-elevee"><Icone size={30} strokeWidth={1.8} /></span>
      </span>
      <div className="mt-5 text-[22px] font-bold text-nuit">{titre}</div>
      {texte && <p className="mt-2 mb-0 max-w-md text-[17px] leading-relaxed text-doux">{texte}</p>}
      {action && <Bouton className="mt-6" onClick={onAction}>{action}</Bouton>}
    </motion.div>
  )
}
