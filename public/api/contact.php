<?php

declare(strict_types=1);

use SoriDev\Contact\Config;
use SoriDev\Contact\ContactValidator;
use SoriDev\Contact\Mailer;
use SoriDev\Contact\RateLimiter;
use SoriDev\Contact\RateLimitException;
use SoriDev\Contact\ValidationException;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

/**
 * Envía una respuesta JSON estructurada y finaliza la ejecución.
 *
 * @param array<string, mixed> $body
 */
function respondJson(int $statusCode, array $body): never
{
    http_response_code($statusCode);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Localiza la carpeta `backend` fuera de `public_html/` (o `_backend` como respaldo). */
function resolveBackendDir(): string
{
    $candidates = [
        dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'backend',
        dirname(__DIR__) . DIRECTORY_SEPARATOR . '_backend',
    ];

    foreach ($candidates as $candidate) {
        if (is_dir($candidate . DIRECTORY_SEPARATOR . 'src')) {
            return $candidate;
        }
    }

    throw new RuntimeException('No se encontró el directorio backend.');
}

try {
    $backendDir = resolveBackendDir();
    $autoloadPath = $backendDir . DIRECTORY_SEPARATOR . 'vendor' . DIRECTORY_SEPARATOR . 'autoload.php';
    if (!is_file($autoloadPath)) {
        throw new RuntimeException('Falta backend/vendor/autoload.php. Ejecuta composer install.');
    }

    require_once $autoloadPath;

    $envPath = dirname($backendDir) . DIRECTORY_SEPARATOR . '.env';
    $config = Config::fromEnvFile(is_file($envPath) ? $envPath : null);

    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($config->allowedOrigin !== '' && is_string($origin) && $origin === $config->allowedOrigin) {
        header('Access-Control-Allow-Origin: ' . $config->allowedOrigin);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
    }

    $method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
    if ($method === 'OPTIONS') {
        http_response_code(204);
        exit;
    }

    if ($method !== 'POST') {
        header('Allow: POST, OPTIONS');
        respondJson(405, [
            'ok' => false,
            'error' => 'Método HTTP no permitido.',
        ]);
    }

    $rawBody = file_get_contents('php://input', false, null, 0, 16385);
    if (!is_string($rawBody) || trim($rawBody) === '') {
        respondJson(400, [
            'ok' => false,
            'error' => 'El cuerpo de la solicitud está vacío.',
        ]);
    }

    if (strlen($rawBody) > 16384) {
        respondJson(400, [
            'ok' => false,
            'error' => 'La solicitud supera el tamaño máximo permitido.',
        ]);
    }

    $decoded = json_decode($rawBody, true, 16, JSON_THROW_ON_ERROR);
    if (!is_array($decoded)) {
        respondJson(400, [
            'ok' => false,
            'error' => 'Formato JSON inválido.',
        ]);
    }

    $validator = new ContactValidator();
    $payload = $validator->validate($decoded, $config->minSubmitSeconds);

    $clientIp = trim((string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'));
    $rateLimiter = new RateLimiter(
        storageDir: $config->rateLimitDir,
        maxRequests: $config->rateLimitMax,
        windowSeconds: $config->rateLimitWindowSeconds,
    );
    $rateLimiter->assertWithinLimit($clientIp);

    $mailer = new Mailer($config);
    $mailer->send($payload, $clientIp);

    respondJson(200, [
        'ok' => true,
        'message' => 'Mensaje enviado correctamente. Te responderé lo antes posible.',
    ]);
} catch (JsonException) {
    respondJson(400, [
        'ok' => false,
        'error' => 'El cuerpo JSON no es válido.',
    ]);
} catch (ValidationException $exception) {
    respondJson(422, [
        'ok' => false,
        'error' => $exception->getMessage(),
        'fields' => $exception->fields,
    ]);
} catch (RateLimitException $exception) {
    respondJson(429, [
        'ok' => false,
        'error' => $exception->getMessage(),
    ]);
} catch (Throwable $exception) {
    error_log('[soridev-contact] ' . $exception->getMessage());
    respondJson(500, [
        'ok' => false,
        'error' => 'No se pudo enviar el mensaje en este momento. Puedes escribir directamente a contacto@soridev.com.',
    ]);
}

