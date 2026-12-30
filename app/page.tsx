import Link from "next/link";
import { Cta, JsonLd } from "@/components/ui";
import { AreaMap } from "@/components/area-map";
import { AskCard, PostCard, ServiceCard } from "@/components/blocks";
import { HousePicker } from "@/components/house";
import { posts } from "@/lib/posts";
import { businessSchema, meta, services, site } from "@/lib/site";

const title = "Handyman in Hendersonville & Nashville, TN | Volunteer Homeworks";
export const metadata = { ...meta(title, "Small home repairs in Hendersonville, Nashville and Middle Tennessee: painting, drywall, doors, decks, ceiling fans, toilets and faucets. Call 615-613-5169.", "/"), title: { absolute: title } };

export default function Home() {
  return (
    <>
      <JsonLd data={businessSchema} />
      <section className="hero"><div className="wrap hero-row">
        <div className="hero-text">
          <h1>A handyman for the list you keep putting off</h1>
          <p className="lead">Small home repairs in Hendersonville, Nashville and the towns around them. Tap what’s broken to see a price range.</p>
          <p className="actions"><Link className="btn btn-navy" href="/contact">Request an estimate</Link><a className="btn btn-quiet" href={site.tel}>Call {site.phone}</a></p>
          <p className="hero-hours">{site.hours}</p>
        </div>
        <HousePicker />
      </div></section>
      <section className="wrap block">
        <div className="block-head"><h2>What can we take off your list?</h2><p>Pick a job to see what’s included, what to send us and what it usually costs.</p></div>
        <ul className="cards">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}<AskCard /></ul>
      </section>
      <section className="navy"><div className="wrap block steps">
        <h2>From list to done</h2>
        <ol>
          <li><h3>Send the list</h3><p>Tap it off on the house above, or describe it in your own words. Several small jobs together is ideal.</p></li>
          <li><h3>Add photos</h3><p>A wide shot and a close-up of each repair. You can add them right in the form.</p></li>
          <li><h3>Talk it through</h3><p>We’ll go over what’s involved, the price, and whether we need to see it first.</p></li>
        </ol>
      </div></section>
      <section className="wrap block">
        <div className="block-head"><h2>Fix it yourself, or know when to call</h2><p>Plain advice, including when the job belongs with an electrician or an engineer.</p></div>
        <ul className="cards cards-3">{posts.slice(0, 3).map((p) => <PostCard key={p.slug} p={p} />)}</ul>
        <p className="more"><Link href="/blog">See all repair advice</Link></p>
      </section>
      <section className="cream"><div className="wrap block split middle">
        <div>
          <h2>Hendersonville first, Nashville and beyond</h2>
          <p>We’re based in Hendersonville and work across the Nashville area, from Portland down to Murfreesboro.</p>
          <p>That includes East Nashville, Madison, Woodbine, Antioch, Hillsboro Village and Green Hills.</p>
          <p className="actions"><Link className="btn btn-navy" href="/service-area">Check your town</Link></p>
        </div>
        <div className="map-panel"><AreaMap /></div>
      </div></section>
      <Cta />
    </>
  );
}
