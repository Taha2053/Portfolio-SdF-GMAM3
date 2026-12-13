import { useEffect, useRef, useState } from 'react'
import { fr } from '../../theme/format.js'

// Compteur animé de 0 à la valeur, déclenché à l'apparition
export function Compteur({ valeur, dec = 1, duree = 1100 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    let raf, depart
    const lancer = () => {
      const pas = (t) => {
        if (!depart) depart = t
        const k = Math.min(1, (t - depart) / duree)
        setV(valeur * (1 - Math.pow(1 - k, 3)))
        if (k < 1) raf = requestAnimationFrame(pas)
      }
      raf = requestAnimationFrame(pas)
    }
    if (!el || !('IntersectionObserver' in window)) { setV(valeur); return }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { lancer(); obs.disconnect() } }, { threshold: 0.3 })
    obs.observe(el)
    return () => { obs.disconnect(); cancelAnimationFrame(raf) }
  }, [valeur, dec, duree])
  return <span ref={ref}>{fr(v, dec)}</span>
}
