import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Cta, JsonLd } from "@/components/ui";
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
  const org = { "@type": "Organization", name: site.name, url: site.url };
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.isoDate, author: org, publisher: org, mainEntityOfPage: `${site.url}/blog/${p.slug}` }} />
      <article className="wrap block prose">
        <Crumbs trail={[{ name: "Repair advice", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />
        <h1>{p.title}</h1><p>Published {p.published}</p><p className="lead">{p.description}</p>
        {p.sections.map((s) => <section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((t) => <p key={t}>{t}</p>)}{s.bullets ? <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul> : null}</section>)}
        <p>Need a hand with it? See <Link href={`/services/${rel.slug}`}>{rel.name.toLowerCase()}</Link>.</p>
      </article>
      <Cta />
    </>
  );
}
