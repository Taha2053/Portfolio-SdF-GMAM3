import { useMemo, useState } from 'react'
import { Apparait } from '../../composants/ui/Apparait.jsx'
import { OngletsClassiques as Onglets } from '../../composants/ui/OngletsClassiques.jsx'
import { THEMES, TYPES, RESSOURCES as R } from '../../contenu/ressources.js'
import Quiz from './Quiz.jsx'

const sansAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function Video({ r }) {
  const [lancee, setLancee] = useState(false)
  const [sansImage, setSansImage] = useState(false)
  return (
    <div className="video">
      <div className="cadre">
        {lancee
          ? <iframe src={`https://www.youtube-nocookie.com/embed/${r.id}?autoplay=1`} title={r.titre} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          : <button className="vignette" onClick={() => setLancee(true)} aria-label={`Lire la vidéo : ${r.titre}`}>
              {!sansImage && <img className="miniature" src={`https://i.ytimg.com/vi/${r.id}/hqdefault.jpg`} alt="" loading="lazy" onError={() => setSansImage(true)} />}
              <span className="lecture"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg></span>
              <span className="titre-v">{r.titre}</span>
            </button>}
      </div>
      <div className="leg"><strong>{r.titre}</strong>{r.d} <a href={`https://www.youtube.com/watch?v=${r.id}`} target="_blank" rel="noopener noreferrer">Ouvrir sur YouTube</a></div>
    </div>
  )
}

function Carte({ r }) {
  return (
    <a className="res" href={r.url} target="_blank" rel="noopener noreferrer">
      <span className="type">{r.genre}</span><strong>{r.titre}</strong><span className="d">{r.d}</span><span className="src">{r.src}</span>
    </a>
  )
}

// Recherche par mot-clé, filtres par type et cartes de ressources
function ListeRessources() {
  const [theme, setTheme] = useState('analyse')
  const [types, setTypes] = useState(new Set(TYPES.map((t) => t[0])))
  const [q, setQ] = useState('')
  const liste = useMemo(() => {
    const m = sansAccent(q.trim())
    return R.filter((r) => (m || theme === 'tous' || r.th === theme) && types.has(r.ty) && (!m || sansAccent(`${r.titre} ${r.d} ${r.src || ''} ${r.genre || ''}`).includes(m)))
  }, [theme, types, q])
  const basculer = (t) => setTypes((s) => { const n = new Set(s); n.has(t) ? n.delete(t) : n.add(t); return n.size ? n : new Set([t]) })

  return (
    <>
      <Onglets label="Thèmes des ressources" onglets={THEMES} actif={theme} onChange={setTheme} />
      <div className="carte">
        <div className="barre-outils">
          <input className="recherche" type="search" placeholder="Rechercher une ressource (ex. AMDEC, INRS, Reason)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher une ressource" />
          {TYPES.map(([id, nom]) => (
            <button key={id} className={`puce petit ${types.has(id) ? 'actif' : ''}`} onClick={() => basculer(id)} aria-pressed={types.has(id)}>
              {nom} ({R.filter((r) => (theme === 'tous' || r.th === theme) && r.ty === id).length})
            </button>
          ))}
        </div>
        {TYPES.filter(([id]) => types.has(id)).map(([id, nom]) => {
          const l = liste.filter((r) => r.ty === id)
          if (!l.length) return null
          return (
            <div key={id}>
              <h3 className="sous">{nom}</h3>
              <div className={`grille ${id === 'video' ? 'g2' : 'g3'}`}>
                {l.map((r) => (id === 'video' ? <Video key={r.id} r={r} /> : <Carte key={r.url} r={r} />))}
              </div>
            </div>
          )
        })}
        {q.trim() && liste.length > 0 && <p className="note" style={{ marginTop: 0 }}>{liste.length} résultat{liste.length > 1 ? 's' : ''} pour « {q} », tous thèmes confondus.</p>}
        {!liste.length && <div className="vide-msg">Aucune ressource ne correspond à « {q} ». Essayez un autre mot.</div>}
      </div>
    </>
  )
}

// Section 1 : Ressources & Références, puis le quiz
export default function Ressources() {
  return (
    <section className="bloc" id="ressources">
      <Apparait className="tete">
        <div className="num">Section 1</div>
        <h2>Ressources &amp; Références</h2>
        <p>Des points d'entrée pour découvrir chaque thème : sites de référence, vidéos courtes, logiciels et premières lectures. Cherchez par mot-clé ou filtrez par type.</p>
      </Apparait>
      <Apparait><ListeRessources /></Apparait>
      <Apparait>
        <h3 className="sous" style={{ marginTop: 36 }}>Testez-vous</h3>
        <Quiz />
      </Apparait>
    </section>
  )
}
