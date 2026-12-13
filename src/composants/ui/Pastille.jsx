// Pastille de filtre à bascule : icône, libellé et nombre. aria-pressed indique si le filtre est actif.
// Avec « couleur » (ex. une série de graphique) : point de couleur, et bordure de cette couleur quand elle est active.
export function Pastille({ icone: Icone, nombre, couleur, actif = false, onClick, children, className = '' }) {
  const style = couleur
    ? (actif ? 'border-transparent bg-white text-nuit shadow-douce' : 'border-bordure bg-white text-doux hover:text-nuit')
    : (actif ? 'border-nuit bg-nuit text-white' : 'border-bordure bg-white text-doux hover:border-roi/50 hover:text-nuit')
  return (
    <button
      type="button"
      aria-pressed={actif}
      onClick={onClick}
      style={couleur && actif ? { borderColor: couleur } : undefined}
      className={`inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-normal text-[16px] leading-tight whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi ${style} ${className}`}
    >
      {couleur && <span className="size-2.5 rounded-full transition-opacity" style={{ background: couleur, opacity: actif ? 1 : 0.35 }} aria-hidden="true" />}
      {Icone && <Icone size={16} aria-hidden="true" />}
      {children}
      {nombre !== undefined && (
        <span className={`min-w-6 rounded-full px-1.5 text-center text-[14px] tabular-nums ${actif && !couleur ? 'bg-white/20 text-white' : 'bg-ciel text-roi'}`}>{nombre}</span>
      )}
    </button>
  )
}
