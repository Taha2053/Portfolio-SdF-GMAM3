import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, CircleCheck, CircleX, GraduationCap, RotateCcw } from 'lucide-react'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { AnneauStat } from '../../composants/ui/AnneauStat.jsx'
import { BarreAvancement } from '../../composants/ui/BarreAvancement.jsx'
import { QUESTIONS, TEXTES_QUIZ as T, messageScore } from '../../contenu/quiz.js'
import { THEMES } from '../../contenu/ressources.js'

const EASE = [0.22, 1, 0.36, 1]
const LETTRES = ['A', 'B', 'C', 'D', 'E']
const nomTheme = (id) => THEMES.find(([k]) => k === id)?.[1] ?? id

// Un choix de réponse : neutre, puis vert (bonne réponse) ou rouge (mauvais choix), avec une petite animation
function Choix({ lettre, texte, etat, onChoisir }) {
  const reduit = useReducedMotion()
  const styles = {
    neutre: 'border-bordure bg-white text-nuit hover:border-roi hover:bg-ciel/60 cursor-pointer',
    bon: 'border-bon bg-bon-clair text-bon',
    faux: 'border-critique bg-critique-clair text-critique',
    eteint: 'border-bordure bg-white text-doux opacity-60',
  }
  const animation = reduit ? {} : etat === 'bon' ? { scale: [1, 1.025, 1] } : etat === 'faux' ? { x: [0, -8, 8, -5, 5, 0] } : {}
  const Icone = etat === 'bon' ? CircleCheck : etat === 'faux' ? CircleX : null
  return (
    <motion.button
      type="button"
      onClick={onChoisir}
      aria-disabled={etat !== 'neutre'}
      animate={animation}
      transition={{ duration: 0.45 }}
      className={`flex w-full items-center gap-3 rounded-bloc border-2 px-4 py-3 text-left text-[17px] leading-snug font-normal transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi ${etat === 'neutre' ? '' : 'cursor-default'} ${styles[etat]}`}
    >
      <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[15px] font-bold ${etat === 'bon' ? 'bg-bon text-white' : etat === 'faux' ? 'bg-critique text-white' : 'bg-ciel text-roi'}`} aria-hidden="true">{lettre}</span>
      <span className="flex-1">{texte}</span>
      {Icone && <Icone size={22} className="shrink-0" aria-hidden="true" />}
      {etat === 'bon' && <span className="sr-only"> (bonne réponse)</span>}
      {etat === 'faux' && <span className="sr-only"> (votre choix, incorrect)</span>}
    </motion.button>
  )
}

// Écran final : score dans un anneau animé, message, bouton « Recommencer » et ressources à revoir
function Resultat({ score, manquees, onRecommencer, onRevoir }) {
  const total = QUESTIONS.length
  const titre = useRef(null)
  useEffect(() => { titre.current?.focus() }, [])
  // Une seule entrée par thème ou étude à revoir
  const aRevoir = [...new Map(manquees.map((q) => [q.revoir.theme ?? q.revoir.ancre, q.revoir])).values()]
  return (
    <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:gap-10 md:text-left">
      <AnneauStat valeur={score} max={total} dec={0} unite={`/${total}`} taille={150} epaisseur={12} couleur={score === total ? 'bon' : 'degrade'} />
      <div className="flex-1">
        <h4 ref={titre} tabIndex={-1} className="m-0 text-[26px] font-bold text-nuit outline-none">Score : {score} / {total}</h4>
        <p className="mt-2 mb-0 text-[18px] leading-relaxed text-doux">{messageScore(score, total)}</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <Bouton icone={RotateCcw} onClick={onRecommencer}>{T.recommencer}</Bouton>
          {!aRevoir.length && <Bouton variante="secondaire" iconeApres={ArrowRight} onClick={() => onRevoir({ theme: 'tous' })}>{T.toutRevoir}</Bouton>}
        </div>
        {aRevoir.length > 0 && (
          <div className="mt-5">
            <div className="text-[15px] text-doux">{T.aRevoir}</div>
            <ul className="m-0 mt-2 flex list-none flex-wrap justify-center gap-2 p-0 md:justify-start">
              {aRevoir.map((r) => (
                <li key={r.theme ?? r.ancre}>
                  {r.theme
                    ? <Bouton variante="secondaire" iconeApres={ArrowRight} onClick={() => onRevoir(r)}>{nomTheme(r.theme)}</Bouton>
                    : <Bouton variante="secondaire" iconeApres={ArrowRight} href={r.ancre}>{r.nom}</Bouton>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

// Quiz « Testez-vous » : cinq questions, explication après chaque réponse, score à la fin.
// « onRevoir » reçoit { theme } pour afficher les ressources d'un thème.
export default function Quiz({ onRevoir }) {
  const reduit = useReducedMotion()
  const [i, setI] = useState(0)
  const [rep, setRep] = useState(null)
  const [reponses, setReponses] = useState([])
  const [fini, setFini] = useState(false)
  const suivant = useRef(null)
  const aFocaliser = useRef(false)
  const Q = QUESTIONS[i]
  const total = QUESTIONS.length
  const score = reponses.filter((k, j) => k === QUESTIONS[j].b).length
  const faites = reponses.length

  // Après une réponse, le bouton « suivant » prend le focus ; la question suivante prend le focus
  // dès qu'elle est affichée (après la transition)
  useEffect(() => { if (rep !== null) suivant.current?.focus() }, [rep])
  const refQuestion = (el) => { if (el && aFocaliser.current) { aFocaliser.current = false; el.focus({ preventScroll: true }) } }

  const choisir = (k) => { if (rep !== null) return; setRep(k); setReponses((r) => [...r, k]) }
  const avancer = () => { if (i + 1 < total) { aFocaliser.current = true; setI(i + 1); setRep(null) } else setFini(true) }
  const recommencer = () => { aFocaliser.current = true; setI(0); setRep(null); setReponses([]); setFini(false) }
  const etatChoix = (k) => (rep === null ? 'neutre' : k === Q.b ? 'bon' : k === rep ? 'faux' : 'eteint')

  // Transition latérale entre les questions (aucun mouvement si les animations sont réduites)
  const glisse = reduit
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 1, transition: { duration: 0 } } }
    : { initial: { opacity: 0, x: 48 }, animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } }, exit: { opacity: 0, x: -48, transition: { duration: 0.22 } } }

  return (
    <Carte className="overflow-hidden p-0" aria-labelledby="titre-quiz" role="region">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 pt-5 sm:px-7 sm:pt-6">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-bloc fond-degrade text-white shadow-douce"><GraduationCap size={22} aria-hidden="true" /></span>
          <div>
            <div className="text-[14px] text-roi">{T.surtitre}</div>
            <h3 id="titre-quiz" className="m-0 text-[24px] leading-tight font-bold text-nuit">{T.titre}</h3>
          </div>
        </div>
        <div className="text-[16px] text-doux tabular-nums" aria-live="polite">
          {fini ? T.termine : `Question ${i + 1} sur ${total}`}
        </div>
      </div>
      <p className="mx-5 mt-3 mb-0 text-[16px] leading-relaxed text-doux sm:mx-7">{T.intro}</p>
      <BarreAvancement className="mx-5 mt-4 sm:mx-7" valeur={faites} max={total} label={`${faites} question${faites > 1 ? 's' : ''} répondue${faites > 1 ? 's' : ''} sur ${total}`} />

      <div className="relative px-5 py-6 sm:px-7 sm:py-7">
        <AnimatePresence mode="wait" initial={false}>
          {fini ? (
            <motion.div key="fin" {...glisse}>
              <Resultat score={score} manquees={QUESTIONS.filter((q, j) => reponses[j] !== q.b)} onRecommencer={recommencer} onRevoir={onRevoir} />
            </motion.div>
          ) : (
            <motion.div key={i} {...glisse}>
              <h4 ref={refQuestion} tabIndex={-1} className="m-0 text-[21px] leading-snug font-bold text-nuit outline-none sm:text-[22px]">{Q.q}</h4>
              <div className="mt-5 grid gap-3" role="group" aria-label="Choix de réponse">
                {Q.c.map((c, k) => <Choix key={k} lettre={LETTRES[k]} texte={c} etat={etatChoix(k)} onChoisir={() => choisir(k)} />)}
              </div>
              <AnimatePresence initial={false}>
                {rep !== null && (
                  <motion.div
                    key="explication"
                    initial={reduit ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto', transition: { duration: 0.35, ease: EASE, delay: reduit ? 0 : 0.15 } }}
                    className="-mx-1 overflow-hidden px-1 pb-1"
                  >
                    <div role="status" className={`mt-5 rounded-bloc border-l-4 px-5 py-4 text-[17px] leading-relaxed text-texte ${rep === Q.b ? 'border-bon bg-bon-clair/60' : 'border-critique bg-critique-clair/60'}`}>
                      <b className={rep === Q.b ? 'text-bon' : 'text-critique'}>{rep === Q.b ? T.bonne : T.fausse}</b> {Q.e}
                    </div>
                    <div className="mt-5 flex justify-end">
                      <Bouton ref={suivant} iconeApres={ArrowRight} onClick={avancer}>{i + 1 < total ? T.suivante : T.score}</Bouton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Carte>
  )
}
