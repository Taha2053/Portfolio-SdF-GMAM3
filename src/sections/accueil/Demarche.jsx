import { useState } from 'react'
import { ETAPES_DEMARCHE } from '../../contenu/demarche.js'

// Frise « Deux études, une même démarche » : les résultats des deux études comparés étape par étape
export default function Demarche() {
  const [i, setI] = useState(0)
  const e = ETAPES_DEMARCHE[i]
  return (
    <div className="demarche">
      <div className="frise" role="tablist" aria-label="Étapes de la démarche">
        {ETAPES_DEMARCHE.map((x, k) => (
          <button key={x.nom} role="tab" aria-selected={k === i} className={k === i ? 'actif' : k < i ? 'passe' : ''} onClick={() => setI(k)}>
            <span className="pt">{k + 1}</span><span className="nm">{x.nom}</span>
          </button>
        ))}
      </div>
      <div className="grille g2" key={i}>
        <div className="volet v1"><div className="libelle">Turboréacteurs · étude de cas 1</div><p>{e.cas1}</p></div>
        <div className="volet v2"><div className="libelle">Roulements · étude de cas 2</div><p>{e.cas2}</p></div>
      </div>
      <div className="encadre lecon" key={`l${i}`}><b>Ce qu'on en retient.</b> {e.lecon}</div>
      <div className="demarche-nav">
        <button className="puce petit" disabled={i === 0} onClick={() => setI(i - 1)}>Étape précédente</button>
        <button className="puce petit" disabled={i === ETAPES_DEMARCHE.length - 1} onClick={() => setI(i + 1)}>Étape suivante</button>
      </div>
    </div>
  )
}
