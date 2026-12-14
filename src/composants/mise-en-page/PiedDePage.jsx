import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { Logo } from '../ui/Logo.jsx'
import { IconeGithub } from '../ui/IconeGithub.jsx'
import { ENCADRANT } from '../../contenu/equipe.js'
import { PIED } from '../../contenu/accueil.js'

// Pied de page bleu nuit : rappel du module, de l'encadrant et de l'année,
// liens vers les trois sections et les trois dépôts GitHub
export function PiedDePage() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-linear-to-br from-nuit to-nuit-clair text-[#c9d6f2]">
      <span className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full border-[48px] border-white/5" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1180px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#accueil" className="inline-flex items-center gap-2.5 text-[20px] font-bold text-white no-underline">
            <Logo taille={36} /> Portfolio SdF · GMAM 3
          </a>
          <p className="mt-4 mb-0 max-w-sm text-[16px] leading-relaxed">{PIED.module}</p>
          <p className="mt-3 mb-0 inline-flex items-center gap-2 text-[16px] text-white">
            <GraduationCap size={18} className="text-[#8fb0ff]" aria-hidden="true" />{ENCADRANT.fonction} : {ENCADRANT.nom}
          </p>
        </div>
        <nav aria-label="Sections du portfolio">
          <h2 className="m-0 text-[15px] font-bold tracking-wide text-white uppercase">Sections</h2>
          <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
            {PIED.sections.map(([href, nom]) => (
              <li key={href}><a href={href} className="text-[16px] text-[#c9d6f2] no-underline transition-colors hover:text-white">{nom}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="m-0 text-[15px] font-bold tracking-wide text-white uppercase">Dépôts GitHub</h2>
          <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
            {PIED.depots.map(([href, nom]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[16px] text-[#c9d6f2] no-underline transition-colors hover:text-white">
                  <IconeGithub size={16} />{nom}
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <p className="mx-auto m-0 max-w-[1180px] px-4 py-5 text-[15px] text-[#9fb2da] sm:px-6">{PIED.mention}</p>
      </div>
    </footer>
  )
}
