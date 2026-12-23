'use client'

import type { AnchorHTMLAttributes } from 'react'
import { trackEvent, type EventosSportiva } from '@/lib/analytics'

type Props<N extends keyof EventosSportiva> = AnchorHTMLAttributes<HTMLAnchorElement> & {
  evento: N
  propiedades: EventosSportiva[N]
}

/** Enlace normal que registra un evento de Vercel Analytics al hacer clic. */
export default function TrackedLink<N extends keyof EventosSportiva>({
  evento,
  propiedades,
  onClick,
  ...rest
}: Props<N>) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent(evento, propiedades)
        onClick?.(e)
      }}
    />
  )
}
