import { LIENS } from '../../contenu/liens.js'

// Pied de page : liens vers les sections et vers les dépôts des deux études
export function PiedDePage() {
  return (
    <footer>
      <div className="liens-pied">
        <a href="#ressources">Ressources</a><a href="#cas1">Étude de cas 1</a><a href="#cas2">Étude de cas 2</a>
        <a href={LIENS.depotCas1} target="_blank" rel="noopener noreferrer">Dépôt de l'étude 1</a>
        <a href={LIENS.depotCas2} target="_blank" rel="noopener noreferrer">Dépôt de l'étude 2</a>
      </div>
      Portfolio numérique · Sûreté de fonctionnement et maintenance · GMAM 3 · ENSIT · 2026–2027<br />
      Encadrant : M. Fayçal Ben Hmida
    </footer>
  )
}
