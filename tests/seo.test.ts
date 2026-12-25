import { beforeEach, describe, expect, it, vi } from 'vitest'

describe('sitemap y robots', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
  })

  it('el sitemap lista las páginas públicas con URL absoluta', async () => {
    const { default: sitemap } = await import('@/app/sitemap')
    const urls = sitemap().map((e) => e.url)
    expect(urls).toEqual([
      'https://sportiva-landing.vercel.app',
      'https://sportiva-landing.vercel.app/politica-privacidad',
      'https://sportiva-landing.vercel.app/terminos-servicio',
    ])
  })

  it('robots permite todo y apunta al sitemap', async () => {
    const { default: robots } = await import('@/app/robots')
    const r = robots()
    expect(r.rules).toEqual({ userAgent: '*', allow: '/' })
    expect(r.sitemap).toBe('https://sportiva-landing.vercel.app/sitemap.xml')
  })

  it('respeta NEXT_PUBLIC_SITE_URL y quita la barra final', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://sportiva.example/')
    const { default: robots } = await import('@/app/robots')
    expect(robots().sitemap).toBe('https://sportiva.example/sitemap.xml')
  })
})
