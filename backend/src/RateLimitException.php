<?php

declare(strict_types=1);

namespace SoriDev\Contact;

use RuntimeException;

/** Excepción lanzada al superar el límite temporal de envíos por IP. */
final class RateLimitException extends RuntimeException
{
    public function __construct(
        string $message = 'Has superado el límite temporal de envíos. Inténtalo de nuevo en unos minutos.',
    ) {
        parent::__construct($message, 429);
    }
}

