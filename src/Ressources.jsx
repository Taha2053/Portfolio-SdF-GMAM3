import { useMemo, useState } from 'react'
import { Onglets } from './commun.jsx'

const THEMES = [['analyse', 'Analyse des risques'], ['prevention', 'Prévention des risques'], ['humaine', 'Fiabilité humaine'], ['tous', 'Tous les thèmes']]
const TYPES = [['site', 'Sites et liens'], ['video', 'Vidéos'], ['logiciel', 'Logiciels et outils'], ['lecture', 'Pour découvrir']]

const R = [
  // Analyse des risques
  { th: 'analyse', ty: 'site', genre: 'Dossier en ligne', titre: 'Évaluation des risques professionnels', d: "La démarche pas à pas de l'INRS, du repérage des dangers au plan d'actions.", url: 'https://www.inrs.fr/demarche/evaluation-risques-professionnels', src: 'inrs.fr' },
  { th: 'analyse', ty: 'site', genre: 'Base de données', titre: 'ARIA : accidents industriels', d: "Des milliers de retours d'expérience d'accidents réels, classés par secteur et par cause.", url: 'https://www.aria.developpement-durable.gouv.fr/', src: 'aria.developpement-durable.gouv.fr' },
  { th: 'analyse', ty: 'site', genre: 'Institut de référence', titre: 'Ineris', d: "Études et guides sur les risques industriels, les scénarios d'accident et les barrières de sécurité.", url: 'https://www.ineris.fr/', src: 'ineris.fr' },
  { th: 'analyse', ty: 'site', genre: 'Support de formation (PDF)', titre: 'AMDEC et modes de défaillance des systèmes', d: "Module de l'OACI qui applique l'AMDEC à la conception de systèmes aéronautiques.", url: 'https://www.icao.int/sites/default/files/WACAF/MeetingDocs/2025/conduite%20des%20enqu%C3%AAtes%20sur%20les%20accidents%20et%20incidents%20d%27aviation/Module-16-Conception-et-Modes-de-defaillance-des-systemes.pdf', src: 'icao.int' },
  { th: 'analyse', ty: 'site', genre: 'Guide en ligne', titre: 'AMDEC en 7 étapes', d: "Un guide pratique pour conduire une AMDEC de processus, de l'examen du processus au plan d'actions.", url: 'https://safetyculture.com/fr/themes/amdec', src: 'safetyculture.com' },
  { th: 'analyse', ty: 'site', genre: 'Encyclopédie en ligne', titre: 'SKYbrary', d: "Sécurité aérienne : analyses d'accidents, méthodes de gestion du risque, facteurs humains.", url: 'https://skybrary.aero/', src: 'skybrary.aero' },
  { th: 'analyse', ty: 'video', titre: "Qu'est-ce que la méthode AMDEC ?", d: "Une présentation rapide, en français, de l'usage de l'AMDEC en conception et en industrialisation.", id: 'pZUTAB8w3YU' },
  { th: 'analyse', ty: 'video', titre: 'The Bowtie Method Explained', d: 'Le diagramme en nœud papillon : causes, événement redouté, conséquences et barrières, sur un seul schéma (en anglais).', id: '66nY8tezMZs' },
  { th: 'analyse', ty: 'logiciel', genre: 'Bibliothèque Python, gratuite', titre: 'reliability', d: "Ajustement de lois de durée de vie, diagrammes de Weibull, essais accélérés.", url: 'https://reliability.readthedocs.io/', src: 'reliability.readthedocs.io' },
  { th: 'analyse', ty: 'logiciel', genre: 'Bibliothèque Python, gratuite', titre: 'lifelines', d: "Analyse de survie avec censure : Kaplan-Meier, Weibull, modèle de Cox. Utilisée dans nos deux études.", url: 'https://lifelines.readthedocs.io/', src: 'lifelines.readthedocs.io' },
  { th: 'analyse', ty: 'logiciel', genre: 'Logiciel commercial', titre: 'BowTieXP', d: 'Construction de diagrammes nœud papillon et suivi des barrières de sécurité.', url: 'https://www.wolterskluwer.com/en/solutions/enablon/bowtie', src: 'wolterskluwer.com' },
  { th: 'analyse', ty: 'lecture', genre: 'Première lecture', titre: 'AMDEC', d: 'Historique, types d’AMDEC et grille de criticité.', url: 'https://fr.wikipedia.org/wiki/Analyse_des_modes_de_d%C3%A9faillance,_de_leurs_effets_et_de_leur_criticit%C3%A9', src: 'fr.wikipedia.org' },
  { th: 'analyse', ty: 'lecture', genre: 'Première lecture', titre: 'Arbre de défaillances', d: "Comment remonter d'un événement redouté à ses causes combinées.", url: 'https://fr.wikipedia.org/wiki/Arbre_de_d%C3%A9faillances', src: 'fr.wikipedia.org' },
  { th: 'analyse', ty: 'lecture', genre: 'Première lecture', titre: 'HAZOP', d: "L'étude de dangers par mots-guides, utilisée en génie des procédés.", url: 'https://en.wikipedia.org/wiki/Hazard_and_operability_study', src: 'en.wikipedia.org' },
  // Prévention des risques
  { th: 'prevention', ty: 'site', genre: 'Dossier en ligne', titre: 'Fondamentaux de la prévention', d: "Les principes et l'organisation d'une démarche de prévention en entreprise.", url: 'https://www.inrs.fr/demarche/fondamentaux-prevention', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', genre: 'Dossier en ligne', titre: "Document unique d'évaluation des risques", d: "Comment transcrire l'évaluation et la tenir à jour.", url: 'https://www.inrs.fr/demarche/document-unique', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', genre: 'Brochure (PDF)', titre: "L'évaluation des risques professionnels", d: "Brochure INRS ED 6563 : la démarche d'évaluation, point de départ de toute prévention.", url: 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6563.pdf', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', genre: 'Brochure (PDF)', titre: 'Aide au repérage des risques dans les PME-PMI', d: 'Brochure INRS ED 840 : fiches par risque et exemples de mesures de prévention.', url: 'https://inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-840.pdf', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', genre: 'Norme', titre: 'ISO 45001', d: 'Le système de management de la santé et de la sécurité au travail.', url: 'https://www.iso.org/iso-45001-occupational-health-and-safety.html', src: 'iso.org' },
  { th: 'prevention', ty: 'site', genre: 'Organisme public (Royaume-Uni)', titre: 'Health and Safety Executive', d: 'Guides pratiques de prévention par secteur et par risque.', url: 'https://www.hse.gov.uk/', src: 'hse.gov.uk' },
  { th: 'prevention', ty: 'video', titre: 'INRS : bien évaluer les risques professionnels', d: "Un des 9 films d'animation de l'INRS sur les principes généraux de prévention.", id: 'DHs4-lHKLrQ' },
  { th: 'prevention', ty: 'video', titre: 'INRS : priorité à la protection collective', d: 'Pourquoi protéger tout le monde d’abord, avant les équipements individuels.', id: 'hAUWsqlmY_4' },
  { th: 'prevention', ty: 'logiciel', genre: 'Formation en ligne INRS', titre: 'Acquérir les bases en prévention', d: "Présentation de l'autoformation gratuite de l'INRS sur les bases de la prévention des risques professionnels.", url: 'https://www.youtube.com/watch?v=ubvNNvnhupA', src: 'youtube.com' },
  { th: 'prevention', ty: 'logiciel', genre: 'Liste de vidéos', titre: 'Premiers pas en prévention', d: "Toutes les vidéos de l'INRS sur les grands principes de la prévention.", url: 'https://www.youtube.com/playlist?list=PL7AC9ED5EF215A0C0', src: 'youtube.com' },
  { th: 'prevention', ty: 'logiciel', genre: 'Liste de vidéos', titre: 'Acteurs de la prévention', d: "Les vidéos de l'INRS sur le rôle de chaque acteur de la prévention en entreprise.", url: 'https://www.youtube.com/playlist?list=PLqlw8IH6G3t2XL6oyJjLhDD7Q-yXsSQD0', src: 'youtube.com' },
  // Fiabilité humaine
  { th: 'humaine', ty: 'site', genre: 'Organisme public', titre: 'HSE : Human errors', d: "Les types d'erreurs humaines et comment les réduire dans l'industrie.", url: 'https://www.hse.gov.uk/humanfactors/topics/errors.htm', src: 'hse.gov.uk' },
  { th: 'humaine', ty: 'site', genre: 'Article de référence', titre: 'J. Reason, « Human error: models and management »', d: "L'article de 2000 qui oppose l'approche par la personne et l'approche par le système.", url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1070929', src: 'pmc.ncbi.nlm.nih.gov' },
  { th: 'humaine', ty: 'site', genre: 'Encyclopédie en ligne', titre: 'Modèle de Reason (SKYbrary)', d: 'Le modèle du fromage suisse appliqué à la sécurité aérienne.', url: 'https://skybrary.aero/index.php/James_Reason_HF_Model', src: 'skybrary.aero' },
  { th: 'humaine', ty: 'site', genre: 'Rapport (PDF)', titre: 'Review of human reliability assessment methods', d: "Rapport du Health and Safety Laboratory qui compare les méthodes d'évaluation de la fiabilité humaine.", url: 'https://www.icheme.org/media/17251/rr679.pdf', src: 'icheme.org' },
  { th: 'humaine', ty: 'site', genre: 'Glossaire', titre: 'Swiss cheese model (PSNet)', d: 'Le même modèle vu depuis la sécurité des patients.', url: 'https://psnet.ahrq.gov/glossary/swiss-cheese-model', src: 'psnet.ahrq.gov' },
  { th: 'humaine', ty: 'site', genre: 'Guide (PDF)', titre: 'HSE HSG48 : Reducing error and influencing behaviour', d: 'Le guide de référence du HSE pour intégrer les facteurs humains dans la gestion de la sécurité.', url: 'https://books.hse.gov.uk/gempdf/hsg48.pdf', src: 'books.hse.gov.uk' },
  { th: 'humaine', ty: 'video', titre: 'The Swiss Cheese Model of Accident Causation', d: "Comment plusieurs barrières imparfaites s'alignent pour laisser passer un accident (en anglais).", id: 'ENHWc6gxVRQ' },
  { th: 'humaine', ty: 'video', titre: 'Defence in depth : the Swiss Cheese model', d: 'La défense en profondeur et le rôle des facteurs humains et organisationnels (en anglais).', id: 'dQ6os7260Yg' },
  { th: 'humaine', ty: 'lecture', genre: 'Première lecture', titre: 'Human reliability', d: "Vue d'ensemble des méthodes d'analyse de la fiabilité humaine.", url: 'https://en.wikipedia.org/wiki/Human_reliability', src: 'en.wikipedia.org' },
  { th: 'humaine', ty: 'lecture', genre: 'Première lecture', titre: 'THERP', d: "La méthode historique d'estimation des probabilités d'erreur humaine, venue du nucléaire.", url: 'https://en.wikipedia.org/wiki/Technique_for_human_error-rate_prediction', src: 'en.wikipedia.org' },
  { th: 'humaine', ty: 'lecture', genre: 'Première lecture', titre: 'Swiss cheese model', d: 'Origine du modèle, défaillances actives et conditions latentes.', url: 'https://en.wikipedia.org/wiki/Swiss_cheese_model', src: 'en.wikipedia.org' },
]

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

export default function Ressources() {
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

// Quiz rapide pour vérifier ce qu'on a retenu
const QUESTIONS = [
  { q: "Dans une AMDEC, la criticité d'un mode de défaillance combine généralement…", c: ['Gravité, occurrence et détection', 'Coût, délai et qualité', 'Fiabilité, maintenabilité et disponibilité'], b: 0,
    e: "On note la gravité de l'effet, la fréquence d'apparition et la probabilité de ne pas le détecter. Exemple : une fuite grave (G = 4), rare (O = 2) et difficile à voir (D = 3) donne une criticité de 24." },
  { q: 'Dans le modèle du fromage suisse de Reason, un accident survient quand…', c: ['Une seule barrière cède', 'Les trous de plusieurs barrières s’alignent', 'Un opérateur commet une erreur'], b: 1,
    e: "Chaque tranche est une défense imparfaite. Exemple : une alarme désactivée, une procédure floue et un opérateur fatigué, chacun sans gravité seul, laissent passer l'accident ensemble." },
  { q: 'Parmi les principes généraux de prévention, lequel passe avant les équipements individuels ?', c: ['La formation', 'La protection collective', 'La signalisation'], b: 1,
    e: "On protège d'abord tout le monde. Exemple : un garde-corps sur une plateforme passe avant le harnais individuel." },
  { q: 'Dans l’étude des turboréacteurs, pourquoi une loi de Weibull à trois paramètres ?', c: ['Pour avoir plus de paramètres', 'Parce qu’aucun moteur ne tombe en panne avant 128 cycles', 'Parce que la loi exponentielle est acceptée'], b: 1,
    e: 'Le paramètre γ représente une durée sans panne garantie. Ici γ = 125 cycles, cohérent avec la première panne observée à 128 cycles.' },
  { q: 'Dans l’étude des roulements, quelle méthode donne la RUL la plus précise ?', c: ['Le LSTM', 'La forêt aléatoire', 'Le processus de Wiener bayésien'], b: 2,
    e: 'Le Wiener obtient la plus petite erreur (RMSE de 16,4 min) et reste simple à expliquer : une pente, un seuil, un bruit.' },
]

export function Quiz() {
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
