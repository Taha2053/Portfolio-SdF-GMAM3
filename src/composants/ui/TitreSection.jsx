// En-tête de section : petit surtitre, grand titre avec un mot mis en valeur, phrase d'introduction.
// « motCle » est cherché dans le titre et affiché en bleu (ou en dégradé avec « degrade »).
export function TitreSection({ surtitre, titre, motCle, degrade = false, intro, centre = false, niveau = 2, className = '' }) {
  const Titre = `h${niveau}`
  const k = motCle ? titre.indexOf(motCle) : -1
  const valeur = degrade ? 'texte-degrade' : 'text-roi'
  return (
    <header className={`max-w-3xl ${centre ? 'mx-auto text-center' : ''} ${className}`}>
      {surtitre && (
        <div className={`mb-3 inline-flex items-center gap-2 text-[15px] tracking-wide text-roi ${centre ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-roi/60" aria-hidden="true" />
          {surtitre}
        </div>
      )}
      <Titre className="m-0 text-[34px] font-bold leading-[1.12] text-nuit sm:text-[46px]">
        {k < 0 ? titre : <>{titre.slice(0, k)}<span className={valeur}>{motCle}</span>{titre.slice(k + motCle.length)}</>}
      </Titre>
      {intro && <p className="mt-4 mb-0 text-[19px] leading-relaxed text-doux">{intro}</p>}
    </header>
  )
}
