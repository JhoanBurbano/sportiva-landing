/** URL pública del sitio: canonical, Open Graph, sitemap y robots. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://sportiva-landing.vercel.app'
).replace(/\/+$/, '')

/** Páginas públicas que se indexan. */
export const RUTAS_PUBLICAS = ['/', '/politica-privacidad', '/terminos-servicio'] as const
