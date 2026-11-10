> **Trazabilidad:** [<- Anterior: 02-justificacion.md] | [Estado: Implementado — pendiente verificación local] | [Siguiente: 04-pruebas.md ->]

# 03 — Implementación: Backend Apache (PHP) y página `/contacto`

## 1. Flujo técnico
1. El visitante accede a `/contacto` (HTML estático exportado en `out/contacto/index.html`) desde `SiteHeader` o `SiteFooter`.
2. `ContactForm` valida tras interacción (`onBlur` / `onChange` / `onSubmit`), sincronizando `aria-invalid` y estados `:user-invalid` / `:user-valid`.
3. Al enviar, realiza `POST` JSON a `/api/contact.php` (`NEXT_PUBLIC_CONTACT_ENDPOINT` en pruebas locales).
4. `public/api/contact.php` localiza `backend/` un nivel por encima de `public_html/` (`dirname(__DIR__, 2)`), carga `.env` con `Config::fromEnvFile`, valida campos y señales antispam (`ContactValidator`), comprueba cuota por IP (`RateLimiter`) y envía el correo en texto plano con `PHPMailer` (`Mailer`).

## 2. Archivos impactados
* `backend/composer.json`: creación (dependencia `phpmailer/phpmailer`).
* `backend/src/Config.php`, `ContactPayload.php`, `ContactValidator.php`, `Mailer.php`, `RateLimiter.php`, `RateLimitException.php`, `ValidationException.php`: creación.
* `backend/tests/run.php`: creación (batería CLI de validación, seguridad y rate-limit).
* `public/api/contact.php`, `public/.htaccess`: creación.
* `.env.example`, `.gitignore`: creación y actualización.
* `src/lib/routes.ts`, `src/lib/contact.ts`, `src/app/globals.css`: actualización y creación.
* `src/components/contact/ContactForm.tsx`, `src/app/contacto/page.tsx`: creación.
* `src/components/layout/ContactHeaderLink.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`: creación y actualización.
* `README.md`, `BITACORA.md`: actualización.

## 3. Checklist
- [x] Crear módulos PHP en `backend/src/` y manifiesto `backend/composer.json`.
- [x] Crear endpoint HTTP `public/api/contact.php`, `public/.htaccess` y pruebas `backend/tests/run.php`.
- [x] Añadir `.env.example` y actualizar `.gitignore`.
- [x] Añadir `contactRoute`, `normalizeRoutePath` y `src/lib/contact.ts`.
- [x] Crear `ContactForm.tsx` accesible y página estática `src/app/contacto/page.tsx`.
- [x] Conectar `SiteHeader`, `ContactHeaderLink` y `SiteFooter` a `/contacto`.
- [x] Documentar despliegue en `README.md` y registrar sesión en `BITACORA.md`.

