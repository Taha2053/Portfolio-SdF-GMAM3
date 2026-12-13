import { useEffect, useRef, useState } from 'react'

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
