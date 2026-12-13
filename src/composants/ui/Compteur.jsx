import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { fr } from '../../theme/format.js'

// Nombre qui compte de 0 jusqu'à sa valeur quand il apparaît à l'écran,
// au format français (206,3 ; 33 727). Si la valeur change ensuite (curseur, choix),
// il glisse de l'ancienne valeur à la nouvelle au lieu de repartir de 0.
export function Compteur({ valeur, dec = 1, duree = 1.1 }) {
  const ref = useRef(null)
  const vu = useInView(ref, { once: true, amount: 0.3 })
  const reduit = useReducedMotion()
  const [v, setV] = useState(0)
  const depart = useRef(0)
  useEffect(() => {
    if (!vu) return
    if (reduit) { setV(valeur); depart.current = valeur; return }
    const de = depart.current
    const controle = animate(de, valeur, {
      duration: de === 0 ? duree : 0.45,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (x) => { depart.current = x; setV(x) },
    })
    return () => controle.stop()
  }, [vu, reduit, valeur, duree])
  return <span ref={ref}>{fr(v, dec)}</span>
}
