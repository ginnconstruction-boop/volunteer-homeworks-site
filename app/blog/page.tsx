import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { blogPosts, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Read practical home repair and maintenance advice from Volunteer Homeworks for homeowners across Middle Tennessee.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <section className="hero-surface hero-interior">
        <div className="site-shell">
          <PageHero
            eyebrow="Blog"
            title="Home repair insights for Middle Tennessee homeowners"
            description="Helpful guidance for maintenance planning, repair priorities, and everyday projects that keep homes in good working order."
          />
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Latest Articles"
            title="Practical advice, not filler content"
            description="These articles are written to help homeowners think through real repair and maintenance decisions."
          />
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <div className="blog-card-meta">
                  <span>{post.published}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <Link className="text-link" href={`/blog/${post.slug}`}>
                  Read article
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="site-shell cta-banner">
          <div>
            <p className="eyebrow">Need help now?</p>
            <h2>Call for a repair conversation or email for a quote request.</h2>
          </div>
          <div className="inline-actions">
            <a className="button button-primary" href={`tel:${siteConfig.phoneLink}`}>
              Call {siteConfig.phoneDisplay}
            </a>
            <a
              className="button button-secondary"
              href={`mailto:${siteConfig.email}?subject=Quote%20Request`}
            >
              Request a Quote
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
