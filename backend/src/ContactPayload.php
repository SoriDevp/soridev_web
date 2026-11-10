<?php

declare(strict_types=1);

namespace SoriDev\Contact;

/** Carga útil validada y normalizada lista para envío por correo. */
final class ContactPayload
{
    public function __construct(
        public readonly string $name,
        public readonly string $email,
        public readonly string $subject,
        public readonly string $message,
        public readonly int $submittedAt,
    ) {
    }
}

