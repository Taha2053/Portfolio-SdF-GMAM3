import { GROUPES } from '../../contenu/equipe.js'

// Équipe : les deux groupes et le dépôt de chaque projet
export default function Equipe() {
  return (
    <div className="equipe">
      {GROUPES.map((g) => (
        <div className="groupe" key={g.titre}>
          <div className="libelle">{g.titre}</div>
          <div className="membres">{g.membres.map((m) => <span className="membre" key={m}><span className="ini" style={{ background: g.couleur }}>{m.split(' ').map((x) => x[0]).join('')}</span>{m}</span>)}</div>
          <a href={g.depot} target="_blank" rel="noopener noreferrer">Dépôt GitHub du projet</a>
        </div>
      ))}
    </div>
  )
}
