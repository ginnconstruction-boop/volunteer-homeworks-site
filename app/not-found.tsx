import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="section section-light">
      <div className="site-shell not-found-card">
        <p className="eyebrow">Page Not Found</p>
        <h1>This page is not available.</h1>
        <p>
          Head back to the homepage or use the contact page if you need help
          finding the right service information.
        </p>
        <div className="inline-actions">
          <Link className="button button-primary" href="/">
            Back to Home
          </Link>
          <Link className="button button-secondary" href="/contact">
            Contact Volunteer Homeworks
          </Link>
        </div>
      </div>
    </section>
  );
}
