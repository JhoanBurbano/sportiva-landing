import type { Metadata, Viewport } from 'next'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/outfit/latin-700.css'
import '@fontsource/outfit/latin-800.css'
import { Analytics } from '@vercel/analytics/next'
import ConsentBanner from '@/components/ConsentBanner'
import MotionProvider from '@/components/MotionProvider'
import './globals.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sportiva-landing.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Sportiva: la app para encontrar partidos, rivales y comunidad',
  description:
    'Sportiva es una app deportiva social para organizar partidos amateur, encontrar rivales de tu nivel y llevar el historial de tus juegos. Acceso anticipado abierto.',
  keywords: ['deporte social', 'app de partidos', 'encontrar cancha', 'tenis local', 'fútbol entre amigos'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'Sportiva',
    title: 'Sportiva: la app que conecta tu deporte',
    description: 'Encuentra partidos, rivales y comunidad cerca de ti.',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#0C0C0C',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="font-inter antialiased bg-dark text-white">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-green-lime focus:px-4 focus:py-2 focus:text-dark"
        >
          Saltar al contenido
        </a>
        <MotionProvider>{children}</MotionProvider>
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  )
}
