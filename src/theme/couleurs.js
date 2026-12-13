// Couleurs du thème bleu, pour le JavaScript (SVG, graphiques).
// Elles reprennent les variables de theme.css : garder les deux fichiers en accord.
export const THEME = {
  nuit: '#0b1f4d',
  roi: '#1d4ed8',
  ciel: '#eaf1ff',
  indigoVif: '#6366f1',
  fond: '#f6f8fc',
  bordure: '#e3e8f2',
  doux: '#5b6683',
  bon: '#15803d',
  surveillance: '#c2410c',
  critique: '#b91c1c',
}

// Dégradé d'accent : du bleu roi vers l'indigo-violet
export const DEGRADE = [THEME.roi, THEME.indigoVif]
