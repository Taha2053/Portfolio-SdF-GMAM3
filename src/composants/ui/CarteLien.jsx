import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

// Grande carte cliquable : numéro, icône, titre, phrase et une flèche qui glisse au survol.
// Toute la carte est un lien.
export function CarteLien({ href, numero, icone: Icone, titre, phrase, className = '' }) {
  const externe = /^https?:/.test(href)
  return (
    <motion.a
      href={href}
      {...(externe ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={`group relative flex h-full flex-col gap-4 overflow-hidden rounded-carte border border-bordure bg-carte p-6 text-texte no-underline shadow-douce transition-[box-shadow,border-color] duration-300 hover:border-roi/40 hover:shadow-elevee focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi ${className}`}
    >
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 fond-degrade transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
      <div className="flex items-center justify-between">
        <span className="texte-degrade text-[40px] leading-none font-bold tabular-nums">{numero}</span>
        {Icone && <span className="grid size-12 place-items-center rounded-bloc bg-ciel text-roi"><Icone size={24} strokeWidth={1.8} aria-hidden="true" /></span>}
      </div>
      <div>
        <div className="text-[22px] leading-tight font-bold text-nuit">{titre}</div>
        <p className="mt-2 mb-0 text-[17px] leading-relaxed text-doux">{phrase}</p>
      </div>
      <span className="mt-auto inline-flex items-center gap-2 text-[16px] text-roi">
        Ouvrir la section
        <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
      </span>
    </motion.a>
  )
}
