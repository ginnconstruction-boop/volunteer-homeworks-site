import Link from "next/link";
import { Crumbs } from "@/components/ui";
import { posts } from "@/lib/posts";
import { meta } from "@/lib/site";

export const metadata = meta("Home Repair Advice for Middle Tennessee", "Plain advice on small repairs, seasonal maintenance and rental turnovers for Middle Tennessee homes.", "/blog");

export default function Page() {
  return (
    <div className="wrap block prose">
      <Crumbs trail={[{ name: "Repair advice", path: "/blog" }]} />
      <h1>Repair advice</h1>
      {posts.map((p) => <article key={p.slug}><h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p>{p.description}</p></article>)}
    </div>
  );
}
