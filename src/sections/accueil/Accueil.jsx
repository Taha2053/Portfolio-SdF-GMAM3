import { Apparait } from '../../composants/ui/Apparait.jsx'
import Heros from './Heros.jsx'
import Equipe from './Equipe.jsx'
import Demarche from './Demarche.jsx'
import ChiffresCles from './ChiffresCles.jsx'

// Accueil : héros, démarche commune, sommaire et équipe
export default function Accueil() {
  return (
    <>
      <Heros />
      <Demarche />
      <ChiffresCles />
      <div className="conteneur-classique">
        <div className="sommaire">
          <a href="#ressources"><span className="num">Section 1</span><strong>Ressources &amp; Références</strong><span className="d">Recherche, filtres, vidéos et un quiz pour se tester</span></a>
          <a href="#cas1"><span className="num">Section 2</span><strong>Étude de cas 1</strong><span className="d">Turboréacteurs NASA C-MAPSS : indices FMDS et maintenance prédictive</span></a>
          <a href="#cas2"><span className="num">Section 3</span><strong>Étude de cas 2</strong><span className="d">Roulements FEMTO-ST / PRONOSTIA : étude comparative de pronostic</span></a>
        </div>
        <Apparait><Equipe /></Apparait>
      </div>
    </>
  )
}
