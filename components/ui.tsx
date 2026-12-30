import Image from "next/image";
import Link from "next/link";
import { nav, services, site } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="logo"><Image src="/badge.webp" alt="Volunteer Homeworks home page" width={440} height={457} priority unoptimized /></Link>
        <nav aria-label="Main">{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
        <div className="header-cta">
          <a className="phone" href={site.tel}>{site.phone}</a>
          <Link className="btn btn-gold" href="/contact">Request an estimate</Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <Image className="footer-logo" src="/badge.webp" alt="Volunteer Homeworks" width={440} height={457} unoptimized />
          <p>Handyman and property repair, based in Hendersonville, Tennessee.</p>
          <p><a href={site.tel}>{site.phone}</a><br /><a href={`mailto:${site.email}`}>{site.email}</a><br />{site.hours}</p>
        </div>
        <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        <ul>
          {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
          <li><Link href="/contact">Request an estimate</Link></li>
          <li><Link href="/privacy">Privacy</Link></li>
        </ul>
      </div>
      <p className="wrap copyright">© {new Date().getFullYear()} Volunteer Homeworks</p>
    </footer>
  );
}

export function Crumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>{all.map((c, i) => <li key={c.path}>{i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>)}</ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path === "/" ? "" : c.path}` })) }} />
    </>
  );
}

export function Cta({ title = "Have a list started?" }: { title?: string }) {
  return (
    <section className="cta">
      <div className="wrap cta-row">
        <Image className="cta-logo" src="/badge.webp" alt="" width={440} height={457} unoptimized />
        <div className="cta-text"><h2>{title}</h2><p>Send it over with a few photos, or call and talk it through.</p></div>
        <div className="cta-actions"><Link className="btn btn-gold" href="/contact">Request an estimate</Link><a className="btn btn-line" href={site.tel}>Call {site.phone}</a></div>
      </div>
    </section>
  );
}
