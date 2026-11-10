> **Trazabilidad:** [Inicio de ciclo] | [Estado: Aprobado] | [Siguiente: 02-justificacion.md ->]

# 01 — Diseño: Backend Apache (PHP) y página `/contacto`

## 1. Necesidad
El portfolio (`soridev.com`) se genera como sitio 100 % estático (`output: "export"`) y hasta ahora delegaba el contacto únicamente en enlaces `mailto:`. Se requiere una página `/contacto` integrada en la web para enviar consultas directas sin depender de un cliente de correo configurado en el dispositivo del visitante, respaldada por un backend ligero ejecutable en el alojamiento Apache de **Hostinger (hPanel)**.

## 2. Alcance
* **Dentro:**
  * Backend PHP 8.1+ ejecutable en Apache: punto de entrada público `public/api/contact.php`, módulos internos desacoplados en `backend/src/` (`Config`, `ContactValidator`, `RateLimiter`, `Mailer`), `.htaccess` para hosting estático/Apache y plantilla `.env.example`.
  * Transporte SMTP autenticado (`smtp.hostinger.com`, puerto `465` SSL) mediante `phpmailer/phpmailer`.
  * Protección antispam sin fricción: campo honeypot, tiempo mínimo de envío y limitador de envíos por IP en disco.
  * Página estática `/contacto` (`src/app/contacto/page.tsx`) con formulario accesible (`ContactForm`), ruta en `src/lib/routes.ts` y sitemap.
  * Actualización del botón **«Contacto»** en `SiteHeader` y enlace en `SiteFooter` hacia `/contacto`, manteniendo `mailto:contacto@soridev.com` como respaldo.
* **Fuera:**
  * CAPTCHA externo (Cloudflare Turnstile / reCAPTCHA).
  * Persistencia en base de datos de mensajes enviados o panel de administración.

## 3. Requisitos
* **Funcionales:** envío de mensajes mediante `POST /api/contact.php` en JSON, validación en cliente y servidor, `Reply-To` configurado al email del remitente y respuestas HTTP estructuradas (`200`, `400`, `405`, `422`, `429`, `500`).
* **No funcionales:** compatibilidad completa con `output: "export"` y `trailingSlash: true`, separación de secretos fuera de `public_html/` (`.env` y `backend/` un nivel por encima del `DocumentRoot` en Hostinger hPanel), prevención de inyección de cabeceras `\r\n`, accesibilidad WCAG 2.1 AA (`:user-invalid`, `aria-invalid`, `aria-live`, objetivos táctiles `>= 48px`).

## 4. Propuesta preliminar
Aprobada por el Tech Lead para Hostinger hPanel con protección sin fricción y navegación desde cabecera hacia `/contacto`.

