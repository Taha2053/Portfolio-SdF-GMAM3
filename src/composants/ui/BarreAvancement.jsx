import { motion, useReducedMotion } from 'motion/react'

// Barre d'avancement en dégradé (par exemple, les questions répondues d'un quiz).
// La largeur glisse d'une valeur à l'autre ; rôle « progressbar » pour les lecteurs d'écran.
export function BarreAvancement({ valeur, max = 100, label, className = '' }) {
  const reduit = useReducedMotion()
  const part = max > 0 ? Math.max(0, Math.min(1, valeur / max)) : 0
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={valeur} aria-label={label}
      className={`h-2 overflow-hidden rounded-full bg-ciel ${className}`}>
      <motion.div
        className="h-full rounded-full fond-degrade"
        initial={false}
        animate={{ width: `${part * 100}%` }}
        transition={{ duration: reduit ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
