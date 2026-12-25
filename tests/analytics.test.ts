import { beforeEach, describe, expect, it, vi } from 'vitest'

const track = vi.fn()
vi.mock('@vercel/analytics', () => ({ track: (...args: unknown[]) => track(...args) }))

describe('analytics', () => {
  beforeEach(() => {
    track.mockReset()
    vi.resetModules()
    vi.unstubAllEnvs()
  })

  it('envía el evento con su nombre y propiedades', async () => {
    const { trackEvent } = await import('@/lib/analytics')
    trackEvent('acceso_anticipado_click', { ubicacion: 'acceso' })
    expect(track).toHaveBeenCalledWith('acceso_anticipado_click', { ubicacion: 'acceso' })
  })

  it('no rompe la página si la analítica falla', async () => {
    track.mockImplementation(() => {
      throw new Error('bloqueado')
    })
    const { trackEvent } = await import('@/lib/analytics')
    expect(() => trackEvent('correo_copiado', { ubicacion: 'acceso' })).not.toThrow()
  })

  it('el mailto de acceso anticipado lleva destino, asunto y cuerpo', async () => {
    const { ACCESO_MAILTO, CONTACT_EMAIL } = await import('@/lib/analytics')
    expect(ACCESO_MAILTO.startsWith(`mailto:${CONTACT_EMAIL}?`)).toBe(true)
    const params = new URLSearchParams(ACCESO_MAILTO.split('?')[1])
    expect(params.get('subject')).toBe('Quiero acceso anticipado a Sportiva')
    expect(params.get('body')).toContain('Deporte que juego:')
  })

  it('usa el correo de NEXT_PUBLIC_CONTACT_EMAIL si existe', async () => {
    vi.stubEnv('NEXT_PUBLIC_CONTACT_EMAIL', 'equipo@example.com')
    const { CONTACT_EMAIL } = await import('@/lib/analytics')
    expect(CONTACT_EMAIL).toBe('equipo@example.com')
  })
})
