import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

// Panneau d'onglets avec transition douce : l'ancien contenu s'efface, le nouveau glisse en place.
// « cle » : onglet actif ; « idBase » : même valeur que pour Onglets, pour relier onglet et panneau (ARIA).
export function PanneauOnglet({ cle, idBase, children, className = '' }) {
  const reduit = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={cle}
        id={idBase ? `${idBase}-panneau` : undefined}
        role="tabpanel"
        aria-labelledby={idBase ? `${idBase}-onglet-${cle}` : undefined}
        tabIndex={-1}
        initial={reduit ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduit ? undefined : { opacity: 0, y: -8, transition: { duration: 0.15 } }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`outline-none ${className}`}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
