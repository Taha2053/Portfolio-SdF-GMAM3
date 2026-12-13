// Avatar rond avec les initiales d'une personne, sur le dégradé bleu du thème
export function Avatar({ nom, taille = 48, className = '' }) {
  const initiales = nom.split(/\s+/).filter(Boolean).map((m) => m[0]).join('').slice(0, 3).toUpperCase()
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-full fond-degrade font-bold text-white shadow-douce ring-4 ring-ciel ${className}`}
      style={{ width: taille, height: taille, fontSize: Math.round(taille * 0.36) }}
      aria-hidden="true"
    >
      {initiales}
    </span>
  )
}
