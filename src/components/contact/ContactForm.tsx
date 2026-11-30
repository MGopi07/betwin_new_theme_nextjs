"use client";

import { useState } from "react";
import { SITE } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const validateField = (field: keyof FormErrors, val: string): string | undefined => {
    if (field === "name") {
      return val.trim().length >= 2 ? undefined : "Please enter your name.";
    }
    if (field === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
        ? undefined
        : "Please enter a valid email address.";
    }
    if (field === "topic") {
      return val ? undefined : "Please choose a topic.";
    }
    if (field === "message") {
      return val.trim().length >= 10
        ? undefined
        : "Please write at least 10 characters.";
    }
    return undefined;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (company) return; // bot honeypot

    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      topic: validateField("topic", topic),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setStatus({ type: "error", text: "Please check the highlighted fields." });
      return;
    }

    if (SITE.contactEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(SITE.contactEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, topic, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setName("");
        setEmail("");
        setTopic("");
        setMessage("");
        setStatus({
          type: "success",
          text: `Thanks, ${name.trim()}! Your message has been sent – we'll reply to ${email} soon.`,
        });
      } catch {
        setStatus({
          type: "error",
          text: `Sorry, your message couldn't be sent. Please try again, or email us at ${SITE.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = `[BETWIN] ${topic} – ${name.trim()}`;
    const body = `${message.trim()}\n\n—\nName: ${name.trim()}\nEmail: ${email.trim()}`;
    const number = SITE.whatsapp.replace(/\D/g, "");
    const url = number
      ? `https://wa.me/${number}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`
      : `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, number ? "_blank" : "_self");
    setStatus({
      type: "success",
      text: `Almost done, ${name.trim()}! Your ${
        number ? "WhatsApp" : "email app"
      } should open with your message ready – just press send.`,
    });
  };

  return (
    <form id="contactForm" className="mt-7" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <div>
          <label htmlFor="cf-name" className="field-label">
            Your name <span>*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            className="input"
            autoComplete="name"
            placeholder="e.g. Rahul Sharma"
            required
            value={name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby="cf-name-error"
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) {
                setErrors((p) => ({ ...p, name: validateField("name", e.target.value) }));
              }
            }}
          />
          {errors.name && (
            <p id="cf-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="field-label">
            Email address <span>*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            className="input"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            required
            value={email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby="cf-email-error"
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
          {errors.email && (
            <p id="cf-email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="span-2">
          <label htmlFor="cf-topic" className="field-label">
            Topic <span>*</span>
          </label>
          <select
            id="cf-topic"
            name="topic"
            className="input"
            required
            value={topic}
            aria-invalid={Boolean(errors.topic)}
            aria-describedby="cf-topic-error"
            onChange={(e) => {
              setTopic(e.target.value);
              if (errors.topic) {
                setErrors((p) => ({
                  ...p,
                  topic: validateField("topic", e.target.value),
                }));
              }
            }}
          >
            <option value="">Choose a topic…</option>
            <option>Account &amp; registration</option>
            <option>Deposits &amp; withdrawals</option>
            <option>Bonuses &amp; offers</option>
            <option>Games</option>
            <option>Responsible gaming</option>
            <option>Something else</option>
          </select>
          {errors.topic && (
            <p id="cf-topic-error" className="field-error">
              {errors.topic}
            </p>
          )}
        </div>

        <div className="span-2">
          <label htmlFor="cf-message" className="field-label">
            Message <span>*</span>
          </label>
          <textarea
            id="cf-message"
            name="message"
            className="input"
            rows={6}
            placeholder="How can we help? For payment questions, include the date and amount (never your PIN or OTP)."
            required
            value={message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby="cf-message-error"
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
          {errors.message && (
            <p id="cf-message-error" className="field-error">
              {errors.message}
            </p>
          )}
        </div>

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
          className={`form-status is-${status.type} mt-6`}
          role="status"
          aria-live="polite"
        >
          <strong>{status.text}</strong>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-small max-w-xs">
          We reply as soon as we can – our team is available 24/7.
        </p>
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className={`btn btn-primary btn-lg w-full sm:w-auto ${
            submitting ? "is-loading" : ""
          }`}
        >
          Send Message <Icon name="arrow-right" className="icon-arrow" />
        </button>
      </div>
    </form>
  );
}
