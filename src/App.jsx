import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Navigation } from './composants/mise-en-page/Navigation.jsx'
import { PiedDePage } from './composants/mise-en-page/PiedDePage.jsx'
import { HautDePage } from './composants/mise-en-page/HautDePage.jsx'
import Accueil from './sections/accueil/Accueil.jsx'
import Ressources from './sections/ressources/Ressources.jsx'
import Cas1 from './sections/cas1/Cas1.jsx'
import Cas2 from './sections/cas2/Cas2.jsx'
import PageComposants from './sections/composants/PageComposants.jsx'

// Vrai si l'adresse se termine par « #composants » (page cachée des composants)
const surPageComposants = () => window.location.hash === '#composants'

// Assemble les sections du portfolio, dans l'ordre de lecture.
// MotionConfig coupe les animations si l'utilisateur a choisi de les réduire.
export default function App() {
  const [composants, setComposants] = useState(surPageComposants)

  // Ouverture directe d'un lien vers une section (ex. …/#cas1) : le navigateur cherche l'ancre
  // avant que les sections soient affichées, on la rejoint donc une fois la page prête.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id && id !== 'composants') requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  useEffect(() => {
    const changer = () => {
      const avant = composants
      const apres = surPageComposants()
      setComposants(apres)
      // En quittant la page des composants, on rejoint l'ancre demandée
      if (avant && !apres) requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView())
      if (!avant && apres) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', changer)
    return () => window.removeEventListener('hashchange', changer)
  }, [composants])

  return (
    <MotionConfig reducedMotion="user">
      {composants ? <PageComposants /> : (
        <>
          <Navigation />
          <main>
            <Accueil />
            <div className="conteneur-classique">
              <Ressources />
              <Cas1 />
              <Cas2 />
            </div>
          </main>
          <PiedDePage />
          <HautDePage />
        </>
      )}
    </MotionConfig>
  )
}
