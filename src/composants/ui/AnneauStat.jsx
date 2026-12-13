import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Compteur } from './Compteur.jsx'
import { THEME, DEGRADE } from '../../theme/couleurs.js'

// Anneau de progression qui se remplit à l'apparition.
// Au centre : une icône (prop « icone ») ou, par défaut, la valeur en pourcentage.
export function AnneauStat({ valeur, max = 100, libelle, icone: Icone, dec = 0, unite = '%', taille = 132, epaisseur = 10, couleur = 'degrade' }) {
  const id = useId()
  const reduit = useReducedMotion()
  const r = (taille - epaisseur) / 2
  const part = Math.max(0, Math.min(1, valeur / max))
  const trait = couleur === 'degrade' ? `url(#${id})` : (THEME[couleur] ?? couleur)
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: taille, height: taille }}>
        <svg width={taille} height={taille} viewBox={`0 0 ${taille} ${taille}`} className="-rotate-90" aria-hidden="true">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={DEGRADE[0]} />
              <stop offset="100%" stopColor={DEGRADE[1]} />
            </linearGradient>
          </defs>
          <circle cx={taille / 2} cy={taille / 2} r={r} fill="none" stroke={THEME.ciel} strokeWidth={epaisseur} />
          <motion.circle
            cx={taille / 2} cy={taille / 2} r={r} fill="none" stroke={trait} strokeWidth={epaisseur} strokeLinecap="round"
            initial={{ pathLength: reduit ? part : 0 }}
            whileInView={{ pathLength: part }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduit ? 0 : 1.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-nuit">
          {Icone
            ? <Icone size={taille * 0.28} strokeWidth={1.6} className="text-roi" aria-hidden="true" />
            : <span className="font-bold tabular-nums" style={{ fontSize: Math.max(15, Math.round(taille * 0.18)) }}><Compteur valeur={valeur} dec={dec} />{unite && <small className="ml-0.5 font-normal text-doux" style={{ fontSize: '0.62em' }}>{unite}</small>}</span>}
        </div>
      </div>
      {libelle && <div className="max-w-[12rem] text-center text-[15px] leading-snug text-doux">{libelle}</div>}
    </div>
  )
}
