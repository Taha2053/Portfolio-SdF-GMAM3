import { Children } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Fait apparaître un bloc en glissant vers le haut quand il entre à l'écran.
// Chaque enfant direct apparaît à son tour, avec un léger décalage.
const EASE = [0.22, 1, 0.36, 1]
const enfantVariantes = {
  cache: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function Apparition({ children, decalage = 0.08, delai = 0, className = '', classeEnfant = '', as = 'div' }) {
  const reduit = useReducedMotion()
  const Tag = motion[as] ?? motion.div
  // Animations désactivées par l'utilisateur : on affiche tout, tout de suite
  if (reduit) {
    const Simple = as
    return <Simple className={className}>{Children.map(children, (c) => <div className={classeEnfant}>{c}</div>)}</Simple>
  }
  return (
    <Tag
      className={className}
      initial="cache"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ cache: {}, visible: { transition: { staggerChildren: decalage, delayChildren: delai } } }}
    >
      {Children.map(children, (c) => <motion.div className={classeEnfant} variants={enfantVariantes}>{c}</motion.div>)}
    </Tag>
  )
}
