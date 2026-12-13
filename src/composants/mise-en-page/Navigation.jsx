import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { GitBranch, Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo.jsx'
import { BarreDeProgression } from './BarreDeProgression.jsx'
import { LIENS } from '../../contenu/liens.js'

// Barre de navigation fixe : transparente en haut de page, en « verre » dès qu'on défile.
// Un indicateur glisse sous la section visible ; sur téléphone, un bouton ouvre un panneau de liens.
const SECTIONS = [['ressources', 'Ressources'], ['cas1', 'Étude de cas 1'], ['cas2', 'Étude de cas 2']]

// Section visible : la dernière dont le haut est passé sous la navigation
function useSectionVisible() {
  const [actif, setActif] = useState(null)
  const [defile, setDefile] = useState(false)
  useEffect(() => {
    const maj = () => {
      const y = window.scrollY + 140
      let courant = null
      SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el && el.offsetTop <= y) courant = id })
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max > 0 && window.scrollY >= max - 4) courant = SECTIONS[SECTIONS.length - 1][0]
      setActif(courant)
      setDefile(window.scrollY > 8)
    }
    maj()
    window.addEventListener('scroll', maj, { passive: true })
    window.addEventListener('resize', maj)
    return () => { window.removeEventListener('scroll', maj); window.removeEventListener('resize', maj) }
  }, [])
  return { actif, defile }
}

export function Navigation() {
  const { actif, defile } = useSectionVisible()
  const [ouvert, setOuvert] = useState(false)

  // Échap ferme le panneau ; passer en grand écran aussi
  useEffect(() => {
    if (!ouvert) return
    const clavier = (e) => { if (e.key === 'Escape') setOuvert(false) }
    const taille = () => { if (window.innerWidth >= 1024) setOuvert(false) }
    window.addEventListener('keydown', clavier)
    window.addEventListener('resize', taille)
    return () => { window.removeEventListener('keydown', clavier); window.removeEventListener('resize', taille) }
  }, [ouvert])

  const enVerre = defile || ouvert
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        enVerre ? 'verre border-b border-bordure/70 shadow-douce' : 'border-b border-transparent bg-transparent'}`}
    >
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#accueil" className="flex shrink-0 items-center gap-2.5 text-[19px] font-bold whitespace-nowrap text-nuit no-underline" onClick={() => setOuvert(false)}>
          <Logo taille={34} />
          <span>Portfolio <span className="text-roi">SdF</span> · GMAM 3</span>
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="m-0 flex list-none gap-1 p-0">
            {SECTIONS.map(([id, nom]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={actif === id ? 'true' : undefined}
                  className={`relative block rounded-full px-4 py-2 text-[17px] no-underline transition-colors duration-200 ${actif === id ? 'text-nuit' : 'text-doux hover:text-nuit'}`}
                >
                  {nom}
                  {actif === id && (
                    <motion.span
                      layoutId="nav-indicateur"
                      className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full fond-degrade"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LIENS.depotPortfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-roi/35 bg-white/70 px-4 py-2 text-[16px] text-roi no-underline transition-colors duration-200 hover:border-roi hover:bg-ciel sm:inline-flex"
          >
            <GitBranch size={17} strokeWidth={2} aria-hidden="true" />
            Voir sur GitHub
          </a>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-bordure bg-white/80 text-nuit lg:hidden"
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOuvert((o) => !o)}
          >
            {ouvert ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {ouvert && (
          <motion.nav
            id="menu-mobile"
            aria-label="Sections"
            className="overflow-hidden border-t border-bordure/70 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="mx-auto m-0 flex max-w-[1180px] list-none flex-col gap-1 px-4 py-3 sm:px-6">
              {SECTIONS.map(([id, nom], i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.08 }}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOuvert(false)}
                    aria-current={actif === id ? 'true' : undefined}
                    className={`block rounded-bloc px-4 py-3 text-[18px] no-underline ${actif === id ? 'bg-ciel text-roi' : 'text-nuit hover:bg-fond'}`}
                  >
                    {nom}
                  </a>
                </motion.li>
              ))}
              <li className="sm:hidden">
                <a href={LIENS.depotPortfolio} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-bloc px-4 py-3 text-[18px] text-roi no-underline hover:bg-fond">
                  <GitBranch size={18} aria-hidden="true" /> Voir sur GitHub
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <BarreDeProgression />
    </header>
  )
}
