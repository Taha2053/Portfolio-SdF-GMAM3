import { Navigation } from './composants/mise-en-page/Navigation.jsx'
import { PiedDePage } from './composants/mise-en-page/PiedDePage.jsx'
import { HautDePage } from './composants/mise-en-page/HautDePage.jsx'
import Accueil from './sections/accueil/Accueil.jsx'
import Ressources from './sections/ressources/Ressources.jsx'
import Cas1 from './sections/cas1/Cas1.jsx'
import Cas2 from './sections/cas2/Cas2.jsx'

// Assemble les sections du portfolio, dans l'ordre de lecture
export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Accueil />
        <Ressources />
        <Cas1 />
        <Cas2 />
      </main>
      <PiedDePage />
      <HautDePage />
    </>
  )
}
