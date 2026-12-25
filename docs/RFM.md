# Checklist RFM (listo para mercado) — landing de Sportiva

Revisado el 25 de diciembre de 2026 sobre la rama de este PR. Después del merge se verifica en producción: https://sportiva-landing.vercel.app

**Resultado: 11/11.** La medición de Clarity está lista en el código y solo espera el ID, que es tarea del dueño (ver el punto 9).

| # | Punto | Estado | Evidencia |
|---|---|---|---|
| 1 | Propuesta de valor clara en la primera pantalla; CTA principal único y funcional (nada a `#`, sin placeholders ni mailto falso) | ✅ | El hero dice «La app que conecta tu deporte» y que está en desarrollo. CTA único «Quiero acceso anticipado» → `#acceso` → mailto real (el correo de la política de privacidad), con «Copiar correo» como alternativa. No queda ningún `href="#"` (`grep -rn 'href="#"' src` no devuelve nada) |
| 2 | Demo o prueba sin credenciales reales | ✅ | Recorrido interactivo de 4 pasos en «Cómo funciona», que cambia la pantalla del teléfono. Las pantallas avisan que los datos son de ejemplo |
| 3 | Sin métricas, testimonios, logos ni fechas inventadas o vencidas | ✅ | «+10.000 usuarios» y los testimonios se quitaron en el PR #1; ahora son casos de uso sin nombres ni cifras. La fecha de la política se corrigió a la de su último cambio. El año del pie es dinámico |
| 4 | Legal mínimo: privacidad, términos y aviso de consentimiento para Clarity | ✅ | `/politica-privacidad` (menciona Vercel Analytics y Clarity), `/terminos-servicio` y `ConsentBanner.tsx`, que no carga Clarity sin «Aceptar» |
| 5 | SEO/compartir: title, description, og:image 1200×630, favicon, sitemap/robots | ✅ | `layout.tsx` (title, description, canonical, OG, Twitter). `opengraph-image.tsx` de 1200×630. `icon.tsx` y `apple-icon.tsx` con la marca. `/sitemap.xml` y `/robots.txt` responden 200 |
| 6 | Estados vacíos, de carga y de error; 404 propia | ✅ | `not-found.tsx` (404 en español con dos salidas) y `error.tsx` (reintentar). «Copiar correo» tiene estado copiado y estado de error. No hay datos remotos, así que no hace falta estado de carga ni vacío: la página es estática |
| 7 | Móvil 375 px y escritorio 1440 px sin desbordes | ✅ | `scrollWidth` = ancho de la ventana en los dos tamaños (revisado en el navegador el 25-dic) |
| 8 | Lighthouse móvil ≥ 90 en rendimiento, accesibilidad, buenas prácticas y SEO | ✅ | Local, `next start`, Lighthouse 12 móvil: **93 / 100 / 96 / 100**. Antes de este PR: 59 / 92 / 96 / 100. El 96 de buenas prácticas en local se debe al 404 de `/_vercel/insights/script.js`, que solo existe en Vercel |
| 9 | Analítica: Vercel Analytics activo; Clarity listo tras consentimiento (falta el ID) | ✅ (falta el ID) | `<Analytics />` carga en producción. Clarity solo existe con `NEXT_PUBLIC_CLARITY_ID`; falta crear el proyecto y poner el ID en Vercel |
| 10 | lint, tipos, tests y build en verde; consola limpia | ✅ | `npm run lint`, `npm run typecheck`, `npm test` (7 pruebas) y `npm run build` en verde. Consola de producción sin errores |
| 11 | README con cómo correrlo, desplegarlo y la demo | ✅ | `README.md`: desarrollo, comprobaciones, configuración, despliegue y URL del video (`?demo`) |

## Pendientes del dueño

1. **Clarity:** crear el proyecto en clarity.microsoft.com y agregar `NEXT_PUBLIC_CLARITY_ID` en Vercel → Settings → Environment Variables (Production). Luego volver a desplegar.
2. **Eventos personalizados:** se ven en el panel de Vercel solo con el plan Pro. Sin Pro, la North Star se cuenta en la bandeja de entrada.
3. **Lista de espera con backend** (opcional): si el KPI 5 de `KPIS.md` muestra que se pierden muchos correos, cambiar el mailto por un formulario. Eso requiere crear una cuenta en un servicio.
4. **Speed Insights** (opcional): activarlo en Vercel para medir LCP e INP reales.
