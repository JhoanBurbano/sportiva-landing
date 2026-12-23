'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TrackedLink from './TrackedLink'

const navItems = [
  { name: 'Problema', href: '#problem' },
  { name: 'Solución', href: '#solution' },
  { name: 'Beneficios', href: '#benefits' },
  { name: 'Cómo funciona', href: '#how-it-works' },
  { name: 'Casos de uso', href: '#testimonials' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || isOpen ? 'bg-dark/85 shadow-lg shadow-black/30 backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Principal" className="container">
        <div className="flex items-center justify-between gap-4 py-4">
          <a href="#inicio" className="rounded-md text-2xl font-bold font-outfit" aria-label="Sportiva, ir al inicio">
            <span className="text-blue-electric">Sport</span>
            <span className="text-green-lime">iva</span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-gray-300 transition-colors duration-200 hover:text-blue-electric"
              >
                {item.name}
              </a>
            ))}
            <TrackedLink
              href="#acceso"
              evento="cta_principal_click"
              propiedades={{ ubicacion: 'header' }}
              className="btn-primary !px-4 !py-2 text-sm"
            >
              Acceso anticipado
            </TrackedLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <TrackedLink
              href="#acceso"
              evento="cta_principal_click"
              propiedades={{ ubicacion: 'header' }}
              className="btn-primary !px-3 !py-2 text-sm"
            >
              Acceso
            </TrackedLink>
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-controls="menu-movil"
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="menu-movil"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-dark-alt lg:hidden"
          >
            <div className="container py-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block py-3 text-gray-200 transition-colors hover:text-blue-electric"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <TrackedLink
                href="#acceso"
                evento="cta_principal_click"
                propiedades={{ ubicacion: 'menu_movil' }}
                className="btn-primary my-3 w-full text-center"
                onClick={() => setIsOpen(false)}
              >
                Quiero acceso anticipado
              </TrackedLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
