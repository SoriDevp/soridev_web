# Bitácora — Portfolio SoriDev

Registro de sesiones. Entrada máxima: diez líneas. Se conservan detalladas las últimas diez; las anteriores se resumen en "Historial resumido".

## [2026-11-11] — Cierre de Unidad 012: Bienvenida cercana en portada y alineación SEO
* **Objetivo:** separar la presentación visible de `HomeHero` de los metadatos SEO y actualizar `siteConfig.description` con el stack vigente.
* **Decisiones:**
  * Añadido `aboutHeroIntro` en `src/lib/about.ts` y enlazado en `HomeHero.tsx` con apertura directa en primera persona evitando fórmulas genéricas de bienvenida.
  * Actualizado `siteConfig.description` en `src/lib/site.ts` para incluir `Java`, `Spring`, `React`, `TypeScript` y `Node.js` en buscadores y tarjetas OpenGraph.
* **Verificación:** `npx tsc --noEmit` (código `0`) y `npm run build` (código `0`, 10/10 rutas estáticas y 6 segmentos RSC normalizados en `out/`).

## [2026-11-11] — Conversión del logotipo SVG a trazados vectoriales
* **Objetivo:** resolver el fallo de carga de la fuente `Audiowide` en `public/dibujo_soridev_1.svg`.
* **Decisiones:**
  * Diagnóstico: al renderizar el SVG mediante `<img>` en `BrandLogo` y `layout.tsx`, el navegador bloquea peticiones externas (`@import` de Google Fonts y fuentes locales externas).
  * Conversión de `<text>` (`<SoriDev/>`) a `<path>` cerrados en `public/dibujo_soridev_1.svg` manteniendo escala, `viewBox` y colores, eliminando el `@import` y los metadatos de Inkscape (`dibujo_soridev.svg` intacto).
* **Pendiente:** validar visualmente con `npm run dev`, ejecutar `npm run build` y confirmar commit de `src/lib/site.ts` y `public/dibujo_soridev_1.svg`.

## [2026-11-11] — Cierre de Unidad 011: Reenfoque generalista de inicio, citas de perfil y stack agrupado
* **Objetivo:** evitar descartes tempranos en selección generalista sin perder la diferenciación técnica previa, reforzar la confianza con citas propias y ordenar el bloque de stack.
* **Decisiones:**
  * Posicionamiento generalista en `aboutHeadline` (*«Desarrollador de Software Multiplataforma y Web»*), `siteConfig`, `HomeHero`, `SiteFooter` y `/contacto`, dejando la base en energía e industria como valor añadido.
  * Componente compartido `SectionQuote` aplicado en «Mi filosofía de trabajo», «Experiencia profesional», «Formación» y «Stack y herramientas principales».
  * Depuración del stack de 20 etiquetas planas a `aboutTechStackGroups` (`Uso en proyectos` con `Java`, `Spring`, `React`, `SQL` y `Base y entorno`), registro de `Spring.svg` en `tech-icons.ts` y detalle de la app de incidencias en `SIGA98`.
* **Verificación:** `npx tsc --noEmit` (código `0`) y `npm run build` (código `0`, 10/10 rutas estáticas); `npm run lint` bloqueado por error previo en `eslint.config.mjs` (`eslint-config-next/core-web-vitals`).

## [2026-11-11] — Rama `feature/interactive-improvements`: fichas técnicas, circuito de inicio y animaciones UX
* **Objetivo:** definir qué exponer de `SunOps` (proyecto privado), añadir flujos interactivos de arquitectura, simulador real de `EMA` y pulido visual/animación en portada y `/contacto`.
* **Decisiones:**
  * `SunOps` documentado por arquitectura (`Web Admin -> Mobile Offline -> API/PDF -> Verify QR` + `Shared Contracts`) sin exponer código ni métricas SCADA falsas; `EMA` con simulador edge-first (`EmaLiveSimulator`) dentro de `/proyectos/ema` y scroll-spy (`ProjectComponentsNav`).
  * Portada (`/`) sin catálogo de proyectos: circuito SVG continuo (`SolarToSoftwareCircuit`, `absolute inset-0` desvinculado del scroll, `ResizeObserver` `1:1`) desde fotovoltaica y electricidad (`--color-portfolio-yellow: #facc15`) hasta lenguajes (`public/tech/`) y **Conocimiento**.
  * Navegación, paleta y `/contacto`: iconos `16×16` uniformes y órbita eléctrica (`@property --nav-arc-angle`) en `.site-nav-item`, «Inicio» en `NavLinks`, timeline en `ExperienceSection`, `ScrollEnergyBar`, `CopyEmailPill` y barra de señal verde + ondas RF en `ContactForm`.
* **Pendiente:** confirmar los últimos cambios en `feature/interactive-improvements` (`git commit`), ejecutar `npx tsc --noEmit`, `npm run lint`, `npm run build` y fusionar en `main`.

