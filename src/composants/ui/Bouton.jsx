import { forwardRef } from 'react'

// Bouton : « principal » (bleu plein), « secondaire » (contour) ou « lien ».
// Avec « href », c'est un lien <a> ; sinon un <button>. La ref est transmise (pour donner le focus).
const BASE = 'inline-flex items-center justify-center gap-2 rounded-full border text-[17px] leading-tight no-underline cursor-pointer transition-colors duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roi disabled:cursor-default disabled:opacity-45'
const VARIANTES = {
  principal: 'border-roi bg-roi px-5 py-2.5 text-white shadow-douce hover:border-roi-fonce hover:bg-roi-fonce',
  secondaire: 'border-roi/35 bg-white px-5 py-2.5 text-roi hover:border-roi hover:bg-ciel',
  lien: 'border-transparent bg-transparent px-0 py-1 text-roi underline-offset-4 hover:underline',
}

export const Bouton = forwardRef(function Bouton({ variante = 'principal', href, icone: Icone, iconeApres: IconeApres, children, className = '', ...rest }, ref) {
  const classes = `${BASE} ${VARIANTES[variante] ?? VARIANTES.principal} ${className}`
  const contenu = (
    <>
      {Icone && <Icone size={18} strokeWidth={2} aria-hidden="true" />}
      {children}
      {IconeApres && <IconeApres size={18} strokeWidth={2} aria-hidden="true" />}
    </>
  )
  if (href) {
    const externe = /^https?:/.test(href)
    return <a ref={ref} href={href} className={classes} {...(externe ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>{contenu}</a>
  }
  return <button ref={ref} type="button" className={classes} {...rest}>{contenu}</button>
})
