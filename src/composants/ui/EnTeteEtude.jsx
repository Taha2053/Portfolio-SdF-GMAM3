import { motion, useReducedMotion } from 'motion/react'
import { IconeGithub } from './IconeGithub.jsx'

// Grand bloc bleu nuit en tête d'une étude de cas : léger dégradé, forme décorative,
// « Réalisée par … », titre, noms complets, données, pastilles des méthodes et bouton du dépôt GitHub.
export function EnTeteEtude({ realisePar, titre, auteurs, donnees, pastilles = [], depot }) {
  const reduit = useReducedMotion()
  return (
    <div className="relative overflow-hidden rounded-carte bg-nuit bg-linear-to-br from-nuit via-nuit to-nuit-clair px-5 py-8 text-white shadow-elevee sm:px-10 sm:py-10">
      {/* Formes décoratives : anneaux et halo en dégradé */}
      <span className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full border-[36px] border-white/5" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-10 bottom-[-7rem] size-72 rounded-full bg-indigo-vif/25 blur-3xl" aria-hidden="true" />
      <span className="pointer-events-none absolute top-10 right-36 size-24 rounded-full border border-white/10 max-md:hidden" aria-hidden="true" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[15px] text-[#c7d6f5] ring-1 ring-white/15">
            <span className="size-2 rounded-full bg-[#8fb0ff]" aria-hidden="true" />{realisePar}
          </span>
          {depot && (
            <a href={depot} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[16px] text-nuit no-underline shadow-douce transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <IconeGithub size={17} /> Voir le dépôt GitHub
            </a>
          )}
        </div>
        <h3 className="mt-5 mb-0 max-w-4xl text-[27px] leading-tight font-bold text-white sm:text-[36px]">{titre}</h3>
        <p className="mt-3 mb-0 text-[17px] text-[#dbe5fb] sm:text-[18px]">{auteurs}</p>
        <p className="mt-1 mb-0 text-[16px] text-[#aebee2]">{donnees}</p>
        <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
          {pastilles.map((p, i) => (
            <motion.li key={p}
              initial={reduit ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.05 * i, duration: 0.4 }}
              className="rounded-full border border-white/20 bg-white/5 px-3 py-0.5 text-[15px] text-[#e6ecfa]">{p}</motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}
