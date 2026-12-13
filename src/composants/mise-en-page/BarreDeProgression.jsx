import { useEffect, useState } from 'react'

// Fine barre sous la navigation, qui avance avec le défilement de la page
export function BarreDeProgression() {
  const [prog, setProg] = useState(0)
  useEffect(() => {
    const maj = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProg(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    maj()
    window.addEventListener('scroll', maj, { passive: true })
    window.addEventListener('resize', maj)
    return () => { window.removeEventListener('scroll', maj); window.removeEventListener('resize', maj) }
  }, [])
  return <div className="progression" style={{ width: `${prog}%` }} />
}
