import { Carte } from '../../composants/ui/Carte.jsx'
import { CarteFlottante } from '../../composants/ui/CarteFlottante.jsx'
import { CourbeAnimee } from '../../composants/ui/CourbeAnimee.jsx'
import { Compteur } from '../../composants/ui/Compteur.jsx'
import { AnneauStat } from '../../composants/ui/AnneauStat.jsx'
import { THEME } from '../../theme/couleurs.js'
import { fr } from '../../theme/format.js'
import { COMPOSITION_HEROS as C } from '../../contenu/accueil.js'

// Petite carte de chiffre, posée sur la composition du héros
function MiniStat({ valeur, dec, unite, libelle }) {
  return (
    <Carte className="px-4 py-3">
      <div className="text-[14px] leading-snug text-doux">{libelle}</div>
      <div className="text-[26px] leading-tight font-bold text-nuit tabular-nums">
        <Compteur valeur={valeur} dec={dec} />
        <small className="ml-1 text-[15px] font-normal text-doux">{unite}</small>
      </div>
    </Carte>
  )
}

// Colonne droite du héros : la courbe de fiabilité des turboréacteurs se dessine,
// puis trois petites cartes apparaissent l'une après l'autre et flottent légèrement.
export default function CompositionHeros() {
  const xMax = C.courbe.weibull[C.courbe.weibull.length - 1][0]
  return (
    <div className="relative lg:pt-8 lg:pb-14">
      <Carte verre className="p-5 sm:p-6">
        <div className="mb-1 text-[18px] font-bold text-nuit lg:pr-48">{C.courbe.titre}</div>
        <div className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-doux lg:pr-40">
          <span className="inline-flex items-center gap-2"><span className="h-[3px] w-5 rounded-full fond-degrade" aria-hidden="true" />Weibull à 3 paramètres (β = {fr(C.courbe.beta, 2)})</span>
          <span className="inline-flex items-center gap-2"><span className="h-0 w-5 border-t-2 border-dashed border-nuit/50" aria-hidden="true" />Kaplan-Meier (données)</span>
        </div>
        <CourbeAnimee
          series={[
            { nom: 'Kaplan-Meier (données)', points: C.courbe.kaplanMeier, couleur: THEME.nuit, epaisseur: 1.6, escalier: true, pointille: '4 4' },
            { nom: 'Weibull à 3 paramètres', points: C.courbe.weibull, couleur: THEME.roi, epaisseur: 3 },
          ]}
          domaineX={[0, xMax]}
          ticksX={[0, 100, 200, 300, 400].filter((t) => t <= xMax)}
          ticksY={[0, 0.5, 1]}
          titreX="âge (cycles)"
          titreY="R(t)"
          reperes={[{ x: C.courbe.mttf, texte: 'MTTF' }]}
        />
      </Carte>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-0 lg:block">
        <CarteFlottante delai={0.9} className="lg:absolute lg:top-0 lg:-right-6 lg:w-52">
          <MiniStat {...C.mttf} />
        </CarteFlottante>
        <CarteFlottante delai={1.3} periode={7} className="lg:absolute lg:-right-6 lg:-bottom-2 lg:w-56">
          <MiniStat {...C.rmseWiener} />
        </CarteFlottante>
        <CarteFlottante delai={1.7} periode={8} className="col-span-2 sm:col-span-1 lg:absolute lg:bottom-0 lg:-left-8">
          <Carte className="flex items-center gap-3 px-4 py-3">
            <AnneauStat valeur={C.disponibilite.valeur} dec={C.disponibilite.dec} taille={74} epaisseur={7} />
            <div className="max-w-[9rem] text-[14px] leading-snug text-doux">{C.disponibilite.libelle}</div>
          </Carte>
        </CarteFlottante>
      </div>
    </div>
  )
}
