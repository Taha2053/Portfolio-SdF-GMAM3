import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { AnneauStat } from '../../composants/ui/AnneauStat.jsx'
import { Badge } from '../../composants/ui/Badge.jsx'
import { ANNEAUX, EN_TETE_ANNEAUX as T } from '../../contenu/accueil.js'

// Quatre chiffres clés en anneaux animés, avec l'étude concernée
export default function ChiffresCles() {
  return (
    <section className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16" aria-label={T.titre}>
      <Apparition>
        <TitreSection surtitre={T.surtitre} titre={T.titre} motCle={T.motCle} degrade intro={T.intro} />
      </Apparition>
      <Apparition className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4" classeEnfant="h-full">
        {ANNEAUX.map((a) => (
          <Carte key={a.libelle} survol className="flex h-full flex-col items-center gap-4 p-6 text-center">
            <AnneauStat valeur={a.valeur} dec={a.dec} couleur={a.couleur} taille={136} epaisseur={11} />
            <div className="text-[17px] leading-snug text-nuit">{a.libelle}</div>
            <Badge ton={a.etude === 'Étude de cas 1' ? 'neutre' : a.etude === 'Étude de cas 2' ? 'bon' : 'surveillance'}>{a.etude}</Badge>
            {a.note && <p className="m-0 text-[15px] leading-snug text-doux">{a.note}</p>}
          </Carte>
        ))}
      </Apparition>
    </section>
  )
}
