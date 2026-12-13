// Quiz rapide pour vérifier ce qu'on a retenu
export const QUESTIONS = [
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
