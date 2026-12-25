# Eventos de la landing de Sportiva

**Herramienta:** Vercel Web Analytics (`@vercel/analytics`, sin cookies). `<Analytics />` está en `src/app/layout.tsx` y los eventos se envían con `trackEvent()` de `src/lib/analytics.ts`, que tipa cada nombre con sus propiedades.

> Los eventos personalizados solo aparecen en el panel de Vercel con el plan Pro o superior. En el plan Hobby solo se ven las visitas.

## Catálogo

| # | Evento | Cuándo se dispara | Propiedades | Paso del embudo | Dónde |
|---|---|---|---|---|---|
| 1 | *(pageview)* | Al cargar la página. Lo registra `<Analytics />`, sin `track()` | `route`, `path` (automáticas) | 1. Visita | `app/layout.tsx` |
| 2 | `seccion_vista` | La primera vez que una sección entra en pantalla (IntersectionObserver, `threshold: 0.25`). Una vez por sección y por carga | `seccion`: `hero` · `problema` · `solucion` · `beneficios` · `como-funciona` · `casos-de-uso` · `acceso` | 2. Interés / profundidad de lectura | `components/SectionTracker.tsx` (lee `data-seccion` de cada `<section>`) |
| 3 | `como_funciona_click` | Clic en «Cómo funciona» del hero | `ubicacion`: `hero` | 2. Interés | `components/Hero.tsx` |
| 4 | `paso_visto` | El visitante elige un paso en «Cómo funciona» (el avance automático no cuenta) | `paso`: `01` · `02` · `03` · `04` | 3. Consideración | `components/HowItWorks.tsx` |
| 5 | `cta_principal_click` | **CTA principal.** Clic en «Quiero acceso anticipado» / «Acceso anticipado»; baja a la sección `#acceso` | `ubicacion`: `header` · `menu_movil` · `hero` | 3. Intención | `Navbar.tsx`, `Hero.tsx` |
| 6 | `acceso_anticipado_click` | **Conversión (registro).** Clic en «Pedir acceso anticipado»; abre el correo con asunto y cuerpo listos | `ubicacion`: `acceso` | 4. Conversión | `components/Download.tsx` |
| 7 | `contacto_click` | Clic en el correo de contacto del pie | `ubicacion`: `footer` | 4. Conversión secundaria | `components/Footer.tsx` |
| 8 | `correo_copiado` | **Conversión (alternativa).** Clic en «Copiar correo» de la sección de acceso, cuando el portapapeles lo copia bien. Sirve a quien no tiene una app de correo configurada | `ubicacion`: `acceso` | 4. Conversión | `components/CopiarCorreo.tsx` |

**Embudo sugerido:** pageview → `seccion_vista{seccion:"acceso"}` → `cta_principal_click` → `acceso_anticipado_click` o `correo_copiado`.
Tasa de conversión = (`acceso_anticipado_click` + `correo_copiado`) / pageviews. Las definiciones de los KPIs están en [`KPIS.md`](KPIS.md). Comparar `ubicacion` de `cta_principal_click` dice qué botón funciona mejor.

**Por qué no hay evento de descarga:** la app no está publicada. Las insignias de App Store y Google Play dicen «Próximamente» y no son enlaces; cuando haya tiendas, agregar `descarga_click{tienda}`.

**Límite conocido:** `acceso_anticipado_click` cuenta el clic, no el correo enviado. Si se cambia por un formulario con backend, medir el envío exitoso.

## Microsoft Clarity (grabaciones y mapas de calor, con consentimiento)

- Solo existe si `NEXT_PUBLIC_CLARITY_ID` está definido al compilar. Sin ID no hay aviso ni script.
- Aviso: «¿Nos dejas grabar tu visita de forma anónima con Microsoft Clarity para mejorar el sitio?» → «Aceptar» / «No, gracias» (`components/ConsentBanner.tsx`).
- La decisión se guarda en `localStorage["sportiva-clarity-consent"]` = `si` | `no`. Solo con `si` se inyecta `https://www.clarity.ms/tag/<id>` y se llama `clarity("consent")`.
- «Preferencias de privacidad», en el pie, vuelve a abrir el aviso. Pasar de `si` a `no` recarga la página para descargar el script.
- `?demo` en la URL oculta el aviso, para grabar el video del portafolio.
- Clarity no recibe los eventos de arriba; sus datos son grabaciones y mapas de calor.

## Variables de entorno

| Variable | Para qué | Por defecto |
|---|---|---|
| `NEXT_PUBLIC_CLARITY_ID` | ID del proyecto de Clarity | vacío: Clarity apagado |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Destino del acceso anticipado y del contacto | `joans.burbano@gmail.com` (el mismo de la política de privacidad) |
| `NEXT_PUBLIC_SITE_URL` | URL canónica y base de Open Graph | `https://sportiva-landing.vercel.app` |
