import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Le site est construit en un seul fichier docs/index.html :
// il s'ouvre sans serveur et peut être publié tel quel avec GitHub Pages (dossier /docs).
// Tailwind CSS (version 4) est branché par son plugin Vite.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: { outDir: 'docs', emptyOutDir: true, assetsInlineLimit: 100000000 },
})
