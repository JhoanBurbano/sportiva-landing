'use client'

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import Phone from './mockups/Phone'
import { CreateScreen, ExploreScreen, ProfileScreen, ResultScreen } from './mockups/Screens'
import { trackEvent } from '@/lib/analytics'

const steps = [
  {
    number: '01',
    title: 'Crea tu perfil deportivo',
    description: 'Elige tus deportes, tu nivel y los horarios en los que puedes jugar.',
    screen: <ProfileScreen />,
    label: 'perfil con deportes, nivel y disponibilidad',
  },
  {
    number: '02',
    title: 'Explora partidos cercanos',
    description: 'Filtra por fecha, ubicación o nivel y mira cuántos cupos quedan.',
    screen: <ExploreScreen />,
    label: 'lista de partidos cercanos',
  },
  {
    number: '03',
    title: 'Únete o crea un partido',
    description: 'Súmate a uno abierto o publica el tuyo para que la comunidad complete el equipo.',
    screen: <CreateScreen />,
    label: 'formulario para crear un partido',
  },
  {
    number: '04',
    title: 'Juega y registra resultados',
    description: 'Al terminar, guarda el marcador y tus estadísticas en tu historial.',
    screen: <ResultScreen />,
    label: 'registro del resultado de un partido',
  },
] as const

type Paso = (typeof steps)[number]['number']

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const [userPicked, setUserPicked] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()

  // Avanza solo mientras la sección está en pantalla y nadie eligió un paso.
  useEffect(() => {
    if (!inView || userPicked || reduce) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 4500)
    return () => window.clearInterval(id)
  }, [inView, userPicked, reduce])

  const pick = (i: number) => {
    setActive(i)
    setUserPicked(true)
    trackEvent('paso_visto', { paso: steps[i].number as Paso })
  }

  return (
    <section id="how-it-works" data-seccion="como-funciona" className="section bg-dark">
      <div className="container" ref={ref}>
        <Reveal className="mb-16 text-center">
          <span className="eyebrow">Cómo funciona</span>
          <h2 className="mb-6 text-4xl md:text-5xl">
            De la idea a la cancha en <span className="text-green-lime text-glow-green">4 pasos</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-300 md:text-xl">
            Una experiencia sin fricción para que te enfoques en lo que importa: jugar.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div className="flex justify-center">
            <Phone tilt="right" label={`Prototipo de Sportiva: ${steps[active].label}`}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  className="flex flex-1 flex-col"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  {steps[active].screen}
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>

          <ol className="space-y-3" aria-label="Pasos para usar Sportiva">
            {steps.map((step, i) => {
              const isActive = i === active
              return (
                <li key={step.number}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex w-full gap-5 rounded-2xl border p-5 text-left transition-[background-color,border-color] duration-300 ${
                      isActive
                        ? 'border-blue-electric/50 bg-blue-electric/[0.07]'
                        : 'border-transparent hover:border-white/10 hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full font-outfit font-bold transition-colors duration-300 ${
                        isActive ? 'bg-blue-electric text-dark' : 'bg-blue-electric/15 text-blue-electric'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span>
                      <span className="mb-1 block font-outfit text-xl font-bold text-white">{step.title}</span>
                      <span className="block text-gray-300">{step.description}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
