<?php

declare(strict_types=1);

namespace SoriDev\Contact;

use InvalidArgumentException;

/** Excepción de validación de entrada con mapa de errores por campo. */
final class ValidationException extends InvalidArgumentException
{
    /** @param array<string, string> $fields */
    public function __construct(
        string $message,
        public readonly array $fields = [],
    ) {
        parent::__construct($message, 422);
    }
}

