import Image from "next/image";
import Link from "next/link";
import { navigationLinks, siteConfig } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="site-header-shell">
      <div className="site-shell site-header">
        <Link className="brand" href="/" aria-label="Volunteer Homeworks home">
          <span className="brand-lockup">
            <span className="brand-logo-tile">
              <Image
                src="/logo.png"
                alt="Volunteer Homeworks logo"
                width={56}
                height={56}
                priority
              />
            </span>
            <span className="brand-copy">
              <strong>Volunteer Homeworks</strong>
              <small>Handyman &amp; Property Repair</small>
            </span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navigationLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-quote" href={`mailto:${siteConfig.email}?subject=Quote%20Request`}>
            Request a Quote
          </a>
          <a className="header-call" href={`tel:${siteConfig.phoneLink}`}>
            Call {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
