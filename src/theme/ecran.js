import { useEffect, useState } from 'react'

// Vrai sous 640 px de large : les graphiques inclinent ou raccourcissent alors leurs libellés
export function useEcranEtroit(seuil = 640) {
  const requete = `(max-width: ${seuil - 1}px)`
  const [etroit, setEtroit] = useState(() => typeof window !== 'undefined' && window.matchMedia(requete).matches)
  useEffect(() => {
    const mq = window.matchMedia(requete)
    const f = () => setEtroit(mq.matches)
    f()
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [requete])
  return etroit
}
