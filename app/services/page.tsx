import Link from "next/link";
import { Crumbs, Cta } from "@/components/ui";
import { meta, services } from "@/lib/site";

export const metadata = meta("Handyman Services in Hendersonville & Nashville", "The small repairs Volunteer Homeworks does: drywall, doors and trim, decks and gates, caulking, shelf and mirror hanging, and rental turnovers.", "/services");

export default function Page() {
  return (
    <>
      <div className="wrap page-head"><Crumbs trail={[{ name: "Services", path: "/services" }]} /><h1>Handyman services</h1><p className="lead">Six kinds of small repair, inside and out. If your list crosses several of them, send it as one.</p></div>
      <div className="wrap block service-rows">
        {services.map((s) => (
          <section key={s.slug}><h2><Link href={`/services/${s.slug}`}>{s.name}</Link></h2><ul>{s.jobs.map((j) => <li key={j}>{j}</li>)}</ul></section>
        ))}
      </div>
      <section className="tint"><div className="wrap block prose">
        <h2>Work to send elsewhere</h2>
        <p>We stick to small repairs. Remodeling, structural work, roofing, wiring, plumbing, and heating and cooling belong with a contractor licensed for that trade.</p>
        <p>Not sure where your job falls? Describe it and we’ll tell you if it’s one for us.</p>
      </div></section>
      <Cta />
    </>
  );
}
