import { useMemo, useState } from 'react'
import { HeartHandshake, LayoutGrid, SearchCheck, ShieldCheck } from 'lucide-react'
import { Apparait } from '../../composants/ui/Apparait.jsx'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { CarteTheme } from '../../composants/ui/CarteTheme.jsx'
import { THEMES, TYPES, RESSOURCES as R, EN_TETE_RESSOURCES as T, ACCROCHES } from '../../contenu/ressources.js'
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
function ListeRessources({ theme }) {
  const [types, setTypes] = useState(new Set(TYPES.map((t) => t[0])))
  const [q, setQ] = useState('')
  const liste = useMemo(() => {
    const m = sansAccent(q.trim())
    return R.filter((r) => (m || theme === 'tous' || r.th === theme) && types.has(r.ty) && (!m || sansAccent(`${r.titre} ${r.d} ${r.src || ''} ${r.genre || ''}`).includes(m)))
  }, [theme, types, q])
  const basculer = (t) => setTypes((s) => { const n = new Set(s); n.has(t) ? n.delete(t) : n.add(t); return n.size ? n : new Set([t]) })

  return (
    <>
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

// Icône de chaque thème
const ICONES_THEMES = { analyse: SearchCheck, prevention: ShieldCheck, humaine: HeartHandshake, tous: LayoutGrid }
const nombreDuTheme = (th) => (th === 'tous' ? R.length : R.filter((r) => r.th === th).length)

// Trois grandes cartes de thème, et l'option « Tous les thèmes »
function ChoixTheme({ theme, onChange }) {
  const [principaux, tous] = [THEMES.filter(([id]) => id !== 'tous'), THEMES.find(([id]) => id === 'tous')]
  return (
    <div role="group" aria-label="Thème des ressources" className="mt-10">
      <Apparition className="grid gap-4 md:grid-cols-3" classeEnfant="h-full">
        {principaux.map(([id, nom]) => (
          <CarteTheme key={id} icone={ICONES_THEMES[id]} titre={nom} accroche={ACCROCHES[id]} nombre={nombreDuTheme(id)} actif={theme === id} onClick={() => onChange(id)} />
        ))}
      </Apparition>
      <Apparition className="mt-4">
        <CarteTheme compacte icone={ICONES_THEMES.tous} titre={tous[1]} accroche={ACCROCHES.tous} nombre={nombreDuTheme('tous')} actif={theme === 'tous'} onClick={() => onChange('tous')} />
      </Apparition>
    </div>
  )
}

// Section 1 : Ressources & Références, puis le quiz
export default function Ressources() {
  const [theme, setTheme] = useState('analyse')
  return (
    <section id="ressources" className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16">
      <Apparition>
        <TitreSection surtitre={T.surtitre} titre={T.titre} motCle={T.motCle} degrade intro={T.intro} />
      </Apparition>
      <ChoixTheme theme={theme} onChange={setTheme} />
      <div className="mt-6">
        <Apparait><ListeRessources theme={theme} /></Apparait>
        <Apparait>
          <h3 className="sous" style={{ marginTop: 36 }}>Testez-vous</h3>
          <Quiz />
        </Apparait>
      </div>
    </section>
  )
}
