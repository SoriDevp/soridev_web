<?php

declare(strict_types=1);

namespace SoriDev\Contact;

use RuntimeException;

/** Limitador de envíos por hash de IP usando archivos temporales con bloqueo exclusivo. */
final class RateLimiter
{
    public function __construct(
        private readonly string $storageDir,
        private readonly int $maxRequests,
        private readonly int $windowSeconds,
    ) {
    }

    /**
     * Comprueba y registra el intento actual para la IP dada.
     *
     * @throws RateLimitException Si se alcanza el máximo dentro de la ventana temporal.
     * @throws RuntimeException Si el almacenamiento temporal no es accesible.
     */
    public function assertWithinLimit(string $clientIp, ?int $now = null): void
    {
        if ($clientIp === '') {
            throw new RuntimeException('No se pudo identificar la dirección del cliente.');
        }

        if (!is_dir($this->storageDir) && !@mkdir($this->storageDir, 0750, true) && !is_dir($this->storageDir)) {
            throw new RuntimeException('Directorio temporal de rate-limit inaccesible.');
        }

        $timestamp = $now ?? time();
        $cutoff = $timestamp - $this->windowSeconds;
        $filePath = rtrim($this->storageDir, "\\/") . DIRECTORY_SEPARATOR . 'soridev_rl_' . hash('sha256', $clientIp) . '.json';

        $handle = @fopen($filePath, 'c+');
        if ($handle === false) {
            throw new RuntimeException('No se pudo abrir el registro temporal de envíos.');
        }

        try {
            if (!flock($handle, LOCK_EX)) {
                throw new RuntimeException('No se pudo bloquear el registro temporal de envíos.');
            }

            $raw = stream_get_contents($handle);
            $entries = [];
            if (is_string($raw) && trim($raw) !== '') {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) {
                    foreach ($decoded as $item) {
                        if (is_int($item) && $item > $cutoff) {
                            $entries[] = $item;
                        }
                    }
                }
            }

            if (count($entries) >= $this->maxRequests) {
                throw new RateLimitException();
            }

            $entries[] = $timestamp;
            ftruncate($handle, 0);
            rewind($handle);
            fwrite($handle, (string) json_encode($entries));
            fflush($handle);
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
    }
}

