# Sportiva — landing

Landing de Sportiva, una app social para organizar partidos de deporte amateur y encontrar rivales y comunidad. La app está en desarrollo; la landing capta interesados con un acceso anticipado.

**Producción:** https://sportiva-landing.vercel.app · **Video del portafolio:** https://sportiva-landing.vercel.app/?demo (oculta el aviso de privacidad)

## Stack

Next.js 15 (App Router), Tailwind CSS 4, Framer Motion, Vercel Analytics y Microsoft Clarity con consentimiento.

Las pantallas de la app que se ven en la landing son componentes de React (`src/components/mockups/`), no imágenes: se ven nítidas en cualquier pantalla y no dependen del optimizador de imágenes. Los datos que muestran son de ejemplo.

## Desarrollo

```bash
npm install
npm run dev
```

Antes de subir cambios:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

Las pruebas (Vitest, carpeta `tests/`) cubren los eventos, el mailto de acceso anticipado, el sitemap y el robots.

## Configuración

Copia `.env.example` a `.env.local`. Todas las variables son opcionales; ver `docs/EVENTOS.md`.

## Producto y medición

- [`docs/AUDITORIA-PRODUCTO.md`](docs/AUDITORIA-PRODUCTO.md): propuesta de valor, recorrido, fricciones y su estado.
- [`docs/KPIS.md`](docs/KPIS.md): North Star, KPIs y guardarraíles.
- [`docs/EVENTOS.md`](docs/EVENTOS.md): catálogo de eventos, embudo y configuración de Clarity.
- [`docs/USABILIDAD.md`](docs/USABILIDAD.md): heurísticas, accesibilidad y guion de prueba con usuarios.
- [`docs/RFM.md`](docs/RFM.md): checklist de listo para mercado, con evidencia.

## Despliegue

El proyecto de Vercel `sportiva` está conectado a este repositorio: cada push a `main` despliega a producción.
