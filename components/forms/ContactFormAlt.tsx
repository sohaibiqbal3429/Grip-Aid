"use client";

import { FormEvent, useState } from "react";

import { supportPhoneDisplay, supportPhoneHref } from "@/lib/roadside-content";
import type {
  ContactApiRequestBody,
  ContactField,
  ContactFieldErrors,
} from "@/lib/validations";

type SubmitState = "idle" | "submitting" | "success" | "error";

type ContactApiResponse = {
  success?: boolean;
  error?: string;
  fieldErrors?: ContactFieldErrors;
};

const FIELD_LABELS: Record<ContactField, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  subject: "Service needed",
  message: "Location and details",
};

function formatFieldErrors(fieldErrors: ContactFieldErrors = {}) {
  return (Object.entries(fieldErrors) as Array<[ContactField, string[]]>)
    .flatMap(([field, messages]) =>
      messages.map((message) => `${FIELD_LABELS[field]}: ${message}`),
    )
    .join(" ");
}

function getContactRequestBody(form: HTMLFormElement): ContactApiRequestBody {
  const formData = new FormData(form);

  return {
    name: String(formData.get("name") || ""),
    email: String(formData.get("email") || ""),
    phone: String(formData.get("phone") || ""),
    subject: String(formData.get("subject") || ""),
    message: String(formData.get("message") || ""),
  };
}

export default function ContactFormAlt() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("submitting");
    setStatusMessage("");
    setFieldErrors({});

    const form = event.currentTarget;
    const requestBody = getContactRequestBody(form);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
    });
    const result = (await response.json().catch(() => null)) as ContactApiResponse | null;

    if (!response.ok || !result?.success) {
      const nextFieldErrors = result?.fieldErrors || {};

      setSubmitState("error");
      setFieldErrors(nextFieldErrors);
      setStatusMessage(
        formatFieldErrors(nextFieldErrors) ||
          result?.error ||
          `We could not send your request. Call ${supportPhoneDisplay} for immediate help.`,
      );
      return;
    }

    form.reset();
    setSubmitState("success");
    setStatusMessage("Help is on the way. Dispatch received your request and will confirm shortly.");
  }

  function renderFieldErrors(field: ContactField) {
    const messages = fieldErrors[field];

    if (!messages?.length) {
      return null;
    }

    return (
      <p className="form-error" id={`contact-alt-${field}-error`}>
        {messages.join(" ")}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="gripaid-form" noValidate>
      <div className="gripaid-form__grid">
        <label>
          Name
          <input
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            aria-describedby={fieldErrors.name?.length ? "contact-alt-name-error" : undefined}
          />
          {renderFieldErrors("name")}
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            placeholder="Best number to reach you"
            autoComplete="tel"
            aria-describedby={fieldErrors.phone?.length ? "contact-alt-phone-error" : undefined}
          />
          {renderFieldErrors("phone")}
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            placeholder="you@email.com"
            autoComplete="email"
            required
            aria-describedby={fieldErrors.email?.length ? "contact-alt-email-error" : undefined}
          />
          {renderFieldErrors("email")}
        </label>
        <label>
          Service needed
          <select
            name="subject"
            defaultValue=""
            aria-describedby={fieldErrors.subject?.length ? "contact-alt-subject-error" : undefined}
          >
            <option value="" disabled>
              Select a service
            </option>
            <option>Flat tire</option>
            <option>Jump start</option>
            <option>Puncture</option>
            <option>Lockout</option>
            <option>Towing</option>
            <option>Minor repair</option>
            <option>Not sure yet</option>
          </select>
          {renderFieldErrors("subject")}
        </label>
      </div>
      <label>
        Location and what happened
        <textarea
          name="message"
          rows={4}
          placeholder="Share your location, landmarks, and the vehicle issue"
          required
          aria-describedby={fieldErrors.message?.length ? "contact-alt-message-error" : undefined}
        />
        {renderFieldErrors("message")}
      </label>
      {statusMessage ? (
        <div
          className={submitState === "error" ? "form-error" : "form-success"}
          role={submitState === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          <p>{statusMessage}</p>
          {submitState === "error" ? (
            <p>
              <a href={supportPhoneHref}>Call {supportPhoneDisplay}</a>
            </p>
          ) : null}
        </div>
      ) : null}
      <button className="gripaid-btn gripaid-btn--solid" type="submit" disabled={submitState === "submitting"}>
        {submitState === "submitting" ? "Sending request..." : "Request help"}
      </button>
    </form>
  );
}
