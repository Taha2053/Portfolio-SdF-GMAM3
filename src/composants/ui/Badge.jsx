// Pastille d'état : bon (vert), surveillance (orange), critique (rouge), neutre (bleu) ou indigo
const TONS = {
  bon: 'bg-bon-clair text-bon',
  surveillance: 'bg-surveillance-clair text-surveillance',
  critique: 'bg-critique-clair text-critique',
  neutre: 'bg-ciel text-roi',
  indigo: 'bg-indigo-vif/10 text-indigo-vif',
}
const POINTS = { bon: 'bg-bon', surveillance: 'bg-surveillance', critique: 'bg-critique', neutre: 'bg-roi', indigo: 'bg-indigo-vif' }

export function Badge({ ton = 'neutre', point = true, children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[15px] leading-6 whitespace-nowrap ${TONS[ton] ?? TONS.neutre} ${className}`}>
      {point && <span className={`size-2 rounded-full ${POINTS[ton] ?? POINTS.neutre}`} aria-hidden="true" />}
      {children}
    </span>
  )
}
