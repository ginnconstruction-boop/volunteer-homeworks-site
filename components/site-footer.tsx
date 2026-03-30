import Image from "next/image";
import Link from "next/link";
import { navigationLinks, siteConfig } from "@/lib/site-content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div>
          <div className="footer-brand">
            <span className="footer-brand-image">
              <Image
                src="/logo.png"
                alt="Volunteer Homeworks logo"
                width={84}
                height={84}
              />
            </span>
            <div>
              <p className="footer-brand-title">Volunteer Homeworks</p>
              <p className="footer-brand-subtitle">Handyman &amp; Property Repair</p>
            </div>
          </div>
          <p className="footer-copy">
            Warm, dependable handyman and property repair service for homeowners
            across Middle Tennessee.
          </p>
          <div className="footer-actions">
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

        <div>
          <p className="footer-heading">Site</p>
          <ul className="footer-list">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-heading">Contact</p>
          <ul className="footer-list">
            <li>
              <a href={`tel:${siteConfig.phoneLink}`}>{siteConfig.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>{siteConfig.serviceArea}</li>
          </ul>
        </div>
      </div>
      <div className="site-shell footer-bottom">
        <p>&#169; {year} Volunteer Homeworks. All rights reserved.</p>
      </div>
    </footer>
  );
}
