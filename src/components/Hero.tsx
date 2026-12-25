import Phone from './mockups/Phone'
import { ExploreScreen } from './mockups/Screens'
import TrackedLink from './TrackedLink'

export default function Hero() {
  return (
    <section
      id="inicio"
      data-seccion="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-dark"
    >
      {/* Fondo: halos de marca y una cuadrícula tenue de cancha */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -right-24 top-16 h-[28rem] w-[28rem] bg-[radial-gradient(closest-side,rgba(26,192,255,0.22),transparent)] animate-drift will-change-transform" />
        <div className="absolute -left-24 bottom-10 h-[26rem] w-[26rem] bg-[radial-gradient(closest-side,rgba(168,255,95,0.16),transparent)] animate-drift-slow will-change-transform" />
        <div className="absolute inset-0 bg-grid opacity-[0.35]" />
      </div>

      <div className="container relative z-10 pt-28 pb-16 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up text-center lg:text-left">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-lime/30 bg-green-lime/10 px-3 py-1 text-sm font-medium text-green-lime">
              <span className="h-2 w-2 rounded-full bg-green-lime animate-pulse" aria-hidden="true" />
              En desarrollo · acceso anticipado abierto
            </p>
            <h1 className="mb-6 text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl">
              <span className="text-white">La app que</span>
              <span className="block text-blue-electric text-glow"> conecta tu deporte</span>
            </h1>

            <p className="mx-auto mb-8 max-w-xl text-lg text-gray-200 md:text-xl lg:mx-0">
              Juega más, organiza menos. Encuentra partidos, rivales y comunidad cerca de ti, sin
              perseguir a nadie por WhatsApp.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <TrackedLink
                href="#acceso"
                evento="cta_principal_click"
                propiedades={{ ubicacion: 'hero' }}
                className="btn-primary"
              >
                Quiero acceso anticipado
              </TrackedLink>
              <TrackedLink
                href="#how-it-works"
                evento="como_funciona_click"
                propiedades={{ ubicacion: 'hero' }}
                className="btn-outline"
              >
                Cómo funciona
              </TrackedLink>
            </div>

            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-300 lg:justify-start">
              {['Fútbol, tenis, básquet y pádel', 'Partidos por nivel y zona', 'Historial de tus juegos'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-green-lime" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0l-3.5-3.5a1 1 0 111.4-1.4l2.8 2.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up relative flex items-center justify-center [animation-delay:150ms]">
            <div className="relative animate-float">
              <Phone tilt="left" label="Prototipo de Sportiva: pantalla Explorar con partidos cercanos de fútbol 5, tenis y básquet">
                <ExploreScreen />
              </Phone>
              {/* Tarjetas flotantes ancladas al teléfono */}
              <div
                aria-hidden="true"
                className="absolute -left-32 top-[52%] hidden rounded-2xl border border-white/10 bg-dark-alt/95 px-4 py-3 shadow-xl shadow-black/50 backdrop-blur sm:block"
              >
                <p className="text-xs text-gray-400">Nuevo jugador</p>
                <p className="text-sm font-semibold text-white">⚽ Se completó tu partido</p>
              </div>
              <div
                aria-hidden="true"
                className="absolute -right-24 top-[24%] hidden rounded-2xl border border-green-lime/30 bg-dark-alt/95 px-4 py-3 shadow-xl shadow-black/50 backdrop-blur sm:block"
              >
                <p className="text-xs text-gray-400">Recordatorio</p>
                <p className="text-sm font-semibold text-green-lime">Hoy · 7:00 p. m.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
