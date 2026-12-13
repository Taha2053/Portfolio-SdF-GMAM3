// Les deux études suivent la même démarche : on compare étape par étape
export const ETAPES_DEMARCHE = [
  { nom: 'Fiabilité', cas1: 'Loi de Weibull à 3 paramètres : β = 1,83, MTTF de 206,3 cycles, aucune panne avant 128 cycles.',
    cas2: 'Loi de Weibull : β = 1,85, B10 de 125 min, MTTF de 375 min, sur 17 roulements dont 11 censurés.',
    lecon: 'Dans les deux cas β > 1 : le taux de défaillance augmente avec l’âge, c’est de l’usure. Remplacer un équipement âgé réduit donc vraiment le risque.' },
  { nom: 'Santé et détection', cas1: '12 capteurs retenus, un indicateur de santé, un classifieur normal / critique (AUC de 0,991).',
    cas2: '36 indicateurs de vibration ; le premier défaut est détecté en médiane 7,8 min avant la panne (règle des 3 σ).',
    lecon: 'Avant de prédire, il faut savoir quand la dégradation commence : un indicateur de santé résume des dizaines de mesures en une seule courbe.' },
  { nom: 'Durée de vie résiduelle', cas1: 'Le LSTM est le plus précis : RMSE de 15,35 cycles, contre 24,47 pour le modèle bayésien.',
    cas2: 'Le processus de Wiener est le plus précis : RMSE de 16,4 min ; le LSTM est le plus prudent.',
    lecon: 'Avec 100 moteurs d’apprentissage, le réseau de neurones l’emporte ; avec seulement 6 roulements, c’est le modèle stochastique, plus simple.' },
  { nom: 'Décision de maintenance', cas1: 'La règle fondée sur le LSTM baisse le coût de 65 % par rapport au correctif, contre 32 % pour l’âge fixe.',
    cas2: 'La maintenance prédictive fondée sur le Wiener baisse le coût par heure de 47 %, contre 26 % pour le préventif.',
    lecon: 'Dans les deux études, décider équipement par équipement coûte moins cher que remplacer tout le monde au même âge.' },
  { nom: 'Limite commune', cas1: 'L’intervalle à 80 % du modèle bayésien ne contient la vraie RUL que dans 54 % des cas.',
    cas2: 'L’intervalle à 90 % du Wiener ne contient la vraie RUL que dans 54 % des cas.',
    lecon: 'Les deux modèles probabilistes sont trop sûrs d’eux : calibrer les intervalles est la prochaine étape commune.' },
]

// En-tête de la section et libellés des deux volets
export const EN_TETE_DEMARCHE = {
  surtitre: 'Méthode commune',
  titre: 'Deux études, une même démarche',
  motCle: 'une même démarche',
  intro: 'Parcourez les étapes pour comparer ce que chaque étude a trouvé.',
  volets: { cas1: 'Turboréacteurs · étude de cas 1', cas2: 'Roulements · étude de cas 2' },
  lecon: 'Ce qu’on en retient',
}
