import { ChevronDown } from 'lucide-react'

// Liste de choix restylée : pilule blanche, chevron, focus bleu. options : [[valeur, texte], …]
export function Selecteur({ valeur, onChange, options, label, className = '' }) {
  return (
    <span className={`relative inline-flex min-w-0 ${className}`}>
      <select
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className="h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-full border border-bordure bg-white pr-10 pl-4 text-[16px] text-nuit shadow-douce outline-none transition-[border-color,box-shadow] duration-200 hover:border-roi/50 focus-visible:border-roi focus-visible:ring-4 focus-visible:ring-roi/15"
      >
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-roi" aria-hidden="true" />
    </span>
  )
}
