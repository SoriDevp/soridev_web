<?php

declare(strict_types=1);

namespace SoriDev\Contact;

use RuntimeException;

/** Configuración inmutable del backend de contacto cargada desde entorno o `.env`. */
final class Config
{
    public function __construct(
        public readonly string $smtpHost,
        public readonly int $smtpPort,
        public readonly string $smtpEncryption,
        public readonly string $smtpUser,
        public readonly string $smtpPass,
        public readonly string $mailFrom,
        public readonly string $mailTo,
        public readonly string $allowedOrigin,
        public readonly int $rateLimitMax,
        public readonly int $rateLimitWindowSeconds,
        public readonly string $rateLimitDir,
        public readonly int $minSubmitSeconds,
    ) {
    }

    /**
     * Carga variables desde `.env` (si existe) y valida las claves obligatorias.
     *
     * @throws RuntimeException Si falta configuración obligatoria o algún valor es inválido.
     */
    public static function fromEnvFile(?string $envPath = null): self
    {
        $fileVars = $envPath !== null && is_file($envPath)
            ? self::parseEnvFile($envPath)
            : [];

        $get = static function (string $key, string $default = '') use ($fileVars): string {
            $envValue = $_ENV[$key] ?? $_SERVER[$key] ?? getenv($key);
            if (is_string($envValue) && $envValue !== '') {
                return $envValue;
            }

            return $fileVars[$key] ?? $default;
        };

        $smtpHost = self::requireNonEmpty($get('SMTP_HOST'), 'SMTP_HOST');
        $smtpPort = self::parsePositiveInt($get('SMTP_PORT', '465'), 'SMTP_PORT', 1, 65535);
        $smtpEncryption = strtolower(trim($get('SMTP_ENCRYPTION', 'ssl')));
        if ($smtpEncryption !== 'ssl' && $smtpEncryption !== 'tls') {
            throw new RuntimeException('SMTP_ENCRYPTION debe ser "ssl" o "tls".');
        }

        $smtpUser = self::requireNonEmpty($get('SMTP_USER'), 'SMTP_USER');
        $smtpPass = self::requireNonEmpty($get('SMTP_PASS'), 'SMTP_PASS');
        $mailFrom = self::requireValidEmail($get('MAIL_FROM', $smtpUser), 'MAIL_FROM');
        $mailTo = self::requireValidEmail($get('MAIL_TO', $mailFrom), 'MAIL_TO');

        $allowedOrigin = trim($get('ALLOWED_ORIGIN', ''));
        $rateLimitMax = self::parsePositiveInt($get('RATE_LIMIT_MAX', '5'), 'RATE_LIMIT_MAX', 1, 1000);
        $rateLimitWindow = self::parsePositiveInt($get('RATE_LIMIT_WINDOW', '900'), 'RATE_LIMIT_WINDOW', 60, 86400);
        $minSubmitSeconds = self::parsePositiveInt($get('MIN_SUBMIT_SECONDS', '2'), 'MIN_SUBMIT_SECONDS', 0, 60);

        $rateLimitDir = trim($get('RATE_LIMIT_DIR', ''));
        if ($rateLimitDir === '') {
            $rateLimitDir = sys_get_temp_dir();
        }

        return new self(
            smtpHost: $smtpHost,
            smtpPort: $smtpPort,
            smtpEncryption: $smtpEncryption,
            smtpUser: $smtpUser,
            smtpPass: $smtpPass,
            mailFrom: $mailFrom,
            mailTo: $mailTo,
            allowedOrigin: $allowedOrigin,
            rateLimitMax: $rateLimitMax,
            rateLimitWindowSeconds: $rateLimitWindow,
            rateLimitDir: $rateLimitDir,
            minSubmitSeconds: $minSubmitSeconds,
        );
    }

    /** @return array<string, string> */
    private static function parseEnvFile(string $envPath): array
    {
        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if ($lines === false) {
            throw new RuntimeException('No se pudo leer el archivo de configuración.');
        }

        $vars = [];
        foreach ($lines as $rawLine) {
            $line = trim($rawLine);
            if ($line === '' || str_starts_with($line, '#')) {
                continue;
            }
            if (str_starts_with($line, 'export ')) {
                $line = trim(substr($line, 7));
            }

            $separatorPos = strpos($line, '=');
            if ($separatorPos === false) {
                continue;
            }

            $key = trim(substr($line, 0, $separatorPos));
            $value = trim(substr($line, $separatorPos + 1));
            if ($key === '') {
                continue;
            }

            $vars[$key] = self::stripQuotes($value);
        }

        return $vars;
    }

    private static function stripQuotes(string $value): string
    {
        $len = strlen($value);
        if ($len >= 2) {
            $first = $value[0];
            $last = $value[$len - 1];
            if (($first === '"' && $last === '"') || ($first === "'" && $last === "'")) {
                return substr($value, 1, -1);
            }
        }

        return $value;
    }

    private static function requireNonEmpty(string $value, string $key): string
    {
        $trimmed = trim($value);
        if ($trimmed === '') {
            throw new RuntimeException("Falta la variable obligatoria {$key}.");
        }

        return $trimmed;
    }

    private static function requireValidEmail(string $value, string $key): string
    {
        $trimmed = self::requireNonEmpty($value, $key);
        if (filter_var($trimmed, FILTER_VALIDATE_EMAIL) === false) {
            throw new RuntimeException("La variable {$key} no contiene un email válido.");
        }

        return $trimmed;
    }

    private static function parsePositiveInt(string $value, string $key, int $min, int $max): int
    {
        $filtered = filter_var(trim($value), FILTER_VALIDATE_INT);
        if ($filtered === false || $filtered < $min || $filtered > $max) {
            throw new RuntimeException("La variable {$key} debe ser un entero entre {$min} y {$max}.");
        }

        return $filtered;
    }
}

