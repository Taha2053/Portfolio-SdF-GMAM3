import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Le site est construit en un seul fichier docs/index.html :
// il s'ouvre sans serveur et peut être publié tel quel avec GitHub Pages (dossier /docs).
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: { outDir: 'docs', emptyOutDir: true, assetsInlineLimit: 100000000 },
})
