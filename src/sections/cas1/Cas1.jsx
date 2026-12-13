import { useState } from 'react'
import { Activity, BrainCircuit, Gauge, Gavel, HeartPulse, LayoutDashboard, Lightbulb, Percent, ShieldAlert, Sparkles, Target, Timer, TrendingDown, TriangleAlert, Wrench, ExternalLink } from 'lucide-react'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { EnTeteEtude } from '../../composants/ui/EnTeteEtude.jsx'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { Onglets } from '../../composants/ui/Onglets.jsx'
import { PanneauOnglet } from '../../composants/ui/PanneauOnglet.jsx'
import { Encadre } from '../../composants/ui/Encadre.jsx'
import { FriseVerticale } from '../../composants/ui/FriseVerticale.jsx'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { FigureZoom } from '../../composants/ui/FigureZoom.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { IconeGithub } from '../../composants/ui/IconeGithub.jsx'
import { SECTION_CAS1 as S, EN_TETE_CAS1 as T, CHIFFRES_CAS1, ONGLETS_CAS1, CONTEXTE_CAS1 as CX, ETAPES_CAS1, LABOS_CAS1, CONCLUSIONS_CAS1 as CC } from '../../contenu/cas1.js'
import { LIENS } from '../../contenu/liens.js'
import imgDashboard from '../../assets/img/c1_dashboard.jpg'
import LaboFiabilite from './LaboFiabilite.jsx'
import LaboRUL from './LaboRUL.jsx'
import LaboCouts from './LaboCouts.jsx'
import TablePolitiques from './TablePolitiques.jsx'

const ICONES_CHIFFRES = { mttf: Timer, dispo: Gauge, rmse: Target, cout: TrendingDown }
const ICONES_ETAPES = [Activity, Wrench, HeartPulse, BrainCircuit, Gavel, LayoutDashboard]
const ICONES_CONSTATS = [Activity, ShieldAlert, Sparkles, TriangleAlert]

function Libelle({ children }) {
  return <div className="mb-1.5 text-[14px] tracking-wide text-roi uppercase">{children}</div>
}

function Contexte() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Carte className="space-y-5">
        <div><Libelle>Contexte</Libelle><p className="m-0 text-[17px] leading-relaxed">{CX.contexte}</p></div>
        <div><Libelle>Objectif</Libelle><p className="m-0 text-[17px] leading-relaxed">{CX.objectif}</p></div>
        <div>
          <Libelle>Le dépôt GitHub</Libelle>
          <p className="m-0 text-[17px] leading-relaxed">
            <a href={LIENS.depotCas1} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-roi underline-offset-4 hover:underline [overflow-wrap:anywhere]"><IconeGithub size={16} />{CX.depot.texte}</a>{CX.depot.suite}
          </p>
        </div>
      </Carte>
      <div className="flex flex-col gap-4">
        <Encadre titre="Problématique" icone={Lightbulb} className="text-[18px]!">{CX.problematique}</Encadre>
        <div className="grid gap-4 sm:grid-cols-2">
          {CX.chiffres.map((c) => <CarteStat key={c.libelle} valeur={c.valeur} dec={0} libelle={c.libelle} note={c.note} />)}
        </div>
      </div>
    </div>
  )
}

function Resultats() {
  const F = LABOS_CAS1.figure
  return (
    <div className="space-y-6">
      <LaboFiabilite />
      <LaboRUL />
      <LaboCouts />
      <TablePolitiques />
      <CarteLabo icone={LayoutDashboard} titre={F.titre} consigne={F.consigne}>
        <FigureZoom src={imgDashboard} alt={F.alt} legende={F.legende} />
      </CarteLabo>
    </div>
  )
}

function Conclusions() {
  return (
    <div className="space-y-6">
      <Apparition className="grid gap-4 md:grid-cols-2" classeEnfant="h-full">
        {CC.constats.map((c, i) => {
          const Icone = ICONES_CONSTATS[i]
          const limite = i === CC.constats.length - 1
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
      <Encadre ton="vert" titre="Perspectives" icone={Sparkles}>{CC.perspectives}</Encadre>
      <div className="flex flex-wrap gap-3">
        {CC.boutons.map((b) => (
          <Bouton key={b.texte} href={b.href} variante={b.principal ? 'principal' : 'secondaire'} icone={b.github ? IconeGithub : undefined} iconeApres={b.github ? undefined : ExternalLink}>{b.texte}</Bouton>
        ))}
      </div>
    </div>
  )
}

const PANNEAUX = {
  contexte: Contexte,
  methode: () => <FriseVerticale etapes={ETAPES_CAS1.map((e, i) => ({ ...e, icone: ICONES_ETAPES[i] }))} className="max-w-3xl" />,
  resultats: Resultats,
  conclusions: Conclusions,
}

// Section 2 : étude de cas 1, réalisée par Eya et Selma
export default function Cas1() {
  const [o, setO] = useState(ONGLETS_CAS1[0][0])
  const Panneau = PANNEAUX[o]
  return (
    <section id="cas1" className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16">
      <Apparition>
        <TitreSection surtitre={S.surtitre} titre={S.titre} motCle={S.motCle} degrade intro={S.intro} />
      </Apparition>
      <Apparition className="mt-10">
        <EnTeteEtude {...T} />
      </Apparition>
      <Apparition className="mt-5 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4" classeEnfant="h-full">
        {CHIFFRES_CAS1.map((c) => <CarteStat key={c.cle} className="h-full" icone={ICONES_CHIFFRES[c.cle] ?? Percent} valeur={c.valeur} dec={c.dec} unite={c.unite} libelle={c.libelle} note={c.note} />)}
      </Apparition>
      <div className="mt-10">
        <Onglets label="Étude de cas 1" idBase="cas1" onglets={ONGLETS_CAS1} actif={o} onChange={setO} />
        <div className="mt-6">
          <PanneauOnglet cle={o} idBase="cas1"><Panneau /></PanneauOnglet>
        </div>
      </div>
    </section>
  )
}
