import Heros from './Heros.jsx'
import Demarche from './Demarche.jsx'
import ChiffresCles from './ChiffresCles.jsx'
import Sommaire from './Sommaire.jsx'
import Equipe from './Equipe.jsx'

// Accueil : héros, démarche commune, chiffres clés, sommaire et équipe
export default function Accueil() {
  return (
    <>
      <Heros />
      <Demarche />
      <ChiffresCles />
      <Sommaire />
      <Equipe />
    </>
  )
}
