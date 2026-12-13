import { Compteur } from './Compteur.jsx'

// Carte de chiffre clé avec compteur animé
export function Kpi({ libelle, valeur, dec = 1, unite, note }) {
  return (
    <div className="kpi">
      <div className="l">{libelle}</div>
      <div className="v"><Compteur valeur={valeur} dec={dec} />{unite && <small> {unite}</small>}</div>
      {note && <div className="n">{note}</div>}
    </div>
  )
}
