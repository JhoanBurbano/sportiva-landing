import type { MetadataRoute } from 'next'
import { RUTAS_PUBLICAS, SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return RUTAS_PUBLICAS.map((ruta) => ({
    url: `${SITE_URL}${ruta === '/' ? '' : ruta}`,
    changeFrequency: ruta === '/' ? 'weekly' : 'yearly',
    priority: ruta === '/' ? 1 : 0.3,
  }))
}
