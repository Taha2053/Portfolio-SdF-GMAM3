import { useMemo, useState } from 'react'
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { Bulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, COULEURS as C } from '../../theme/graphiques.js'
import D from '../../donnees/cas2.json'
import { MODELES, COUL } from './modeles.js'

// Suivi d'un roulement de test après son premier défaut
export default function LaboRoulement() {
  const noms = Object.keys(D.courbes)
  const [b, setB] = useState('Bearing1_3')
  const [actifs, setActifs] = useState(new Set(['Wiener', 'LSTM', 'Fiabilité (B10)']))
  const c = D.courbes[b]
  const serie = useMemo(() => c.t.map((t, i) => {
    const p = { t, vrai: c.vrai[i], bande: [c.bas[i], c.haut[i]] }
    MODELES.forEach((m) => { p[m] = c.pred[m][i] })
    return p
  }), [b])
  const basculer = (m) => setActifs((s) => { const n = new Set(s); n.has(m) ? n.delete(m) : n.add(m); return n })
  const k = D.metriques.length
  return (
    <div className="labo">
      <div className="labo-tete">
        <div><h4>Suivre un roulement de test après son premier défaut</h4><p>Choisissez un roulement et les méthodes à afficher. La bande bleue est l'intervalle de prédiction à 90 % du processus de Wiener.</p></div>
        <select className="selecteur" value={b} onChange={(e) => setB(e.target.value)} aria-label="Roulement">
          {noms.map((n) => <option key={n} value={n}>{n.replace('_', ' ')} · {D.courbes[n].t.length > 20 ? 'dégradation longue' : 'défaut brutal'}</option>)}
        </select>
      </div>
      <div className="commandes" style={{ marginBottom: 8 }}>
        {MODELES.map((m) => <button key={m} className={`puce petit ${actifs.has(m) ? 'actif' : ''}`} onClick={() => basculer(m)} style={actifs.has(m) ? { borderColor: COUL[m], color: COUL[m], background: '#fff' } : {}}>{m}</button>)}
      </div>
      <div className="graph haut">
        <ResponsiveContainer>
          <ComposedChart data={serie} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
            <CartesianGrid stroke="#eef0f3" />
            <XAxis dataKey="t" type="number" domain={['dataMin', 'dataMax']} tick={police} tickFormatter={(v) => fr(v, 0)} label={{ value: 'temps (min)', position: 'insideBottomRight', offset: -2, style: police }} />
            <YAxis tick={police} width={44} label={{ value: 'RUL (min)', angle: -90, position: 'insideLeft', style: police }} />
            <Tooltip content={<Bulle titre={(l) => `t = ${fr(l, 1)} min`} dec={1} unite=" min" />} />
            <Legend wrapperStyle={police} />
            {actifs.has('Wiener') && <Area dataKey="bande" name="Intervalle 90 % (Wiener)" stroke="none" fill={C.accent} fillOpacity={0.12} isAnimationActive={false} legendType="square" />}
            <Line dataKey="vrai" name="RUL réelle" stroke={C.encre} strokeWidth={2.5} dot={false} />
            {MODELES.filter((m) => actifs.has(m)).map((m) => <Line key={m} dataKey={m} name={m} stroke={COUL[m]} strokeWidth={1.8} dot={false} />)}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <p className="note">Premier défaut détecté à {fr(c.fpt, 1)} min. Couverture de l'intervalle du Wiener sur ce roulement : {fr(D.couverture.par_roulement[noms.indexOf(b)] * 100, 0)} % (moyenne sur les {noms.length} roulements : {fr(D.couverture.moyenne * 100, 0)} %).</p>
    </div>
  )
}
