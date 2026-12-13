import { useState } from 'react'

// Étapes de méthode qu'on déplie pour lire le détail
export function Etapes({ etapes }) {
  const [ouvert, setOuvert] = useState(null)
  return (
    <div className="etapes">
      {etapes.map((e, i) => (
        <div key={i} className={`etape ${ouvert === i ? 'ouvert' : ''}`} onClick={() => setOuvert(ouvert === i ? null : i)}>
          <div className="rond">{i + 1}</div>
          <div>
            <strong>{e.titre}</strong>
            <p>{e.resume}</p>
            {ouvert === i ? <p style={{ marginTop: 8 }}>{e.detail}</p> : <div className="plus">Cliquer pour le détail</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
