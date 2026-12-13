import { forwardRef, useState } from 'react'
import { motion } from 'motion/react'
import { Clock, Play } from 'lucide-react'
import { Badge } from './Badge.jsx'

// Grande carte de vidéo YouTube : miniature officielle (ou dégradé bleu si elle ne charge pas),
// dégradé sombre en bas avec le titre, durée, et bouton lecture rond qui grossit au survol.
// Toute la carte est un bouton : onClick ouvre la vidéo (par exemple dans une fenêtre modale).
export const CarteVideo = forwardRef(function CarteVideo({ id, titre, description, duree, niveau, onClick, className = '', ...motionProps }, ref) {
  const [sansImage, setSansImage] = useState(false)
  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={`Lire la vidéo : ${titre}${duree ? ` (${duree})` : ''}`}
      className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-carte border border-bordure bg-carte p-0 text-left font-normal shadow-douce transition-[box-shadow,border-color] duration-300 hover:border-roi/40 hover:shadow-elevee focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi ${className}`}
      {...motionProps}
    >
      <span className="relative block aspect-video w-full overflow-hidden fond-degrade">
        {!sansImage && (
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" onError={() => setSansImage(true)}
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        )}
        <span className="absolute inset-0 bg-linear-to-t from-nuit/90 via-nuit/25 to-transparent" aria-hidden="true" />
        {duree && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-nuit/80 px-2.5 py-0.5 text-[14px] text-white tabular-nums">
            <Clock size={13} aria-hidden="true" />{duree}
          </span>
        )}
        <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-roi shadow-elevee ring-8 ring-white/25 transition-transform duration-300 group-hover:scale-115 group-focus-visible:scale-115" aria-hidden="true">
          <Play size={26} fill="currentColor" className="ml-1" />
        </span>
        <span className="absolute inset-x-0 bottom-0 p-4 text-[19px] leading-snug font-bold text-white sm:text-[21px]">{titre}</span>
      </span>
      {(description || niveau) && (
        <span className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
          {description && <span className="text-[16px] leading-relaxed text-doux">{description}</span>}
          {niveau && <span className="mt-auto"><Badge ton={niveau === 'Découverte' ? 'bon' : 'indigo'} className="text-[14px]!">{niveau}</Badge></span>}
        </span>
      )}
    </motion.button>
  )
})
