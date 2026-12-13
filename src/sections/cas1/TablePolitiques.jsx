import { useState } from 'react'
import { fr } from '../../theme/format.js'
import D from '../../donnees/cas1.json'

// Tableau triable des sept politiques de maintenance
export default function TablePolitiques() {
  const [tri, setTri] = useState({ k: 'cout', asc: true })
  const lignes = [...D.politiques].sort((a, b) => (tri.asc ? 1 : -1) * (a[tri.k] - b[tri.k]))
  const th = (k, nom) => <th className="n tri" onClick={() => setTri({ k, asc: tri.k === k ? !tri.asc : true })}>{nom}{tri.k === k ? (tri.asc ? ' ↑' : ' ↓') : ''}</th>
  return (
    <div className="labo">
      <div className="labo-tete"><div><h4>Les sept politiques en détail</h4><p>Cliquez sur un en-tête pour trier. Décision prise au dernier cycle observé, inspection suivante dans 30 cycles, Cc = 5 Cp.</p></div></div>
      <div className="table-defile">
        <table>
          <thead><tr><th>Politique</th>{th('defaillances', 'Pannes')}{th('inutiles', 'Interventions inutiles')}{th('vie_sacrifiee', 'Vie sacrifiée')}{th('cout', 'Coût (Cp)')}<th className="n">IC 95 %</th>{th('gain_vs_corrective', 'Baisse du coût')}</tr></thead>
          <tbody>
            {lignes.map((p) => (
              <tr key={p.politique} className={p.politique === 'lstm' ? 'fort' : ''}>
                <td>{p.nom}</td><td className="n">{p.defaillances}</td><td className="n">{p.inutiles}</td><td className="n">{fr(p.vie_sacrifiee, 0)}</td>
                <td className="n">{fr(p.cout, 1)}</td><td className="n">{fr(p.cout_ic[0], 1)} à {fr(p.cout_ic[1], 1)}</td><td className="n">{fr(p.gain_vs_corrective, 0)} %</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
