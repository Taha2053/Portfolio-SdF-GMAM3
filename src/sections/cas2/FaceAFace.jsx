import { Cog, Lightbulb, Plane, ShieldAlert, ThumbsDown, ThumbsUp } from 'lucide-react'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Badge } from '../../composants/ui/Badge.jsx'
import { EN_TETE_FACE as T, COLONNES_FACE, LIGNES_FACE, MATRICE, LIMITES, IMPACTS } from '../../contenu/comparatif.js'

const ICONES_MATRICE = { forces: ThumbsUp, faiblesses: ThumbsDown, pistes: Lightbulb, risques: ShieldAlert }
const ICONES_COLONNES = [Plane, Cog]

// Tableau comparatif en cartes : une carte par critère, les deux études côte à côte
function Comparatif() {
  return (
    <div>
      <div className="mb-3 hidden grid-cols-[14rem_1fr_1fr] gap-4 px-5 md:grid" aria-hidden="true">
        <span />
        {COLONNES_FACE.map((c, i) => {
          const Icone = ICONES_COLONNES[i]
          return <span key={c} className="flex items-center gap-2 text-[17px] font-bold text-nuit"><Icone size={18} className="text-roi" />{c}</span>
        })}
      </div>
      <Apparition className="space-y-3" decalage={0.05}>
        {LIGNES_FACE.map((l) => (
          <Carte key={l.critere} className="grid gap-3 p-4 sm:p-5 md:grid-cols-[14rem_1fr_1fr] md:gap-4">
            <div className="text-[15px] tracking-wide text-roi uppercase md:pt-0.5">{l.critere}</div>
            {[l.c1, l.c2].map((v, i) => (
              <div key={i} className="text-[17px] leading-snug text-nuit">
                <span className="mb-0.5 block text-[14px] text-doux md:hidden">{COLONNES_FACE[i]}</span>{v}
              </div>
            ))}
          </Carte>
        ))}
      </Apparition>
    </div>
  )
}

// Matrice forces, faiblesses, pistes, risques en quatre blocs bleu nuit
function Matrice() {
  return (
    <Apparition className="grid gap-4 md:grid-cols-2" classeEnfant="h-full">
      {MATRICE.map((b) => {
        const Icone = ICONES_MATRICE[b.cle]
        return (
          <div key={b.cle} className="relative h-full overflow-hidden rounded-carte bg-linear-to-br from-nuit to-nuit-clair p-6 text-white shadow-elevee">
            <span className="pointer-events-none absolute -top-12 -right-12 size-40 rounded-full border-[22px] border-white/5" aria-hidden="true" />
            <h4 className="relative m-0 flex items-center gap-3 text-[22px] font-bold text-white">
              <span className="grid size-10 place-items-center rounded-bloc bg-white/10 text-[#a9c1ff] ring-1 ring-white/15"><Icone size={20} aria-hidden="true" /></span>
              {b.titre}
            </h4>
            <ul className="relative m-0 mt-4 list-none space-y-2.5 p-0">
              {b.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[16px] leading-relaxed text-[#dbe5fb]">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#8fb0ff]" aria-hidden="true" />{p}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </Apparition>
  )
}

// Tableau des limites avec badges d'impact ; défile horizontalement dans sa carte sur téléphone
function Limites() {
  return (
    <Carte className="p-0">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Limites des deux études">
        <table className="w-full min-w-[640px] border-collapse text-[16px]">
          <thead>
            <tr className="text-left text-[15px] text-doux">
              <th scope="col" className="px-5 py-3 font-normal">Limite</th>
              <th scope="col" className="px-5 py-3 font-normal">Étude</th>
              <th scope="col" className="px-5 py-3 font-normal">Impact</th>
            </tr>
          </thead>
          <tbody>
            {LIMITES.map((l) => {
              const [texte, ton] = IMPACTS[l.impact]
              return (
                <tr key={l.limite} className="border-t border-bordure transition-colors hover:bg-fond">
                  <td className="px-5 py-3"><div className="font-bold text-nuit">{l.limite}</div><div className="text-[15px] text-doux">{l.detail}</div></td>
                  <td className="px-5 py-3 whitespace-nowrap text-texte">{l.etudes}</td>
                  <td className="px-5 py-3"><Badge ton={ton}>{texte}</Badge></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Carte>
  )
}

// Fin de la section 3 : les deux études face à face
export default function FaceAFace() {
  return (
    <div id="face-a-face" className="mt-20 border-t border-bordure pt-14 sm:pt-16">
      <Apparition>
        <TitreSection surtitre={T.surtitre} titre={T.titre} motCle={T.motCle} degrade intro={T.intro} niveau={3} />
      </Apparition>
      <div className="mt-10 space-y-12">
        <Comparatif />
        <div>
          <h4 className="mt-0 mb-4 text-[24px] font-bold text-nuit">Forces, faiblesses, pistes, risques</h4>
          <Matrice />
        </div>
        <div>
          <h4 className="mt-0 mb-4 text-[24px] font-bold text-nuit">Les limites et leur impact</h4>
          <Limites />
        </div>
      </div>
    </div>
  )
}
