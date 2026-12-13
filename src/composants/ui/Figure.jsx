import { useEffect, useState } from 'react'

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
