import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { appointmentOptions, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Book an Appointment",
  description:
    "Book an appointment with Volunteer Homeworks for handyman service, repair planning, and project scheduling in Middle Tennessee.",
  path: "/book-appointment",
});

export default function BookAppointmentPage() {
  return (
    <>
      <section className="hero-surface hero-interior">
        <div className="site-shell">
          <PageHero
            eyebrow="Book an Appointment"
            title="Schedule a conversation, site visit, or repair appointment"
            description="Volunteer Homeworks keeps the booking process simple so you can move from project idea to next step without friction."
          />
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Appointment Types"
            title="Choose the kind of scheduling help you need"
            description="Whether you are trying to sort out a repair list, get a quote started, or line up a site visit, this page is designed to make the first step clear."
          />
          <div className="feature-grid">
            {appointmentOptions.map((option) => (
              <article className="feature-card" key={option.title}>
                <div className="feature-badge">{option.shortLabel}</div>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="site-shell booking-layout">
          <div className="info-card">
            <p className="info-card-label">Booking Request Form</p>
            <h3>Share preferred timing and project details</h3>
            <p>
              Submit your preferred date, project type, and contact details. The
              form opens a ready-to-send appointment email so the request is easy
              to review and reply to.
            </p>
            <BookingForm />
          </div>

          <div className="info-card calendly-ready-card">
            <p className="info-card-label">Scheduling Support</p>
            <h3>Prefer a direct call or quote request instead?</h3>
            <div className="calendly-shell">
              <div className="calendly-shell-top">
                <span>Simple next steps</span>
                <strong>Volunteer Homeworks scheduling help</strong>
              </div>
              <p>
                If a quick phone conversation is easier, call directly. If you
                would rather send photos, a punch list, or timing details, email
                is the best path to start the scheduling conversation.
              </p>
              <div className="inline-actions">
                <a className="button button-primary" href={`tel:${siteConfig.phoneLink}`}>
                  Call to Book
                </a>
                <a
                  className="button button-secondary"
                  href={`mailto:${siteConfig.email}?subject=Appointment%20Request`}
                >
                  Email the Project Details
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
