import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { galleryProjects, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Gallery",
  description:
    "Browse the kinds of home repair, maintenance, and handyman projects Volunteer Homeworks handles in Middle Tennessee.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="hero-surface hero-interior">
        <div className="site-shell">
          <PageHero
            eyebrow="Gallery"
            title="Project categories and work highlights"
            description="Volunteer Homeworks helps with the repair and maintenance jobs that keep homes moving. This gallery shows the kind of work the business is set up to support."
          />
        </div>
      </section>

      <section className="section section-light-alt">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Recent Work Types"
            title="A cleaner, clearer way to present the work you need done"
            description="Each card highlights a common type of repair or maintenance project Volunteer Homeworks can help schedule and complete."
          />
          <div className="gallery-grid">
            {galleryProjects.map((project) => (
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
                  <ul>
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="site-shell cta-banner">
          <div>
            <p className="eyebrow">Have a similar project?</p>
            <h2>Use the gallery as a starting point, then call or request a quote.</h2>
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
