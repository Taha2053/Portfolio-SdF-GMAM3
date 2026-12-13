import { useEffect, useRef, useState } from 'react'

// Format français : 206.3 -> « 206,3 », 13096 -> « 13 096 »
export function fr(x, dec = 1) {
  if (x === null || x === undefined || Number.isNaN(x)) return '—'
  return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec })
}

// Apparition douce quand le bloc entre dans l'écran
export function Apparait({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const [vu, setVu] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setVu(true); return }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVu(true); obs.disconnect() } }, { threshold: 0.08 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <Tag ref={ref} className={`apparait ${vu ? 'vu' : ''} ${className}`} {...rest}>{children}</Tag>
}

// Compteur animé de 0 à la valeur, déclenché à l'apparition
export function Compteur({ valeur, dec = 1, duree = 1100 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    let raf, depart
    const lancer = () => {
      const pas = (t) => {
        if (!depart) depart = t
        const k = Math.min(1, (t - depart) / duree)
        setV(valeur * (1 - Math.pow(1 - k, 3)))
        if (k < 1) raf = requestAnimationFrame(pas)
      }
      raf = requestAnimationFrame(pas)
    }
    if (!el || !('IntersectionObserver' in window)) { setV(valeur); return }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { lancer(); obs.disconnect() } }, { threshold: 0.3 })
    obs.observe(el)
    return () => { obs.disconnect(); cancelAnimationFrame(raf) }
  }, [valeur, dec, duree])
  return <span ref={ref}>{fr(v, dec)}</span>
}

export function Kpi({ libelle, valeur, dec = 1, unite, note }) {
  return (
    <div className="kpi">
      <div className="l">{libelle}</div>
      <div className="v"><Compteur valeur={valeur} dec={dec} />{unite && <small> {unite}</small>}</div>
      {note && <div className="n">{note}</div>}
    </div>
  )
}

export function Onglets({ onglets, actif, onChange, label }) {
  return (
    <div className="onglets" role="tablist" aria-label={label}>
      {onglets.map(([id, nom]) => (
        <button key={id} role="tab" aria-selected={actif === id} className={actif === id ? 'actif' : ''} onClick={() => onChange(id)}>{nom}</button>
      ))}
    </div>
  )
}

// Figure qui s'agrandit au clic
export function Figure({ src, alt, legende }) {
  const [ouvert, setOuvert] = useState(false)
  useEffect(() => {
    if (!ouvert) return
    const f = (e) => { if (e.key === 'Escape') setOuvert(false) }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [ouvert])
  return (
    <figure>
      <img src={src} alt={alt} onClick={() => setOuvert(true)} />
      <figcaption>{legende}</figcaption>
      {ouvert && <div className="zoom" onClick={() => setOuvert(false)} role="dialog" aria-label="Figure agrandie"><img src={src} alt={alt} /></div>}
    </figure>
  )
}

// Étapes de méthode qu'on déplie pour lire le détail
export function Etapes({ etapes }) {
  const [ouvert, setOuvert] = useState(null)
  return (
    <div className="etapes">
      {etapes.map((e, i) => (
        <div key={i} className={`etape ${ouvert === i ? 'ouvert' : ''}`} onClick={() => setOuvert(ouvert === i ? null : i)}>
          <div className="rond">{i + 1}</div>
          <div>
            <strong>{e.titre}</strong>
            <p>{e.resume}</p>
            {ouvert === i ? <p style={{ marginTop: 8 }}>{e.detail}</p> : <div className="plus">Cliquer pour le détail</div>}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Bulle({ active, payload, label, titre, unite = '', dec = 1 }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="infobulle">
      <b>{titre ? titre(label, payload) : label}</b>
      {payload.filter((p) => p.value !== null && p.value !== undefined && !Array.isArray(p.value)).map((p) => (
        <div key={p.dataKey} style={{ color: p.color }}>{p.name} : {fr(p.value, dec)}{unite}</div>
      ))}
    </div>
  )
}

export const police = { fontFamily: '"Times New Roman", Times, serif', fontSize: 14 }
export const COULEURS = { encre: '#14213d', accent: '#1d4e89', vert: '#1e7a4f', rouge: '#b3261e', ambre: '#c27c0e', gris: '#8a93a3', violet: '#6b4fa0', rose: '#c2477a', cyan: '#1f8a99' }
