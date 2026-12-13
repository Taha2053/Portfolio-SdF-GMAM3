import { motion, useReducedMotion } from 'motion/react'

// Petite carte qui apparaît après un délai puis flotte très légèrement (quelques pixels).
export function CarteFlottante({ children, delai = 0, amplitude = 6, periode = 6, className = '' }) {
  const reduit = useReducedMotion()
  if (reduit) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: delai, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={{ y: [0, -amplitude, 0] }}
        transition={{ delay: delai + 0.6, duration: periode, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
