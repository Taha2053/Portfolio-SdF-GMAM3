import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Deux constructions :
// - « npm run build » : site pour GitHub Pages dans dist/, servi sous /Portfolio-SdF-GMAM3/ ;
// - « npm run build:hors-ligne » (mode « hors-ligne ») : un seul fichier HTML autonome, images et styles
//   compris, qui s'ouvre sans serveur. Le script scripts/hors_ligne.mjs le copie en portfolio_hors_ligne.html.
// Tailwind CSS (version 4) est branché par son plugin Vite.
export default defineConfig(({ mode }) => {
  const horsLigne = mode === 'hors-ligne'
  return {
    base: horsLigne ? './' : '/Portfolio-SdF-GMAM3/',
    plugins: [react(), tailwindcss(), ...(horsLigne ? [viteSingleFile()] : [])],
    build: horsLigne
      ? { outDir: 'build-hors-ligne', emptyOutDir: true, assetsInlineLimit: 100000000 }
      : { outDir: 'dist', emptyOutDir: true },
  }
})
