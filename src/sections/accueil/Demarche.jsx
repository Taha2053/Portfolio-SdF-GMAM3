import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Activity, ArrowLeft, ArrowRight, Cog, HeartPulse, Hourglass, Lightbulb, Pause, Plane, Play, Scale, TriangleAlert } from 'lucide-react'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Frise } from '../../composants/ui/Frise.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { ETAPES_DEMARCHE, EN_TETE_DEMARCHE as T } from '../../contenu/demarche.js'

// Icône de chaque étape, dans l'ordre de contenu/demarche.js
const ICONES = [Activity, HeartPulse, Hourglass, Scale, TriangleAlert]
const DUREE = 6000 // défilement automatique : une étape toutes les 6 secondes
const EASE = [0.22, 1, 0.36, 1]

// Un volet (turboréacteurs ou roulements) qui glisse depuis son côté
function Volet({ cote, icone: Icone, libelle, texte, couleur }) {
  const reduit = useReducedMotion()
  return (
    <motion.div
      initial={reduit ? false : { opacity: 0, x: cote === 'gauche' ? -28 : 28 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduit ? undefined : { opacity: 0, x: cote === 'gauche' ? -16 : 16 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="h-full"
    >
      <Carte className="h-full p-5">
        <div className={`mb-2 flex items-center gap-2 text-[15px] ${couleur}`}>
          <span className="grid size-8 place-items-center rounded-full bg-ciel"><Icone size={17} aria-hidden="true" /></span>
          {libelle}
        </div>
        <p className="m-0 text-[17px] leading-relaxed text-texte">{texte}</p>
      </Carte>
    </motion.div>
  )
}

// Frise « Deux études, une même démarche » : les résultats des deux études comparés étape par étape
export default function Demarche() {
  const reduit = useReducedMotion()
  const ref = useRef(null)
  const visible = useInView(ref, { amount: 0.4 })
  const [i, setI] = useState(0)
  const [survol, setSurvol] = useState(false)
  const [focus, setFocus] = useState(false)
  const [arrete, setArrete] = useState(false) // un clic arrête le défilement automatique
  const lecture = !reduit && !arrete && !survol && !focus && visible
  const n = ETAPES_DEMARCHE.length

  useEffect(() => {
    if (!lecture) return
    const t = setTimeout(() => setI((k) => (k + 1) % n), DUREE)
    return () => clearTimeout(t)
  }, [lecture, i, n])

  const aller = (k) => { setArrete(true); setI(k) }
  const e = ETAPES_DEMARCHE[i]
  const IconeEtape = ICONES[i] ?? Lightbulb

  return (
    <section className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16" aria-labelledby="titre-demarche">
      <Apparition>
        <TitreSection surtitre={T.surtitre} titre={T.titre} motCle={T.motCle} intro={T.intro} />
      </Apparition>
      <div
        ref={ref}
        className="mt-10"
        onMouseEnter={() => setSurvol(true)}
        onMouseLeave={() => setSurvol(false)}
        onFocus={() => setFocus(true)}
        onBlur={(ev) => { if (!ev.currentTarget.contains(ev.relatedTarget)) setFocus(false) }}
        onClick={() => setArrete(true)}
      >
        <Carte className="p-5 sm:p-8">
          <Frise label="Étapes de la démarche" etapes={ETAPES_DEMARCHE.map((x) => ({ titre: x.nom }))} actif={i} onChange={aller} />

          <div className="mt-8 grid gap-4 md:grid-cols-2" aria-live={lecture ? 'off' : 'polite'}>
            <AnimatePresence mode="wait" initial={false}>
              <Volet key={`v1-${i}`} cote="gauche" icone={Plane} libelle={T.volets.cas1} texte={e.cas1} couleur="text-roi" />
            </AnimatePresence>
            <AnimatePresence mode="wait" initial={false}>
              <Volet key={`v2-${i}`} cote="droite" icone={Cog} libelle={T.volets.cas2} texte={e.cas2} couleur="text-bon" />
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`l-${i}`}
              initial={reduit ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduit ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, delay: reduit ? 0 : 0.35, ease: EASE }}
              className="mt-4 flex gap-3 rounded-bloc border-l-4 border-roi bg-ciel px-5 py-4 text-nuit"
            >
              <IconeEtape size={20} className="mt-1 shrink-0 text-roi" aria-hidden="true" />
              <p className="m-0 text-[17px] leading-relaxed"><b>{T.lecon}.</b> {e.lecon}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <Bouton variante="secondaire" icone={ArrowLeft} onClick={() => aller((i - 1 + n) % n)}><span className="sm:hidden">Précédente</span><span className="max-sm:hidden">Étape précédente</span></Bouton>
            {!reduit && (
              <button
                type="button"
                onClick={(ev) => { ev.stopPropagation(); setArrete((a) => !a) }}
                className="order-last flex w-full cursor-pointer items-center justify-center gap-2 border-0 bg-transparent text-[15px] text-doux hover:text-nuit sm:order-none sm:w-auto"
                aria-label={arrete ? 'Relancer le défilement automatique' : 'Arrêter le défilement automatique'}
              >
                {arrete ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                <span className="relative h-1 w-20 overflow-hidden rounded-full bg-bordure" aria-hidden="true">
                  {lecture && (
                    <motion.span key={i} className="absolute inset-y-0 left-0 rounded-full fond-degrade" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: DUREE / 1000, ease: 'linear' }} />
                  )}
                </span>
                {arrete ? 'Lecture' : 'Défilement automatique'}
              </button>
            )}
            <Bouton variante="secondaire" iconeApres={ArrowRight} onClick={() => aller((i + 1) % n)}><span className="sm:hidden">Suivante</span><span className="max-sm:hidden">Étape suivante</span></Bouton>
          </div>
        </Carte>
      </div>
    </section>
  )
}
