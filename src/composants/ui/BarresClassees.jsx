import { motion, useReducedMotion } from 'motion/react'
import { fr } from '../../theme/format.js'

// Barres horizontales classées (HTML, pas SVG) : chaque ligne glisse à sa nouvelle place quand l'ordre
// change, la largeur s'anime. Barre en dégradé bleu ; « ton » change la couleur d'une ligne
// (« fort » : mise en valeur, « neutre » : gris, « reference » : bleu nuit).
// lignes : [{ cle, nom, valeur, ton, infobulle }]
const TONS = {
  normal: 'bg-linear-to-r from-roi/55 to-indigo-vif/55',
  fort: 'fond-degrade',
  neutre: 'bg-[#cbd5e1]',
  reference: 'bg-nuit/80',
}
export function BarresClassees({ lignes, dec = 1, unite = '', max, label, className = '' }) {
  const reduit = useReducedMotion()
  const plafond = max ?? Math.max(...lignes.map((l) => l.valeur))
  return (
    <ol aria-label={label} className={`m-0 list-none space-y-2.5 p-0 ${className}`}>
      {lignes.map((l, i) => (
        <motion.li
          key={l.cle}
          layout={!reduit}
          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          className="grid grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[13rem_minmax(0,1fr)]"
          title={l.infobulle}
        >
          <span className={`text-right text-[15px] leading-tight sm:text-[16px] ${l.ton === 'fort' ? 'font-bold text-nuit' : 'text-texte'}`}>
            <span className="mr-1.5 text-doux tabular-nums">{i + 1}.</span>{l.nom}
          </span>
          <span className="flex min-w-0 items-center gap-2">
            <span className="h-7 min-w-0 flex-1 overflow-hidden rounded-r-full bg-fond">
              <motion.span
                className={`block h-full rounded-r-full ${TONS[l.ton] ?? TONS.normal}`}
                initial={reduit ? false : { width: 0 }}
                animate={{ width: `${(l.valeur / plafond) * 100}%` }}
                transition={{ duration: reduit ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
            <span className="w-16 shrink-0 text-[15px] font-bold text-nuit tabular-nums">{fr(l.valeur, dec)}{unite}</span>
          </span>
        </motion.li>
      ))}
    </ol>
  )
}
