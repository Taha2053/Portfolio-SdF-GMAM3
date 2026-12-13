import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, useInView, useReducedMotion } from 'motion/react'
import { Apparait } from '../../composants/ui/Apparait.jsx'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { CarteTheme } from '../../composants/ui/CarteTheme.jsx'
import { Carte as CarteUi } from '../../composants/ui/Carte.jsx'
import { ChampRecherche } from '../../composants/ui/ChampRecherche.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { CarteRessource } from '../../composants/ui/CarteRessource.jsx'
import { EtatVide } from '../../composants/ui/EtatVide.jsx'
import { THEMES, TYPES, RESSOURCES as R, EN_TETE_RESSOURCES as T, ACCROCHES, TYPE_COURT, AUCUN_RESULTAT } from '../../contenu/ressources.js'
import { ICONES_THEMES, ICONES_TYPES } from './icones.js'
import Quiz from './Quiz.jsx'

// Recherche sans tenir compte des accents ni des majuscules
const sansAccent = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const texteRecherche = (r) => sansAccent(`${r.titre} ${r.d} ${r.src || ''} ${r.genre || ''}`)

const nombreDuTheme = (th) => (th === 'tous' ? R.length : R.filter((r) => r.th === th).length)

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

// Vidéos (affichage provisoire, avant leur rangée dédiée)
function ListeVideos({ videos }) {
  if (!videos.length) return null
  return (
    <div className="carte">
      <h3 className="sous">Vidéos</h3>
      <div className="grille g2">{videos.map((r) => <Video key={r.id} r={r} />)}</div>
    </div>
  )
}

// Apparition en cascade, puis réorganisation douce quand les filtres changent
const EASE = [0.22, 1, 0.36, 1]
const VARIANTES = {
  cache: { opacity: 0, y: 18, scale: 0.98 },
  visible: (i) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE, delay: Math.min(i, 9) * 0.05 } }),
  sortie: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
}

// Grille des ressources (hors vidéos), dans l'ordre des types.
// Chaque carte attend que la grille soit à l'écran pour apparaître ; les cartes ajoutées
// par un changement de filtre entrent de la même façon, les autres glissent à leur place.
function GrilleRessources({ liste }) {
  const reduit = useReducedMotion()
  const ref = useRef(null)
  const vu = useInView(ref, { once: true, amount: 0.05 })
  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {liste.map((r, i) => (
          <CarteRessource
            key={r.url}
            href={r.url}
            icone={ICONES_TYPES[r.ty]}
            type={TYPE_COURT[r.ty]}
            niveau={r.niveau}
            genre={r.genre}
            titre={r.titre}
            description={r.d}
            domaine={r.src}
            {...(reduit ? {} : {
              layout: true, custom: i, variants: VARIANTES, initial: 'cache', animate: vu ? 'visible' : 'cache', exit: 'sortie',
              transition: { layout: { type: 'spring', stiffness: 300, damping: 32 } },
            })}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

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

// Barre d'outils : recherche (tous thèmes confondus) et filtres par type
function BarreOutils({ q, setQ, types, basculer, nombres, nbResultats }) {
  const recherche = q.trim()
  return (
    <CarteUi className="p-4 sm:p-5">
      <ChampRecherche valeur={q} onChange={setQ} label="Rechercher une ressource" placeholder="Rechercher une ressource (ex. AMDEC, INRS, Reason)" />
      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par type">
        {TYPES.map(([id, nom]) => (
          <Pastille key={id} icone={ICONES_TYPES[id]} nombre={nombres[id]} actif={types.has(id)} onClick={() => basculer(id)}>{nom}</Pastille>
        ))}
      </div>
      <p className="mt-3 mb-0 min-h-6 text-[16px] text-doux" aria-live="polite">
        {recherche && <><b className="text-nuit">{nbResultats}</b> résultat{nbResultats > 1 ? 's' : ''} pour « {recherche} », tous thèmes confondus.</>}
      </p>
    </CarteUi>
  )
}

// Section 1 : Ressources & Références, puis le quiz
export default function Ressources() {
  const [theme, setTheme] = useState('analyse')
  const [types, setTypes] = useState(() => new Set(TYPES.map((t) => t[0])))
  const [q, setQ] = useState('')
  const m = sansAccent(q.trim())
  // Ressources du thème choisi ; dès qu'on cherche un mot, tous les thèmes
  const portee = useMemo(() => R.filter((r) => (m ? texteRecherche(r).includes(m) : theme === 'tous' || r.th === theme)), [m, theme])
  const liste = portee.filter((r) => types.has(r.ty))
  const nombres = Object.fromEntries(TYPES.map(([id]) => [id, portee.filter((r) => r.ty === id).length]))
  // Au moins un type reste toujours actif
  const basculer = (t) => setTypes((s) => { const n = new Set(s); n.has(t) ? n.delete(t) : n.add(t); return n.size ? n : new Set([t]) })
  const effacer = () => { setQ(''); setTypes(new Set(TYPES.map((t) => t[0]))) }
  const ordre = TYPES.map((t) => t[0])
  const autres = liste.filter((r) => r.ty !== 'video').sort((a, b) => ordre.indexOf(a.ty) - ordre.indexOf(b.ty))
  const videos = liste.filter((r) => r.ty === 'video')

  return (
    <section id="ressources" className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16">
      <Apparition>
        <TitreSection surtitre={T.surtitre} titre={T.titre} motCle={T.motCle} degrade intro={T.intro} />
      </Apparition>
      <ChoixTheme theme={theme} onChange={setTheme} />
      <div className="mt-6">
        <BarreOutils q={q} setQ={setQ} types={types} basculer={basculer} nombres={nombres} nbResultats={liste.length} />
      </div>
      <div className="mt-6 space-y-6">
        {liste.length === 0 && (
          <EtatVide titre={AUCUN_RESULTAT.titre} texte={m ? AUCUN_RESULTAT.avecMot(q.trim()) : AUCUN_RESULTAT.sansMot} action={AUCUN_RESULTAT.bouton} onAction={effacer} />
        )}
        <ListeVideos videos={videos} />
        <GrilleRessources liste={autres} />
        <Apparait>
          <h3 className="sous" style={{ marginTop: 36 }}>Testez-vous</h3>
          <Quiz />
        </Apparait>
      </div>
    </section>
  )
}
