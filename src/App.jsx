import { useEffect, useState } from 'react'
import Ressources, { Quiz } from './Ressources.jsx'
import Cas1 from './Cas1.jsx'
import Cas2 from './Cas2.jsx'
import { Apparait, Kpi } from './commun.jsx'
import Demarche from './Demarche.jsx'

const SECTIONS = [['ressources', 'Ressources & Références', 'Ressources'], ['cas1', 'Étude de cas 1', 'Cas 1'], ['cas2', 'Étude de cas 2', 'Cas 2']]

function Navigation() {
  const [actif, setActif] = useState(null)
  const [prog, setProg] = useState(0)
  useEffect(() => {
    const maj = () => {
      const y = window.scrollY + 140
      let courant = null
      SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el && el.offsetTop <= y) courant = id })
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY >= max - 4) courant = 'cas2'
      setActif(courant)
      setProg(max > 0 ? (window.scrollY / max) * 100 : 0)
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
      <div className="progression" style={{ width: `${prog}%` }} />
    </header>
  )
}

function HautDePage() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const f = () => setVisible(window.scrollY > 700)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  if (!visible) return null
  return <button className="haut-page" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Revenir en haut">↑</button>
}


function Equipe() {
  const G = [
    { titre: 'Étude de cas 1 · turboréacteurs', couleur: '#1d4e89', depot: 'https://github.com/eyadhrif/Projet-SDF', membres: ['Eya Dhrif', 'Salma Moueddeb'] },
    { titre: 'Étude de cas 2 · roulements', couleur: '#1e7a4f', depot: 'https://github.com/Farah-Belghith2710/Comparative_Study_of_Bearing_Failure_Prognostic_Methods', membres: ['Rami Kammoun', 'Farah Belghith', 'Selim Najjar'] },
  ]
  return (
    <div className="equipe">
      {G.map((g) => (
        <div className="groupe" key={g.titre}>
          <div className="libelle">{g.titre}</div>
          <div className="membres">{g.membres.map((m) => <span className="membre" key={m}><span className="ini" style={{ background: g.couleur }}>{m.split(' ').map((x) => x[0]).join('')}</span>{m}</span>)}</div>
          <a href={g.depot} target="_blank" rel="noopener noreferrer">Dépôt GitHub du projet</a>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  return (
    <>
      <Navigation />
      <main>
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

        <section className="bloc" id="ressources">
          <Apparait className="tete">
            <div className="num">Section 1</div>
            <h2>Ressources &amp; Références</h2>
            <p>Des points d'entrée pour découvrir chaque thème : sites de référence, vidéos courtes, logiciels et premières lectures. Cherchez par mot-clé ou filtrez par type.</p>
          </Apparait>
          <Apparait><Ressources /></Apparait>
          <Apparait>
            <h3 className="sous" style={{ marginTop: 36 }}>Testez-vous</h3>
            <Quiz />
          </Apparait>
        </section>

        <section className="bloc" id="cas1">
          <Apparait className="tete"><div className="num">Section 2</div><h2>Étude de cas 1</h2></Apparait>
          <Apparait><Cas1 /></Apparait>
        </section>

        <section className="bloc" id="cas2">
          <Apparait className="tete"><div className="num">Section 3</div><h2>Étude de cas 2</h2></Apparait>
          <Apparait><Cas2 /></Apparait>
        </section>
      </main>
      <footer>
        <div className="liens-pied">
          <a href="#ressources">Ressources</a><a href="#cas1">Étude de cas 1</a><a href="#cas2">Étude de cas 2</a>
          <a href="https://github.com/eyadhrif/Projet-SDF" target="_blank" rel="noopener noreferrer">Dépôt de l'étude 1</a>
          <a href="https://github.com/Farah-Belghith2710/Comparative_Study_of_Bearing_Failure_Prognostic_Methods" target="_blank" rel="noopener noreferrer">Dépôt de l'étude 2</a>
        </div>
        Portfolio numérique · Sûreté de fonctionnement et maintenance · GMAM 3 · ENSIT · 2026–2027<br />
        Encadrant : M. Fayçal Ben Hmida
      </footer>
      <HautDePage />
    </>
  )
}
