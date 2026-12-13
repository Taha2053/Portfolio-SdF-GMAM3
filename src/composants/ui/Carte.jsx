import { motion } from 'motion/react'

// Carte blanche arrondie, ombre douce.
// « verre » : fond semi-transparent flouté ; « survol » : légère élévation au passage de la souris.
export function Carte({ children, verre = false, survol = false, as = 'div', className = '', ...rest }) {
  const Tag = motion[as] ?? motion.div
  const fond = verre ? 'verre border-white/70' : 'bg-carte border-bordure'
  const ombre = survol ? 'shadow-douce hover:shadow-elevee transition-shadow duration-300' : 'shadow-douce'
  return (
    <Tag
      className={`rounded-carte border p-6 ${fond} ${ombre} ${className}`}
      whileHover={survol ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
