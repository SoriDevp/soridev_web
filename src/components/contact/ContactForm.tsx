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
  const [errorShakeKey, setErrorShakeKey] = useState(0);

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
      setErrorShakeKey((count) => count + 1);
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

  const isNameReady = validateContactField("name", values.name) === undefined;
  const isEmailReady = validateContactField("email", values.email) === undefined;
  const isMessageReady = validateContactField("message", values.message) === undefined;
  const readyCount = Number(isNameReady) + Number(isEmailReady) + Number(isMessageReady);
  const isFormReady = readyCount === 3;

  return (
    <form
      method="POST"
      action={CONTACT_ENDPOINT}
      noValidate
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-2xl border border-portfolio-line bg-portfolio-panel/80 p-6 shadow-xl shadow-black/25 backdrop-blur-sm sm:p-8"
    >
      <div className="mb-6 border-b border-portfolio-line/80 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            {/* Medidor de intensidad de señal según campos completados */}
            <span className="inline-flex items-end gap-0.5" aria-hidden="true">
              {[1, 2, 3, 4].map((barIndex) => {
                const isLit = barIndex <= readyCount + 1;
                const heightClass =
                  barIndex === 1
                    ? "h-1.5"
                    : barIndex === 2
                      ? "h-2.5"
                      : barIndex === 3
                        ? "h-3.5"
                        : "h-4";

                return (
                  <span
                    key={barIndex}
                    className={`w-1 rounded-full transition-all duration-300 ${heightClass} ${
                      isLit
                        ? isFormReady || status === "success"
                          ? "bg-portfolio-green shadow-[0_0_6px_rgba(61,214,140,0.8)]"
                          : "bg-portfolio-accent"
                        : "bg-portfolio-line"
                    } ${isSubmitting || (isFormReady && barIndex === 4) ? "motion-safe:animate-pulse" : ""}`}
                  />
                );
              })}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-portfolio-muted">
              Estado del mensaje
            </span>
          </div>

          <span
            className={`font-mono text-xs font-medium transition-colors ${
              isSubmitting
                ? "text-portfolio-accent"
                : isFormReady || status === "success"
                  ? "text-portfolio-green"
                  : "text-portfolio-accent"
            }`}
          >
            {isSubmitting
              ? "Transmitiendo señal..."
              : status === "success"
                ? "Señal recibida ✓"
                : isFormReady
                  ? "Listo para enviar ✓"
                  : `${readyCount}/3 campos obligatorios`}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2" aria-hidden="true">
          {[isNameReady, isEmailReady, isMessageReady].map((ready, index) => (
            <div
              key={index}
              className="relative h-2 overflow-hidden rounded-full bg-portfolio-line/70"
            >
              <span
                className={`relative block h-full rounded-full transition-all duration-500 ease-out ${
                  ready || status === "success"
                    ? "w-full bg-gradient-to-r from-portfolio-accent via-portfolio-green to-portfolio-green signal-carrier-sweep shadow-[0_0_10px_rgba(61,214,140,0.55)]"
                    : "w-0 bg-portfolio-accent"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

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
            <p id={nameErrorId} className="portfolio-status-enter mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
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
            <p id={emailErrorId} className="portfolio-status-enter mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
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
            <p id={subjectErrorId} className="portfolio-status-enter mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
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
            <p id={messageErrorId} className="portfolio-status-enter mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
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
            className="portfolio-status-enter rounded-xl border border-portfolio-green/45 bg-portfolio-green/10 px-4 py-3 text-sm text-portfolio-text"
          >
            <p className="flex items-center gap-2 font-medium text-portfolio-green">
              <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-8" />
              </svg>
              <span>Envío completado</span>
            </p>
            <p className="mt-1 text-portfolio-muted">{statusMessage}</p>
          </div>
        ) : null}

        {status === "error" && statusMessage ? (
          <div
            key={errorShakeKey}
            role="alert"
            className="portfolio-form-shake rounded-xl border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-portfolio-text"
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
          className={`group relative inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border px-6 py-3 text-sm font-medium text-portfolio-text transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-75 ${
            isFormReady || isSubmitting
              ? "border-portfolio-green/60 bg-portfolio-green/15 hover:border-portfolio-green hover:bg-portfolio-green/25 hover:shadow-portfolio-green/20"
              : "border-portfolio-accent/60 bg-portfolio-accent/15 hover:border-portfolio-accent hover:bg-portfolio-accent/25 hover:shadow-portfolio-accent/15"
          }`}
        >
          {/* Ondas concéntricas de radiofrecuencia alrededor del botón */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full border ${
              isSubmitting
                ? "rf-button-ripple border-portfolio-green/75"
                : isFormReady
                  ? "rf-button-ripple border-portfolio-green/50"
                  : "rf-hover-ripple border-portfolio-accent/45 opacity-0 transition-opacity group-hover:opacity-100"
            }`}
          />

          {/* Emisor RF animado */}
          <svg
            viewBox="0 0 24 24"
            className={`relative h-4 w-4 shrink-0 ${
              isFormReady || isSubmitting ? "text-portfolio-green" : "text-portfolio-accent"
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
            <path
              d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7"
              className={isSubmitting || isFormReady ? "rf-arc-1" : "rf-hover-arc-1 opacity-75"}
            />
            <path
              d="M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13"
              className={isSubmitting || isFormReady ? "rf-arc-2" : "rf-hover-arc-2 opacity-45"}
            />
          </svg>

          <span className="relative">
            {isSubmitting ? "Transmitiendo mensaje..." : "Enviar mensaje"}
          </span>

          {!isSubmitting ? (
            <span
              aria-hidden="true"
              className="relative transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          ) : null}
        </button>
      </div>
    </form>
  );
}

