import { useState } from 'react'
import { ExternalLink, Sparkles } from 'lucide-react'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { EnTeteEtude } from '../../composants/ui/EnTeteEtude.jsx'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { Onglets } from '../../composants/ui/Onglets.jsx'
import { PanneauOnglet } from '../../composants/ui/PanneauOnglet.jsx'
import { Encadre } from '../../composants/ui/Encadre.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { IconeGithub } from '../../composants/ui/IconeGithub.jsx'

// Petit libellé bleu au-dessus d'un paragraphe
export function Libelle({ children }) {
  return <div className="mb-1.5 text-[14px] tracking-wide text-roi uppercase">{children}</div>
}

// Conclusions d'une étude : constats en cartes avec icône (le dernier, les limites, en orange),
// encadré « Perspectives » et boutons vers le code, la vidéo ou le rapport
export function Conclusions({ constats, perspectives, boutons, icones }) {
  return (
    <div className="space-y-6">
      <Apparition className="grid gap-4 md:grid-cols-2" classeEnfant="h-full">
        {constats.map((c, i) => {
          const Icone = icones[i]
          const limite = i === constats.length - 1
          return (
            <Carte key={c.titre} survol className="flex h-full gap-4">
              <span className={`grid size-11 shrink-0 place-items-center rounded-bloc ${limite ? 'bg-surveillance-clair text-surveillance' : 'bg-ciel text-roi'}`}><Icone size={21} aria-hidden="true" /></span>
              <div>
                <h4 className="m-0 text-[19px] leading-snug font-bold text-nuit">{c.titre}</h4>
                <p className="mt-1.5 mb-0 text-[17px] leading-relaxed text-doux">{c.texte}</p>
              </div>
            </Carte>
          )
        })}
      </Apparition>
      <Encadre ton="vert" titre="Perspectives" icone={Sparkles}>{perspectives}</Encadre>
      <div className="flex flex-wrap gap-3">
        {boutons.map((b) => (
          <Bouton key={b.texte} href={b.href} variante={b.principal ? 'principal' : 'secondaire'} icone={b.github ? IconeGithub : undefined} iconeApres={b.github ? undefined : ExternalLink}>{b.texte}</Bouton>
        ))}
      </div>
    </div>
  )
}

// Mise en page commune des deux études : titre de section, en-tête bleu nuit, quatre chiffres clés,
// onglets et panneau animé. panneaux : { cleOnglet: Composant }
export function EtudeDeCas({ id, section, entete, chiffres, iconesChiffres, onglets, panneaux, apres }) {
  const [o, setO] = useState(onglets[0][0])
  const Panneau = panneaux[o]
  return (
    <section id={id} className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16">
      <Apparition>
        <TitreSection surtitre={section.surtitre} titre={section.titre} motCle={section.motCle} degrade intro={section.intro} />
      </Apparition>
      <Apparition className="mt-10">
        <EnTeteEtude {...entete} />
      </Apparition>
      <Apparition className="mt-5 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4" classeEnfant="h-full">
        {chiffres.map((c) => (
          <CarteStat key={c.cle} className="h-full" icone={iconesChiffres[c.cle]} prefixe={c.prefixe} valeur={c.valeur} dec={c.dec} unite={c.unite} libelle={c.libelle} note={c.note} />
        ))}
      </Apparition>
      <div className="mt-10">
        <Onglets label={section.titre} idBase={id} onglets={onglets} actif={o} onChange={setO} />
        <div className="mt-6">
          <PanneauOnglet cle={o} idBase={id}><Panneau /></PanneauOnglet>
        </div>
      </div>
      {apres}
    </section>
  )
}
