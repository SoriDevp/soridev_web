/** Límites, tipos y validación cliente compartida para el formulario de `/contacto`. */

export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "/api/contact.php";

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 2000,
} as const;

export type ContactFieldName = "name" | "email" | "subject" | "message";

export interface ContactFormValues {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export interface ContactApiResponse {
  readonly ok: boolean;
  readonly message?: string;
  readonly error?: string;
  readonly fields?: Partial<Record<string, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Valida un único campo del formulario manteniendo paridad con `ContactValidator.php`.
 *
 * @returns Mensaje de error localizado o `undefined` si el valor es válido.
 */
export function validateContactField(
  field: ContactFieldName,
  rawValue: string,
): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name": {
      if (value.length === 0) return "Introduce tu nombre.";
      if (value.length < CONTACT_LIMITS.nameMin) {
        return `El nombre debe tener al menos ${CONTACT_LIMITS.nameMin} caracteres.`;
      }
      if (value.length > CONTACT_LIMITS.nameMax) {
        return `El nombre no puede superar los ${CONTACT_LIMITS.nameMax} caracteres.`;
      }
      return undefined;
    }
    case "email": {
      if (value.length === 0) return "Introduce una dirección de correo.";
      if (value.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(value)) {
        return "Introduce una dirección de correo válida.";
      }
      return undefined;
    }
    case "subject": {
      if (value.length > CONTACT_LIMITS.subjectMax) {
        return `El asunto no puede superar los ${CONTACT_LIMITS.subjectMax} caracteres.`;
      }
      return undefined;
    }
    case "message": {
      if (value.length === 0) return "Escribe tu mensaje.";
      if (value.length < CONTACT_LIMITS.messageMin) {
        return `El mensaje debe tener al menos ${CONTACT_LIMITS.messageMin} caracteres.`;
      }
      if (value.length > CONTACT_LIMITS.messageMax) {
        return `El mensaje no puede superar los ${CONTACT_LIMITS.messageMax} caracteres.`;
      }
      return undefined;
    }
  }
}

/** Valida todos los campos del formulario y devuelve un mapa con los errores detectados. */
export function validateContactValues(values: ContactFormValues): ContactFieldErrors {
  const fields: readonly ContactFieldName[] = ["name", "email", "subject", "message"];
  const errors: ContactFieldErrors = {};

  for (const field of fields) {
    const error = validateContactField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

