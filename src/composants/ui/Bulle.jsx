import { fr } from '../../theme/format.js'

// Cadre des infobulles de graphique : carte blanche arrondie, ombre douce, titre en bleu nuit
export function CadreBulle({ titre, children }) {
  return (
    <div className="min-w-36 rounded-bloc border border-bordure bg-white/95 px-3.5 py-2.5 text-[15px] leading-snug text-texte shadow-elevee backdrop-blur-sm">
      {titre !== undefined && <div className="mb-1 font-bold text-nuit">{titre}</div>}
      {children}
    </div>
  )
}

// Infobulle des graphiques Recharts, avec les nombres à la française et une pastille de couleur par série
export function Bulle({ active, payload, label, titre, unite = '', dec = 1 }) {
  if (!active || !payload || !payload.length) return null
  return (
    <CadreBulle titre={titre ? titre(label, payload) : label}>
      {payload.filter((p) => p.value !== null && p.value !== undefined && !Array.isArray(p.value)).map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-full" style={{ background: p.color || p.payload?.couleur || p.fill }} aria-hidden="true" />
          <span className="text-doux">{p.name} :</span>
          <b className="ml-auto pl-2 text-nuit tabular-nums">{fr(p.value, dec)}{unite}</b>
        </div>
      ))}
    </CadreBulle>
  )
}
