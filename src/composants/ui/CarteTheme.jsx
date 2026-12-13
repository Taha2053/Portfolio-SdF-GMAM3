import { useId } from 'react'
import { motion } from 'motion/react'
import { Compteur } from './Compteur.jsx'

// Carte de thème sélectionnable : icône, titre, phrase d'accroche et nombre de ressources (compteur animé).
// La carte active a une bordure en dégradé et s'élève légèrement. C'est un bouton (aria-pressed).
export function CarteTheme({ icone: Icone, titre, accroche, nombre, unite = 'ressources', actif = false, onClick, compacte = false, className = '' }) {
  const id = useId()
  return (
    <motion.button
      type="button"
      aria-pressed={actif}
      aria-label={`${titre}, ${nombre} ${unite}`}
      aria-describedby={accroche ? id : undefined}
      onClick={onClick}
      animate={{ y: actif ? -4 : 0 }}
      whileHover={actif ? undefined : { y: -2 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={`group relative block h-full w-full cursor-pointer rounded-carte border-0 p-[2px] text-left transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-roi ${actif ? 'fond-degrade shadow-elevee' : 'bg-bordure shadow-douce hover:shadow-elevee'} ${className}`}
    >
      <span className={`flex h-full rounded-[calc(var(--radius-carte)-2px)] bg-carte ${compacte ? 'items-center gap-4 px-5 py-4' : 'flex-col gap-4 p-6'}`}>
        <span className="flex items-center justify-between gap-3">
          <span className={`grid size-12 shrink-0 place-items-center rounded-bloc transition-colors duration-300 ${actif ? 'fond-degrade text-white' : 'bg-ciel text-roi'}`}>
            <Icone size={24} strokeWidth={1.8} aria-hidden="true" />
          </span>
          {!compacte && (
            <span className="text-right leading-none">
              <span className="block text-[32px] font-bold text-nuit tabular-nums"><Compteur valeur={nombre} dec={0} /></span>
              <span className="text-[14px] text-doux">{unite}</span>
            </span>
          )}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[21px] leading-tight font-bold text-nuit">{titre}</span>
          {accroche && <span id={id} className="mt-1.5 text-[16px] leading-relaxed text-doux">{accroche}</span>}
        </span>
        {compacte && <span className="shrink-0 text-[17px] text-nuit tabular-nums"><b><Compteur valeur={nombre} dec={0} /></b> <span className="text-[14px] text-doux">{unite}</span></span>}
      </span>
    </motion.button>
  )
}
