// Barre d’onglets (thèmes des ressources, onglets des études de cas)
export function Onglets({ onglets, actif, onChange, label }) {
  return (
    <div className="onglets" role="tablist" aria-label={label}>
      {onglets.map(([id, nom]) => (
        <button key={id} role="tab" aria-selected={actif === id} className={actif === id ? 'actif' : ''} onClick={() => onChange(id)}>{nom}</button>
      ))}
    </div>
  )
}
