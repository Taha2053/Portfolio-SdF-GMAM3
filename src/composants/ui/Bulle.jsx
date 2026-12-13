import { fr } from '../../theme/format.js'

// Infobulle des graphiques Recharts, avec les nombres à la française
export function Bulle({ active, payload, label, titre, unite = '', dec = 1 }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="infobulle">
      <b>{titre ? titre(label, payload) : label}</b>
      {payload.filter((p) => p.value !== null && p.value !== undefined && !Array.isArray(p.value)).map((p) => (
        <div key={p.dataKey} style={{ color: p.color }}>{p.name} : {fr(p.value, dec)}{unite}</div>
      ))}
    </div>
  )
}
