import { LIENS } from './liens.js'

// Les deux groupes de l'équipe et le dépôt GitHub de leur étude
export const GROUPES = [
  { etude: 'Étude de cas 1', sujet: 'Turboréacteurs', titre: 'Étude de cas 1 · turboréacteurs', depot: LIENS.depotCas1, membres: ['Eya Dhrif', 'Salma Moueddeb'] },
  { etude: 'Étude de cas 2', sujet: 'Roulements', titre: 'Étude de cas 2 · roulements', depot: LIENS.depotCas2, membres: ['Rami Kammoun', 'Farah Belghith', 'Selim Najjar'] },
]

// Encadrant du module, mentionné à part
export const ENCADRANT = { nom: 'M. Fayçal Ben Hmida', fonction: 'Encadrant', module: 'Module « Sûreté de fonctionnement et maintenance » · ENSIT · GMAM 3' }

export const EN_TETE_EQUIPE = {
  surtitre: 'Équipe',
  titre: 'Deux groupes, un portfolio commun',
  motCle: 'un portfolio commun',
  intro: 'Chaque groupe a mené son étude de cas ; les ressources sont partagées par toute l’équipe.',
}
