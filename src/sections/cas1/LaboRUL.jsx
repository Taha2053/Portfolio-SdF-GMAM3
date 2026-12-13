import { useMemo, useState } from 'react'
import { Plane, Shuffle, TriangleAlert } from 'lucide-react'
import { ResponsiveContainer, LineChart, Line, ScatterChart, Scatter, ZAxis, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from 'recharts'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { Selecteur } from '../../composants/ui/Selecteur.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { Badge } from '../../composants/ui/Badge.jsx'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { GraphiqueVisible } from '../../composants/ui/GraphiqueVisible.jsx'
import { Bulle, CadreBulle } from '../../composants/ui/Bulle.jsx'
import { fr } from '../../theme/format.js'
import { police, AXE, GRILLE, LEGENDE, COULEURS as C } from '../../theme/graphiques.js'
import { LABOS_CAS1, SEUIL_CRITIQUE } from '../../contenu/cas1.js'
import D from '../../donnees/cas1.json'

const L = LABOS_CAS1.rul
const TON_ETAT = { Critique: 'critique', Surveillance: 'surveillance', Normal: 'bon' }
const OPTIONS = D.table.map((r) => [String(r.unit), `Moteur ${r.unit} · ${r.state}`])
const CRITIQUES = D.table.filter((r) => r.state === 'Critique').map((r) => String(r.unit))
const auHasard = (liste, sauf) => { const l = liste.filter((x) => x !== sauf); return l[Math.floor(Math.random() * l.length)] }

// Suivi d'un moteur de test : RUL réelle, LSTM et modèle bayésien, et nuage prédit contre réel
export default function LaboRUL() {
  const [m, setM] = useState(L.moteurDefaut)
  const [modele, setModele] = useState('lstm')
  const ligne = D.table.find((r) => String(r.unit) === m)
  const serie = useMemo(() => D.moteurs[m].s.map(([c, vrai, lstm, deg]) => ({ c, vrai, lstm, deg })), [m])
  const nuage = D.table.map((r) => ({ vrai: r.true, pred: r[modele], unit: r.unit }))
  const couleurModele = modele === 'lstm' ? C.accent : C.violet
  return (
    <CarteLabo
      icone={Plane}
      titre={L.titre}
      consigne={L.consigne}
      commandes={(
        <>
          <Selecteur label="Moteur de test" valeur={m} onChange={setM} options={OPTIONS} className="w-60 max-w-full" />
          <Bouton variante="secondaire" icone={Shuffle} onClick={() => setM(auHasard(OPTIONS.map((o) => o[0]), m))} className="py-2!">Au hasard</Bouton>
          <Bouton variante="secondaire" icone={TriangleAlert} onClick={() => setM(auHasard(CRITIQUES, m))} className="py-2!">Un moteur critique</Bouton>
        </>
      )}
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="text-[18px] font-bold text-nuit">Moteur {ligne.unit}</span>
        <Badge ton={TON_ETAT[ligne.state]}>{ligne.state}</Badge>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <GraphiqueVisible label={`RUL du moteur ${m}`} hauteur={320}>
            <ResponsiveContainer>
              <LineChart data={serie} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
                <CartesianGrid {...GRILLE} />
                <XAxis {...AXE} dataKey="c" type="number" domain={['dataMin', 'dataMax']} label={{ value: 'cycle', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis {...AXE} width={40} />
                <Tooltip content={<Bulle titre={(l) => `Cycle ${l}`} dec={0} unite=" cycles" />} />
                <Legend {...LEGENDE} />
                <Line dataKey="vrai" name="RUL réelle" stroke={C.encre} strokeWidth={2.5} dot={false} animationDuration={900} />
                <Line dataKey="lstm" name="LSTM" stroke={C.accent} strokeWidth={2.2} dot={false} connectNulls animationDuration={900} />
                <Line dataKey="deg" name="Bayésien" stroke={C.violet} strokeWidth={2.2} dot={false} connectNulls animationDuration={900} />
                <ReferenceLine y={SEUIL_CRITIQUE} stroke={C.rouge} strokeDasharray="4 4" label={{ value: `seuil critique (${SEUIL_CRITIQUE})`, position: 'insideTopRight', style: { ...police, fill: C.rouge } }} />
              </LineChart>
            </ResponsiveContainer>
          </GraphiqueVisible>
        </div>
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap gap-2" role="group" aria-label="Modèle du nuage">
            <Pastille actif={modele === 'lstm'} onClick={() => setModele('lstm')}>LSTM (RMSE {fr(D.metrics.lstm.rmse, 2)})</Pastille>
            <Pastille actif={modele === 'deg'} onClick={() => setModele('deg')}>Bayésien (RMSE {fr(D.metrics.deg.rmse, 2)})</Pastille>
          </div>
          <GraphiqueVisible label="RUL prédite contre RUL réelle" hauteur={276} hauteurMobile={260}>
            <ResponsiveContainer>
              <ScatterChart margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
                <CartesianGrid {...GRILLE} />
                <XAxis {...AXE} type="number" dataKey="vrai" name="RUL réelle" domain={[0, 200]} label={{ value: 'RUL réelle', position: 'insideBottomRight', offset: -2, style: police }} />
                <YAxis {...AXE} type="number" dataKey="pred" name="RUL prédite" domain={[0, 200]} width={40} />
                <ZAxis range={[46, 46]} />
                <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 200, y: 200 }]} stroke={C.gris} strokeDasharray="4 4" />
                <Tooltip cursor={false} content={({ active, payload }) => active && payload?.length ? (
                  <CadreBulle titre={`Moteur ${payload[0].payload.unit}`}>
                    <div>RUL réelle : <b>{payload[0].payload.vrai}</b></div>
                    <div>RUL prédite : <b>{fr(payload[0].payload.pred, 0)}</b></div>
                  </CadreBulle>) : null} />
                <Scatter data={nuage} onClick={(p) => setM(String(p.unit))} cursor="pointer" animationDuration={700}>
                  {nuage.map((p) => {
                    const choisi = String(p.unit) === m
                    return <Cell key={p.unit} fill={choisi ? C.rouge : couleurModele} fillOpacity={choisi ? 1 : 0.45} stroke={choisi ? '#fff' : 'none'} strokeWidth={2} />
                  })}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </GraphiqueVisible>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <CarteStat petite survol={false} libelle="RUL réelle" valeur={ligne.true} dec={0} unite="cycles" />
        <CarteStat petite survol={false} libelle="RUL prédite par le LSTM" valeur={ligne.lstm} dec={0} unite="cycles" />
        <CarteStat petite survol={false} libelle="RUL prédite par le bayésien" valeur={ligne.deg} dec={0} unite="cycles" />
      </div>
      <p className="mt-3 mb-0 text-[15px] text-doux">{L.note}</p>
    </CarteLabo>
  )
}
