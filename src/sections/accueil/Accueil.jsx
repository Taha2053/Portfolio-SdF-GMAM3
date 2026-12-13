import { Apparait } from '../../composants/ui/Apparait.jsx'
import { Kpi } from '../../composants/ui/Kpi.jsx'
import Equipe from './Equipe.jsx'
import Demarche from './Demarche.jsx'

// En-tête du portfolio : titre, équipe, chiffres clés, démarche commune et sommaire
export default function Accueil() {
  return (
    <section className="hero" id="accueil">
      <Apparait>
        <div className="surtitre">ENSIT · Département de Génie Mathématique · Module « Sûreté de fonctionnement et maintenance »</div>
        <h1>Portfolio numérique de sûreté de fonctionnement</h1>
        <p className="intro">Un espace commun pour partager les ressources qui nous ont aidés à découvrir l'analyse et la prévention des risques et la fiabilité humaine, puis explorer nos deux études de cas de maintenance prédictive : une flotte de turboréacteurs et des roulements réels. Les graphiques sont interactifs.</p>
        <div className="meta">
          <div><b>Encadrant :</b> M. Fayçal Ben Hmida</div>
          <div><b>Année :</b> 2026–2027</div>
        </div>
      </Apparait>
      <Apparait><Equipe /></Apparait>
      <div className="chiffres">
        <Kpi libelle="Équipements étudiés" valeur={217} dec={0} note="200 turboréacteurs et 17 roulements" />
        <Kpi libelle="Modèles de RUL comparés" valeur={9} dec={0} note="2 sur les moteurs, 7 sur les roulements" />
        <Kpi libelle="Politiques de maintenance" valeur={7} dec={0} note="comparées sur les moteurs de test" />
        <Kpi libelle="Ressources partagées" valeur={36} dec={0} note="sites, vidéos, logiciels, lectures" />
      </div>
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
    </section>
  )
}
