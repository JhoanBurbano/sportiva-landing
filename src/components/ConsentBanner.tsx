'use client'

import { useEffect, useState } from 'react'

/**
 * Microsoft Clarity con consentimiento.
 * - Sin NEXT_PUBLIC_CLARITY_ID no hay aviso ni script.
 * - Con ID, el script solo se inyecta si la persona acepta.
 * - `?demo` en la URL oculta el aviso (para grabar el video del portafolio).
 */
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() ?? ''
export const CLARITY_ENABLED = /^[a-z0-9]+$/i.test(CLARITY_ID)

const STORAGE_KEY = 'sportiva-clarity-consent'
const OPEN_EVENT = 'sportiva:preferencias'

type Choice = 'si' | 'no'

export function abrirPreferencias() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

function loadClarity(id: string) {
  if (document.getElementById('clarity-script')) return
  type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] }
  const w = window as unknown as { clarity?: ClarityFn }
  if (!w.clarity) {
    const fn: ClarityFn = (...args: unknown[]) => {
      ;(fn.q = fn.q || []).push(args)
    }
    w.clarity = fn
  }
  const s = document.createElement('script')
  s.id = 'clarity-script'
  s.async = true
  s.src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`
  document.head.appendChild(s)
  w.clarity('consent')
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'si' || v === 'no' ? v : null
  } catch {
    return null
  }
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!CLARITY_ENABLED) return
    const choice = readChoice()
    if (choice === 'si') loadClarity(CLARITY_ID)
    const demo = new URLSearchParams(window.location.search).has('demo')
    if (choice === null && !demo) setVisible(true)

    const open = () => setVisible(true)
    window.addEventListener(OPEN_EVENT, open)
    return () => window.removeEventListener(OPEN_EVENT, open)
  }, [])

  if (!CLARITY_ENABLED || !visible) return null

  const decide = (choice: Choice) => {
    const previous = readChoice()
    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      // Sin almacenamiento: la decisión vale solo para esta visita.
    }
    setVisible(false)
    if (choice === 'si') loadClarity(CLARITY_ID)
    // Si retira el permiso con el script ya cargado, recargar lo descarga.
    if (choice === 'no' && previous === 'si') window.location.reload()
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Preferencias de privacidad"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-white/15 bg-dark-alt/95 p-4 shadow-2xl shadow-black/60 backdrop-blur sm:bottom-5 sm:p-5"
    >
      <p className="text-sm text-gray-200">
        ¿Nos dejas grabar tu visita de forma anónima con Microsoft Clarity para mejorar el sitio?
        Puedes cambiarlo cuando quieras en el pie de página.{' '}
        <a href="/politica-privacidad" className="text-blue-electric underline underline-offset-2">
          Política de privacidad
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => decide('si')} className="btn-primary !px-4 !py-2 text-sm">
          Aceptar
        </button>
        <button type="button" onClick={() => decide('no')} className="btn-outline !px-4 !py-2 text-sm">
          No, gracias
        </button>
      </div>
    </div>
  )
}
