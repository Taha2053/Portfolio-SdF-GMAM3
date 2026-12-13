// Style commun des graphiques Recharts : police, axes discrets, grille légère et palette du thème bleu
import { THEME } from './couleurs.js'

// Police des graphiques : Times New Roman, comme le reste du site
export const police = { fontFamily: '"Times New Roman", Times, serif', fontSize: 14, fill: THEME.doux }

// Axes discrets : pas de trait d'axe ni de graduations, seulement les valeurs
export const AXE = { tick: police, axisLine: { stroke: THEME.bordure }, tickLine: false }
// Grille en pointillés très clairs
export const GRILLE = { stroke: '#e8edf6', strokeDasharray: '3 5' }
// Zone survolée d'un graphique en barres
export const SURVOL = { fill: 'rgb(29 78 216 / 0.06)' }
// Légende sous le graphique, centrée
export const LEGENDE = { wrapperStyle: { ...police, paddingTop: 8 }, verticalAlign: 'bottom', iconType: 'plainline', iconSize: 18 }

// Palette des séries : bleus du thème en premier, couleurs d'état pour le sens (bon, surveillance, critique)
export const COULEURS = {
  encre: THEME.nuit,
  accent: THEME.roi,
  indigo: THEME.indigoVif,
  ciel: '#93b4f5',
  vert: THEME.bon,
  rouge: THEME.critique,
  ambre: '#d97706',
  gris: '#94a3b8',
  violet: '#7c3aed',
  rose: '#db2777',
  cyan: '#0891b2',
}
