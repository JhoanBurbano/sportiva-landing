import { track } from '@vercel/analytics'

/**
 * Catálogo de eventos de la landing. Documentado en docs/EVENTOS.md.
 * Mantener los nombres y propiedades en sincronía con ese archivo.
 */
export type EventosSportiva = {
  /** CTA principal: «Quiero acceso anticipado» (lleva a la sección #acceso). */
  cta_principal_click: { ubicacion: 'header' | 'menu_movil' | 'hero' }
  /** CTA secundario del hero: «Cómo funciona». */
  como_funciona_click: { ubicacion: 'hero' }
  /** Conversión: abre el correo para pedir acceso anticipado (registro). */
  acceso_anticipado_click: { ubicacion: 'acceso' }
  /** Alternativa al mailto: copia el correo de acceso anticipado al portapapeles. */
  correo_copiado: { ubicacion: 'acceso' }
  /** Contacto general desde el pie de página. */
  contacto_click: { ubicacion: 'footer' }
  /** Paso de «Cómo funciona» elegido por el visitante. */
  paso_visto: { paso: '01' | '02' | '03' | '04' }
  /** Primera vez que una sección entra en pantalla. */
  seccion_vista: { seccion: string }
}

export function trackEvent<N extends keyof EventosSportiva>(
  nombre: N,
  propiedades: EventosSportiva[N],
) {
  try {
    track(nombre, propiedades)
  } catch {
    // La analítica nunca debe romper la página.
  }
}

/** Correo al que llegan las solicitudes de acceso anticipado y el contacto. */
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'joans.burbano@gmail.com'

export const ACCESO_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  'Quiero acceso anticipado a Sportiva',
)}&body=${encodeURIComponent(
  'Hola, quiero probar Sportiva cuando esté lista.\n\nDeporte que juego:\nCiudad:\n',
)}`
