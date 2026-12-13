// Fond décoratif : taches de dégradé bleu-indigo très douces et floues,
// et une fine grille de points qui s'estompe vers le bas. Purement décoratif.
export function FondDecoratif({ className = '' }) {
  const masque = 'linear-gradient(to bottom, black 0%, black 35%, transparent 90%)'
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgb(29 78 216 / 0.22) 1px, transparent 1.2px)',
          backgroundSize: '22px 22px',
          WebkitMaskImage: masque,
          maskImage: masque,
        }}
      />
      <div className="absolute -top-32 -left-24 size-[28rem] rounded-full bg-roi/15 blur-3xl" />
      <div className="absolute top-10 right-[-8rem] size-[32rem] rounded-full bg-indigo-vif/15 blur-3xl" />
      <div className="absolute bottom-[-10rem] left-1/3 size-[26rem] rounded-full bg-ciel blur-3xl" />
    </div>
  )
}
