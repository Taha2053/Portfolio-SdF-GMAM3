import { Activity, AudioWaveform, BookOpen, Database, Gauge, Lightbulb, ListChecks, ScanSearch, ShieldCheck, Sparkles, Target, Timer, TrendingDown, TriangleAlert, Waves, Cpu, FlaskConical, Factory, Scale } from 'lucide-react'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { Encadre } from '../../composants/ui/Encadre.jsx'
import { FriseVerticale } from '../../composants/ui/FriseVerticale.jsx'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { FigureZoom } from '../../composants/ui/FigureZoom.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { IconeGithub } from '../../composants/ui/IconeGithub.jsx'
import { EtudeDeCas, Libelle, Conclusions } from '../commun/Etude.jsx'
import { SECTION_CAS2, EN_TETE_CAS2, CHIFFRES_CAS2, ONGLETS_CAS2, PROJET_CAS2 as P, REPRIS_CAS2, ETAPES_CAS2, LABOS_CAS2, CONCLUSIONS_CAS2 } from '../../contenu/cas2.js'
import { LIENS } from '../../contenu/liens.js'
import imgFpt from '../../assets/img/c2_fpt.jpg'
import LaboFiabilite from './LaboFiabilite.jsx'
import LaboMethodes from './LaboMethodes.jsx'
import LaboRoulement from './LaboRoulement.jsx'
import LaboEconomie from './LaboEconomie.jsx'
import LaboParc from './LaboParc.jsx'
import FaceAFace from './FaceAFace.jsx'

const ICONES_CHIFFRES = { beta: Activity, alerte: Timer, rmse: Target, cout: TrendingDown }
const ICONES_SOURCES = [Database, Scale, ListChecks, BookOpen, Waves, ShieldCheck]
const ICONES_ETAPES = [Database, AudioWaveform, Cpu, FlaskConical, Factory]
const ICONES_CONSTATS = [Gauge, Sparkles, TrendingDown, TriangleAlert]
const ETAPES = ETAPES_CAS2.map((e, i) => ({ ...e, icone: ICONES_ETAPES[i] }))

function Projet() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Carte className="space-y-5">
        <div>
          <Libelle>Le dépôt GitHub</Libelle>
          <p className="m-0 text-[17px] leading-relaxed">{P.depot.suite}</p>
          <a href={LIENS.depotCas2} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-[17px] text-roi underline-offset-4 hover:underline"><IconeGithub size={16} />{P.depot.texte}</a>
        </div>
        <div><Libelle>Contexte</Libelle><p className="m-0 text-[17px] leading-relaxed">{P.contexte}</p></div>
      </Carte>
      <div className="flex flex-col gap-4">
        <Encadre titre="Problématique" icone={Lightbulb} className="text-[18px]!">{P.problematique}</Encadre>
        <div className="grid gap-4 sm:grid-cols-2">
          {P.chiffres.map((c) => <CarteStat key={c.libelle} valeur={c.valeur} dec={0} libelle={c.libelle} note={c.note} />)}
        </div>
      </div>
    </div>
  )
}

function Repris() {
  return (
    <div>
      <p className="mt-0 mb-5 max-w-3xl text-[17px] leading-relaxed text-doux">{REPRIS_CAS2.intro}</p>
      <Apparition className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" classeEnfant="h-full" decalage={0.06}>
        {REPRIS_CAS2.sources.map((s, i) => {
          const Icone = ICONES_SOURCES[i]
          return (
            <Carte key={s.titre} survol className="flex h-full flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-bloc bg-ciel text-roi"><Icone size={21} aria-hidden="true" /></span>
                <span className="text-[14px] tracking-wide text-roi uppercase">{s.type}</span>
              </div>
              <h4 className="m-0 text-[19px] leading-snug font-bold text-nuit">{s.titre}</h4>
              <p className="m-0 text-[16px] leading-relaxed text-doux">{s.texte}</p>
            </Carte>
          )
        })}
      </Apparition>
    </div>
  )
}

function Resultats() {
  const F = LABOS_CAS2.figure
  return (
    <div className="space-y-6">
      <LaboFiabilite />
      <CarteLabo icone={ScanSearch} titre={F.titre} consigne={F.consigne}>
        <FigureZoom src={imgFpt} alt={F.alt} legende={F.legende} />
      </CarteLabo>
      <LaboMethodes />
      <LaboRoulement />
      <LaboEconomie />
      <LaboParc />
    </div>
  )
}

const PANNEAUX = {
  projet: Projet,
  repris: Repris,
  travail: () => <FriseVerticale etapes={ETAPES} className="max-w-3xl" />,
  resultats: Resultats,
  conclusions: () => <Conclusions {...CONCLUSIONS_CAS2} icones={ICONES_CONSTATS} />,
}

// Section 3 : étude de cas 2, réalisée par Rami, Farah et Selim, puis les deux études face à face
export default function Cas2() {
  return <EtudeDeCas id="cas2" section={SECTION_CAS2} entete={EN_TETE_CAS2} chiffres={CHIFFRES_CAS2} iconesChiffres={ICONES_CHIFFRES} onglets={ONGLETS_CAS2} panneaux={PANNEAUX} apres={<FaceAFace />} />
}
