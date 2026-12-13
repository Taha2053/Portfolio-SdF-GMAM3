import { COULEURS as C } from '../../theme/graphiques.js'

// Les sept méthodes de pronostic comparées et leur couleur dans les graphiques
export const MODELES = ['Fiabilité (B10)', 'Wiener', 'SVR', 'GPR', 'Random Forest', 'LSTM', 'CNN 1D']
export const COUL = { 'Fiabilité (B10)': C.gris, Wiener: C.accent, SVR: C.ambre, GPR: C.cyan, 'Random Forest': C.vert, LSTM: C.rose, 'CNN 1D': C.violet }
