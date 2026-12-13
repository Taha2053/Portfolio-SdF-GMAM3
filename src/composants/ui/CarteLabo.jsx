import { Carte } from './Carte.jsx'

// Carte d'un « laboratoire » interactif : icône, titre, consigne (ce qu'il faut faire),
// commandes à droite (ou dessous sur téléphone), puis le graphique et les valeurs lues.
export function CarteLabo({ icone: Icone, titre, consigne, commandes, children, className = '' }) {
  return (
    <Carte className={`p-4 sm:p-6 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 max-w-2xl flex-1 basis-80 gap-3.5">
          {Icone && (
            <span className="grid size-11 shrink-0 place-items-center rounded-bloc fond-degrade text-white shadow-douce">
              <Icone size={21} strokeWidth={1.9} aria-hidden="true" />
            </span>
          )}
          <div className="min-w-0">
            <h4 className="m-0 text-[21px] leading-tight font-bold text-nuit sm:text-[22px]">{titre}</h4>
            {consigne && <p className="mt-1.5 mb-0 text-[16px] leading-relaxed text-doux">{consigne}</p>}
          </div>
        </div>
        {commandes && <div className="flex min-w-0 flex-wrap items-center gap-2">{commandes}</div>}
      </div>
      <div className="mt-5">{children}</div>
    </Carte>
  )
}
