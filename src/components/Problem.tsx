import Reveal from './Reveal'

const problems = [
  {
    title: 'Difícil coordinación',
    text: 'Los mensajes se pierden en el grupo, nadie confirma a tiempo y el partido se cae.',
    d: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Falta de comunidad',
    text: 'No hay una forma fácil de encontrar jugadores nuevos o equipos de tu nivel para competir.',
    d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  },
  {
    title: 'Sin historial',
    text: 'Tus resultados y tu progreso se pierden porque no hay un registro en un solo lugar.',
    d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
]

export default function Problem() {
  return (
    <section id="problem" data-seccion="problema" className="section bg-dark-alt">
      <div className="container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">El problema</span>
          <h2 className="mb-6 text-4xl md:text-5xl">
            El deporte amateur <span className="text-blue-electric text-glow">no está conectado</span>
          </h2>
          <p className="text-lg text-gray-300 md:text-xl">
            Organizar un partido, encontrar rivales o llevar el registro de tus juegos sigue siendo
            complicado. Los grupos de WhatsApp y las hojas de cálculo no fueron hechos para eso.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="card card-hover text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-electric/10">
                <svg className="h-7 w-7 text-blue-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={p.d} />
                </svg>
              </div>
              <h3 className="mb-2 text-xl">{p.title}</h3>
              <p className="text-gray-300">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
