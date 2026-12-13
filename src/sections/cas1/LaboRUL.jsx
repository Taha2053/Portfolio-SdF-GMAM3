import { useMemo, useState } from 'react'
import { ResponsiveContainer, LineChart, Line, ScatterChart, Scatter, ZAxis, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from 'recharts'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas1.json'

const ETAT_COUL = { Critique: C.rouge, Surveillance: C.ambre, Normal: C.vert }

// Suivi d'un moteur de test : RUL réelle, LSTM et modèle bayésien
export default function LaboRUL() {
  const [m, setM] = useState('31')
  const [modele, setModele] = useState('lstm')
  const ligne = D.table.find((r) => String(r.unit) === m)
  const serie = useMemo(() => D.moteurs[m].s.map(([c, vrai, lstm, deg]) => ({ c, vrai, lstm, deg })), [m])
  const nuage = D.table.map((r) => ({ vrai: r.true, pred: r[modele], unit: r.unit, etat: r.state }))
  const critiques = D.table.filter((r) => r.state === 'Critique').map((r) => r.unit)
  const aleatoire = () => setM(String(1 + Math.floor(Math.random() * 100)))
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Suivre un moteur</h4><p>Choisissez un moteur de test, ou cliquez sur un point du nuage, pour voir sa durée de vie résiduelle (RUL) prédite à chaque cycle par les deux modèles.</p></div>
        <div className="commandes">
          <select className="selecteur" value={m} onChange={(e) => setM(e.target.value)} aria-label="Moteur">
            {D.table.map((r) => <option key={r.unit} value={r.unit}>Moteur {r.unit} · {r.state}</option>)}
          </select>
          <button className="puce petit" onClick={aleatoire}>Au hasard</button>
          <button className="puce petit" onClick={() => setM(String(critiques[Math.floor(Math.random() * critiques.length)]))}>Un moteur critique</button>
        </div>
      </div>
      <div className="grille g2">
        <div>
          <div className="graph">
            <ResponsiveContainer>
              <LineChart data={serie} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid stroke="#eef0f3" />
                <XAxis dataKey="c" type="number" domain={['dataMin', 'dataMax']} tick={police} label={{ value: 'cycle', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis tick={police} width={40} />
                <Tooltip content={<Bulle titre={(l) => `Cycle ${l}`} dec={0} unite=" cycles" />} />
                <Legend wrapperStyle={police} />
                <Line dataKey="vrai" name="RUL réelle" stroke={C.encre} strokeWidth={2} dot={false} />
                <Line dataKey="lstm" name="LSTM" stroke={C.vert} strokeWidth={2} dot={false} connectNulls />
                <Line dataKey="deg" name="Bayésien" stroke={C.violet} strokeWidth={2} dot={false} connectNulls />
                <ReferenceLine y={30} stroke={C.rouge} strokeDasharray="4 4" label={{ value: 'seuil critique (30)', position: 'insideTopRight', style: { ...police, fill: C.rouge } }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="lecture-val">
            <div><div className="l">État au dernier cycle</div><div className="v" style={{ color: ETAT_COUL[ligne.state] }}>{ligne.state}</div></div>
            <div><div className="l">RUL réelle</div><div className="v">{ligne.true} cycles</div></div>
            <div><div className="l">LSTM / bayésien</div><div className="v">{fr(ligne.lstm, 0)} / {fr(ligne.deg, 0)}</div></div>
          </div>
        </div>
        <div>
          <div className="commandes" style={{ marginBottom: 6 }}>
            <button className={`puce petit ${modele === 'lstm' ? 'actif' : ''}`} onClick={() => setModele('lstm')}>LSTM (RMSE {fr(D.metrics.lstm.rmse, 2)})</button>
            <button className={`puce petit ${modele === 'deg' ? 'actif' : ''}`} onClick={() => setModele('deg')}>Bayésien (RMSE {fr(D.metrics.deg.rmse, 2)})</button>
          </div>
          <div className="graph">
            <ResponsiveContainer>
              <ScatterChart margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid stroke="#eef0f3" />
                <XAxis type="number" dataKey="vrai" name="RUL réelle" domain={[0, 200]} tick={police} label={{ value: 'RUL réelle', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis type="number" dataKey="pred" name="RUL prédite" domain={[0, 200]} tick={police} width={40} />
                <ZAxis range={[46, 46]} />
                <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 200, y: 200 }]} stroke={C.gris} strokeDasharray="4 4" />
                <Tooltip cursor={false} content={({ active, payload }) => active && payload?.length ? (
                  <div className="infobulle"><b>Moteur {payload[0].payload.unit}</b><div>RUL réelle : {payload[0].payload.vrai}</div><div>RUL prédite : {fr(payload[0].payload.pred, 0)}</div></div>) : null} />
                <Scatter data={nuage} onClick={(p) => setM(String(p.unit))} cursor="pointer">
                  {nuage.map((p) => <Cell key={p.unit} fill={String(p.unit) === m ? C.rouge : modele === 'lstm' ? C.vert : C.violet} fillOpacity={String(p.unit) === m ? 1 : 0.55} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="note">Au-dessus de la diagonale : le modèle prédit trop tard, ce qui est le plus dangereux. Le point rouge est le moteur choisi.</p>
        </div>
      </div>
    </div>
  )
}
