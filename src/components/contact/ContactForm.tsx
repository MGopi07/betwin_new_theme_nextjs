"use client";

import { useRef, useState } from "react";
import { SITE } from "@/data/site";
import { contactService } from "@/lib/api/contact";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const OUTER_CHAMFER: React.CSSProperties = {
  clipPath:
    "polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)",
};

const INNER_CHAMFER: React.CSSProperties = {
  clipPath:
    "polygon(0 0, 100% 0, 100% calc(100% - 13px), calc(100% - 13px) 100%, 0 100%)",
};

function chamferWrapClass(hasError: boolean) {
  return `relative rounded-[10px] p-[1.5px] transition-colors duration-200 ${
    hasError
      ? "bg-[#ff4d6d]"
      : "bg-white/25 hover:bg-white/40 focus-within:bg-crimson"
  }`;
}

const INPUT_CLASS =
  "block w-full min-h-[48px] rounded-[8.5px] border-0 bg-[#141418] px-4 py-3 text-[15px] leading-snug text-white placeholder:text-white/40 focus:outline-none [&:-webkit-autofill]:shadow-[0_0_0_1000px_#141418_inset] [&:-webkit-autofill:hover]:shadow-[0_0_0_1000px_#141418_inset] [&:-webkit-autofill:focus]:shadow-[0_0_0_1000px_#141418_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[caret-color:#ffffff] [&:-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s]";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (
    field: keyof FormErrors,
    val: string
  ): string | undefined => {
    const trimmed = val.trim();
    if (field === "name") {
      return trimmed.length >= 2 ? undefined : "Please enter your name.";
    }
    if (field === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)
        ? undefined
        : "Please enter a valid email address.";
    }
    if (field === "phone") {
      const digits = trimmed.replace(/\D/g, "");
      return digits.length >= 7
        ? undefined
        : "Please enter a valid mobile number.";
    }
    if (field === "subject") {
      return trimmed.length >= 2 ? undefined : "Please enter a subject.";
    }
    if (field === "message") {
      return trimmed.length >= 10
        ? undefined
        : "Please write at least 10 characters.";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors, val: string) => {
    if (!val.trim() && !errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (company) return; // bot honeypot

    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      phone: validateField("phone", phone),
      subject: validateField("subject", subject),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    const firstInvalidKey = (
      ["name", "email", "phone", "subject", "message"] as const
    ).find((k) => Boolean(nextErrors[k]));

    if (firstInvalidKey) {
      setStatus({
        type: "error",
        text: "Please check the highlighted fields.",
      });
      const el = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalidKey}"]`
      );
      el?.focus();
      return;
    }

    setSubmitting(true);
    setStatus(null);
    const submittedName = name.trim();
    const submittedEmail = email.trim();

    try {
      const res = await contactService.submit({
        name: submittedName,
        email: submittedEmail,
        phone: phone.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setErrors({});
      setStatus({
        type: "success",
        text:
          res?.message ||
          `Thanks, ${submittedName}! Your message has been sent – we'll reply to ${submittedEmail} soon.`,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : null;
      setStatus({
        type: "error",
        text:
          msg ??
          `Sorry, your message couldn't be sent. Please try again, or email us at ${SITE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      id="contactForm"
      className="mt-7"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="cf-name"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-snow"
          >
            Name <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <div className={chamferWrapClass(Boolean(errors.name))} style={OUTER_CHAMFER}>
            <input
              id="cf-name"
              name="name"
              type="text"
              className={INPUT_CLASS}
              style={INNER_CHAMFER}
              autoComplete="name"
              enterKeyHint="next"
              placeholder="Enter your name"
              required
              value={name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "cf-name-error" : undefined}
              onBlur={(e) => handleBlur("name", e.target.value)}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) {
                  setErrors((p) => ({
                    ...p,
                    name: validateField("name", e.target.value),
                  }));
                }
              }}
            />
          </div>
          {errors.name && (
            <p id="cf-name-error" className="field-error mt-1.5">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="cf-email"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-snow"
          >
            Email <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <div className={chamferWrapClass(Boolean(errors.email))} style={OUTER_CHAMFER}>
            <input
              id="cf-email"
              name="email"
              type="email"
              className={INPUT_CLASS}
              style={INNER_CHAMFER}
              autoComplete="email"
              inputMode="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="Enter your email"
              required
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "cf-email-error" : undefined}
              onBlur={(e) => handleBlur("email", e.target.value)}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((p) => ({
                    ...p,
                    email: validateField("email", e.target.value),
                  }));
                }
              }}
            />
          </div>
          {errors.email && (
            <p id="cf-email-error" className="field-error mt-1.5">
              {errors.email}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div className="sm:col-span-2">
          <label
            htmlFor="cf-phone"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-snow"
          >
            Mobile Number{" "}
            <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <div className={chamferWrapClass(Boolean(errors.phone))} style={OUTER_CHAMFER}>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              className={INPUT_CLASS}
              style={INNER_CHAMFER}
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="next"
              placeholder="Enter the Mobile Number"
              required
              value={phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "cf-phone-error" : undefined}
              onBlur={(e) => handleBlur("phone", e.target.value)}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) {
                  setErrors((p) => ({
                    ...p,
                    phone: validateField("phone", e.target.value),
                  }));
                }
              }}
            />
          </div>
          {errors.phone && (
            <p id="cf-phone-error" className="field-error mt-1.5">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Subject */}
        <div className="sm:col-span-2">
          <label
            htmlFor="cf-subject"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-snow"
          >
            Subject <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <div className={chamferWrapClass(Boolean(errors.subject))} style={OUTER_CHAMFER}>
            <input
              id="cf-subject"
              name="subject"
              type="text"
              className={INPUT_CLASS}
              style={INNER_CHAMFER}
              enterKeyHint="next"
              placeholder="Enter subject"
              required
              value={subject}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "cf-subject-error" : undefined}
              onBlur={(e) => handleBlur("subject", e.target.value)}
              onChange={(e) => {
                setSubject(e.target.value);
                if (errors.subject) {
                  setErrors((p) => ({
                    ...p,
                    subject: validateField("subject", e.target.value),
                  }));
                }
              }}
            />
          </div>
          {errors.subject && (
            <p id="cf-subject-error" className="field-error mt-1.5">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="cf-message"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-snow"
          >
            Message <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <div className={chamferWrapClass(Boolean(errors.message))} style={OUTER_CHAMFER}>
            <textarea
              id="cf-message"
              name="message"
              className={`${INPUT_CLASS} min-h-[140px] resize-y`}
              style={INNER_CHAMFER}
              rows={5}
              placeholder="Enter your message"
              required
              value={message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "cf-message-error" : undefined}
              onBlur={(e) => handleBlur("message", e.target.value)}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) {
                  setErrors((p) => ({
                    ...p,
                    message: validateField("message", e.target.value),
                  }));
                }
              }}
            />
          </div>
          {errors.message && (
            <p id="cf-message-error" className="field-error mt-1.5">
              {errors.message}
            </p>
          )}
        </div>

        {/* Honeypot */}
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="cf-company">Company</label>
          <input
            id="cf-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
      </div>

      {status && (
        <div
          className={`form-status is-${status.type} mt-5`}
          role="status"
          aria-live="polite"
        >
          <strong>{status.text}</strong>
        </div>
      )}

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className={`btn btn-primary w-full justify-center !py-3.5 text-sm font-bold uppercase tracking-[0.08em] ${
            submitting ? "is-loading" : ""
          }`}
        >
          {submitting ? "Sending..." : "Submit Message"}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="ml-2 shrink-0"
          >
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </form>
  );
}
