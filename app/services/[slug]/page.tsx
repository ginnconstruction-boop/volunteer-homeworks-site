import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/app/contact/form";
import { PageHead, PostCard, ServiceCard } from "@/components/blocks";
import { serviceScene } from "@/components/scenes";
import { Cta, JsonLd } from "@/components/ui";
import { jobRange, jobs, MINIMUM } from "@/lib/estimate";
import { posts } from "@/lib/posts";
import { meta, services, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? meta(s.title, s.description, `/services/${s.slug}`) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const prices = jobs.filter((j) => j.service === s.slug);
  const guides = posts.filter((p) => p.related === s.slug);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.description, url: `${site.url}/services/${s.slug}`, provider: { "@id": `${site.url}/#business`, "@type": "HomeAndConstructionBusiness", name: site.name, telephone: site.phone }, areaServed: s.quoteTowns ?? "Hendersonville, Nashville and Middle Tennessee" }} />
      <PageHead trail={[{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]} title={s.h1} lead={s.intro} scene={serviceScene[s.slug]}>
        <p className="actions">{s.quoteTowns ? <a className="btn btn-navy" href="#quote">Get a price quote</a> : <Link className="btn btn-navy" href={`/contact?job=${encodeURIComponent(s.name)}`}>Request an estimate</Link>}<a className="btn btn-quiet" href={site.tel}>Call {site.phone}</a></p>
      </PageHead>
      {prices.length ? <section className="navy prices"><div className="wrap"><h2>Typical price ranges</h2>
        <dl>{prices.map((j) => <div key={j.id}><dt>{j.name}<span>{j.includes}</span></dt><dd>{jobRange(j)}</dd></div>)}</dl>
        <p>Labor only, for that job on its own visit. The ${MINIMUM} minimum covers the whole visit, so adding a small job can cost less than booking it alone. <Link href="/instant-estimate">Price your whole list</Link>.</p>
      </div></section> : null}
      <div className="wrap block split">
        <section><h2>Jobs we take on</h2><ul className="checks">{s.jobs.map((j) => <li key={j}>{j}</li>)}</ul></section>
        <section className="prose"><h2>{s.noticing.heading}</h2>{s.noticing.body.map((p) => <p key={p}>{p}</p>)}</section>
      </div>
      <div className="mist"><div className="wrap block split">
        <section><h2>What to send us</h2><ul>{s.send.map((j) => <li key={j}>{j}</li>)}</ul></section>
        <section className="prose"><h2>{s.limitsHeading ?? "What we don’t do"}</h2><p>{s.limits}</p>{s.quoteTowns ? null : <p>If your home was built before 1978, please say so. Older paint can contain lead, which changes how the work has to be done.</p>}</section>
      </div></div>
      {s.quoteTowns ? <section className="wrap block split quote" id="quote">
        <div className="prose"><h2>Two ways to get a price</h2>
          <p>Describe the pile and add photos here, or call <a href={site.tel}>{site.phone}</a>, {site.hours}.</p>
          <h3>Where we haul</h3><ul className="towns">{s.quoteTowns.map((t) => <li key={t}>{t}</li>)}</ul>
          <p>Somewhere else nearby? Ask. We’ll tell you if we can get there.</p></div>
        <ContactForm options={[]} picked={[s.name]} priced={null} quote />
      </section> : null}
      <section className="wrap block faq"><h2>Common questions</h2><div>{s.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
        {s.quoteTowns ? null : <p>We work in Hendersonville, Nashville and nearby. <Link href="/service-area">Check your town</Link>.</p>}</div></section>
      <section className="mist"><div className="wrap block"><h2>{guides.length ? "Read up, or add to the list" : "Often on the same list"}</h2>
        <ul className="cards cards-3">{guides.slice(0, 2).map((p) => <PostCard key={p.slug} p={p} />)}{s.related.slice(0, guides.length > 1 ? 1 : 2).map((r) => <ServiceCard key={r} s={services.find((x) => x.slug === r)!} />)}</ul></div></section>
      {s.quoteTowns ? null : <Cta />}
    </>
  );
}
