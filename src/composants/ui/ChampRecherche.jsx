import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'

// Champ de recherche : loupe, bouton pour effacer et raccourci clavier « / » pour y aller.
// Échap efface le texte. Le raccourci est ignoré quand on écrit déjà dans un champ.
export function ChampRecherche({ valeur, onChange, placeholder, label, raccourci = true, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!raccourci) return
    const clavier = (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return
      const cible = e.target
      if (cible.closest?.('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return
      e.preventDefault()
      ref.current?.focus()
      ref.current?.select()
    }
    window.addEventListener('keydown', clavier)
    return () => window.removeEventListener('keydown', clavier)
  }, [raccourci])

  return (
    <div className={`relative ${className}`}>
      <Search size={19} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-doux" aria-hidden="true" />
      <input
        ref={ref}
        type="search"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Escape' && valeur) { e.preventDefault(); onChange('') } }}
        placeholder={placeholder}
        aria-label={label}
        aria-keyshortcuts={raccourci ? '/' : undefined}
        className="h-12 w-full rounded-full border border-bordure bg-white pr-20 pl-11 text-[17px] text-nuit shadow-douce outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-doux/80 focus:border-roi focus:ring-4 focus:ring-roi/15 [&::-webkit-search-cancel-button]:appearance-none"
      />
      <div className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1">
        {valeur
          ? (
            <button type="button" onClick={() => { onChange(''); ref.current?.focus() }} aria-label="Effacer la recherche"
              className="grid size-8 cursor-pointer place-items-center rounded-full border-0 bg-ciel text-roi transition-colors hover:bg-roi hover:text-white focus-visible:outline-2 focus-visible:outline-roi">
              <X size={16} aria-hidden="true" />
            </button>
          )
          : raccourci && <kbd className="mr-2 hidden rounded-md border border-bordure bg-fond px-2 py-0.5 text-[14px] text-doux sm:inline-block" title="Appuyez sur / pour rechercher">/</kbd>}
      </div>
    </div>
  )
}
