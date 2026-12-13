import { useState } from 'react'

// Les deux études suivent la même démarche : on compare étape par étape
const ETAPES = [
  { nom: 'Fiabilité', cas1: 'Loi de Weibull à 3 paramètres : β = 1,83, MTTF de 206,3 cycles, aucune panne avant 128 cycles.',
    cas2: 'Loi de Weibull : β = 1,85, B10 de 125 min, MTTF de 375 min, sur 17 roulements dont 11 censurés.',
    lecon: 'Dans les deux cas β > 1 : le taux de défaillance augmente avec l’âge, c’est de l’usure. Remplacer un équipement âgé réduit donc vraiment le risque.' },
  { nom: 'Santé et détection', cas1: '12 capteurs retenus, un indicateur de santé, un classifieur normal / critique (AUC de 0,991).',
    cas2: '36 indicateurs de vibration ; le premier défaut est détecté en médiane 7,8 min avant la panne (règle des 3 σ).',
    lecon: 'Avant de prédire, il faut savoir quand la dégradation commence : un indicateur de santé résume des dizaines de mesures en une seule courbe.' },
  { nom: 'Durée de vie résiduelle', cas1: 'Le LSTM est le plus précis : RMSE de 15,35 cycles, contre 24,47 pour le modèle bayésien.',
    cas2: 'Le processus de Wiener est le plus précis : RMSE de 16,4 min ; le LSTM est le plus prudent.',
    lecon: 'Avec 100 moteurs d’apprentissage, le réseau de neurones l’emporte ; avec seulement 6 roulements, c’est le modèle stochastique, plus simple.' },
  { nom: 'Décision de maintenance', cas1: 'La règle fondée sur le LSTM baisse le coût de 65 % par rapport au correctif, contre 32 % pour l’âge fixe.',
    cas2: 'La maintenance prédictive fondée sur le Wiener baisse le coût par heure de 47 %, contre 26 % pour le préventif.',
    lecon: 'Dans les deux études, décider équipement par équipement coûte moins cher que remplacer tout le monde au même âge.' },
  { nom: 'Limite commune', cas1: 'L’intervalle à 80 % du modèle bayésien ne contient la vraie RUL que dans 54 % des cas.',
    cas2: 'L’intervalle à 90 % du Wiener ne contient la vraie RUL que dans 54 % des cas.',
    lecon: 'Les deux modèles probabilistes sont trop sûrs d’eux : calibrer les intervalles est la prochaine étape commune.' },
]

export default function Demarche() {
  const [i, setI] = useState(0)
  const e = ETAPES[i]
  return (
    <div className="demarche">
      <div className="frise" role="tablist" aria-label="Étapes de la démarche">
        {ETAPES.map((x, k) => (
          <button key={x.nom} role="tab" aria-selected={k === i} className={k === i ? 'actif' : k < i ? 'passe' : ''} onClick={() => setI(k)}>
            <span className="pt">{k + 1}</span><span className="nm">{x.nom}</span>
          </button>
        ))}
      </div>
      <div className="grille g2" key={i}>
        <div className="volet v1"><div className="libelle">Turboréacteurs · étude de cas 1</div><p>{e.cas1}</p></div>
        <div className="volet v2"><div className="libelle">Roulements · étude de cas 2</div><p>{e.cas2}</p></div>
      </div>
      <div className="encadre lecon" key={`l${i}`}><b>Ce qu'on en retient.</b> {e.lecon}</div>
      <div className="demarche-nav">
        <button className="puce petit" disabled={i === 0} onClick={() => setI(i - 1)}>Étape précédente</button>
        <button className="puce petit" disabled={i === ETAPES.length - 1} onClick={() => setI(i + 1)}>Étape suivante</button>
      </div>
    </div>
  )
}