## [2026-11-10] — Cierre de Unidad 010: Menú móvil en cabecera y adaptación responsive de subcomponentes
* **Objetivo:** eliminar el desbordamiento horizontal en móvil en `SiteHeader` y en la sección/tarjetas de subcomponentes de proyecto.
* **Decisiones:**
  * Cabecera con `<nav>` único, botón de menú `popover="auto"` (con fallback sin `popover` nativo) y `ResizeObserver` (`scrollWidth <= clientWidth`) para activar `.is-wide`.
  * Índice de subcomponentes reordenado a rejilla adaptable (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:flex`) en lugar de tira horizontal sin `min-w-0`.
  * Reordenación móvil en `ProjectComponentCard` (cabecera apilable, descripción -> etiquetas -> CTA, `grid-cols-1` + `min-w-0` + `break-words` en tablas, listas y rejillas) y ajuste de subtítulo en `sunops.ts`.
* **Verificación:** unidad cerrada por el Tech Lead; pendiente confirmación en local de `tsc`, `lint`, `build` y commit en rama `fix/responsive-movil`.

## [2026-11-10] — Cierre de sesión: Unidad 009, ajustes de UX en `/contacto` y limpieza de Git
* **Objetivo:** cerrar el ciclo de contacto en Apache/Hostinger, corregir el export RSC en Windows y limpiar `.next/` del repositorio.
* **Decisiones:**
  * Añadido [scripts/fix-export-segments.mjs](scripts/fix-export-segments.mjs) al script `build` para aplanar subdirectorios `__next.*` en `out/`.
  * Ajustado [ContactForm.tsx](src/components/contact/ContactForm.tsx) (`<fieldset key={resetCount}>` y temporizador de 5 s) y el copy profesional de `/contacto`.
  * Actualizado `.gitignore` (incluyendo `*.tsbuildinfo`) y purgados `.next/` y `tsconfig.tsbuildinfo` de `origin/main` (`5610eb4`).
* **Verificación:** backend PHP verificado (`php -l`, `php backend/tests/run.php` `9/9`) y envío SMTP real confirmado por el Tech Lead.
* **Pendiente:**
  - [ ] Ejecutar `npx tsc --noEmit`, `npm run lint`, `npm run build`, subir `out/` a `public_html/` y crear rama + commit (`git-workflow`).

## [2026-11-10] — Unidad 008: Backend Apache (PHP) y página `/contacto`
* **Objetivo:** habilitar contacto directo desde la web estática mediante backend PHP ejecutable en Apache (Hostinger hPanel).
* **Decisiones:**
  * Backend desacoplado en `backend/src/` con `phpmailer/phpmailer` (SMTP autenticado en `smtp.hostinger.com:465`), validaciones fail-fast, protección contra inyección `\r\n`, honeypot, tiempo mínimo y rate-limit por hash de IP.
  * Punto de entrada `public/api/contact.php` + `.htaccess` y resolución de `backend/` + `.env` fuera de `public_html/`.
  * Página estática `/contacto` (`ContactForm` accesible con `:user-invalid` y `aria-live`) y enlace desde `SiteHeader` / `SiteFooter`.
* **Verificación:** backend PHP compilado (`phpmailer/phpmailer v6.12.0`), `php -l` sin errores, autoload verificado y `php backend/tests/run.php` (`9 pasadas, 0 fallidas`).
* **Pendiente:**
  - [ ] Ejecutar `npx tsc --noEmit`, `npm run lint` y `npm run build`.

## [2026-11-10] — Unidad 007: Organización funcional de `src/components/`
* **Objetivo:** agrupar los 26 componentes de `src/components/` según su función sin alterar UI ni contratos.
* **Decisiones:**
  * Estructura en cuatro carpetas: `layout/`, `profile/`, `projects/` y `ui/`.
  * Importaciones directas (`@/components/<grupo>/<Componente>`) sin archivos barril `index.ts` para preservar fronteras Server/Client en App Router.
  * Actualización de referencias en `src/app/`, `src/components/` y `README.md`.
* **Pendiente:**
  - [ ] Ejecutar en local `npx tsc --noEmit`, `npm run lint` y `npm run build`.

## [2026-11-10] — Inicialización, rediseño a ancho completo y perfil profesional
* **Objetivo:** inicializar Dev Codex en el portfolio, ampliar la UI a pantalla completa y orientar la portada a perfil personal + energía.
* **Decisiones clave:**
  * Unidades `001`–`002`: reglas Next.js 16 / Tailwind 4 y layout fluido (`PageContainer` hasta `1800px`, foco/accesibilidad, SVG monocromos).
  * Unidades `003`–`005`: «Sobre mí» centrado en Esteban Calo (`I.E.S. Chan do Monte`, prácticas en `SIGA98`), secciones **Experiencia** (`SIGA98`, `Norvento`, `Necalva`, `Inelsa` internacional) y **Formación**, LinkedIn e iconos (`NestJS`, `Prisma`, `PostgreSQL`, `Capacitor`).
  * Unidad `006`: `SunOps` (privado, `En desarrollo`) como proyecto destacado en `HomeHero`; catálogo completo movido de `/` a `/proyectos` en tarjetas simétricas a ancho completo.
* **Verificación:** `npx tsc --noEmit` (código `0`).
* **Pendiente:**
  - [ ] Ejecutar en local `npm install --save-dev eslint-config-next@^16.4.6`, `npm run lint` y `npm run build`.

## Historial resumido
