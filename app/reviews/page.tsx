import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { feedbackPrinciples, siteConfig, trustPoints } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Reviews",
  description:
    "See the service standards and reputation approach behind Volunteer Homeworks, a trustworthy handyman and property repair business in Middle Tennessee.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <section className="hero-surface hero-interior">
        <div className="site-shell">
          <PageHero
            eyebrow="Reviews and Reputation"
            title="Volunteer Homeworks is built to earn referrals the right way"
            description="This page focuses on the habits that create a five-star experience: respect for occupied homes, clear expectations, dependable communication, and clean follow-through."
          />
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Why People Recommend Reliable Handymen"
            title="Reputation is built before the review is ever written"
            description="Instead of publishing made-up customer quotes, Volunteer Homeworks highlights the service standards that actually lead to repeat calls, referrals, and strong word of mouth."
          />
          <div className="feedback-grid">
            {feedbackPrinciples.map((principle) => (
              <article className="feedback-card" key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Trust Signals"
            title="What homeowners should expect from a dependable repair partner"
            description="These service habits help keep every appointment calm, organized, and easy to recommend."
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

      <section className="section cta-section">
        <div className="site-shell cta-banner">
          <div>
            <p className="eyebrow">Need to talk through a project first?</p>
            <h2>Call directly or use the contact page to describe the repair list.</h2>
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
