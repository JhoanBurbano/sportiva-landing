import Reveal from './Reveal'
import Phone from './mockups/Phone'
import { ExploreScreen, MatchScreen } from './mockups/Screens'

const points = [
  {
    title: 'Encuentra partidos en minutos',
    text: 'Ve los partidos abiertos cerca de ti, filtrados por deporte, horario y nivel. Únete con un toque.',
  },
  {
    title: 'Construye tu comunidad deportiva',
    text: 'Crea equipos, sigue a otros jugadores y arma tu red para no quedarte nunca sin rivales.',
  },
  {
    title: 'Registra tu progreso',
    text: 'Guarda resultados y estadísticas de cada partido y mira cómo evolucionas.',
  },
]

export default function Solution() {
  return (
    <section id="solution" data-seccion="solucion" className="section relative overflow-hidden bg-dark">
      <div className="container">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <span className="eyebrow">La solución</span>
          <h2 className="mb-6 text-4xl md:text-5xl">
            <span className="text-green-lime text-glow-green">Sportiva</span>: todo tu deporte en una app
          </h2>
          <p className="text-lg text-gray-300 md:text-xl">
            Una app pensada para conectar deportistas, simplificar la organización de partidos y
            construir comunidad alrededor del deporte amateur.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative order-2 flex justify-center lg:order-1" y={24}>
            <div className="relative flex items-end">
              <div className="hidden translate-x-10 translate-y-6 scale-90 opacity-70 sm:block">
                <Phone label="Prototipo de Sportiva: lista de partidos cercanos">
                  <ExploreScreen />
                </Phone>
              </div>
              <div className="relative z-10 sm:-translate-x-10">
                <Phone tilt="right" label="Prototipo de Sportiva: detalle de un partido de fútbol 5 con 8 de 10 jugadores confirmados">
                  <MatchScreen />
                </Phone>
              </div>
            </div>
          </Reveal>

          <ul className="order-1 space-y-6 lg:order-2">
            {points.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08} className="group flex gap-4 rounded-2xl p-3 transition-colors hover:bg-white/[0.03]">
                  <span className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-electric/15 text-blue-electric transition-transform duration-300 group-hover:scale-110">
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="mb-1 text-xl text-white">{p.title}</h3>
                    <p className="text-gray-300">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-center text-sm text-gray-400">Pantallas de prototipo. Los datos que se ven son de ejemplo.</p>
      </div>
    </section>
  )
}
