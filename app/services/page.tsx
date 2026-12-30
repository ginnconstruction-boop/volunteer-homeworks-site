import Link from "next/link";
import { AskCard, PageHead, ServiceCard } from "@/components/blocks";
import { Cta } from "@/components/ui";
import { meta, services } from "@/lib/site";

export const metadata = meta("Handyman Services in Hendersonville & Nashville", "The small repairs Volunteer Homeworks does: drywall, painting, doors, decks, caulking, shelves, TVs, fans, faucets, toilets, rentals and haul-away.", "/services");

export default function Page() {
  return (
    <>
      <PageHead trail={[{ name: "Services", path: "/services" }]} title="Handyman services" lead="Eleven kinds of small job, inside and out. If your list crosses several of them, send it as one." scene="shelf"><p className="actions"><Link className="btn btn-navy" href="/instant-estimate">See prices</Link></p></PageHead>
      <div className="wrap block"><ul className="cards cards-3">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}<AskCard /></ul></div>
      <section className="mist"><div className="wrap block prose">
        <h2>Work to send elsewhere</h2>
        <p>We stick to small repairs. We’ll replace a light, fan, faucet or toilet where one already exists. Adding a new one takes new wiring or pipe, and that belongs with a licensed electrician or plumber.</p>
        <p>Remodeling, structural work, roofing, and heating and cooling also belong with a contractor for that trade.</p>
        <p>Not sure where your job falls? Describe it and we’ll tell you if it’s one for us.</p>
      </div></section>
      <Cta />
    </>
  );
}
