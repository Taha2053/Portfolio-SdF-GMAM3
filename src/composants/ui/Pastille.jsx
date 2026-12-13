// Pastille de filtre à bascule : icône, libellé et nombre. aria-pressed indique si le filtre est actif.
export function Pastille({ icone: Icone, nombre, actif = false, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={actif}
      onClick={onClick}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 font-normal py-1.5 text-[16px] leading-tight whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi ${actif ? 'border-nuit bg-nuit text-white' : 'border-bordure bg-white text-doux hover:border-roi/50 hover:text-nuit'} ${className}`}
    >
      {Icone && <Icone size={16} aria-hidden="true" />}
      {children}
      {nombre !== undefined && (
        <span className={`min-w-6 rounded-full px-1.5 text-center text-[14px] tabular-nums ${actif ? 'bg-white/20 text-white' : 'bg-ciel text-roi'}`}>{nombre}</span>
      )}
    </button>
  )
}
