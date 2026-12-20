# AGENTS.md — MeteoClan

Guía operativa y reglas de arquitectura para todos los agentes que trabajen en **MeteoClan**.

---

## 1. Contexto del Proyecto y Stack Real

MeteoClan es una aplicación meteorológica **pública** (sin autenticación de usuarios ni base de datos) con paisajes dinámicos generados por IA, animaciones atmosféricas, PWA y soporte multi-idioma (`es`, `en`, `pt`).

- **Hosting y producción**: **Vercel** (Serverless Functions en Node.js + Edge CDN, `@vercel/analytics` y `@vercel/speed-insights`). No se despliega en Firebase Hosting/Functions.
- **Framework**: Next.js `15.5.x` (App Router, Server Actions, Route Handlers) + React `18.3.x`.
- **Lenguaje**: TypeScript `5` (`strict: true`, alias `@/*` → `./src/*`).
- **Estilos y UI**: Tailwind CSS `3.4`, Radix UI / shadcn (`src/components/ui/`), `lucide-react`.
- **Datos y Media**: OpenWeatherMap One Call API 3.0 & Geocoding, `sharp` (optimización WebP en servidor).
- **Comandos clave**:
  - `npm run dev` — servidor de desarrollo en puerto `9002` (`--turbopack`).
  - `npm run typecheck` — validación real de TypeScript (`tsc --noEmit`).
  - `npm run build` — build de producción.
- **Advertencia de verificación**: `next.config.ts` ya valida TypeScript en `npm run build`, pero mantiene `eslint.ignoreDuringBuilds: true` temporalmente porque ESLint aún no tiene configuración inicializada. Ejecuta siempre `npm run typecheck` tras modificar código.
- **Licencia**: Apache 2.0. Todo archivo `.ts` / `.tsx` nuevo en `src/` debe incluir el encabezado estándar `Copyright 2026 Clancig FullstackWeb` (Apache License 2.0) que ya utilizan los archivos del repositorio.

---

## 2. Arquitectura y Código Limpio (SOLID / DRY / KISS)

### Principios de Diseño
- **Regla de Tres (DRY vs. KISS)**: no abstraigas prematuramente. Primera ocurrencia: escribe; segunda: duplica si mantiene simplicidad; tercera: refactoriza y abstrae. Si una abstracción necesita más de 3 props/parámetros para cubrir casos de borde, divídela en piezas simples.
- **SRP (Responsabilidad Única)**:
  - `src/components/`: presentación y orquestación mínima de UI.
  - `src/hooks/`: estado complejo, efectos secundarios y hooks reutilizables.
  - `src/services/`: acceso a APIs externas y persistencia local (`owm.ts`, `geocoding.ts`).
  - `src/lib/`: tipos, utilidades puras, diccionarios i18n, prompts IA y códigos meteorológicos.
  - `src/app/actions.ts` y `src/app/api/`: límites servidor/cliente (Server Actions y Route Handlers).
- **Consolidación de utilidades**: agrega nuevas utilidades meteorológicas en `src/lib/weather-utils.ts`; evita ampliar la duplicación existente en `src/utils/weather-utils.ts`.

### Next.js App Router, Caché y Seguridad
- **Server Components por defecto**: añade `'use client'` únicamente cuando el componente requiera hooks de React, eventos o APIs del navegador (`localStorage`, `navigator.geolocation`, `window`).
- **Secretos y endpoints en Vercel**:
  - Nunca expongas `OWM_API_KEY`, `GEMINI_API_KEY` ni `HF_TOKEN` al cliente ni los renombres con `NEXT_PUBLIC_`, ni imprimas fragmentos de claves en logs de producción.
  - No dejes Route Handlers ni Server Actions (`'use server'`) sin uso expuestos públicamente, ya que consumen cuota de APIs y tiempo de ejecución en Vercel.
  - **Sin caché durable en memoria**: en Vercel Serverless, un `Map` en memoria se pierde en *cold starts* y no se comparte entre instancias; usa caché de Next.js (`unstable_cache` / `revalidate`), headers `s-maxage` en CDN o almacenamiento persistente (ej. Vercel Blob / KV).
- **Flujo de clima y geocoding**:
  - Orquestar desde `src/app/actions.ts` delegando en `src/services/geocoding.ts` (caché 24h y `NormalizedLocation` con `cityKey`) y `src/services/owm.ts` (`unstable_cache` de 30 min segmentado por `cityKey` + validación anti-stale).
  - Evitar llamadas directas a OpenWeatherMap desde componentes de cliente.
- **Flujo de fondos con IA**:
  - Usar exclusivamente `GET /api/ai-background` (`src/app/api/ai-background/route.ts`, `runtime = 'nodejs'`), que valida `city`/`condition`/`device`/`main`, ejecuta la cascada `Gemini Imagen → Hugging Face FLUX.1-schnell → Pollinations.ai → /public/fallbacks/` (redirección `307` con `no-store`) y sirve **binario `image/webp`** optimizado con `sharp` y cacheado en Vercel Edge CDN (`s-maxage=86400`, `stale-while-revalidate=604800`).
  - El cliente (`src/components/weather/weather-main.tsx`) debe construir URLs canónicas (ciudad en minúsculas/recortada y orden fijo de query params) para maximizar *cache hits* en el Edge CDN.

