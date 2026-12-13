// Onglets des sections actuelles (thèmes des ressources, études de cas), remplacés par Onglets lors de la refonte
export function OngletsClassiques({ onglets, actif, onChange, label }) {
  return (
    <div className="onglets" role="tablist" aria-label={label}>
      {onglets.map(([id, nom]) => (
        <button key={id} role="tab" aria-selected={actif === id} className={actif === id ? 'actif' : ''} onClick={() => onChange(id)}>{nom}</button>
      ))}
    </div>
  )
}
