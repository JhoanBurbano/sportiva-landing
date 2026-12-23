import Reveal from './Reveal'

export default function Benefits() {
  const benefits = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Comunidad activa',
      description: 'Conecta con jugadores de tu nivel y zona. Forma equipos y crea vínculos deportivos duraderos.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Partidos rápidos',
      description: 'Encuentra juegos disponibles al instante o programa los tuyos con antelación sin complicaciones.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Niveles y rankings',
      description: 'Juega con gente de tu nivel y sube en la clasificación de tu zona a medida que compites.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      title: 'Historial completo',
      description: 'Registra todos tus partidos, estadísticas y momentos destacados en un perfil deportivo personalizado.'
    }
  ];

  return (
    <section id="benefits" data-seccion="beneficios" className="section bg-dark-alt">
      <div className="container">
        <Reveal className="mb-16 text-center">
          <span className="eyebrow">Beneficios</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Beneficios <span className="text-blue-electric text-glow">clave</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Sportiva transforma tu experiencia deportiva con herramientas inteligentes diseñadas 
            para jugadores y equipos que quieren aprovechar al máximo su tiempo en la cancha.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Reveal
              key={benefit.title}
              delay={index * 0.08}
              className="card card-hover flex h-full flex-col items-center p-8 text-center"
            >
              <div className="mb-6 rounded-2xl bg-blue-electric/10 p-4 text-blue-electric" aria-hidden="true">
                {benefit.icon}
              </div>
              <h3 className="mb-3 text-xl">{benefit.title}</h3>
              <p className="flex-grow text-gray-300">{benefit.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
