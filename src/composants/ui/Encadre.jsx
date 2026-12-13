// Encadré mis en valeur : barre de couleur à gauche, fond teinté, petit titre facultatif avec icône.
// ton : « bleu » (problématique) ou « vert » (perspectives).
const TONS = {
  bleu: 'border-roi bg-ciel text-nuit',
  vert: 'border-bon bg-bon-clair text-nuit',
}
export function Encadre({ ton = 'bleu', titre, icone: Icone, children, className = '' }) {
  return (
    <div className={`rounded-r-bloc border-l-4 px-5 py-4 text-[17px] leading-relaxed ${TONS[ton] ?? TONS.bleu} ${className}`}>
      {titre && (
        <div className={`mb-1.5 flex items-center gap-2 text-[15px] font-bold ${ton === 'vert' ? 'text-bon' : 'text-roi'}`}>
          {Icone && <Icone size={17} aria-hidden="true" />}{titre}
        </div>
      )}
      {children}
    </div>
  )
}
