import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'

const FOCUSABLES = 'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])'

// Fenêtre modale centrée sur un fond assombri.
// Fermeture par Échap, par un clic à l'extérieur ou par le bouton ; le focus reste dans la fenêtre
// tant qu'elle est ouverte, puis revient sur l'élément qui l'a ouverte. La page ne défile plus derrière.
export function FenetreModale({ ouverte, onFermer, titre, children, pied, largeur = 'max-w-4xl' }) {
  const reduit = useReducedMotion()
  const idTitre = useId()
  const panneau = useRef(null)
  const boutonFermer = useRef(null)
  const fermer = useRef(onFermer)
  fermer.current = onFermer

  useEffect(() => {
    if (!ouverte) return
    const origine = document.activeElement
    const html = document.documentElement
    const debordement = html.style.overflow
    html.style.overflow = 'hidden'
    boutonFermer.current?.focus()
    const clavier = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); fermer.current() }
      if (e.key !== 'Tab' || !panneau.current) return
      const elements = [...panneau.current.querySelectorAll(FOCUSABLES)]
      if (!elements.length) return
      const [premier, dernier] = [elements[0], elements[elements.length - 1]]
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus() }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus() }
    }
    // Si le focus sort de la fenêtre par un autre chemin, il y revient
    const garde = (e) => { if (panneau.current && !panneau.current.contains(e.target)) boutonFermer.current?.focus() }
    document.addEventListener('keydown', clavier)
    document.addEventListener('focusin', garde)
    return () => {
      document.removeEventListener('keydown', clavier)
      document.removeEventListener('focusin', garde)
      html.style.overflow = debordement
      if (origine instanceof HTMLElement) origine.focus({ preventScroll: true })
    }
  }, [ouverte])

  return createPortal(
    <AnimatePresence>
      {ouverte && (
        <motion.div
          key="fond"
          className="fixed inset-0 z-[100] grid place-items-center bg-nuit/75 p-3 backdrop-blur-sm sm:p-6"
          initial={reduit ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduit ? 0 : 0.18 } }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) onFermer() }}
        >
          <motion.div
            ref={panneau}
            role="dialog"
            aria-modal="true"
            aria-labelledby={idTitre}
            className={`w-full ${largeur} overflow-hidden rounded-carte bg-carte shadow-elevee`}
            initial={reduit ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduit ? undefined : { opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.18 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-bordure px-4 py-3 sm:px-5">
              <h3 id={idTitre} className="m-0 min-w-0 line-clamp-2 text-[18px] font-bold text-nuit sm:text-[20px]">{titre}</h3>
              <button ref={boutonFermer} type="button" onClick={onFermer} aria-label="Fermer la fenêtre"
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-ciel text-roi transition-colors hover:bg-roi hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi">
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            {children}
            {pied && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-bordure px-4 py-3 sm:px-5">{pied}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
