import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { serviceCategories, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Explore handyman and property repair services from Volunteer Homeworks, including repairs, maintenance, fixtures, punch lists, and exterior upkeep.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="hero-surface hero-interior">
        <div className="site-shell">
          <PageHero
            eyebrow="Services"
            title="Handyman and property repair services built for the work real homes need"
            description="Volunteer Homeworks focuses on small-to-mid-size repair and maintenance work that keeps homes safe, tidy, and functional without turning every task into a drawn-out project."
          >
            <div className="hero-aside-stack">
              <div className="brand-crest-card">
                <Image
                  src="/services.png"
                  alt="Volunteer Homeworks service branding"
                  width={1536}
                  height={1024}
                  className="brand-hero-image"
                />
                <p>
                  Real Volunteer Homeworks visuals now support the service story,
                  pairing the site content with the actual business branding.
                </p>
              </div>
            </div>
          </PageHero>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell">
          <SectionHeading
            eyebrow="What We Do"
            title="Flexible service for interior fixes, exterior upkeep, and project punch lists"
            description="Every home is different, so the goal is practical, scope-aware help that fits the project instead of forcing a one-size-fits-all package."
          />
          <div className="stack-grid">
            {serviceCategories.map((category) => (
              <article className="service-detail-card" key={category.title}>
                <div>
                  <span className="service-detail-tag">{category.tag}</span>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
                <ul>
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="site-shell">
          <div className="two-column-layout">
            <div>
              <SectionHeading
                eyebrow="How Projects Start"
                title="A simple path from first call to completed repair"
                description="You do not need a huge project scope to get help. Volunteer Homeworks is built for the practical work that homeowners need handled efficiently."
                light
              />
            </div>
            <div className="info-card info-card-dark">
              <ol className="number-list">
                <li>Share the repair list, photos, or a short description of the problem.</li>
                <li>Get a recommendation for a quote, in-person visit, or scheduling path.</li>
                <li>Move the work forward with dependable communication and a clean finish.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="site-shell cta-banner">
          <div>
            <p className="eyebrow">Need a repair quote?</p>
            <h2>Call to talk through the job or send photos by email.</h2>
          </div>
          <div className="inline-actions">
            <a className="button button-primary" href={`tel:${siteConfig.phoneLink}`}>
              Call {siteConfig.phoneDisplay}
            </a>
            <Link className="button button-secondary" href="/contact">
              Contact Volunteer Homeworks
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
