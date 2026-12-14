// Copie le fichier unique produit par « vite build --mode hors-ligne » à la racine du dépôt,
// sous le nom portfolio_hors_ligne.html, puis supprime le dossier de construction temporaire.
import { copyFileSync, rmSync } from 'node:fs'

copyFileSync('build-hors-ligne/index.html', 'portfolio_hors_ligne.html')
rmSync('build-hors-ligne', { recursive: true, force: true })
console.log('Fichier hors ligne : portfolio_hors_ligne.html')
