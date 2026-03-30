"use client";

import { type FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site-content";

type BookingFormState = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  preferredDate: string;
  timingNotes: string;
};

const initialState: BookingFormState = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  preferredDate: "",
  timingNotes: "",
};

export function BookingForm() {
  const [formState, setFormState] = useState<BookingFormState>(initialState);
  const [submissionMessage, setSubmissionMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Appointment request from ${formState.name || "Volunteer Homeworks website visitor"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formState.name}`,
        `Phone: ${formState.phone}`,
        `Email: ${formState.email}`,
        `Project type: ${formState.projectType}`,
        `Preferred date or window: ${formState.preferredDate}`,
        "",
        "Scheduling notes:",
        formState.timingNotes,
      ].join("\n")
    );

    setSubmissionMessage(
      "Opening your email app with a drafted appointment request."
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
        Phone
        <input
          required
          type="tel"
          value={formState.phone}
          onChange={(event) =>
            setFormState((current) => ({ ...current, phone: event.target.value }))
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
        Project Type
        <input
          required
          type="text"
          value={formState.projectType}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              projectType: event.target.value,
            }))
          }
        />
      </label>
      <label>
        Preferred Date or Time Window
        <input
          type="text"
          placeholder="Example: Tuesday morning or next week"
          value={formState.preferredDate}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              preferredDate: event.target.value,
            }))
          }
        />
      </label>
      <label>
        Timing Notes
        <textarea
          rows={5}
          value={formState.timingNotes}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              timingNotes: event.target.value,
            }))
          }
        />
      </label>
      <button className="button button-primary" type="submit">
        Draft Appointment Email
      </button>
      {submissionMessage ? <p className="form-note">{submissionMessage}</p> : null}
    </form>
  );
}
