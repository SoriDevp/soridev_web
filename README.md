# Portfolio SoriDev

Sitio estático del portfolio (Next.js `output: "export"`). **Independiente** del runtime EMA (web cloud / worker).

Instrucciones para agentes y convenciones: **[AGENTS.md](AGENTS.md)**.

## Desarrollo

```bash
cd portfolio
npm install
npm run dev
```

## Build estático

```bash
npm run build   # genera out/
npm run start   # preview de out/
```

Publicar el contenido de `out/` en hosting estático (Cloudflare Pages, Nginx, etc.).

## Contenido

| Ruta | Contenido |
|------|-----------|
| `/` | Proyectos + sobre mí |
| `/proyectos` | Listado |
| `/proyectos/[id]` | Detalle |
| `/sobre-mi` | Presentación y stack |
| `/contacto` | Formulario directo + canales |

## Backend de contacto (Apache / Hostinger hPanel)

El envío de correo se resuelve con PHP 8.1+ (`phpmailer/phpmailer`) fuera del directorio web público:

- `public/api/contact.php`: endpoint `POST` en JSON (se copia en `out/api/contact.php` al ejecutar `npm run build`).
- `public/.htaccess`: protección de archivos sensibles y reglas base para Apache.
- `backend/`: configuración (`Config.php`), validación y antispam (`ContactValidator.php`), límite por IP (`RateLimiter.php`) y envío SMTP (`Mailer.php`).
- `.env.example`: plantilla de variables SMTP (`smtp.hostinger.com`, puerto `465`, SSL).

### Despliegue en Hostinger hPanel

#### 1. Requisitos previos en hPanel
* **PHP 8.1 o superior** activo para el dominio (*Avanzado → Configuración de PHP*).
* **Buzón de correo** creado (`contacto@soridev.com`) con acceso SMTP (`smtp.hostinger.com`, puerto `465`, cifrado `ssl`).
* **SSL activo** en `soridev.com` para servir `/contacto/` y enviar el formulario bajo HTTPS.

#### 2. Preparar los artefactos en local (PowerShell)
```powershell
npm install
npm run build
cd backend
composer install --no-dev --optimize-autoloader
cd ..
```
`npm run build` genera `out/` con todo el sitio estático, `out/.htaccess` y `out/api/contact.php`.

#### 3. Estructura de archivos en el servidor (`domains/soridev.com/`)
Sube los archivos mediante el Administrador de archivos de hPanel o SFTP respetando esta estructura:

```text
domains/soridev.com/
├── .env                  # Copiado desde .env.example con la contraseña real del buzón
├── backend/              # src/ y vendor/ (no hace falta subir backend/tests/)
│   ├── composer.json
│   ├── src/
│   └── vendor/
└── public_html/          # Contenido de out/
    ├── .htaccess
    ├── index.html
    ├── contacto/
    └── api/
        └── contact.php
```

* **Variables en `.env` de producción:** rellena `SMTP_PASS` con la contraseña de `contacto@soridev.com` y deja vacía `ALLOWED_ORIGIN=` (el frontend y `/api/contact.php` comparten el mismo dominio).
* **Respaldo si solo tienes acceso dentro de `public_html/`:** puedes colocar el contenido de `backend/` en `public_html/_backend/` (protegido contra acceso HTTP por `public/.htaccess`); en ese caso `.env` iría en `public_html/.env` (también bloqueado por `.htaccess`), aunque la ubicación recomendada sigue siendo fuera de `public_html/`.

#### 4. Comprobación tras publicar
1. Visita `https://soridev.com/contacto/` y recarga la página (F5) para verificar `.htaccess` y `trailingSlash`.
2. Comprueba que `https://soridev.com/api/contact.php` por `GET` responde HTTP `405` en JSON y que `https://soridev.com/.env` devuelve `403` si existiera en `public_html/`.
3. Envía un mensaje de prueba desde `/contacto` y verifica la recepción en `contacto@soridev.com` y la cabecera `Reply-To`.

Catálogo: `src/lib/projects/`. Componentes organizados por función en `src/components/`: `contact/` (formulario directo), `layout/` (estructura y navegación global), `profile/` (portada, sobre mí, experiencia y formación), `projects/` (catálogo y detalle) y `ui/` (primitivas compartidas). Iconos: carpeta canónica `O:\Soriyama.dev\Icons` → copiar a `public/tech/` (ver AGENTS.md).

Al documentar el proyecto EMA en el portfolio, la ficha canónica es `src/lib/projects/ema.ts` (límites 10 campos / 4 relés, instalador Nodo|Central, cuaderno, MQTT+PB). Alinear con el monorepo `proyecto_ema` (`release/V2.2.20`, firmware central `2.2.6`).
