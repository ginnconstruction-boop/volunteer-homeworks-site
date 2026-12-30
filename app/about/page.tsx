import { PageHead } from "@/components/blocks";
import { Cta } from "@/components/ui";
import { meta } from "@/lib/site";

export const metadata = meta("About Our Hendersonville Handyman Business", "Volunteer Homeworks is a new handyman business based in Hendersonville, Tennessee, set up for the small repairs larger contractors pass over.", "/about");

export default function Page() {
  return (
    <>
      <PageHead trail={[{ name: "About", path: "/about" }]} title="A new local business for small repairs" lead="Volunteer Homeworks is based in Hendersonville and set up for jobs that are too small for a remodeling company." scene="door" />
      <div className="wrap block split">
        <section><h2>Why small jobs</h2>
          <p>One sticking door is easy to live with. So is a cracked bead of caulk, or a gate you have to lift to close. Add them up and the house starts to feel neglected, but no single one seems worth a phone call.</p>
          <p>That’s the work we want. Put it all on one list and we’ll go through it together.</p></section>
        <section><h2>What to expect from us</h2><ul className="checks"><li>A straight answer when a job isn’t right for us</li><li>Care around your family, your pets and your floors</li><li>A cleaned-up work area at the end</li></ul></section>
      </div>
      <section className="butter"><div className="wrap block narrow"><h2>No reviews yet, and we’ll say so</h2>
        <p className="lead">We’re new, so you won’t find borrowed photos or made-up testimonials here. The pictures on this site are drawings. Real job photos and real customer reviews will go up as the work gets done.</p></div></section>
      <Cta />
    </>
  );
}
