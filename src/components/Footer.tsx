'use client'

import Link from 'next/link'
import TrackedLink from './TrackedLink'
import { CONTACT_EMAIL } from '@/lib/analytics'
import { CLARITY_ENABLED, abrirPreferencias } from './ConsentBanner'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-dark-alt pt-16 pb-8 relative overflow-hidden">
      {/* Animated footer wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
          className="relative block w-full h-16"
          fill="#0C0C0C"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="mb-6">
              <p className="font-outfit text-2xl font-bold">
                <span className="text-blue-electric">Sport</span>
                <span className="text-green-lime">iva</span>
              </p>
              <p className="mt-2 text-gray-400">
                La app deportiva inteligente que conecta jugadores y simplifica la organización de partidos.
              </p>
            </div>
          </div>
          
          <div>
            <h2 className="mb-4 text-lg font-bold">Aplicación</h2>
            <ul className="space-y-2">
              <li>
                <a href="#how-it-works" className="text-gray-400 hover:text-blue-electric transition-colors duration-300">
                  Cómo funciona
                </a>
              </li>
              <li>
                <a href="#benefits" className="text-gray-400 hover:text-blue-electric transition-colors duration-300">
                  Beneficios
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-400 hover:text-blue-electric transition-colors duration-300">
                  Casos de uso
                </a>
              </li>
              <li>
                <a href="#acceso" className="text-gray-400 hover:text-blue-electric transition-colors duration-300">
                  Acceso anticipado
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h2 className="mb-4 text-lg font-bold">Legal</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/terminos-servicio" className="text-gray-400 hover:text-blue-electric transition-colors duration-300">
                  Términos de servicio
                </Link>
              </li>
              <li>
                <Link href="/politica-privacidad" className="text-gray-400 hover:text-blue-electric transition-colors duration-300">
                  Política de privacidad
                </Link>
              </li>
              {CLARITY_ENABLED && (
                <li>
                  <button
                    type="button"
                    onClick={abrirPreferencias}
                    className="text-gray-400 hover:text-blue-electric transition-colors duration-300"
                  >
                    Preferencias de privacidad
                  </button>
                </li>
              )}
            </ul>
          </div>
          
          <div>
            <h2 className="mb-4 text-lg font-bold">Contacto</h2>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 text-blue-electric" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <TrackedLink
                  href={`mailto:${CONTACT_EMAIL}`}
                  evento="contacto_click"
                  propiedades={{ ubicacion: 'footer' }}
                  className="hover:text-blue-electric transition-colors duration-300"
                >
                  {CONTACT_EMAIL}
                </TrackedLink>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 text-blue-electric" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span>iOS y Android · en desarrollo</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-800 my-8" />
        
        <div className="text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Sportiva. Todos los derechos reservados.</p>
          <p className="mt-2">
            Diseño y desarrollo:{' '}
            <a href="https://www.jsburbano.dev" target="_blank" rel="noopener" className="text-gray-300 underline underline-offset-4 hover:text-blue-electric transition-colors duration-300">
              jsburbano.dev
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
