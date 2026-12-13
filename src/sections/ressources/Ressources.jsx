import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, useInView, useReducedMotion } from 'motion/react'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { CarteTheme } from '../../composants/ui/CarteTheme.jsx'
import { Carte as CarteUi } from '../../composants/ui/Carte.jsx'
import { ChampRecherche } from '../../composants/ui/ChampRecherche.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { CarteRessource } from '../../composants/ui/CarteRessource.jsx'
import { EtatVide } from '../../composants/ui/EtatVide.jsx'
import { CarteVideo } from '../../composants/ui/CarteVideo.jsx'
import { FenetreModale } from '../../composants/ui/FenetreModale.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { THEMES, TYPES, RESSOURCES as R, EN_TETE_RESSOURCES as T, ACCROCHES, TYPE_COURT, AUCUN_RESULTAT, VIDEOS } from '../../contenu/ressources.js'
import { ExternalLink } from 'lucide-react'
import { ICONES_THEMES, ICONES_TYPES } from './icones.js'
import Quiz from './Quiz.jsx'

// Recherche sans tenir compte des accents ni des majuscules
const sansAccent = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const texteRecherche = (r) => sansAccent(`${r.titre} ${r.d} ${r.src || ''} ${r.genre || ''}`)

const nombreDuTheme = (th) => (th === 'tous' ? R.length : R.filter((r) => r.th === th).length)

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

// Rangée des vidéos, en grandes cartes ; un clic ouvre la vidéo dans une fenêtre modale
function RangeeVideos({ videos, onOuvrir }) {
  const reduit = useReducedMotion()
  const ref = useRef(null)
  const vu = useInView(ref, { once: true, amount: 0.05 })
  const IconeVideo = ICONES_TYPES.video
  if (!videos.length) return null
  return (
    <div>
      <h3 className="m-0 flex items-center gap-2 text-[24px] font-bold text-nuit"><IconeVideo size={22} className="text-roi" aria-hidden="true" />{VIDEOS.titre}</h3>
      <p className="mt-1 mb-4 text-[16px] text-doux">{VIDEOS.intro}</p>
      <div ref={ref} className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {videos.map((r, i) => (
            <CarteVideo
              key={r.id}
              id={r.id}
              titre={r.titre}
              description={r.d}
              duree={r.duree}
              niveau={r.niveau}
              onClick={() => onOuvrir(r)}
              {...(reduit ? {} : {
                layout: true, custom: i, variants: VARIANTES, initial: 'cache', animate: vu ? 'visible' : 'cache', exit: 'sortie',
                transition: { layout: { type: 'spring', stiffness: 300, damping: 32 } },
              })}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

// Fenêtre de lecture : vidéo YouTube sans cookies, en lecture automatique
function FenetreVideo({ video, onFermer }) {
  return (
    <FenetreModale
      ouverte={!!video}
      onFermer={onFermer}
      titre={video?.titre ?? ''}
      pied={video && (
        <>
          <span className="text-[15px] text-doux">{video.duree && `Durée : ${video.duree}`}</span>
          <Bouton variante="secondaire" href={`https://www.youtube.com/watch?v=${video.id}`} iconeApres={ExternalLink}>{VIDEOS.ouvrirYoutube}</Bouton>
        </>
      )}
    >
      {video && (
        <div className="aspect-video w-full bg-nuit">
          <iframe
            className="block size-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&hl=fr&cc_lang_pref=fr`}
            title={video.titre}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      )}
    </FenetreModale>
  )
}

// Trois grandes cartes de thème, et l'option « Tous les thèmes »
function ChoixTheme({ theme, onChange }) {
  const [principaux, tous] = [THEMES.filter(([id]) => id !== 'tous'), THEMES.find(([id]) => id === 'tous')]
  return (
    <div id="ressources-themes" role="group" aria-label="Thème des ressources" className="mt-10">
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
  const [video, setVideo] = useState(null)
  const m = sansAccent(q.trim())
  // Ressources du thème choisi ; dès qu'on cherche un mot, tous les thèmes
  const portee = useMemo(() => R.filter((r) => (m ? texteRecherche(r).includes(m) : theme === 'tous' || r.th === theme)), [m, theme])
  const liste = portee.filter((r) => types.has(r.ty))
  const nombres = Object.fromEntries(TYPES.map(([id]) => [id, portee.filter((r) => r.ty === id).length]))
  // Au moins un type reste toujours actif
  const basculer = (t) => setTypes((s) => { const n = new Set(s); n.has(t) ? n.delete(t) : n.add(t); return n.size ? n : new Set([t]) })
  const effacer = () => { setQ(''); setTypes(new Set(TYPES.map((t) => t[0]))) }
  // Depuis le quiz : affiche les ressources d'un thème et remonte jusqu'aux cartes de thème
  const reduit = useReducedMotion()
  const revoir = ({ theme: th }) => {
    effacer(); setTheme(th)
    document.getElementById('ressources-themes')?.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'start' })
  }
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
        <RangeeVideos videos={videos} onOuvrir={setVideo} />
        <GrilleRessources liste={autres} />
        <Apparition className="pt-6">
          <Quiz onRevoir={revoir} />
        </Apparition>
      </div>
      <FenetreVideo video={video} onFermer={() => setVideo(null)} />
    </section>
  )
}
