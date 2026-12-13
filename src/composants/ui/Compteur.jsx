import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { fr } from '../../theme/format.js'

// Nombre qui compte de 0 jusqu'à sa valeur quand il apparaît à l'écran,
// au format français (206,3 ; 33 727).
export function Compteur({ valeur, dec = 1, duree = 1.1 }) {
  const ref = useRef(null)
  const vu = useInView(ref, { once: true, amount: 0.3 })
  const reduit = useReducedMotion()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!vu) return
    if (reduit) { setV(valeur); return }
    const controle = animate(0, valeur, { duration: duree, ease: [0.33, 1, 0.68, 1], onUpdate: setV })
    return () => controle.stop()
  }, [vu, reduit, valeur, duree])
  return <span ref={ref}>{fr(v, dec)}</span>
}
