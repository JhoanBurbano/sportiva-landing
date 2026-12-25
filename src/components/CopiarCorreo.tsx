'use client'

import { useState } from 'react'
import { CONTACT_EMAIL, trackEvent } from '@/lib/analytics'

type Estado = 'inicial' | 'copiado' | 'error'

/**
 * Alternativa al mailto para quien no tiene una app de correo configurada:
 * muestra el correo y lo copia al portapapeles.
 */
export default function CopiarCorreo() {
  const [estado, setEstado] = useState<Estado>('inicial')

  async function copiar() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setEstado('copiado')
      trackEvent('correo_copiado', { ubicacion: 'acceso' })
    } catch {
      setEstado('error')
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-400">
      <span>
        ¿No se abre tu correo? Escríbenos a{' '}
        <span className="select-all font-medium text-gray-200">{CONTACT_EMAIL}</span>
      </span>
      <button
        type="button"
        onClick={copiar}
        className="inline-flex min-h-[32px] items-center rounded-lg border border-white/15 px-3 py-1 font-medium text-gray-200 transition-colors hover:border-blue-electric hover:text-blue-electric"
      >
        {estado === 'copiado' ? 'Copiado ✓' : 'Copiar correo'}
      </button>
      <span role="status" aria-live="polite" className="w-full sm:w-auto">
        {estado === 'copiado' && <span className="sr-only">Correo copiado al portapapeles.</span>}
        {estado === 'error' && (
          <span className="text-amber-300">No pudimos copiarlo. Selecciónalo y cópialo a mano.</span>
        )}
      </span>
    </div>
  )
}
