# Usabilidad y accesibilidad — landing de Sportiva

Evaluado el 25 de diciembre de 2026 sobre la build de producción (`next start`), a 1440 px y a 375 px, con teclado y con Lighthouse 12.

## Heurísticas de Nielsen

| # | Heurística | Hallazgo | Estado |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | El hero dice «En desarrollo · acceso anticipado abierto». El paso activo de «Cómo funciona» se marca con `aria-current`. **Antes:** «Pedir acceso anticipado» no daba ninguna señal si no se abría el correo. Ahora «Copiar correo» confirma «Copiado ✓», o explica el fallo, en una región `aria-live` | Corregido |
| 2 | Relación con el mundo real | El texto habla como el usuario («armar partido», «rival de tu nivel», «WhatsApp»). La 404 sigue la metáfora: «Esta cancha no existe» | Bien |
| 3 | Control y libertad | El menú móvil se cierra con Escape o al elegir un enlace. El avance automático de «Cómo funciona» se detiene si el visitante elige un paso o si prefiere menos movimiento. No hay botón de pausa visible | Mejora opcional |
| 4 | Consistencia y estándares | Un solo CTA principal con el mismo destino (`#acceso`) en header, menú móvil y hero. Tres estilos de botón (`btn-primary`, `btn-secondary`, `btn-outline`) usados con el mismo sentido en toda la página, la 404 y la página de error | Bien |
| 5 | Prevención de errores | Las insignias de las tiendas dicen «Próximamente» y no son enlaces, así que no llevan a ningún sitio vacío. El correo sale con asunto y cuerpo prellenados | Bien |
| 6 | Reconocer antes que recordar | El correo de contacto está visible en la sección de acceso y en el pie; no hay que recordarlo ni buscarlo | Corregido |
| 7 | Flexibilidad y eficiencia | Enlace «Saltar al contenido». Anclas a cada sección desde la navegación y el pie | Bien |
| 8 | Estética y diseño minimalista | Una idea por sección. El brillo del texto se redujo en el PR #1. Los halos ahora son degradados ligeros | Bien |
| 9 | Ayudar a reconocer y recuperarse de errores | 404 propia con dos salidas (inicio y acceso anticipado). `error.tsx` con «Reintentar». Si el portapapeles falla: «No pudimos copiarlo. Selecciónalo y cópialo a mano», y el correo es seleccionable con un clic (`select-all`) | Corregido |
| 10 | Ayuda y documentación | Para una landing basta con «Cómo funciona», los casos de uso y el contacto visible. No hace falta más | Bien |

## Accesibilidad (WCAG 2.2 AA)

| Criterio | Resultado | Evidencia |
|---|---|---|
| Contraste 1.4.3 | Cumple | Lighthouse `color-contrast` en verde tras pasar la nota del prototipo de `gray-500` a `gray-400` (4,04:1 → más de 4,5:1) |
| Enlaces distinguibles 1.4.1 | Cumple | El enlace a jsburbano.dev ahora va subrayado (Lighthouse `link-in-text-block`) |
| Foco visible 2.4.7 / 2.4.11 | Cumple | `:focus-visible` global con anillo verde lima (`globals.css`) |
| Teclado 2.1.1 | Cumple | Los pasos de «Cómo funciona» son `<button>`. El menú móvil tiene `aria-expanded` y `aria-controls` y se cierra con Escape. «Copiar correo» es un `<button>` |
| Etiquetas 1.1.1 / 4.1.2 | Cumple | Los teléfonos son `role="img"` con `aria-label`. Los íconos decorativos llevan `aria-hidden`. Las insignias de las tiendas tienen `aria-label` «App Store: próximamente» |
| Mensajes de estado 4.1.3 | Cumple | El resultado de copiar se anuncia en `role="status"` |
| Movimiento 2.3.3 / 2.2.2 | Cumple | `MotionConfig reducedMotion="user"` y `@media (prefers-reduced-motion)` apagan las animaciones CSS. El avance automático se detiene al interactuar o con movimiento reducido |
| Tamaño del objetivo 2.5.8 (≥ 24 px) | Cumple | Botones principales ≥ 44 px de alto. «Copiar correo» mide 32 px. Los enlaces del pie son de texto en línea, con espacio entre ellos |
| Idioma 3.1.1 | Cumple | `<html lang="es">` |
| Reflujo 1.4.10 | Cumple | A 375 px, `scrollWidth` = 375 (sin scroll horizontal) |
| Lighthouse accesibilidad | 100 | Móvil, 25-dic-2026 |

## Guion de prueba con 5 usuarios

Listo para correr. **No hay resultados todavía**: se llenan al hacer las sesiones.

- **Perfil:** personas de 18 a 45 años que juegan deporte amateur al menos dos veces al mes y organizan o se suman a partidos por chat. Que ninguna conozca el proyecto.
- **Formato:** remoto o en persona, 20 minutos, con un celular propio (375–430 px). Se piensa en voz alta, y se graba pantalla y voz con permiso.
- **Inicio:** se abre https://sportiva-landing.vercel.app sin explicar nada.

| # | Tarea (se lee tal cual) | Criterio de éxito | Tiempo esperado |
|---|---|---|---|
| 1 | «Mira esta página 10 segundos. ¿Qué es y para quién es?» | Menciona «app» + «partidos/rivales/deporte» + «está en desarrollo» o «acceso anticipado» | ≤ 10 s de mirar y 30 s para responder |
| 2 | «Quieres saber cómo se arma un partido con esta app. Muéstrame cómo te enteras.» | Llega a «Cómo funciona» y recorre al menos dos pasos | ≤ 60 s |
| 3 | «Te interesa probarla antes que nadie. Haz lo que harías para apuntarte.» | Abre el correo prellenado o copia la dirección | ≤ 45 s |
| 4 | «Antes de dar tu correo quieres saber qué harán con tus datos. Encuéntralo.» | Abre la Política de privacidad desde el pie | ≤ 30 s |
| 5 | (Opcional) «Comparte esta página con un amigo por chat.» | La vista previa muestra título e imagen de Sportiva | ≤ 45 s |

**Por cada tarea se anota:** éxito (sí / con ayuda / no), tiempo, errores y la cita textual más útil.

**Al final:**
- Cuestionario SUS: las 10 preguntas estándar, escala 1–5, puntaje 0–100.
- Dos preguntas abiertas:
  - «¿Qué te haría NO apuntarte?»
  - «¿Qué esperas que haga la app que no viste aquí?»

**Qué se reporta:**
- Tasa de éxito por tarea.
- Mediana de tiempo.
- SUS promedio.
- Los tres problemas más repetidos, con su severidad.

**Resultados:** pendiente de correr (nadie ha hecho las sesiones todavía).
