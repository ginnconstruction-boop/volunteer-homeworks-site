import Link from "next/link";
import { Crumbs, Cta } from "@/components/ui";
import { meta, site } from "@/lib/site";

export const metadata = meta("About Our Hendersonville Handyman Business", "Volunteer Homeworks is a new handyman business based in Hendersonville, Tennessee, set up for the small repairs larger contractors pass over.", "/about");

export default function Page() {
  return (
    <>
      <div className="wrap page-head"><Crumbs trail={[{ name: "About", path: "/about" }]} /><h1>A new local business for small repairs</h1><p className="lead">Volunteer Homeworks is based in Hendersonville and set up for jobs that are too small for a remodeling company.</p></div>
      <div className="wrap block prose">
        <h2>Why small jobs</h2>
        <p>One sticking door is easy to live with. So is a cracked bead of caulk, or a gate you have to lift to close. Add them up and the house starts to feel neglected, but no single one seems worth a phone call.</p>
        <p>That’s the work we want. Put it all on one list and we’ll go through it together.</p>
        <h2>What to expect from us</h2>
        <ul><li>A straight answer when a job isn’t right for us</li><li>Care around your family, your pets and your floors</li><li>A cleaned-up work area at the end</li></ul>
        <h2>No reviews yet, and we’ll say so</h2>
        <p>We’re new, so you won’t find borrowed photos or made-up testimonials here. Real job photos and real customer reviews will go up as the work gets done.</p>
        <h2>Reach us</h2>
        <p>Call <a href={site.tel}>{site.phone}</a>, {site.hours}, or <Link href="/contact">send your list</Link>.</p>
      </div>
      <Cta />
    </>
  );
}
