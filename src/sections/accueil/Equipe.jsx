import { GraduationCap } from 'lucide-react'
import { IconeGithub } from '../../composants/ui/IconeGithub.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Avatar } from '../../composants/ui/Avatar.jsx'
import { Badge } from '../../composants/ui/Badge.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { GROUPES, ENCADRANT, EN_TETE_EQUIPE as T } from '../../contenu/equipe.js'

// Équipe : une carte par personne, groupée par étude, avec le dépôt de chaque étude ; l'encadrant à part
export default function Equipe() {
  return (
    <section className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16" aria-label={T.surtitre}>
      <Apparition>
        <TitreSection surtitre={T.surtitre} titre={T.titre} motCle={T.motCle} intro={T.intro} />
      </Apparition>

      <div className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-6">
        {GROUPES.map((g, k) => (
          <div key={g.etude} className={k === 0 ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <Badge ton={k === 0 ? 'neutre' : 'bon'}>{g.titre}</Badge>
              <Bouton variante="lien" href={g.depot} icone={IconeGithub}>Dépôt GitHub</Bouton>
            </div>
            <Apparition className={`grid gap-3 ${g.membres.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`} classeEnfant="h-full" decalage={0.07}>
              {g.membres.map((m) => (
                <Carte key={m} survol className="flex h-full flex-col items-center gap-3 px-4 py-6 text-center">
                  <Avatar nom={m} taille={60} />
                  <div className="text-[19px] leading-tight font-bold text-nuit">{m}</div>
                  <div className="text-[15px] text-doux">{g.etude} · {g.sujet.toLowerCase()}</div>
                </Carte>
              ))}
            </Apparition>
          </div>
        ))}
      </div>

      <Apparition className="mt-8">
        <Carte className="flex flex-wrap items-center gap-4 bg-ciel/60 px-5 py-4">
          <span className="grid size-11 place-items-center rounded-full bg-white text-roi shadow-douce"><GraduationCap size={22} aria-hidden="true" /></span>
          <div>
            <div className="text-[18px] text-nuit"><b>{ENCADRANT.fonction} :</b> {ENCADRANT.nom}</div>
            <div className="text-[15px] text-doux">{ENCADRANT.module}</div>
          </div>
        </Carte>
      </Apparition>
    </section>
  )
}
