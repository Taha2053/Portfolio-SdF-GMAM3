import { Compteur } from './Compteur.jsx'

// Rangée de chiffres clés séparés par de fins traits verticaux, avec compteurs animés.
// Deux colonnes sur téléphone, toutes sur une ligne à partir de 640 px.
export function RangeeChiffres({ chiffres, className = '' }) {
  return (
    <dl className={`m-0 grid grid-cols-2 gap-y-5 sm:grid-cols-4 ${className}`}>
      {chiffres.map((c) => (
        <div
          key={c.libelle}
          className="border-l border-bordure pl-4 max-sm:odd:border-l-0 max-sm:odd:pl-0 sm:first:border-l-0 sm:first:pl-0"
          title={c.note}
        >
          <dd className="m-0 text-[34px] leading-none font-bold text-nuit tabular-nums sm:text-[38px]">
            <Compteur valeur={c.valeur} dec={c.dec ?? 0} />
            {c.unite && <small className="ml-1 text-lg font-normal text-doux">{c.unite}</small>}
          </dd>
          <dt className="mt-1.5 text-[16px] leading-snug text-doux">{c.libelle}</dt>
        </div>
      ))}
    </dl>
  )
}
