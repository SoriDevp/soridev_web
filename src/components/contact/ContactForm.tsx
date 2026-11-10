"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  CONTACT_ENDPOINT,
  CONTACT_LIMITS,
  validateContactField,
  validateContactValues,
  type ContactApiResponse,
  type ContactFieldErrors,
  type ContactFieldName,
  type ContactFormValues,
} from "@/lib/contact";
import { siteConfig } from "@/lib/site";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const FIELD_ORDER: readonly ContactFieldName[] = [
  "name",
  "email",
  "subject",
  "message",
];

function matchesUserInvalid(element: HTMLElement | null): boolean {
  if (!element) return false;
  try {
    return element.matches(":user-invalid");
  } catch {
    return false;
  }
}

/** Formulario de contacto accesible con validación diferida y envío JSON a `/api/contact.php`. */
export function ContactForm() {
  const baseId = useId();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactFieldName, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [resetCount, setResetCount] = useState(0);

  const renderedAtRef = useRef<number>(0);
  const fieldRefs = useRef<
    Partial<Record<ContactFieldName, HTMLInputElement | HTMLTextAreaElement | null>>
  >({});

  useEffect(() => {
    renderedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (status !== "success") return;

    const timerId = window.setTimeout(() => {
      setStatus("idle");
      setStatusMessage("");
    }, 5000);

    return () => window.clearTimeout(timerId);
  }, [status]);

  const setFieldRef =
    (field: ContactFieldName) =>
    (node: HTMLInputElement | HTMLTextAreaElement | null) => {
      fieldRefs.current[field] = node;
    };

  const handleFieldChange = (field: ContactFieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (status === "success" || status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }

    if (touched[field] || fieldErrors[field]) {
      const nextError = validateContactField(field, nextValue);
      setFieldErrors((prev) => {
        if (prev[field] === nextError) return prev;
        return { ...prev, [field]: nextError };
      });
    }
  };

  const handleFieldBlur = (field: ContactFieldName) => {
    const currentValue = values[field];
    const hasNativeInvalid = matchesUserInvalid(fieldRefs.current[field] ?? null);
    const hasInteracted = currentValue.trim().length > 0 || Boolean(touched[field]) || hasNativeInvalid;

    if (!hasInteracted) return;

    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
    const nextError = validateContactField(field, currentValue);
    setFieldErrors((prev) => ({ ...prev, [field]: nextError }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactValues(values);
    const allTouched: Record<ContactFieldName, boolean> = {
      name: true,
      email: true,
      subject: true,
      message: true,
    };
    setTouched(allTouched);
    setFieldErrors(validationErrors);

    const firstInvalidField = FIELD_ORDER.find((field) => Boolean(validationErrors[field]));
    if (firstInvalidField) {
      setStatus("error");
      setStatusMessage("Revisa los campos marcados antes de enviar el mensaje.");
      fieldRefs.current[firstInvalidField]?.focus();
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: honeypot,
          renderedAt: renderedAtRef.current || Date.now(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as ContactApiResponse | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fields) {
          const serverFieldErrors: ContactFieldErrors = {};
          for (const field of FIELD_ORDER) {
            const msg = payload.fields[field];
            if (typeof msg === "string" && msg.length > 0) {
              serverFieldErrors[field] = msg;
            }
          }
          if (Object.keys(serverFieldErrors).length > 0) {
            setFieldErrors(serverFieldErrors);
            const firstServerField = FIELD_ORDER.find((field) => Boolean(serverFieldErrors[field]));
            if (firstServerField) {
              fieldRefs.current[firstServerField]?.focus();
            }
          }
        }

        setStatus("error");
        setStatusMessage(
          payload?.error ??
            "No se pudo enviar el mensaje en este momento. Inténtalo de nuevo o escribe al correo directo.",
        );
        return;
      }

      setValues(INITIAL_VALUES);
      setHoneypot("");
      setTouched({});
      setFieldErrors({});
      setResetCount((count) => count + 1);
      renderedAtRef.current = Date.now();
      setStatus("success");
      setStatusMessage(
        payload.message ?? "Mensaje enviado correctamente. Te responderé lo antes posible.",
      );
    } catch {
      setStatus("error");
      setStatusMessage(
        "No se pudo conectar con el servidor de envío. Puedes intentarlo de nuevo o escribir directamente por correo.",
      );
    }
  };

  const getFieldStateClass = (field: ContactFieldName): string => {
    if (fieldErrors[field]) return "user-invalid-fallback";
    if (touched[field] && values[field].trim().length > 0) return "user-valid-fallback";
    return "";
  };

  const nameId = `${baseId}-name`;
  const nameHintId = `${baseId}-name-hint`;
  const nameErrorId = `${baseId}-name-error`;

  const emailId = `${baseId}-email`;
  const emailHintId = `${baseId}-email-hint`;
  const emailErrorId = `${baseId}-email-error`;

  const subjectId = `${baseId}-subject`;
  const subjectHintId = `${baseId}-subject-hint`;
  const subjectErrorId = `${baseId}-subject-error`;

  const messageId = `${baseId}-message`;
  const messageHintId = `${baseId}-message-hint`;
  const messageErrorId = `${baseId}-message-error`;

  const honeypotId = `${baseId}-website`;
  const isSubmitting = status === "submitting";

  return (
    <form
      method="POST"
      action={CONTACT_ENDPOINT}
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-portfolio-line bg-portfolio-panel/75 p-6 sm:p-8"
    >
      <fieldset key={resetCount} className="space-y-5 border-0 p-0">
        <legend className="sr-only">Formulario de contacto directo</legend>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor={honeypotId}>Sitio web</label>
          <input
            id={honeypotId}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor={nameId} className="block text-sm font-medium text-portfolio-text">
            Nombre <span className="text-portfolio-accent">*</span>
          </label>
          <p id={nameHintId} className="mt-1 text-xs text-portfolio-muted">
            Tu nombre o el de tu empresa / equipo (mínimo {CONTACT_LIMITS.nameMin} caracteres).
          </p>
          <input
            ref={setFieldRef("name")}
            id={nameId}
            name="name"
            type="text"
            required
            minLength={CONTACT_LIMITS.nameMin}
            maxLength={CONTACT_LIMITS.nameMax}
            autoComplete="name"
            enterKeyHint="next"
            value={values.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
            onBlur={() => handleFieldBlur("name")}
            aria-invalid={fieldErrors.name ? "true" : undefined}
            aria-describedby={fieldErrors.name ? `${nameHintId} ${nameErrorId}` : nameHintId}
            className={`portfolio-field mt-2 block min-h-12 w-full rounded-xl border border-portfolio-line bg-portfolio-panel-soft px-4 py-3 text-base text-portfolio-text placeholder:text-portfolio-muted/60 transition-colors ${getFieldStateClass("name")}`}
            placeholder="Tu nombre"
          />
          {fieldErrors.name ? (
            <p id={nameErrorId} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
              <span aria-hidden="true">!</span>
              <span>{fieldErrors.name}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={emailId} className="block text-sm font-medium text-portfolio-text">
            Correo electrónico <span className="text-portfolio-accent">*</span>
          </label>
          <p id={emailHintId} className="mt-1 text-xs text-portfolio-muted">
            Formato: nombre@ejemplo.com. Lo usaré únicamente para responderte.
          </p>
          <input
            ref={setFieldRef("email")}
            id={emailId}
            name="email"
            type="email"
            required
            maxLength={CONTACT_LIMITS.emailMax}
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            inputMode="email"
            enterKeyHint="next"
            value={values.email}
            onChange={(event) => handleFieldChange("email", event.target.value)}
            onBlur={() => handleFieldBlur("email")}
            aria-invalid={fieldErrors.email ? "true" : undefined}
            aria-describedby={fieldErrors.email ? `${emailHintId} ${emailErrorId}` : emailHintId}
            className={`portfolio-field mt-2 block min-h-12 w-full rounded-xl border border-portfolio-line bg-portfolio-panel-soft px-4 py-3 text-base text-portfolio-text placeholder:text-portfolio-muted/60 transition-colors ${getFieldStateClass("email")}`}
            placeholder="tu@correo.com"
          />
          {fieldErrors.email ? (
            <p id={emailErrorId} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
              <span aria-hidden="true">!</span>
              <span>{fieldErrors.email}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={subjectId} className="block text-sm font-medium text-portfolio-text">
            Asunto <span className="text-xs font-normal text-portfolio-muted">(opcional)</span>
          </label>
          <p id={subjectHintId} className="mt-1 text-xs text-portfolio-muted">
            Por ejemplo: entrevista, vacante técnica o consulta sobre mi perfil.
          </p>
          <input
            ref={setFieldRef("subject")}
            id={subjectId}
            name="subject"
            type="text"
            maxLength={CONTACT_LIMITS.subjectMax}
            enterKeyHint="next"
            value={values.subject}
            onChange={(event) => handleFieldChange("subject", event.target.value)}
            onBlur={() => handleFieldBlur("subject")}
            aria-invalid={fieldErrors.subject ? "true" : undefined}
            aria-describedby={
              fieldErrors.subject ? `${subjectHintId} ${subjectErrorId}` : subjectHintId
            }
            className={`portfolio-field mt-2 block min-h-12 w-full rounded-xl border border-portfolio-line bg-portfolio-panel-soft px-4 py-3 text-base text-portfolio-text placeholder:text-portfolio-muted/60 transition-colors ${getFieldStateClass("subject")}`}
            placeholder="Motivo de contacto"
          />
          {fieldErrors.subject ? (
            <p id={subjectErrorId} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
              <span aria-hidden="true">!</span>
              <span>{fieldErrors.subject}</span>
            </p>
          ) : null}
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor={messageId} className="block text-sm font-medium text-portfolio-text">
              Mensaje <span className="text-portfolio-accent">*</span>
            </label>
            <span className="font-mono text-xs text-portfolio-muted">
              {values.message.trim().length}/{CONTACT_LIMITS.messageMax}
            </span>
          </div>
          <p id={messageHintId} className="mt-1 text-xs text-portfolio-muted">
            Mínimo {CONTACT_LIMITS.messageMin} caracteres. Cuéntame sobre la oportunidad, el puesto o lo que te gustaría comentar.
          </p>
          <textarea
            ref={setFieldRef("message")}
            id={messageId}
            name="message"
            rows={5}
            required
            minLength={CONTACT_LIMITS.messageMin}
            maxLength={CONTACT_LIMITS.messageMax}
            value={values.message}
            onChange={(event) => handleFieldChange("message", event.target.value)}
            onBlur={() => handleFieldBlur("message")}
            aria-invalid={fieldErrors.message ? "true" : undefined}
            aria-describedby={
              fieldErrors.message ? `${messageHintId} ${messageErrorId}` : messageHintId
            }
            className={`portfolio-field mt-2 block min-h-32 w-full resize-y rounded-xl border border-portfolio-line bg-portfolio-panel-soft px-4 py-3 text-base text-portfolio-text placeholder:text-portfolio-muted/60 transition-colors ${getFieldStateClass("message")}`}
            placeholder="Cuéntame sobre la vacante, tu equipo o cualquier detalle para conocernos..."
          />
          {fieldErrors.message ? (
            <p id={messageErrorId} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
              <span aria-hidden="true">!</span>
              <span>{fieldErrors.message}</span>
            </p>
          ) : null}
        </div>
      </fieldset>

      <div aria-live="polite" className="mt-5">
        {status === "success" ? (
          <div
            role="status"
            className="rounded-xl border border-portfolio-green/45 bg-portfolio-green/10 px-4 py-3 text-sm text-portfolio-text"
          >
            <p className="font-medium text-portfolio-green">Envío completado</p>
            <p className="mt-1 text-portfolio-muted">{statusMessage}</p>
          </div>
        ) : null}

        {status === "error" && statusMessage ? (
          <div
            role="alert"
            className="rounded-xl border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-portfolio-text"
          >
            <p className="font-medium text-red-300">No se pudo completar el envío</p>
            <p className="mt-1 text-portfolio-muted">{statusMessage}</p>
            <p className="mt-2 text-xs text-portfolio-muted">
              Respaldo directo:{" "}
              <a
                href={siteConfig.links.email}
                className="font-medium text-portfolio-accent underline underline-offset-4 hover:text-portfolio-text"
              >
                {siteConfig.contactEmail}
              </a>
            </p>
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-portfolio-line/80 pt-5">
        <p className="text-xs text-portfolio-muted">
          Los campos con <span className="text-portfolio-accent">*</span> son obligatorios.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-portfolio-accent/60 bg-portfolio-accent/15 px-6 py-3 text-sm font-medium text-portfolio-text transition-colors hover:border-portfolio-accent hover:bg-portfolio-accent/25 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{isSubmitting ? "Enviando mensaje..." : "Enviar mensaje"}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}

