import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, PostCard } from "@/components/blocks";
import { postScene } from "@/components/scenes";
import { Cta, JsonLd } from "@/components/ui";
import { jobRange, jobs } from "@/lib/estimate";
import { posts } from "@/lib/posts";
import { meta, services, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { ...meta(p.title, p.description, `/blog/${p.slug}`), title: { absolute: p.title } } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const rel = services.find((s) => s.slug === p.related)!;
  const prices = jobs.filter((j) => j.service === rel.slug).slice(0, 3);
  const more = [...posts.filter((x) => x.related === p.related), ...posts].filter((x, i, a) => x.slug !== p.slug && a.indexOf(x) === i).slice(0, 3);
  const id = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const org = { "@type": "Organization", name: site.name, url: site.url };
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.isoDate, author: org, publisher: org, mainEntityOfPage: `${site.url}/blog/${p.slug}` }} />
      <PageHead trail={[{ name: "Repair advice", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} title={p.title} lead={p.description} scene={postScene[p.slug] ?? "list"} />
      <div className="wrap block article">
        <article>
          {p.sections.map((s) => <section key={s.heading} id={id(s.heading)}><h2>{s.heading}</h2>{s.paragraphs.map((t) => <p key={t}>{t}</p>)}{s.bullets ? <ul className="points">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul> : null}</section>)}
          <p className="published">Published {p.published}</p>
        </article>
        <aside>
          <nav aria-label="In this article"><h2>In this article</h2><ul>{p.sections.map((s) => <li key={s.heading}><a href={`#${id(s.heading)}`}>{s.heading}</a></li>)}</ul></nav>
          <div className="help"><h2>Want it done for you?</h2>
            {prices.length ? <dl>{prices.map((j) => <div key={j.id}><dt>{j.name}</dt><dd>{jobRange(j)}</dd></div>)}</dl> : null}
            {prices.length ? <p className="fine">Labor only. A range, not a quote.</p> : <p>Send the list with a few photos and we’ll go through it with you.</p>}
            <Link className="btn btn-gold" href={`/contact?job=${encodeURIComponent(rel.name)}`}>Request an estimate</Link>
            <p className="help-link"><Link href={`/services/${rel.slug}`}>More about {rel.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</Link></p></div>
        </aside>
      </div>
      <section className="mist"><div className="wrap block"><h2>Keep reading</h2><ul className="cards cards-3">{more.map((x) => <PostCard key={x.slug} p={x} />)}</ul></div></section>
      <Cta />
    </>
  );
}
