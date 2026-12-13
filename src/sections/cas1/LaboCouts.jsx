import { useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, LabelList } from 'recharts'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas1.json'

const RAPPORTS = D.rapports.map((r) => r.rapport)
const NOMS = { corrective: 'Corrective', age_fixe: 'Âge fixe (T*)', classifieur_05: 'Classifieur, 0,5', classifieur_couts: 'Classifieur, seuil de Bayes',
  lstm: 'LSTM', degradation_mediane: 'Bayésien, médiane', degradation_p10: 'Bayésien, quantile P10', parfaite: 'Décision parfaite' }
const COUL_POL = { corrective: C.gris, age_fixe: C.ambre, classifieur_05: C.cyan, classifieur_couts: C.cyan, lstm: C.vert, degradation_mediane: C.violet, degradation_p10: C.violet, parfaite: C.encre }

// Coût de chaque politique selon le rapport Cc / Cp
export default function LaboCouts() {
  const [k, setK] = useState(3)
  const row = D.rapports[k]
  const barres = Object.keys(NOMS).map((p) => ({ p, nom: NOMS[p], cout: row[p] })).sort((a, b) => a.cout - b.cout)
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Quel est le coût de chaque politique ?</h4><p>Changez le rapport entre le coût d'une panne (Cc) et celui d'une intervention prévue (Cp) : le classement des politiques et l'âge optimal de remplacement se recalculent.</p></div>
      </div>
      <div className="commandes" style={{ marginBottom: 10 }}>
        <span style={{ color: 'var(--doux)', fontSize: 16 }}>Cc / Cp =</span>
        {RAPPORTS.map((r, i) => <button key={r} className={`puce petit ${i === k ? 'actif' : ''}`} onClick={() => setK(i)}>{fr(r, r % 1 ? 1 : 0)}</button>)}
      </div>
      <div className="graph haut">
        <ResponsiveContainer>
          <BarChart data={barres} layout="vertical" margin={{ top: 4, right: 56, left: 8, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" horizontal={false} />
            <XAxis type="number" tick={police} label={{ value: 'coût total sur les 100 moteurs de test (unités de Cp)', position: 'insideBottom', offset: -2, style: police }} height={44} />
            <YAxis type="category" dataKey="nom" tick={police} width={170} />
            <Tooltip content={<Bulle dec={1} unite=" Cp" />} cursor={{ fill: '#f2f4f7' }} />
            <Bar dataKey="cout" name="Coût" radius={[0, 6, 6, 0]} animationDuration={500}>
              {barres.map((b) => <Cell key={b.p} fill={COUL_POL[b.p]} />)}
              <LabelList dataKey="cout" position="right" formatter={(v) => fr(v, 1)} style={police} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="lecture-val">
        <div><div className="l">Âge optimal de remplacement T*</div><div className="v">{fr(row.T_opt, 1)} cycles</div></div>
        <div><div className="l">Politique la moins chère (réaliste)</div><div className="v" style={{ fontSize: 19 }}>{barres.filter((b) => b.p !== 'parfaite')[0].nom}</div></div>
        <div><div className="l">Baisse du coût LSTM / correctif</div><div className="v">{fr((1 - row.lstm / row.corrective) * 100, 0)} %</div></div>
      </div>
      <p className="note">Plus une panne coûte cher, plus il faut remplacer tôt : T* passe de {fr(D.rapports[0].T_opt, 1)} cycles (Cc/Cp = 1,5) à {fr(D.rapports[D.rapports.length - 1].T_opt, 1)} cycles (Cc/Cp = 20).</p>
    </div>
  )
}
