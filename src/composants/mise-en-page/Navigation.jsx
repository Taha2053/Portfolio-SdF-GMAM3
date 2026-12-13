import { useEffect, useState } from 'react'
import { BarreDeProgression } from './BarreDeProgression.jsx'

// Barre de navigation fixe : section active et barre de progression du défilement
const SECTIONS = [['ressources', 'Ressources & Références', 'Ressources'], ['cas1', 'Étude de cas 1', 'Cas 1'], ['cas2', 'Étude de cas 2', 'Cas 2']]

export function Navigation() {
  const [actif, setActif] = useState(null)
  useEffect(() => {
    const maj = () => {
      const y = window.scrollY + 140
      let courant = null
      SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el && el.offsetTop <= y) courant = id })
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY >= max - 4) courant = 'cas2'
      setActif(courant)
    }
    maj()
    window.addEventListener('scroll', maj, { passive: true })
    window.addEventListener('resize', maj)
    return () => { window.removeEventListener('scroll', maj); window.removeEventListener('resize', maj) }
  }, [])
  return (
    <header className="nav">
      <div className="int">
        <a className="marque" href="#accueil">Portfolio <span>SdF</span> · GMAM 3</a>
        <nav className="liens" aria-label="Sections">
          {SECTIONS.map(([id, long, court]) => (
            <a key={id} href={`#${id}`} className={actif === id ? 'actif' : ''}><span className="long">{long}</span><span className="court">{court}</span></a>
          ))}
        </nav>
      </div>
      <BarreDeProgression />
    </header>
  )
}
