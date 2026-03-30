import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { SchemaScript } from "@/components/schema-script";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { businessHours, localBusinessSchema, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Volunteer Homeworks for handyman service, repair quotes, scheduling, and project questions in Middle Tennessee.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <SchemaScript data={localBusinessSchema} />
      <section className="hero-surface hero-interior">
        <div className="site-shell">
          <PageHero
            eyebrow="Contact"
            title="Talk through the repair list, request a quote, or schedule the next step"
            description="Volunteer Homeworks is easy to reach by phone or email, and the contact form below can package your project details into a ready-to-send message."
          />
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell contact-layout">
          <div>
            <SectionHeading
              eyebrow="Get in Touch"
              title="Reach Volunteer Homeworks directly"
              description="Use whichever option is easiest for you. If you already have photos or a short punch list, email is a great place to start."
            />
            <div className="contact-grid">
              <article className="contact-card">
                <span className="contact-label">Phone</span>
                <a className="contact-link" href={`tel:${siteConfig.phoneLink}`}>
                  {siteConfig.phoneDisplay}
                </a>
                <p>Click to call and talk through your repair needs.</p>
              </article>
              <article className="contact-card">
                <span className="contact-label">Email</span>
                <a className="contact-link" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
                <p>Great for project photos, punch lists, and quote requests.</p>
              </article>
              <article className="contact-card">
                <span className="contact-label">Service Area</span>
                <span className="contact-link">{siteConfig.serviceArea}</span>
                <p>Serving homeowners across the Middle Tennessee region.</p>
              </article>
            </div>

            <div className="map-card">
              <div className="map-card-header">
                <div>
                  <p className="info-card-label">Map</p>
                  <h3>Middle Tennessee service coverage</h3>
                </div>
              </div>
              <div className="map-frame">
                <iframe
                  title="Volunteer Homeworks service area map"
                  src="https://www.google.com/maps?q=Middle+Tennessee&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <aside className="contact-sidebar">
            <div className="info-card">
              <p className="info-card-label">Contact Form</p>
              <h3>Share the project details</h3>
              <p>
                This form packages the details into a ready-to-send email so you
                can open your preferred mail app with the message already drafted.
              </p>
              <ContactForm />
            </div>

            <div className="info-card">
              <p className="info-card-label">Business Hours</p>
              <h3>Best times to reach out</h3>
              <ul className="hours-list">
                {businessHours.map((entry) => (
                  <li key={entry.day}>
                    <span>{entry.day}</span>
                    <strong>{entry.hours}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
