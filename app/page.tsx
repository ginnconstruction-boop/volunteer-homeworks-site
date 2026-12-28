import Link from "next/link";
import { Cta, JsonLd } from "@/components/ui";
import { AreaMap } from "@/components/area-map";
import { businessSchema, meta, services, site } from "@/lib/site";

const title = "Handyman in Hendersonville & Nashville, TN | Volunteer Homeworks";
export const metadata = { ...meta(title, "Small home repairs in Hendersonville, Nashville and Middle Tennessee: painting, drywall, doors, decks, ceiling fans, toilets and faucets. Call 615-613-5169.", "/"), title: { absolute: title } };

const list = ["Patch a hole in the wall", "Paint a room", "Fix a door that sticks", "Swap a ceiling fan or light", "Replace a toilet or faucet", "Fix a deck board or gate", "Redo the tub caulk", "Hang shelves or a mirror"];

export default function Home() {
  return (
    <>
      <JsonLd data={businessSchema} />
      <section className="hero">
        <div className="wrap hero-row">
          <div>
            <h1>A handyman for the list you keep putting off</h1>
            <p className="lead">Volunteer Homeworks does small home repairs in Hendersonville, Nashville and the towns around them.</p>
            <p className="hero-price"><Link className="btn btn-gold" href="/instant-estimate">See a price range now</Link></p>
            <p className="hero-call">Rather talk? Call <a href={site.tel}>{site.phone}</a><br />{site.hours}</p>
          </div>
          <form className="paper" action="/contact">
            <h2>What’s on your list?</h2>
            <fieldset><legend className="sr">Tick the repairs you need</legend>
              {list.map((j) => <label key={j}><input type="checkbox" name="job" value={j} /><span>{j}</span></label>)}
            </fieldset>
            <button className="btn btn-navy" type="submit">Request an estimate</button>
          </form>
        </div>
      </section>
      <section className="wrap block">
        <h2>Repairs we take on</h2>
        <ul className="service-list">
          {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link><p>{s.jobs.slice(0, 3).map((j, i) => (i ? j[0].toLowerCase() + j.slice(1) : j)).join(", ")}</p></li>)}
        </ul>
      </section>
      <section className="tint"><div className="wrap block steps">
        <h2>How a job starts</h2>
        <ol>
          <li><h3>Send the list</h3><p>Tick it off above, or describe it in your own words. Several small jobs on one list is ideal.</p></li>
          <li><h3>Add photos</h3><p>Email a wide shot and a close-up of each repair. Good photos answer most of our questions.</p></li>
          <li><h3>Talk it through</h3><p>We’ll go over what’s involved and whether the job needs a look in person first.</p></li>
        </ol>
      </div></section>
      <section className="wrap block split">
        <div>
          <h2>Hendersonville first, Nashville and beyond</h2>
          <p>We’re based in Hendersonville and work across the Nashville area, from Portland down to Murfreesboro.</p>
          <p>That includes East Nashville, Madison, Woodbine, Antioch, Hillsboro Village and Green Hills.</p>
          <p><Link href="/service-area">See every town and neighborhood</Link></p>
        </div>
        <AreaMap />
      </section>
      <Cta />
    </>
  );
}
