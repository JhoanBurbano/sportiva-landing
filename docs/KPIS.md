# KPIs de la landing de Sportiva

La landing existe para **validar interés** antes del lanzamiento y juntar personas para el acceso anticipado. No hay app publicada, registro ni cobro, así que no se mide retención.

> **Sin metas inventadas.** Ninguna línea base está medida todavía. Todas quedan «por medir» y se toman la primera vez a los 30 días de tráfico real después del despliegue de este PR (alrededor del 25 de enero de 2027). Las metas se fijan después, con esos datos.

## North Star

**Solicitudes de acceso anticipado por semana:** correos recibidos en la bandeja de `NEXT_PUBLIC_CONTACT_EMAIL` con el asunto «Quiero acceso anticipado a Sportiva».

- **Por qué:** es la única señal de que alguien quiere usar la app lo bastante como para dejar su contacto. Es lo que alimenta las pruebas cerradas.
- **Fuente:** conteo manual en la bandeja de entrada, filtrando por asunto. Como indicador adelantado se usa `acceso_anticipado_click + correo_copiado`. Esa suma cuenta la intención, no el envío (ver el límite en `EVENTOS.md`).
- **Frecuencia:** semanal.

## KPIs de entrada

| # | KPI | Etapa | Definición exacta | Fórmula | Fuente | Frecuencia | Línea base |
|---|---|---|---|---|---|---|---|
| 1 | Visitantes | Adquisición | Visitantes únicos de `/` según Vercel Web Analytics | Visitors (panel) | Vercel Analytics, pestaña Visitors | Semanal | Por medir (25-ene-2027) |
| 2 | Lectura hasta el acceso | Activación | Porcentaje de visitas que ven la sección de acceso anticipado | `seccion_vista{seccion:"acceso"}` ÷ pageviews de `/` | Eventos `seccion_vista` (`EVENTOS.md` #2) | Semanal | Por medir |
| 3 | Clic en el CTA principal | Intención | Porcentaje de visitas que pulsan «Quiero acceso anticipado» en cualquier ubicación | `cta_principal_click` ÷ pageviews de `/` (desglose por `ubicacion`) | `EVENTOS.md` #5 | Semanal | Por medir |
| 4 | Conversión a acceso anticipado | Conversión | Porcentaje de visitas que abren el correo o copian la dirección | (`acceso_anticipado_click` + `correo_copiado`) ÷ pageviews de `/` | `EVENTOS.md` #6 y #8 | Semanal | Por medir |
| 5 | Envío real | Conversión (cierre) | Porcentaje de intenciones que terminan en un correo recibido | correos recibidos ÷ (`acceso_anticipado_click` + `correo_copiado`) | Bandeja de entrada + eventos | Mensual | Por medir |

**Lectura del embudo:** 1 → 2 → 3 → 4 → 5.
- Si cae entre 1 y 2, el problema es el mensaje de arriba del pliegue.
- Si cae entre 3 y 4, la sección de acceso no convence.
- Si cae entre 4 y 5, el mailto es la fricción y conviene pasar a un formulario.

> Los eventos personalizados (KPIs 2 a 5) solo se ven en Vercel con el plan Pro. En Hobby solo está el KPI 1. Con el plan actual, la North Star se mide en la bandeja de entrada.

## Guardarraíles

No son metas de crecimiento: son límites que ningún cambio debe romper.

| Guardarraíl | Umbral | Cómo se mide | Última medición (25-dic-2026, local, Lighthouse 12 móvil) |
|---|---|---|---|
| LCP | < 2,5 s (p75 real) | Speed Insights o CrUX cuando haya tráfico; Lighthouse como referencia | 3,0 s en laboratorio con CPU ×4 y red 4G lenta simuladas. Medir en campo antes de concluir |
| INP | < 200 ms (p75 real) | Speed Insights o CrUX | Sin datos de campo. TBT de laboratorio: 40 ms |
| CLS | < 0,1 | Lighthouse y campo | 0 |
| Errores de consola | 0 en producción | Navegador en `sportiva-landing.vercel.app` | 0 en producción tras el PR #1 |
| Accesibilidad | Lighthouse ≥ 90 y WCAG 2.2 AA (ver `USABILIDAD.md`) | Lighthouse y revisión manual | 100 |
| Rendimiento | Lighthouse móvil ≥ 90 | Lighthouse | 93 |

Speed Insights no está activado: hay que activarlo en el panel de Vercel, y es una decisión del dueño de la cuenta.

## Eventos nuevos en este PR

- `correo_copiado{ubicacion:"acceso"}`: lo necesita el KPI 4, porque copiar la dirección es la otra forma de convertir. Documentado en `EVENTOS.md` #8 e instrumentado en `src/components/CopiarCorreo.tsx`.
