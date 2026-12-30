import Link from "next/link";
import { Crumbs, Cta } from "@/components/ui";
import { meta, services } from "@/lib/site";

export const metadata = meta("Handyman Services in Hendersonville & Nashville", "The small repairs Volunteer Homeworks does: drywall, painting, doors, decks, caulking, shelves, TVs, fans, faucets, toilets, rentals and haul-away.", "/services");

export default function Page() {
  return (
    <>
      <div className="wrap page-head"><Crumbs trail={[{ name: "Services", path: "/services" }]} /><h1>Handyman services</h1><p className="lead">Eleven kinds of small job, inside and out. If your list crosses several of them, send it as one.</p></div>
      <div className="wrap block service-rows">
        {services.map((s) => (
          <section key={s.slug}><h2><Link href={`/services/${s.slug}`}>{s.name}</Link></h2><ul>{s.jobs.map((j) => <li key={j}>{j}</li>)}</ul></section>
        ))}
      </div>
      <section className="tint"><div className="wrap block prose">
        <h2>Work to send elsewhere</h2>
        <p>We stick to small repairs. We’ll replace a light, fan, faucet or toilet where one already exists. Adding a new one takes new wiring or pipe, and that belongs with a licensed electrician or plumber.</p>
        <p>Remodeling, structural work, roofing, and heating and cooling also belong with a contractor for that trade.</p>
        <p>Not sure where your job falls? Describe it and we’ll tell you if it’s one for us.</p>
      </div></section>
      <Cta />
    </>
  );
}
