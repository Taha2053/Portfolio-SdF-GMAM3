import { useRef } from 'react'
import { useInView } from 'motion/react'

// Ne monte le graphique qu'à son entrée dans l'écran (un peu avant) : la page se charge plus vite
// et le graphique se dessine sous les yeux du lecteur. La hauteur est réservée pour éviter les sauts.
// « hauteur » : hauteur sur ordinateur ; « hauteurMobile » : sous 640 px.
export function GraphiqueVisible({ hauteur = 340, hauteurMobile = 280, children, label, className = '' }) {
  const ref = useRef(null)
  const vu = useInView(ref, { once: true, margin: '0px 0px 120px 0px' })
  return (
    <div
      ref={ref}
      role="figure"
      aria-label={label}
      className={`w-full min-w-0 h-[var(--h-mobile)] sm:h-[var(--h)] ${className}`}
      style={{ '--h': `${hauteur}px`, '--h-mobile': `${hauteurMobile}px` }}
    >
      {vu ? children : <div className="size-full animate-pulse rounded-bloc bg-ciel/50" aria-hidden="true" />}
    </div>
  )
}
