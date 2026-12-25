import Reveal from './Reveal'
import TrackedLink from './TrackedLink'
import CopiarCorreo from './CopiarCorreo'
import { ACCESO_MAILTO } from '@/lib/analytics'

function StoreBadge({ store }: { store: 'App Store' | 'Google Play' }) {
  return (
    <span
      className="flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-3 sm:px-5 text-left text-gray-300"
      aria-label={`${store}: próximamente`}
    >
      <svg className="h-6 w-6 opacity-70" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        {store === 'App Store' ? (
          <path d="M16.37 12.6c-.02-2.2 1.8-3.27 1.88-3.32-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76a4.25 4.25 0 00-3.6 2.18c-1.54 2.66-.39 6.6 1.1 8.76.74 1.06 1.61 2.24 2.75 2.2 1.11-.04 1.52-.71 2.86-.71 1.33 0 1.71.71 2.87.69 1.19-.02 1.94-1.07 2.66-2.14.84-1.23 1.19-2.42 1.2-2.48-.02-.01-2.3-.88-2.34-3.5zM14.2 6.13c.6-.74 1.01-1.75.9-2.77-.87.04-1.94.58-2.56 1.31-.56.64-1.05 1.68-.92 2.67.97.08 1.97-.49 2.58-1.21z" />
        ) : (
          <path d="M3.6 2.4a1.4 1.4 0 00-.4 1v17.2c0 .4.15.75.4 1L13.3 12 3.6 2.4zm10.6 10.5l2.6 2.6-11.3 6.5 8.7-9.1zm3.7-3.7l3 1.7c.8.5.8 1.7 0 2.2l-3 1.7-2.8-2.8 2.8-2.8zM5.5 1.9l11.3 6.5-2.6 2.6L5.5 1.9z" />
        )}
      </svg>
      <span>
        <span className="block text-[11px] uppercase tracking-wider text-gray-400">Próximamente en</span>
        <span className="block font-semibold text-white">{store}</span>
      </span>
    </span>
  )
}

export default function Download() {
  return (
    <section id="acceso" data-seccion="acceso" className="section relative overflow-hidden bg-dark">
      <div aria-hidden="true" className="absolute right-0 top-0 h-96 w-96 bg-[radial-gradient(closest-side,rgba(26,192,255,0.14),transparent)]" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-96 w-96 bg-[radial-gradient(closest-side,rgba(168,255,95,0.12),transparent)]" />

      <div className="container relative z-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <span className="eyebrow">Acceso anticipado</span>
            <h2 className="mb-6 text-4xl md:text-5xl">
              Sé de los primeros en <span className="text-blue-electric text-glow">jugar con Sportiva</span>
            </h2>
            <p className="mb-8 text-lg text-gray-300 md:text-xl">
              La app está en desarrollo para iOS y Android. Escríbenos qué deporte juegas y en qué
              ciudad, y te avisamos cuando abramos las pruebas.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedLink
                href={ACCESO_MAILTO}
                evento="acceso_anticipado_click"
                propiedades={{ ubicacion: 'acceso' }}
                className="btn-secondary gap-2"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Pedir acceso anticipado
              </TrackedLink>
              <p className="text-sm text-gray-400">Se abre tu correo con el mensaje listo.</p>
            </div>
            <CopiarCorreo />

            <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
              <StoreBadge store="App Store" />
              <StoreBadge store="Google Play" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex justify-center">
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 scale-150 bg-[radial-gradient(closest-side,rgba(26,192,255,0.38),rgba(168,255,95,0.18)_60%,transparent)]" />
              <div
                role="img"
                aria-label="Ícono de la app Sportiva"
                className="animate-float relative flex h-48 w-48 items-center justify-center rounded-[3rem] bg-gradient-to-br from-blue-electric to-green-lime shadow-[0_30px_80px_-20px_rgba(26,192,255,0.6)] sm:h-56 sm:w-56"
              >
                <div className="absolute inset-[3px] rounded-[2.85rem] bg-gradient-to-br from-[#10202a] to-[#0c0c0c]" />
                <span className="relative font-outfit text-8xl font-extrabold leading-none sm:text-9xl">
                  <span className="bg-gradient-to-br from-blue-electric to-green-lime bg-clip-text text-transparent">S</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