---

## 3. Internacionalización (i18n)

- **Cero strings hardcodeados**: ningún texto visible para el usuario debe escribirse literal en JSX/TSX.
- **Sistema propio del proyecto**:
  - Diccionarios TypeScript en `src/lib/i18n/es.ts`, `src/lib/i18n/en.ts` y `src/lib/i18n/pt.ts`, centralizados en `src/lib/i18n/index.ts`.
  - Consumo en cliente vía `useTranslation()` (`src/hooks/use-translation.ts`), con interpolación `{variable}`.
- **Paridad obligatoria**: al agregar o renombrar cualquier clave, actualiza simultáneamente `es.ts`, `en.ts` y `pt.ts`. Si una traducción requiere revisión posterior, marca la línea con `// TODO: Review translation`.
- **Hidratación SSR**: mantén `defaultLocale = 'es'` como base inicial en servidor (`src/app/page.tsx` y `src/app/layout.tsx`) para evitar *hydration mismatch* antes de leer `localStorage` o `navigator.language` en `TranslationProvider`.
- **Formateo localizado**: utiliza `Intl.DateTimeFormat` e `Intl.NumberFormat` según el `locale` activo para fechas, horas y métricas meteorológicas (°C/°F, km/h, hPa, %).

---

## 4. UI/UX, Glassmorphism y Diseño Responsivo

- **Tema único oscuro atmosférico**: MeteoClan **no** usa tema dual Light/Dark. `src/app/layout.tsx` fija `className="dark"` y `src/app/globals.css` define la paleta HSL en `:root`. No agregues variantes `dark:` condicionales para un Light Mode inexistente ni hardcodees `bg-white` / `text-black` donde existan tokens semánticos (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`).
- **Glassmorphism y contraste**:
  - Usa `GlassCard` (`src/components/ui/glass-card.tsx`) o el mismo lenguaje visual (`backdrop-blur`, fondos translúcidos y bordes sutiles `border-white/10`).
  - Garantiza legibilidad sobre cualquier fondo generado por IA conservando capas de oscurecimiento (`bg-black/40`) y contraste suficiente para texto e iconos.
- **Mobile-First**:
  - Diseña primero para pantallas pequeñas y escala con `md:`, `lg:`, `xl:`.
  - Asegura áreas táctiles mínimas de `44x44px` en controles interactivos móviles.
  - Usa layouts fluidos (`grid`, `flex`, `w-full`, `max-w-*`); evita anchos fijos en píxeles. Transforma tablas densas en tarjetas apiladas en móvil.
- **Imágenes, rendimiento y CSP**:
  - Usa `next/image` con dimensiones explícitas (`width`/`height`) o `fill` en contenedor relativo para prevenir CLS; usa `unoptimized` cuando `src` sea un data URI (`data:image/...`).
  - Los sprites/capas atmosféricas locales en `public/assets/weather/` (`.webp`) deben conservar dimensiones explícitas y `alt=""` / `aria-hidden` si son puramente decorativos.
  - Al incorporar cualquier origen externo (imágenes, scripts, iframes, AdSense), actualiza obligatoriamente `images.remotePatterns` y la política `Content-Security-Policy` en `next.config.ts`.
- **PWA y SEO**: al modificar metadatos, rutas o recursos públicos, mantén sincronizados `public/manifest.json`, `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts` y `src/components/seo/structured-data.tsx`.

---

## 5. Convención de Git Commits

Sigue **Conventional Commits** en inglés:

`<type>(<scope>): <description>` (el `<scope>` es opcional en cambios transversales).

- **Types**: `feat`, `fix`, `refactor`, `perf`, `style`, `docs`, `chore`.
- **Scopes del dominio**: `weather`, `ai`, `geocoding`, `i18n`, `ui`, `ads`, `pwa`, `seo`, `deps`, `docs`, `license`, `security`.
- **Description**: en **inglés**, imperativo presente, minúscula inicial, sin punto final, idealmente ≤ 50 caracteres (máximo 72).
- **Flujo obligatorio al pedir un título de commit**:
  1. **Prioridad a *staged***: inspecciona primero los cambios preparados con `git diff --cached` (y `git diff --cached --stat`). Si hay cambios en *staged*, genera el título **exclusivamente** a partir de ellos e ignora el resto del working tree.
  2. **Fallback a cambios sin *stage***: si no hay nada en *staged*, inspecciona todos los cambios pendientes (`git status -s` para incluir archivos nuevos sin seguimiento `??` + `git diff` para modificados/eliminados).
  3. **Solo lectura**: nunca ejecutes `git add` ni `git commit` salvo instrucción explícita del usuario.
  4. **Regla de respuesta**: responde **únicamente** con el título del commit en una sola línea (sin explicaciones ni bloques de código).
