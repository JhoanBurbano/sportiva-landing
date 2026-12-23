import Reveal from './Reveal'

/*
 * Escenarios de uso, no testimonios: la app aún no está lanzada, así que no hay
 * usuarios reales que citar ni cifras de crecimiento.
 */
const scenarios = [
  {
    icon: '🏆',
    role: 'Quien organiza torneos de barrio',
    before: 'Hoy: un grupo de WhatsApp por equipo y una hoja de cálculo con los resultados.',
    after: 'Con Sportiva: publica las fechas, los equipos confirman en la app y la tabla se actualiza sola.',
  },
  {
    icon: '🎾',
    role: 'Una tenista amateur',
    before: 'Hoy: juega siempre con las mismas dos personas porque no conoce a nadie más de su nivel.',
    after: 'Con Sportiva: filtra por nivel y horario, encuentra rival cerca y guarda cada marcador.',
  },
  {
    icon: '🤝',
    role: 'El líder de un club',
    before: 'Hoy: cuando faltan jugadores, pasa la tarde escribiendo uno por uno.',
    after: 'Con Sportiva: abre los cupos que faltan y la comunidad cercana los completa.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" data-seccion="casos-de-uso" className="section bg-dark-alt">
      <div className="container">
        <Reveal className="mb-16 text-center">
          <span className="eyebrow">Casos de uso</span>
          <h2 className="mb-6 text-4xl md:text-5xl">
            Así lo <span className="text-blue-electric text-glow">usarías</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-gray-300 md:text-xl">
            Tres situaciones reales del deporte amateur y cómo cambian con Sportiva.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {scenarios.map((s, i) => (
            <Reveal key={s.role} delay={i * 0.08} className="card card-hover flex flex-col p-7">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-2xl" aria-hidden="true">
                {s.icon}
              </span>
              <h3 className="mb-4 text-xl">{s.role}</h3>
              <p className="mb-3 text-gray-400">{s.before}</p>
              <p className="border-l-2 border-green-lime pl-3 text-gray-100">{s.after}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
