> **Trazabilidad:** [<- Anterior: 01-diseno.md] | [Estado: Aprobado] | [Siguiente: 03-implementacion.md ->]

# 02 — Justificación: Backend Apache (PHP) y página `/contacto`

## 1. Problema
Un sitio exportado estáticamente con Next.js (`output: "export"`) carece de API Routes en producción sobre Apache. En Hostinger hPanel el entorno nativo de ejecución en servidor es Apache + PHP 8.x, mientras que las credenciales SMTP deben quedar aisladas fuera de `public_html/`.

## 2. Riesgos
* **Exposición de secretos en `out/`:** todo archivo dentro de `public/` se copia a `out/` y queda bajo `public_html/`. **Mitigación:** solo `public/api/contact.php` y `public/.htaccess` residen en `public/`; la lógica (`backend/src/`) y las credenciales (`.env`) viven un nivel por encima (`dirname(__DIR__, 2)`), además de bloquear dotfiles y `composer.*` en `.htaccess`.
* **Inyección de cabeceras y abuso del endpoint:** un formulario abierto puede sufrir *header injection* o spam automatizado. **Mitigación:** rechazo estricto de `\r`, `\n` y `\0` en cabeceras, cuerpo de correo exclusivamente en texto plano, `From` fijo del dominio (`MAIL_FROM`) con `Reply-To` del usuario, honeypot, tiempo mínimo de envío y rate limit por hash de IP con bloqueo `flock`.
* **Desajuste de hidratación en React:** calcular marcas de tiempo (`Date.now()`) durante el renderizado inicial rompe la hidratación estática. **Mitigación:** inicializar `renderedAt` dentro de `useEffect`.

## 3. Alternativas descartadas
* **Función nativa `mail()` de PHP:** depende del MTA local del servidor compartido, presenta límites más restrictivos y suele degradar entregabilidad/SPF frente a SMTP autenticado en `smtp.hostinger.com`.
* **Implementar cliente SMTP propio sobre sockets:** duplica lógica de handshake TLS/STARTTLS, autenticación AUTH LOGIN/PLAIN y codificación MIME UTF-8 ya resuelta por `phpmailer/phpmailer`.
* **Servicios externos de formularios (Formspree / Web3Forms):** introducen dependencia de terceros, límites de plan gratuito y latencia externa innecesarios teniendo alojamiento PHP y cuenta SMTP propia en Hostinger.

## 4. Decisión adoptada
Implementar el endpoint `public/api/contact.php` con módulos desacoplados en `backend/src/` y `phpmailer/phpmailer` vía Composer, junto con la página estática `/contacto` basada en formulario HTML semántico y validación diferida (`:user-invalid` + `aria-invalid`).

## 5. Fuentes
* Reglas del proyecto: `AGENTS.md`, `.agents/rules/dependencies.md`, `.agents/rules/security.md`, `.agents/rules/clean-code.md`.
* Guías de plataforma web consultadas (`modern-web-guidance`): `forms`, `validate-input-after-interaction`, `accessible-error-announcement`.

