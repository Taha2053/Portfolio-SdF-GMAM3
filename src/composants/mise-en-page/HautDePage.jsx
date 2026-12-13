import { useEffect, useState } from 'react'

// Bouton de retour en haut, visible après un défilement
export function HautDePage() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const f = () => setVisible(window.scrollY > 700)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  if (!visible) return null
  return <button className="haut-page" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Revenir en haut">↑</button>
}
