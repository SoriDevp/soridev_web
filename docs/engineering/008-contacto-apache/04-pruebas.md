> **Trazabilidad:** [<- Anterior: 03-implementacion.md] | [Estado: Pendiente verificación local] | [Fin de ciclo]

# 04 — Pruebas: Backend Apache (PHP) y página `/contacto`

| ID | Tipo | Escenario | Entrada | Salida esperada | Salida real | Veredicto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TEST-01 | Positiva | Dependencias, autoload y sintaxis PHP | `composer --working-dir=backend install --no-dev --optimize-autoloader --no-interaction`, `php -l` y `class_exists(Mailer::class)` | Sin errores de sintaxis y autoload operativo | Instalado `phpmailer/phpmailer` `v6.12.0`, `No syntax errors detected` en `public/api/contact.php` y los 7 archivos de `backend/src/*.php`, `bool(true)` en autoload | PASS |
| TEST-02 | Positiva + Negativas | Validación, inyección `\r\n`, honeypot, tiempo mínimo, rate-limit y fail-fast en `Config` | `php backend/tests/run.php` | Todas las aserciones `[PASS]` con código `0` | `Resumen: 9 pasadas, 0 fallidas.` (código `0`) | PASS |
| TEST-03 | Positiva | Comprobación estática frontend | `npx tsc --noEmit`, `npm run lint`, `npm run build` | Código `0` y generación de `out/contacto/index.html`, `out/api/contact.php` y `__next.*` aplanados | Pendiente de ejecución por el Tech Lead tras último ajuste en `ContactForm.tsx` | PENDIENTE |
| TEST-04 | Integración | Envío E2E en producción (Hostinger) | Formulario `/contacto` hacia `/api/contact.php` | Respuesta `200` y entrega SMTP en `contacto@soridev.com` | Envío de correo real confirmado por el Tech Lead | PASS |

