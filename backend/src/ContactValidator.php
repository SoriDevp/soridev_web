<?php

declare(strict_types=1);

namespace SoriDev\Contact;

/** Valida y normaliza la entrada del formulario aplicando reglas antispam y de seguridad. */
final class ContactValidator
{
    public const MIN_NAME_LENGTH = 2;
    public const MAX_NAME_LENGTH = 100;
    public const MAX_EMAIL_LENGTH = 254;
    public const MAX_SUBJECT_LENGTH = 120;
    public const MIN_MESSAGE_LENGTH = 10;
    public const MAX_MESSAGE_LENGTH = 2000;
    public const DEFAULT_SUBJECT = 'Consulta desde soridev.com';

    /**
     * Valida la carga JSON recibida y devuelve un DTO inmutable.
     *
     * @param array<string, mixed> $input
     * @param int $minSubmitSeconds Tiempo mínimo exigido entre renderizado y envío.
     * @param int|null $nowMs Marca temporal actual en milisegundos (útil para pruebas).
     * @throws ValidationException Si algún campo es inválido o falla la comprobación antispam.
     */
    public function validate(array $input, int $minSubmitSeconds = 2, ?int $nowMs = null): ContactPayload
    {
        $currentMs = $nowMs ?? (int) round(microtime(true) * 1000);

        $honeypot = is_string($input['website'] ?? null) ? trim($input['website']) : '';
        if ($honeypot !== '') {
            throw new ValidationException('No se pudo validar el envío.');
        }

        if ($minSubmitSeconds > 0) {
            $renderedAtRaw = $input['renderedAt'] ?? null;
            if (!is_int($renderedAtRaw) && !is_float($renderedAtRaw) && !is_numeric($renderedAtRaw)) {
                throw new ValidationException('No se pudo verificar el tiempo del formulario.');
            }
            $renderedAt = (int) $renderedAtRaw;
            $elapsedMs = $currentMs - $renderedAt;
            if ($renderedAt <= 0 || $renderedAt > ($currentMs + 60_000) || $elapsedMs < ($minSubmitSeconds * 1000)) {
                throw new ValidationException('Espera un par de segundos antes de enviar el formulario.');
            }
        }

        $errors = [];

        $rawName = is_string($input['name'] ?? null) ? $input['name'] : '';
        $name = $this->validateSingleLineField(
            rawValue: $rawName,
            field: 'name',
            label: 'nombre',
            minLength: self::MIN_NAME_LENGTH,
            maxLength: self::MAX_NAME_LENGTH,
            required: true,
            errors: $errors,
        );

        $rawEmail = is_string($input['email'] ?? null) ? $input['email'] : '';
        $email = $this->validateEmail($rawEmail, $errors);

        $rawSubject = is_string($input['subject'] ?? null) ? $input['subject'] : '';
        $subject = $this->validateSingleLineField(
            rawValue: $rawSubject,
            field: 'subject',
            label: 'asunto',
            minLength: 0,
            maxLength: self::MAX_SUBJECT_LENGTH,
            required: false,
            errors: $errors,
        );
        if ($subject === '') {
            $subject = self::DEFAULT_SUBJECT;
        }

        $rawMessage = is_string($input['message'] ?? null) ? $input['message'] : '';
        $message = $this->validateMessage($rawMessage, $errors);

        if ($errors !== []) {
            throw new ValidationException('Revisa los campos marcados en el formulario.', $errors);
        }

        return new ContactPayload(
            name: $name,
            email: $email,
            subject: $subject,
            message: $message,
            submittedAt: (int) floor($currentMs / 1000),
        );
    }

    /** @param array<string, string> $errors */
    private function validateSingleLineField(
        string $rawValue,
        string $field,
        string $label,
        int $minLength,
        int $maxLength,
        bool $required,
        array &$errors,
    ): string {
        if ($this->containsControlBreaks($rawValue)) {
            $errors[$field] = "El {$label} contiene caracteres no permitidos.";
            return '';
        }

        $normalized = trim((string) preg_replace('/\s+/u', ' ', $rawValue));
        $length = $this->textLength($normalized);

        if ($required && $length === 0) {
            $errors[$field] = "Introduce tu {$label}.";
            return '';
        }

        if ($length > 0 && $length < $minLength) {
            $errors[$field] = "El {$label} debe tener al menos {$minLength} caracteres.";
            return '';
        }

        if ($length > $maxLength) {
            $errors[$field] = "El {$label} no puede superar los {$maxLength} caracteres.";
            return '';
        }

        return $normalized;
    }

    /** @param array<string, string> $errors */
    private function validateEmail(string $rawEmail, array &$errors): string
    {
        if ($this->containsControlBreaks($rawEmail)) {
            $errors['email'] = 'El correo contiene caracteres no permitidos.';
            return '';
        }

        $email = trim($rawEmail);
        if ($email === '') {
            $errors['email'] = 'Introduce una dirección de correo.';
            return '';
        }

        if (strlen($email) > self::MAX_EMAIL_LENGTH || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            $errors['email'] = 'Introduce una dirección de correo válida.';
            return '';
        }

        return $email;
    }

    /** @param array<string, string> $errors */
    private function validateMessage(string $rawMessage, array &$errors): string
    {
        if (str_contains($rawMessage, "\0")) {
            $errors['message'] = 'El mensaje contiene caracteres no permitidos.';
            return '';
        }

        $normalized = trim(str_replace(["\r\n", "\r"], "\n", $rawMessage));
        $length = $this->textLength($normalized);

        if ($length === 0) {
            $errors['message'] = 'Escribe tu mensaje.';
            return '';
        }

        if ($length < self::MIN_MESSAGE_LENGTH) {
            $errors['message'] = 'El mensaje debe tener al menos ' . self::MIN_MESSAGE_LENGTH . ' caracteres.';
            return '';
        }

        if ($length > self::MAX_MESSAGE_LENGTH) {
            $errors['message'] = 'El mensaje no puede superar los ' . self::MAX_MESSAGE_LENGTH . ' caracteres.';
            return '';
        }

        return $normalized;
    }

    private function containsControlBreaks(string $value): bool
    {
        return preg_match('/[\r\n\0]/', $value) === 1;
    }

    private function textLength(string $value): int
    {
        return function_exists('mb_strlen')
            ? mb_strlen($value, 'UTF-8')
            : strlen($value);
    }
}

