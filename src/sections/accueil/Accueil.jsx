import { Apparait } from '../../composants/ui/Apparait.jsx'
import Heros from './Heros.jsx'
import Equipe from './Equipe.jsx'
import Demarche from './Demarche.jsx'

// Accueil : héros, démarche commune, sommaire et équipe
export default function Accueil() {
  return (
    <>
      <Heros />
      <div className="conteneur-classique">
        <Apparait className="demarche-bloc">
          <div className="demarche" style={{ border: 0, padding: 0, background: 'none' }}>
            <h3 style={{ fontSize: 24, marginTop: 34 }}>Deux études, une même démarche</h3>
            <p style={{ color: 'var(--doux)', margin: '4px 0 0' }}>Parcourez les étapes pour comparer ce que chaque étude a trouvé.</p>
          </div>
          <Demarche />
        </Apparait>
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
