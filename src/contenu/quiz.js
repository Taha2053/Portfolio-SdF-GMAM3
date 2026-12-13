// Quiz rapide pour vérifier ce qu'on a retenu.
// Chaque question : q (énoncé), c (choix), b (bonne réponse), revoir (thème ou étude à revoir), e (explication avec un exemple).
export const QUESTIONS = [
  { q: "Dans une AMDEC, la criticité d'un mode de défaillance combine généralement…", c: ['Gravité, occurrence et détection', 'Coût, délai et qualité', 'Fiabilité, maintenabilité et disponibilité'], b: 0, revoir: { theme: 'analyse' },
    e: "On note la gravité de l'effet, la fréquence d'apparition et la probabilité de ne pas le détecter. Exemple : une fuite grave (G = 4), rare (O = 2) et difficile à voir (D = 3) donne une criticité de 24." },
  { q: 'Dans le modèle du fromage suisse de Reason, un accident survient quand…', c: ['Une seule barrière cède', 'Les trous de plusieurs barrières s’alignent', 'Un opérateur commet une erreur'], b: 1, revoir: { theme: 'humaine' },
    e: "Chaque tranche est une défense imparfaite. Exemple : une alarme désactivée, une procédure floue et un opérateur fatigué, chacun sans gravité seul, laissent passer l'accident ensemble." },
  { q: 'Parmi les principes généraux de prévention, lequel passe avant les équipements individuels ?', c: ['La formation', 'La protection collective', 'La signalisation'], b: 1, revoir: { theme: 'prevention' },
    e: "On protège d'abord tout le monde. Exemple : un garde-corps sur une plateforme passe avant le harnais individuel." },
  { q: 'Dans l’étude des turboréacteurs, pourquoi une loi de Weibull à trois paramètres ?', c: ['Pour avoir plus de paramètres', 'Parce qu’aucun moteur ne tombe en panne avant 128 cycles', 'Parce que la loi exponentielle est acceptée'], b: 1, revoir: { ancre: '#cas1', nom: 'Étude de cas 1' },
    e: 'Le paramètre γ représente une durée sans panne garantie. Ici γ = 125 cycles, cohérent avec la première panne observée à 128 cycles.' },
  { q: 'Dans l’étude des roulements, quelle méthode donne la RUL la plus précise ?', c: ['Le LSTM', 'La forêt aléatoire', 'Le processus de Wiener bayésien'], b: 2, revoir: { ancre: '#cas2', nom: 'Étude de cas 2' },
    e: 'Le Wiener obtient la plus petite erreur (RMSE de 16,4 min) et reste simple à expliquer : une pente, un seuil, un bruit.' },
]

// Textes du quiz
export const TEXTES_QUIZ = {
  surtitre: 'Quiz',
  titre: 'Testez-vous',
  intro: 'Cinq questions pour vérifier ce que vous avez retenu, avec une explication et un exemple après chaque réponse.',
  bonne: 'Bonne réponse.',
  fausse: 'Pas tout à fait.',
  suivante: 'Question suivante',
  score: 'Voir le score',
  recommencer: 'Recommencer',
  termine: 'Quiz terminé',
  aRevoir: 'Ressources à revoir',
  toutRevoir: 'Parcourir toutes les ressources',
}

// Message de fin selon le score
export const messageScore = (score, total) =>
  score === total ? 'Parfait, toutes les notions sont acquises.'
    : score >= 3 ? 'Bon résultat. Les ressources ci-dessus permettent de revoir les points manqués.'
      : 'Les ressources ci-dessus sont un bon point de départ pour revoir ces notions.'
