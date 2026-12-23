'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

/** Registra `seccion_vista` la primera vez que cada <section data-seccion> entra en pantalla. */
export default function SectionTracker() {
  useEffect(() => {
    const seen = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const seccion = (entry.target as HTMLElement).dataset.seccion
          if (!entry.isIntersecting || !seccion || seen.has(seccion)) continue
          seen.add(seccion)
          trackEvent('seccion_vista', { seccion })
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.25 },
    )
    document.querySelectorAll<HTMLElement>('section[data-seccion]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return null
}
