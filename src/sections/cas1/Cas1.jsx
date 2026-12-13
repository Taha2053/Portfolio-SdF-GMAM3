import { Activity, BrainCircuit, Gauge, Gavel, HeartPulse, LayoutDashboard, Lightbulb, ShieldAlert, Sparkles, Target, Timer, TrendingDown, TriangleAlert, Wrench } from 'lucide-react'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { Encadre } from '../../composants/ui/Encadre.jsx'
import { FriseVerticale } from '../../composants/ui/FriseVerticale.jsx'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { FigureZoom } from '../../composants/ui/FigureZoom.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { IconeGithub } from '../../composants/ui/IconeGithub.jsx'
import { EtudeDeCas, Libelle, Conclusions } from '../commun/Etude.jsx'
import { SECTION_CAS1, EN_TETE_CAS1, CHIFFRES_CAS1, ONGLETS_CAS1, CONTEXTE_CAS1 as CX, ETAPES_CAS1, LABOS_CAS1, CONCLUSIONS_CAS1 } from '../../contenu/cas1.js'
import { LIENS } from '../../contenu/liens.js'
import imgDashboard from '../../assets/img/c1_dashboard.jpg'
import LaboFiabilite from './LaboFiabilite.jsx'
import LaboRUL from './LaboRUL.jsx'
import LaboCouts from './LaboCouts.jsx'
import TablePolitiques from './TablePolitiques.jsx'

const ICONES_CHIFFRES = { mttf: Timer, dispo: Gauge, rmse: Target, cout: TrendingDown }
const ICONES_ETAPES = [Activity, Wrench, HeartPulse, BrainCircuit, Gavel, LayoutDashboard]
const ICONES_CONSTATS = [Activity, ShieldAlert, Sparkles, TriangleAlert]
const ETAPES = ETAPES_CAS1.map((e, i) => ({ ...e, icone: ICONES_ETAPES[i] }))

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

const PANNEAUX = {
  contexte: Contexte,
  methode: () => <FriseVerticale etapes={ETAPES} className="max-w-3xl" />,
  resultats: Resultats,
  conclusions: () => <Conclusions {...CONCLUSIONS_CAS1} icones={ICONES_CONSTATS} />,
}

// Section 2 : étude de cas 1, réalisée par Eya et Selma
export default function Cas1() {
  return <EtudeDeCas id="cas1" section={SECTION_CAS1} entete={EN_TETE_CAS1} chiffres={CHIFFRES_CAS1} iconesChiffres={ICONES_CHIFFRES} onglets={ONGLETS_CAS1} panneaux={PANNEAUX} />
}
