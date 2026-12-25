'use client'

import Link from 'next/link'
import { useEffect } from 'react'

/** Estado de error: si algo falla al pintar la página, se ofrece reintentar. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.warn('Sportiva: error al mostrar la página', error.digest ?? '')
  }, [error])

  return (
    <main id="contenido" className="flex min-h-screen items-center justify-center bg-dark px-6">
      <div role="alert" className="max-w-md text-center">
        <h1 className="text-3xl">Algo salió mal</h1>
        <p className="mt-4 text-gray-300">No pudimos mostrar esta parte de la página. Inténtalo de nuevo.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn-primary">
            Reintentar
          </button>
          <Link href="/" className="btn-outline">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  )
}
