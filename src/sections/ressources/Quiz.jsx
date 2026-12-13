import { useState } from 'react'
import { QUESTIONS } from '../../contenu/quiz.js'

// Quiz de cinq questions : chaque réponse affiche son explication
export default function Quiz() {
  const [i, setI] = useState(0)
  const [rep, setRep] = useState(null)
  const [score, setScore] = useState(0)
  const [fini, setFini] = useState(false)
  const Q = QUESTIONS[i]
  const choisir = (k) => { if (rep !== null) return; setRep(k); if (k === Q.b) setScore((s) => s + 1) }
  const suivant = () => { if (i + 1 < QUESTIONS.length) { setI(i + 1); setRep(null) } else setFini(true) }
  const recommencer = () => { setI(0); setRep(null); setScore(0); setFini(false) }
  if (fini) return (
    <div className="carte">
      <p className="quiz-q">Score : {score} / {QUESTIONS.length}</p>
      <p style={{ marginTop: 0 }}>{score === QUESTIONS.length ? 'Parfait, toutes les notions sont acquises.' : score >= 3 ? 'Bon résultat. Les ressources ci-dessus permettent de revoir les points manqués.' : 'Les ressources ci-dessus sont un bon point de départ pour revoir ces notions.'}</p>
      <button className="btn plein" onClick={recommencer}>Recommencer</button>
    </div>
  )
  return (
    <div className="carte">
      <div className="libelle">Question {i + 1} sur {QUESTIONS.length}</div>
      <p className="quiz-q">{Q.q}</p>
      <div className="quiz-choix">
        {Q.c.map((c, k) => (
          <button key={k} disabled={rep !== null} onClick={() => choisir(k)}
            className={rep === null ? '' : k === Q.b ? 'bon' : k === rep ? 'faux' : ''}>{c}</button>
        ))}
      </div>
      {rep !== null && <div className="quiz-expl">{rep === Q.b ? 'Bonne réponse. ' : 'Pas tout à fait. '}{Q.e}</div>}
      <div className="quiz-pied">
        <div className="quiz-points">{QUESTIONS.map((_, k) => <span key={k} className={k < i || (k === i && rep !== null) ? 'fait' : ''} />)}</div>
        {rep !== null && <button className="btn plein" onClick={suivant}>{i + 1 < QUESTIONS.length ? 'Question suivante' : 'Voir le score'}</button>}
      </div>
    </div>
  )
}
