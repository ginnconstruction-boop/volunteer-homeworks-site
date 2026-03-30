"use client";

import { type FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site-content";

type ContactFormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const initialState: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [formState, setFormState] = useState<ContactFormState>(initialState);
  const [submissionMessage, setSubmissionMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Website inquiry from ${formState.name || "Volunteer Homeworks website visitor"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formState.name}`,
        `Email: ${formState.email}`,
        `Phone: ${formState.phone}`,
        `Service needed: ${formState.service}`,
        "",
        "Project details:",
        formState.message,
      ].join("\n")
    );

    setSubmissionMessage(
      "Opening your email app with a drafted message to Volunteer Homeworks."
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="site-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          required
          type="text"
          value={formState.name}
          onChange={(event) =>
            setFormState((current) => ({ ...current, name: event.target.value }))
          }
        />
      </label>
      <label>
        Email
        <input
          required
          type="email"
          value={formState.email}
          onChange={(event) =>
            setFormState((current) => ({ ...current, email: event.target.value }))
          }
        />
      </label>
      <label>
        Phone
        <input
          type="tel"
          value={formState.phone}
          onChange={(event) =>
            setFormState((current) => ({ ...current, phone: event.target.value }))
          }
        />
      </label>
      <label>
        Service Needed
        <input
          type="text"
          value={formState.service}
          onChange={(event) =>
            setFormState((current) => ({ ...current, service: event.target.value }))
          }
        />
      </label>
      <label>
        Project Details
        <textarea
          required
          rows={5}
          value={formState.message}
          onChange={(event) =>
            setFormState((current) => ({ ...current, message: event.target.value }))
          }
        />
      </label>
      <button className="button button-primary" type="submit">
        Draft Email Inquiry
      </button>
      {submissionMessage ? <p className="form-note">{submissionMessage}</p> : null}
    </form>
  );
}
