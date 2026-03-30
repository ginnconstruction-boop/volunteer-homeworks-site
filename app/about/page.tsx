import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { serviceAreas, siteValues } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Learn about Volunteer Homeworks, a warm, dependable handyman and property repair business serving Middle Tennessee.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="hero-surface hero-interior">
        <div className="site-shell">
          <PageHero
            eyebrow="About Volunteer Homeworks"
            title="A local repair partner with a calm, trustworthy way of working"
            description="Volunteer Homeworks is built for homeowners who want practical help, respectful communication, and repair work that feels organized from the first call forward."
          />
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell two-column-layout">
          <div>
            <SectionHeading
              eyebrow="Who We Serve"
              title="Support for homeowners, rental owners, and busy families"
              description="Volunteer Homeworks is especially useful for the projects that are too important to ignore but too small to hand off to a large remodeling crew."
            />
            <p className="body-copy">
              Think interior fixes, repair punch lists, move-in or move-out work,
              maintenance catch-up, fixture changes, and property-ready details that
              make a home feel buttoned up again.
            </p>
          </div>
          <div className="info-card">
            <p className="info-card-label">Service area</p>
            <h3>Middle Tennessee coverage</h3>
            <div className="chip-list" role="list">
              {serviceAreas.map((area) => (
                <span className="chip" key={area} role="listitem">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Core Values"
            title="The standards behind every appointment"
            description="Volunteer Homeworks is designed to feel approachable and professional at the same time."
            light
          />
          <div className="trust-grid">
            {siteValues.map((value) => (
              <article className="trust-card" key={value.title}>
                <span className="trust-tag">{value.tag}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
