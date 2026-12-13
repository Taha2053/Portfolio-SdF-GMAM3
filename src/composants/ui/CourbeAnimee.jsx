import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { fr } from '../../theme/format.js'
import { THEME } from '../../theme/couleurs.js'

// Petit graphique SVG dont les courbes se dessinent progressivement à l'apparition.
// series : [{ points: [[x, y], …], couleur, epaisseur, escalier, pointille, nom }]
// reperes : lignes verticales annotées [{ x, texte }]
// Le dessin suit la largeur réelle du conteneur : les libellés gardent leur taille sur téléphone.
const M = { g: 44, d: 14, h: 30, b: 40 }

export function CourbeAnimee({ series, domaineX, domaineY = [0, 1], ticksX = [], ticksY = [], titreX, titreY, reperes = [], decY = 1, duree = 2.2 }) {
  const reduit = useReducedMotion()
  const ref = useRef(null)
  const [L, setL] = useState(520)
  useEffect(() => {
    const el = ref.current
    if (!el || !('ResizeObserver' in window)) return
    const obs = new ResizeObserver(([e]) => setL(Math.max(260, Math.round(e.contentRect.width))))
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  const H = Math.round(Math.min(320, Math.max(230, L * 0.6)))
  const sx = (x) => M.g + ((x - domaineX[0]) / (domaineX[1] - domaineX[0])) * (L - M.g - M.d)
  const sy = (y) => H - M.b - ((y - domaineY[0]) / (domaineY[1] - domaineY[0])) * (H - M.h - M.b)
  const chemin = (pts, escalier) => pts.map(([x, y], i) => {
    if (i === 0) return `M${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`
    return escalier ? `H${sx(x).toFixed(1)} V${sy(y).toFixed(1)}` : `L${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`
  }).join(' ')
  const police = { fontFamily: '"Times New Roman", Times, serif', fontSize: 14, fill: THEME.doux }
  return (
    <div ref={ref} className="w-full">
      <svg viewBox={`0 0 ${L} ${H}`} width={L} height={H} className="block h-auto w-full" role="img" aria-label={series.map((s) => s.nom).filter(Boolean).join(', ')}>
        {ticksY.map((t) => (
          <g key={`y${t}`}>
            <line x1={M.g} x2={L - M.d} y1={sy(t)} y2={sy(t)} stroke={THEME.bordure} strokeDasharray="3 4" />
            <text x={M.g - 8} y={sy(t) + 4} textAnchor="end" style={police}>{fr(t, decY)}</text>
          </g>
        ))}
        {ticksX.map((t) => <text key={`x${t}`} x={sx(t)} y={H - M.b + 20} textAnchor="middle" style={police}>{fr(t, 0)}</text>)}
        {titreX && <text x={L - M.d} y={H - 4} textAnchor="end" style={police}>{titreX}</text>}
        {titreY && <text x={M.g - 8} y={14} textAnchor="end" style={police}>{titreY}</text>}
        {reperes.map((r) => (
          <g key={r.texte}>
            <motion.line x1={sx(r.x)} x2={sx(r.x)} y1={sy(domaineY[1])} y2={sy(domaineY[0])} stroke={THEME.nuit} strokeDasharray="4 4" strokeOpacity={0.5}
              initial={{ opacity: reduit ? 1 : 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: reduit ? 0 : duree * 0.8, duration: 0.5 }} />
            <motion.text x={sx(r.x) + 6} y={M.h + 12} style={{ ...police, fill: THEME.nuit }}
              initial={{ opacity: reduit ? 1 : 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: reduit ? 0 : duree * 0.8, duration: 0.5 }}>{r.texte}</motion.text>
          </g>
        ))}
        {series.map((s, i) => (
          <motion.path
            key={s.nom ?? i}
            d={chemin(s.points, s.escalier)}
            fill="none"
            stroke={s.couleur}
            strokeWidth={s.epaisseur ?? 2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={s.pointille}
            initial={{ pathLength: reduit ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduit ? 0 : duree, delay: reduit ? 0 : i * 0.25, ease: [0.45, 0, 0.2, 1] }}
          />
        ))}
      </svg>
    </div>
  )
}
