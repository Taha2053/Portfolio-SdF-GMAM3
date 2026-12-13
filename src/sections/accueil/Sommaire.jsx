import { BookOpen, Cog, Plane } from 'lucide-react'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { CarteLien } from '../../composants/ui/CarteLien.jsx'
import { SOMMAIRE, EN_TETE_SOMMAIRE as T } from '../../contenu/accueil.js'

// Icône de chaque section du sommaire
const ICONES = { '#ressources': BookOpen, '#cas1': Plane, '#cas2': Cog }

// Sommaire : trois grandes cartes numérotées, entièrement cliquables
export default function Sommaire() {
  return (
    <nav className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16" aria-label="Sommaire">
      <Apparition>
        <TitreSection surtitre={T.surtitre} titre={T.titre} motCle={T.motCle} />
      </Apparition>
      <Apparition className="mt-10 grid gap-4 md:grid-cols-3" classeEnfant="h-full">
        {SOMMAIRE.map((s) => <CarteLien key={s.href} {...s} icone={ICONES[s.href]} />)}
      </Apparition>
    </nav>
  )
}
