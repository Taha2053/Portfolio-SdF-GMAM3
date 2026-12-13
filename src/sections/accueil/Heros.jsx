import { ArrowRight, BookOpen } from 'lucide-react'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { Badge } from '../../composants/ui/Badge.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { RangeeChiffres } from '../../composants/ui/RangeeChiffres.jsx'
import { FondDecoratif } from '../../composants/ui/FondDecoratif.jsx'
import { HEROS, CHIFFRES_HEROS } from '../../contenu/accueil.js'
import CompositionHeros from './CompositionHeros.jsx'

// Première vue : titre, introduction, boutons et chiffres à gauche ; composition animée à droite
export default function Heros() {
  const k = HEROS.titre.indexOf(HEROS.motCle)
  return (
    <section id="accueil" className="relative isolate overflow-hidden">
      <FondDecoratif className="-z-10" />
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-4 pt-28 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-36 lg:pb-24">
        <Apparition decalage={0.1}>
          <Badge ton="neutre">{HEROS.badge}</Badge>
          <h1 className="mt-5 mb-0 text-[40px] leading-[1.06] font-bold text-nuit sm:text-[54px] lg:text-[60px]">
            {HEROS.titre.slice(0, k)}<span className="texte-degrade">{HEROS.motCle}</span>{HEROS.titre.slice(k + HEROS.motCle.length)}
          </h1>
          <p className="mt-5 mb-0 max-w-xl text-[20px] leading-relaxed text-doux">{HEROS.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Bouton href={HEROS.boutons[0].href} iconeApres={ArrowRight}>{HEROS.boutons[0].texte}</Bouton>
            <Bouton href={HEROS.boutons[1].href} variante="secondaire" icone={BookOpen}>{HEROS.boutons[1].texte}</Bouton>
          </div>
          <RangeeChiffres chiffres={CHIFFRES_HEROS} className="mt-10 max-w-xl" />
        </Apparition>
        <CompositionHeros />
      </div>
    </section>
  )
}
