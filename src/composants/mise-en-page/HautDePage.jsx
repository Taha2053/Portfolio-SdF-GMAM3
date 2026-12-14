import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUp } from 'lucide-react'

// Bouton de retour en haut, visible après un défilement
export function HautDePage() {
  const [visible, setVisible] = useState(false)
  const reduit = useReducedMotion()
  useEffect(() => {
    const f = () => setVisible(window.scrollY > 700)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' })}
          aria-label="Revenir en haut"
          initial={reduit ? false : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduit ? undefined : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed right-4 bottom-4 z-40 grid size-12 cursor-pointer place-items-center rounded-full border-0 fond-degrade text-white shadow-elevee transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi sm:right-6 sm:bottom-6"
        >
          <ArrowUp size={22} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
