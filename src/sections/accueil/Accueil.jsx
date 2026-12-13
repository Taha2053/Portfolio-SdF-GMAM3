import { Apparait } from '../../composants/ui/Apparait.jsx'
import Heros from './Heros.jsx'
import Equipe from './Equipe.jsx'
import Demarche from './Demarche.jsx'
import ChiffresCles from './ChiffresCles.jsx'
import Sommaire from './Sommaire.jsx'

// Accueil : héros, démarche commune, sommaire et équipe
export default function Accueil() {
  return (
    <>
      <Heros />
      <Demarche />
      <ChiffresCles />
      <Sommaire />
      <div className="conteneur-classique">
        <Apparait><Equipe /></Apparait>
      </div>
    </>
  )
}
