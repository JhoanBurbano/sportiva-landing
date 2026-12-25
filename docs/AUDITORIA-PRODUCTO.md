# Auditoría de producto — landing de Sportiva

Fecha: 25 de diciembre de 2026. Producto auditado: https://sportiva-landing.vercel.app (rama `main` tras el PR #1) y la rama de este PR.
Esta pasada va encima del pulido UX/UI del PR #1 (imágenes, CTA, accesibilidad base, eventos). Aquí no se repite lo que ya se cerró allí.

## Propuesta de valor

- **En una frase:** Sportiva es una app para encontrar partidos, rivales de tu nivel y comunidad deportiva cerca de ti, sin organizarlo todo a mano por WhatsApp.
- **Usuario objetivo:** personas que juegan deporte amateur con regularidad (fútbol 5, tenis, básquet, pádel) y que hoy dependen de grupos de chat para armar partidos.
- **Trabajo a resolver (JTBD):** «Cuando quiero jugar esta semana, quiero encontrar gente de mi nivel, un horario y una cancha sin perseguir a nadie, para jugar más y organizar menos».
- **Alternativa actual:** grupos de WhatsApp, apps de reserva de canchas sin parte social, hojas de cálculo o la memoria del organizador.
- **Etapa:** la app está en desarrollo. La landing no vende descargas: valida interés y capta personas para el acceso anticipado.

## Recorrido de punta a punta

| Paso | Qué hace el visitante | Cómo se resuelve hoy |
|---|---|---|
| Llegada | Entra desde el portafolio, un enlace compartido o una búsqueda | Título, descripción y og:image 1200×630 propios. **Antes de este PR:** sin `sitemap.xml`, sin `robots.txt` y con el favicon por defecto de la plantilla de Next.js |
| Entender | Lee el hero: «La app que conecta tu deporte» y ve el teléfono con la pantalla Explorar | Propuesta de valor y estado «En desarrollo · acceso anticipado abierto» arriba del pliegue |
| Probar | No hay app publicada. La prueba es el recorrido interactivo de «Cómo funciona» (4 pasos que cambian la pantalla del teléfono) | Sin credenciales: el prototipo se recorre en la misma página |
| Convertir | «Quiero acceso anticipado» → sección `#acceso` → «Pedir acceso anticipado» abre un correo con asunto y cuerpo listos | **Antes de este PR:** si el visitante no tiene una app de correo configurada (frecuente en escritorio), el mailto no hace nada y la conversión se pierde sin aviso |
| Volver | No hay registro ni cuenta. El regreso depende de que el equipo responda el correo | Fuera del alcance de la landing; se mide en la bandeja de entrada |

## Fricciones encontradas

| # | Fricción | Severidad | Evidencia | Arreglo | Estado |
|---|---|---|---|---|---|
| 1 | El mailto es el único camino de conversión y falla en silencio si no hay cliente de correo | Alta | `src/components/Download.tsx` (solo `TrackedLink` con `mailto:`) | Correo visible + botón «Copiar correo» con estados copiado/error y evento `correo_copiado` (`src/components/CopiarCorreo.tsx`) | Cerrada en este PR |
| 2 | Rendimiento móvil bajo: Lighthouse móvil 59, con 3,2 s de bloqueo del hilo principal | Alta | Lighthouse 12 en local (`next start`), móvil: TBT 3.230 ms, tarea larga de 3 s «no atribuible» (pintado). Causa: halos con `filter: blur(64px)` animados en el hero, la sección de acceso y cada teléfono | Halos con `radial-gradient` (mismo aspecto, sin filtro). Resultado: rendimiento 93, TBT 40 ms | Cerrada en este PR |
| 3 | Favicon por defecto de create-next-app (el triángulo de Vercel) | Media | `src/app/favicon.ico`, md5 `c30c7d42…`, idéntico al de la plantilla | `src/app/icon.tsx` y `src/app/apple-icon.tsx` con la «S» de la marca | Cerrada en este PR |
| 4 | Sin `sitemap.xml` ni `robots.txt` | Media | `/sitemap.xml` y `/robots.txt` daban 404 | `src/app/sitemap.ts` y `src/app/robots.ts` sobre `src/lib/site.ts` | Cerrada en este PR |
| 5 | Sin página 404 propia ni estado de error | Media | `/no-existe` mostraba la 404 genérica de Next.js en inglés | `src/app/not-found.tsx` (vuelve al inicio o al acceso anticipado) y `src/app/error.tsx` (reintentar) | Cerrada en este PR |
| 6 | La política de privacidad cambió en el PR #1 (Vercel Analytics y Clarity), pero seguía diciendo «Última actualización: 1 jul de 2025» | Media | `src/app/politica-privacidad/page.tsx:29` | Fecha cambiada al 23 dic de 2026, el día del cambio. Los términos no cambiaron, así que conservan su fecha | Cerrada en este PR |
| 7 | Contraste insuficiente: la nota «Pantallas de prototipo…» (4,04:1) y el enlace a jsburbano.dev, que solo se distinguía por el color | Baja | Lighthouse: `color-contrast` y `link-in-text-block` | `text-gray-400` en la nota y subrayado en el enlace. Accesibilidad 92 → 100 | Cerrada en este PR |
| 8 | No había pruebas automáticas | Media | `package.json` sin script `test` | Vitest con 7 pruebas (eventos, mailto, sitemap, robots) | Cerrada en este PR |
| 9 | Dependencias sin uso: `next-seo` y `@fontsource/urbanist` | Baja | No se importan en ningún archivo de `src/` | Quitadas | Cerrada en este PR |
| 10 | El acceso anticipado no guarda a nadie: depende de que el visitante envíe el correo y de que alguien lo responda | Media | `docs/EVENTOS.md`, límite conocido | Pide crear una cuenta en un servicio de formularios o de lista de espera, algo que esta pasada no puede hacer. Se deja el mailto con su alternativa de copiar el correo, que es la opción más simple sin cuentas | Pendiente del dueño |
| 11 | El avance automático de «Cómo funciona» cambia la pantalla cada 4,5 s | Baja | `src/components/HowItWorks.tsx:53` | Ya se detiene si el visitante elige un paso o si prefiere menos movimiento. Agregar un botón visible de pausa es una mejora opcional | Pendiente (opcional) |

## Brechas RFM

El detalle con evidencia está en [`RFM.md`](RFM.md). Resumen:

- **Cerradas en este PR:** favicon de marca, sitemap y robots, 404 y error propios, alternativa al mailto, rendimiento móvil ≥ 90, contraste, pruebas, fecha de la política.
- **Pendientes del dueño:**
  - Crear el proyecto de Clarity y poner `NEXT_PUBLIC_CLARITY_ID` en Vercel (Production). El aviso de consentimiento ya está listo.
  - Pasar al plan Pro de Vercel para ver los eventos personalizados.
  - Decidir si la lista de espera pasa a un formulario con backend.
