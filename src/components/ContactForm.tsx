"use client";

import { useEffect, useId, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

interface ContactFormProps {
  initialMessage?: string;
  subjectContext?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm({
  initialMessage,
  subjectContext,
}: ContactFormProps) {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const hasEditedMessageRef = useRef(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(initialMessage ?? "");
  const [honeypot, setHoneypot] = useState("");

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (!hasEditedMessageRef.current) {
      setMessage(initialMessage ?? "");
    }
  }, [initialMessage]);

  const validateField = (
    field: "name" | "email" | "message",
    value: string
  ): string | undefined => {
    const trimmed = value.trim();
    if (field === "name") {
      if (!trimmed) return "Enter your name.";
      if (trimmed.length < 2) return "Name is too short.";
    }
    if (field === "email") {
      if (!trimmed) return "Enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter a valid email address.";
      }
    }
    if (field === "message") {
      if (!trimmed) return "Enter your message.";
      if (trimmed.length < 10) {
        return "Message should be at least 10 characters.";
      }
    }
    return undefined;
  };

  const handleBlur = (field: "name" | "email" | "message", value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleInput = (field: "name" | "email" | "message", value: string) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "message") {
      hasEditedMessageRef.current = true;
      setMessage(value);
    }

    if (errors[field]) {
      const err = validateField(field, value);
      if (!err) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    const firstInvalidKey = (["name", "email", "message"] as const).find(
      (key) => Boolean(nextErrors[key])
    );

    if (firstInvalidKey) {
      const el = formRef.current?.querySelector<
        HTMLInputElement | HTMLTextAreaElement
      >(`[name="${firstInvalidKey}"]`);
      el?.focus();
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subjectContext,
          companyWebsite: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setStatusMessage(
          data.error ||
            "Couldn't send your enquiry. Please try again or reach out on LinkedIn."
        );
        return;
      }

      trackEvent(
        "Contact Form Submit",
        subjectContext ? { context: subjectContext } : undefined
      );
      setStatus("success");
      setStatusMessage("Your enquiry has been sent. Thank you.");
      setName("");
      setEmail("");
      setMessage("");
      hasEditedMessageRef.current = false;
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
      setStatusMessage(
        "Connection failed. Please check your internet and try again."
      );
    }
  };

  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const messageId = `${formId}-message`;
  const nameErrId = `${formId}-name-error`;
  const emailErrId = `${formId}-email-error`;
  const messageErrId = `${formId}-message-error`;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${formId}-heading`}
      className="border border-border bg-surface p-6 sm:p-8"
    >
      <h3 id={`${formId}-heading`} className="sr-only">
        Send an enquiry
      </h3>

      {/* Honeypot field hidden from visual users and assistive tech */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${formId}-company-website`}>Company website</label>
        <input
          id={`${formId}-company-website`}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={nameId}
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Name <span aria-hidden="true">*</span>
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              enterKeyHint="next"
              placeholder="Your full name"
              value={name}
              onChange={(e) => handleInput("name", e.target.value)}
              onBlur={(e) => handleBlur("name", e.target.value)}
              aria-invalid={touched.name && errors.name ? "true" : "false"}
              aria-describedby={
                touched.name && errors.name ? nameErrId : undefined
              }
              className={`field-input w-full px-3.5 py-2.5 ${
                touched.name && errors.name ? "user-invalid-fallback" : ""
              }`}
            />
            {touched.name && errors.name ? (
              <p id={nameErrId} className="field-error !block">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={emailId}
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => handleInput("email", e.target.value)}
              onBlur={(e) => handleBlur("email", e.target.value)}
              aria-invalid={touched.email && errors.email ? "true" : "false"}
              aria-describedby={
                touched.email && errors.email ? emailErrId : undefined
              }
              className={`field-input w-full px-3.5 py-2.5 ${
                touched.email && errors.email ? "user-invalid-fallback" : ""
              }`}
            />
            {touched.email && errors.email ? (
              <p id={emailErrId} className="field-error !block">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor={messageId}
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            rows={4}
            required
            minLength={10}
            enterKeyHint="done"
            placeholder="Briefly describe your board advisory, briefing, or profile enquiry..."
            value={message}
            onChange={(e) => handleInput("message", e.target.value)}
            onBlur={(e) => handleBlur("message", e.target.value)}
            aria-invalid={touched.message && errors.message ? "true" : "false"}
            aria-describedby={
              touched.message && errors.message ? messageErrId : undefined
            }
            className={`field-input w-full px-3.5 py-3 ${
              touched.message && errors.message ? "user-invalid-fallback" : ""
            }`}
          />
          {touched.message && errors.message ? (
            <p id={messageErrId} className="field-error !block">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center bg-accent px-6 py-3 text-sm font-semibold text-btn-ink transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send enquiry"}
          </button>
          <p className="text-xs text-ink-muted">
            Reviewed directly &middot; Response within 1–2 business days
          </p>
        </div>
      </div>

      <div role="status" aria-live="polite">
        {status === "success" ? (
          <p className="mt-4 border-l-2 border-accent bg-bg-subtle px-4 py-3 text-sm text-ink">
            {statusMessage}
          </p>
        ) : null}
        {status === "error" ? (
          <p className="mt-4 border-l-2 border-[var(--error)] bg-[var(--error-bg)] px-4 py-3 text-sm text-[var(--error)]">
            {statusMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}
