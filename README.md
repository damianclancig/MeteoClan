# MeteoClan - Pronóstico del Tiempo con Inteligencia Artificial

[![Screenshot de MeteoClan](https://res.cloudinary.com/dqh1coa3c/image/upload/v1772030429/MeteoClan/screenshot_dix6yd.webp)](https://clima.clancig.com.ar)

### 🚀 [Ver en producción](https://clima.clancig.com.ar) 🚀

**MeteoClan** es una aplicación climática diseñada para sumergir al usuario en el estado del tiempo. Utiliza **Inteligencia Artificial generativa** para crear paisajes dinámicos optimizados en WebP que reflejan tanto la condición meteorológica como la identidad visual de la ciudad consultada.

Construida con **Next.js 16**, **React 19** y desplegada en **Vercel**, ofrece una experiencia rápida, responsiva e inmersiva con estética **Glassmorphism** y soporte **PWA**.

---

## ✨ Características Destacadas

### 🤖 Paisajes Dinámicos con IA y Caché en Edge CDN
Cada consulta solicita un paisaje optimizado en `image/webp` vía `/api/ai-background` con cascada resiliente de proveedores (**Google Gemini Imagen → Hugging Face FLUX.1-schnell → Pollinations.ai → Fallbacks estáticos**), optimización en servidor con **Sharp** y caché distribuido en **Vercel Edge CDN**.

### 🎭 Animaciones Atmosféricas de Alta Fidelidad
- **Tormentas Eléctricas**: destellos ambientales sincronizados con rayos.
- **Nevadas Dinámicas**: partículas de nieve con movimiento orgánico.
- **Lluvia, Niebla y Humo**: capas atmosféricas adaptadas a cada condición OWM.
- **Ciclo Solar y Lunar**: seguimiento en tiempo real del arco solar, fases lunares y calendario lunar.

### 📱 Experiencia PWA (Progressive Web App)
Instalable en dispositivos móviles y escritorio con detección de actualizaciones vía Service Worker, iconos adaptativos y modo standalone.

### 🌐 Datos Precisos y Globales
- **OpenWeatherMap One Call API 3.0 & Geocoding**: caché en servidor (`unstable_cache` de 30 min para clima con protección anti-stale y 24h para geocoding).
- **Detalles Exhaustivos**: humedad, viento (velocidad y dirección), presión, visibilidad, nubosidad, Índice UV y probabilidad de precipitación.
- **Pronóstico de 8 Días** y **Línea de Tiempo Horaria** con eventos astronómicos.

### 🌍 Multi-idioma Nativo
Soporte integrado para **Español (`es`), Inglés (`en`) y Portugués (`pt`)** con tipado estricto de paridad en TypeScript (`src/lib/i18n/`).

---

## 🛠️ Stack Tecnológico

- **Hosting y Producción:** [Vercel](https://vercel.com/) (Serverless Functions en Node.js, Edge CDN, `@vercel/analytics` y `@vercel/speed-insights`)
- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Server Actions, Route Handlers, Turbopack)
- **Frontend:** [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/) y [Lucide React](https://lucide.dev/)
- **Datos y Media:** [OpenWeatherMap API 3.0](https://openweathermap.org/api/one-call-3) y [Sharp](https://sharp.pixelplumbing.com/) (conversión y redimensionado WebP)
- **IA Generativa:** [Google Gemini Imagen](https://ai.google.dev/), [Hugging Face FLUX.1-schnell](https://huggingface.co/) y [Pollinations.ai](https://pollinations.ai/)

---

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 20.x o superior y `pnpm` (versión fijada vía `packageManager` en `package.json`).
- Una API Key de [OpenWeatherMap](https://openweathermap.org/api) (One Call API 3.0).
- Una API Key de [Google AI Studio](https://aistudio.google.com/) para Gemini Imagen (y opcionalmente un token de [Hugging Face](https://huggingface.co/settings/tokens)).

### Pasos
1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/damianclancig/MeteoClan.git
   cd MeteoClan
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Variables de entorno:**
   Copia `.env.example` a `.env.local` y completa tus claves:
   ```env
   # Claves privadas (solo servidor)
   OWM_API_KEY=tu_clave_de_openweathermap
   GEMINI_API_KEY=tu_clave_de_gemini
   HF_TOKEN=hf_opcional_para_fallback

   # URL pública de la app
   NEXT_PUBLIC_APP_URL=http://localhost:9002
   ```

4. **Comandos útiles:**
   ```bash
   pnpm dev        # Servidor de desarrollo en http://localhost:9002
   pnpm typecheck  # Validación de TypeScript (tsc --noEmit)
   pnpm lint       # Validación con ESLint CLI
   pnpm build      # Build de producción
   ```

---

## 📄 Licencia

Este proyecto se distribuye bajo la **Licencia Apache 2.0**.
Copyright 2026 Clancig FullstackWeb.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

## 👨‍💻 Autor

**Damián Clancig** - Fullstack Developer especializado en experiencias interactivas y escalables.
- [Portfolio](https://www.clancig.com.ar)
- [GitHub](https://github.com/damianclancig)
- [LinkedIn](https://www.linkedin.com/in/damianclancig/)
