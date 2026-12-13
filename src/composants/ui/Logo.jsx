import { useId } from 'react'
import { DEGRADE } from '../../theme/couleurs.js'

// Logo du portfolio : monogramme « SdF » dans un carré arrondi en dégradé bleu (SVG)
export function Logo({ taille = 36, className = '' }) {
  const id = useId()
  return (
    <svg width={taille} height={taille} viewBox="0 0 40 40" className={className} role="img" aria-label="Logo SdF">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={DEGRADE[0]} />
          <stop offset="100%" stopColor={DEGRADE[1]} />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${id})`} />
      <rect x="0.5" y="0.5" width="39" height="39" rx="10.5" fill="none" stroke="#fff" strokeOpacity="0.25" />
      <text x="20" y="26.5" textAnchor="middle" fill="#fff" fontFamily='"Times New Roman", Times, serif' fontSize="17" fontWeight="700" letterSpacing="-0.3">SdF</text>
    </svg>
  )
}
