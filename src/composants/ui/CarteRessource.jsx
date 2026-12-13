import { forwardRef } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from './Badge.jsx'

// Carte de ressource : toute la carte est un lien qui s'ouvre dans un nouvel onglet.
// Icône selon le type, badges du type et du niveau, titre, description, et domaine du site
// en bas avec une flèche qui glisse au survol. Les props de motion (layout, variants…) sont transmises.
export const CarteRessource = forwardRef(function CarteRessource({ href, icone: Icone, type, niveau, genre, titre, description, domaine, className = '', ...motionProps }, ref) {
  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex h-full flex-col rounded-carte border border-bordure bg-carte p-5 text-texte no-underline shadow-douce transition-[box-shadow,border-color] duration-300 hover:border-roi/40 hover:shadow-elevee focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi ${className}`}
      {...motionProps}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-bloc bg-ciel text-roi transition-colors duration-300 group-hover:bg-roi group-hover:text-white">
          {Icone && <Icone size={21} strokeWidth={1.8} aria-hidden="true" />}
        </span>
        <span className="flex flex-wrap justify-end gap-1.5">
          {type && <Badge point={false} className="text-[14px]!">{type}</Badge>}
          {niveau && <Badge ton={niveau === 'Découverte' ? 'bon' : 'indigo'} className="text-[14px]!">{niveau}</Badge>}
        </span>
      </span>
      {genre && <span className="mt-4 text-[14px] text-doux">{genre}</span>}
      <span className={`${genre ? 'mt-1' : 'mt-4'} text-[19px] leading-snug font-bold text-nuit`}>{titre}</span>
      {description && <span className="mt-2 text-[16px] leading-relaxed text-doux">{description}</span>}
      <span className="flex-1" aria-hidden="true" />
      <span className="mt-4 flex items-center justify-between gap-3 border-t border-bordure pt-3 text-[15px] text-roi">
        <span className="min-w-0 truncate">{domaine}</span>
        <ArrowUpRight size={18} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
      </span>
      <span className="sr-only"> (s'ouvre dans un nouvel onglet)</span>
    </motion.a>
  )
})
