<?php

declare(strict_types=1);

/**
 * Pruebas unitarias básicas del backend de contacto (sin red ni envío SMTP real).
 * Ejecutar desde la raíz: php backend/tests/run.php
 */

require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'src' . DIRECTORY_SEPARATOR . 'ValidationException.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'src' . DIRECTORY_SEPARATOR . 'RateLimitException.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'src' . DIRECTORY_SEPARATOR . 'ContactPayload.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'src' . DIRECTORY_SEPARATOR . 'Config.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'src' . DIRECTORY_SEPARATOR . 'ContactValidator.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'src' . DIRECTORY_SEPARATOR . 'RateLimiter.php';

use SoriDev\Contact\Config;
use SoriDev\Contact\ContactValidator;
use SoriDev\Contact\RateLimiter;
use SoriDev\Contact\RateLimitException;
use SoriDev\Contact\ValidationException;

$passed = 0;
$failed = 0;

function assertTrue(bool $condition, string $label): void
{
    global $passed, $failed;
    if ($condition) {
        $passed++;
        echo "[PASS] {$label}\n";
        return;
    }

    $failed++;
    echo "[FAIL] {$label}\n";
}

function assertThrows(string $expectedClass, callable $fn, string $label): void
{
    global $passed, $failed;
    try {
        $fn();
        $failed++;
        echo "[FAIL] {$label} (no lanzó {$expectedClass})\n";
    } catch (Throwable $e) {
        if ($e instanceof $expectedClass) {
            $passed++;
            echo "[PASS] {$label}\n";
        } else {
            $failed++;
            echo "[FAIL] {$label} (lanzó " . get_class($e) . ": {$e->getMessage()})\n";
        }
    }
}

$validator = new ContactValidator();
$nowMs = 1_762_770_010_000;

// TEST-01: Carga válida completa
$payload = $validator->validate([
    'name' => '  Esteban   Calo  ',
    'email' => 'persona@ejemplo.com',
    'subject' => 'Consulta sobre SunOps',
    'message' => 'Hola, me gustaría comentar un proyecto de telemetría.',
    'website' => '',
    'renderedAt' => $nowMs - 5000,
], 2, $nowMs);

assertTrue($payload->name === 'Esteban Calo', 'TEST-01a Normaliza espacios en el nombre');
assertTrue($payload->email === 'persona@ejemplo.com', 'TEST-01b Conserva email válido');
assertTrue($payload->subject === 'Consulta sobre SunOps', 'TEST-01c Conserva asunto válido');

// TEST-02: Email inválido
assertThrows(
    ValidationException::class,
    fn () => $validator->validate([
        'name' => 'Esteban',
        'email' => 'no-es-email',
        'message' => 'Mensaje suficientemente largo para validar.',
        'website' => '',
        'renderedAt' => $nowMs - 5000,
    ], 2, $nowMs),
    'TEST-02 Rechaza email inválido'
);

// TEST-03: Inyección de cabeceras (\r\n)
assertThrows(
    ValidationException::class,
    fn () => $validator->validate([
        'name' => "Esteban\r\nBcc: atacante@ejemplo.com",
        'email' => 'persona@ejemplo.com',
        'message' => 'Mensaje suficientemente largo para validar.',
        'website' => '',
        'renderedAt' => $nowMs - 5000,
    ], 2, $nowMs),
    'TEST-03 Rechaza salto de línea en cabecera (header injection)'
);

// TEST-04: Honeypot relleno
assertThrows(
    ValidationException::class,
    fn () => $validator->validate([
        'name' => 'Bot',
        'email' => 'bot@ejemplo.com',
        'message' => 'Mensaje suficientemente largo para validar.',
        'website' => 'https://spam.example',
        'renderedAt' => $nowMs - 5000,
    ], 2, $nowMs),
    'TEST-04 Rechaza envío si el honeypot está relleno'
);

// TEST-05: Envío demasiado rápido
assertThrows(
    ValidationException::class,
    fn () => $validator->validate([
        'name' => 'Bot Rápido',
        'email' => 'bot@ejemplo.com',
        'message' => 'Mensaje suficientemente largo para validar.',
        'website' => '',
        'renderedAt' => $nowMs - 500,
    ], 2, $nowMs),
    'TEST-05 Rechaza envío inferior al tiempo mínimo'
);

// TEST-06: Rate limiter en directorio temporal
$tempDir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'soridev_test_' . bin2hex(random_bytes(4));
$limiter = new RateLimiter($tempDir, 2, 900);
$limiter->assertWithinLimit('198.51.100.10', 1000);
$limiter->assertWithinLimit('198.51.100.10', 1010);
assertThrows(
    RateLimitException::class,
    fn () => $limiter->assertWithinLimit('198.51.100.10', 1020),
    'TEST-06 Bloquea el tercer envío dentro de la ventana de rate-limit'
);

// Limpieza del directorio temporal
foreach (glob($tempDir . DIRECTORY_SEPARATOR . '*') ?: [] as $file) {
    @unlink($file);
}
@rmdir($tempDir);

// TEST-07: Fail-fast en Config sin variables requeridas
assertThrows(
    RuntimeException::class,
    fn () => Config::fromEnvFile($tempDir . DIRECTORY_SEPARATOR . 'inexistente.env'),
    'TEST-07 Config falla de inmediato si faltan variables SMTP'
);

echo "\nResumen: {$passed} pasadas, {$failed} fallidas.\n";
exit($failed > 0 ? 1 : 0);

