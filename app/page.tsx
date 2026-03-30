import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SchemaScript } from "@/components/schema-script";
import { SectionHeading } from "@/components/section-heading";
import {
  feedbackPrinciples,
  galleryProjects,
  heroHighlights,
  localBusinessSchema,
  serviceAreas,
  serviceHighlights,
  siteConfig,
  trustPoints,
} from "@/lib/site-content";

export default function HomePage() {
  return (
    <>
      <SchemaScript data={localBusinessSchema} />

      <section className="hero-surface hero-home">
        <div className="hero-home-media">
          <Image
            src="/banner.png"
            alt="Volunteer Homeworks branded banner"
            fill
            priority
            className="hero-home-image"
            sizes="100vw"
          />
          <div className="hero-home-overlay" />
        </div>
        <div className="site-shell">
          <PageHero
            eyebrow="Handyman and property repair for Middle Tennessee"
            title="Reliable Handyman Services in Middle Tennessee"
            description="Volunteer Homeworks helps homeowners, landlords, and busy families take care of repairs, punch lists, maintenance, and practical updates with a warm, professional approach."
            primaryAction={{
              href: `tel:${siteConfig.phoneLink}`,
              label: `Call ${siteConfig.phoneDisplay}`,
            }}
            secondaryAction={{
              href: `mailto:${siteConfig.email}?subject=Quote%20Request`,
              label: "Request a Quote",
            }}
            highlights={heroHighlights}
          >
            <div className="hero-aside-stack">
              <div className="brand-crest-card">
                <Image
                  src="/logo.png"
                  alt="Volunteer Homeworks logo"
                  width={1024}
                  height={1024}
                  className="brand-hero-logo"
                />
                <p>
                  Small-job friendly service for homeowners who want clear
                  communication, careful workmanship, and dependable follow-through.
                </p>
              </div>

              <div className="hero-kpi-grid">
                <article className="hero-kpi-card">
                  <span>Local focus</span>
                  <strong>Middle Tennessee homes and rentals</strong>
                </article>
                <article className="hero-kpi-card">
                  <span>Project types</span>
                  <strong>Repairs, maintenance, and ready-to-finish lists</strong>
                </article>
              </div>
            </div>
          </PageHero>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Services Overview"
            title="Get help with the jobs that keep a home working the way it should"
            description="Volunteer Homeworks focuses on practical repair work, fixture updates, maintenance tasks, and property-ready punch lists."
          />
          <div className="services-showcase">
            <div className="feature-grid">
              {serviceHighlights.map((service) => (
                <article className="feature-card" key={service.title}>
                  <div className="feature-badge">{service.shortLabel}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
            <article className="showcase-image-card">
              <Image
                src="/services.png"
                alt="Volunteer Homeworks service showcase"
                width={1536}
                height={1024}
                className="showcase-image"
              />
              <div className="showcase-image-copy">
                <span>Volunteer Homeworks</span>
                <h3>Professional handyman help with a real local brand behind it</h3>
                <p>
                  The site now reflects the actual Volunteer Homeworks look and
                  feel across hero visuals, section branding, and trust-building
                  imagery.
                </p>
              </div>
            </article>
          </div>
          <div className="section-actions">
            <Link className="button button-primary" href="/services">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Warm, respectful service built to earn repeat calls"
            description="Volunteer Homeworks is designed for real households that need solid help without the runaround."
            light
          />
          <div className="trust-grid">
            {trustPoints.map((point) => (
              <article className="trust-card" key={point.title}>
                <span className="trust-tag">{point.tag}</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="site-shell">
          <div className="two-column-layout">
            <div>
              <SectionHeading
                eyebrow="Service Area"
                title="Proudly serving homeowners across Middle Tennessee"
                description="From Nashville-area neighborhoods to surrounding communities, Volunteer Homeworks is built for local repair and maintenance needs."
              />
              <div className="chip-list" role="list">
                {serviceAreas.map((area) => (
                  <span className="chip" key={area} role="listitem">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="info-card">
              <p className="info-card-label">Need to confirm your address?</p>
              <h3>Call or email with the project location.</h3>
              <p>
                If your home, rental, or small property repair is in Middle
                Tennessee, Volunteer Homeworks can help confirm availability and
                the next best step.
              </p>
              <div className="inline-actions">
                <a className="button button-primary" href={`tel:${siteConfig.phoneLink}`}>
                  Call Now
                </a>
                <Link className="button button-secondary" href="/contact">
                  Contact Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Reputation"
            title="Built to earn referrals, repeat business, and strong word of mouth"
            description="No fabricated testimonials here. These are the service habits Volunteer Homeworks is built around so homeowners feel confident recommending the business."
          />
          <div className="feedback-grid">
            {feedbackPrinciples.map((principle) => (
              <article className="feedback-card" key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
          <div className="section-actions">
            <Link className="button button-secondary" href="/reviews">
              View the Reviews Page
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-light-alt">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Gallery"
            title="Recent project types and work categories"
            description="A quick look at the kind of repair and improvement work Volunteer Homeworks is ready to tackle."
          />
          <div className="gallery-grid gallery-grid-compact">
            {galleryProjects.slice(0, 4).map((project) => (
              <article className="gallery-card" key={project.title}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={900}
                />
                <div className="gallery-card-body">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="section-actions">
            <Link className="button button-primary" href="/gallery">
              Explore the Gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="site-shell cta-banner cta-banner-branded">
          <div>
            <p className="eyebrow">Ready to start?</p>
            <h2>Call for repairs, email for quotes, or book a time to talk through the job.</h2>
          </div>
          <div className="cta-brand-panel">
            <Image
              src="/banner.png"
              alt="Volunteer Homeworks home repair background"
              width={1536}
              height={1024}
              className="cta-brand-image"
            />
          </div>
          <div className="inline-actions">
            <a className="button button-primary" href={`tel:${siteConfig.phoneLink}`}>
              Call {siteConfig.phoneDisplay}
            </a>
            <Link className="button button-secondary" href="/book-appointment">
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
