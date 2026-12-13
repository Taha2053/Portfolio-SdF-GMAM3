import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { FenetreModale } from './FenetreModale.jsx'

// Figure agrandissable : la vignette est un bouton ; un clic ouvre l'image en grand dans une fenêtre modale
// (Échap, clic extérieur ou bouton pour fermer, le focus revient sur la vignette).
export function FigureZoom({ src, alt, legende, className = '' }) {
  const [ouverte, setOuverte] = useState(false)
  return (
    <figure className={`m-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOuverte(true)}
        aria-label={`Agrandir la figure : ${alt}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-bloc border border-bordure bg-white p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi"
      >
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-nuit/80 px-3 py-1 text-[14px] text-white opacity-90 transition-opacity group-hover:opacity-100" aria-hidden="true">
          <Maximize2 size={14} /> Agrandir
        </span>
      </button>
      {legende && <figcaption className="mt-3 text-[16px] leading-relaxed text-doux">{legende}</figcaption>}
      <FenetreModale ouverte={ouverte} onFermer={() => setOuverte(false)} titre={alt} largeur="max-w-6xl">
        <div className="max-h-[80vh] overflow-auto bg-fond p-2 sm:p-4">
          <img src={src} alt={alt} className="mx-auto block h-auto max-w-full rounded-bloc" />
        </div>
      </FenetreModale>
    </figure>
  )
}
