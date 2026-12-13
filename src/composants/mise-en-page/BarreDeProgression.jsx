import { motion, useScroll } from 'motion/react'

// Fine barre de lecture en dégradé, sous la navigation : elle avance avec le défilement
export function BarreDeProgression() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 h-[3px] origin-left fond-degrade"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  )
}
