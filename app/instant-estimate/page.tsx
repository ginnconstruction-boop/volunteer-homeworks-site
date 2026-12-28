import Link from "next/link";
import { Crumbs } from "@/components/ui";
import { MINIMUM } from "@/lib/estimate";
import { meta } from "@/lib/site";
import { Estimator } from "./estimator";

export const metadata = meta("Instant Handyman Estimate, Hendersonville & Nashville", "See a price range for common repairs before you call: ceiling fans, toilets, faucets, TVs, drywall, painting and doors. No contact details needed.", "/instant-estimate");

export default function Page() {
  return (
    <>
      <div className="wrap page-head">
        <Crumbs trail={[{ name: "Instant estimate", path: "/instant-estimate" }]} />
        <h1>See a price range before you call</h1>
        <p className="lead">Add the jobs on your list. The range updates as you go, and we don’t ask for your name or number to show it.</p>
      </div>
      <Estimator />
      <div className="tint"><div className="wrap block split">
        <section className="prose">
          <h2>How the range works</h2>
          <p>Each range covers the labor for a typical version of that job. The low end is a simple one. The high end allows for the usual snags, such as rusted bolts or an extra coat.</p>
          <p>There’s a ${MINIMUM} minimum for a visit. It applies once, however many jobs are on the list, so it pays to save up a few.</p>
          <p>Paint, lumber, fixtures and other materials aren’t in the range. We settle the actual price with you after seeing photos or the job itself.</p>
        </section>
        <section>
          <h2>What can move the price</h2>
          <ul>
            <li>Ceilings above standard height</li>
            <li>Rot, water damage or a soft floor under the job</li>
            <li>A shutoff valve that won’t close</li>
            <li>Going from dark paint to light</li>
            <li>A home built before 1978, where older paint can contain lead and changes how the work is done</li>
          </ul>
        </section>
      </div></div>
      <section className="wrap block prose">
        <h2>Don’t see your job?</h2>
        <p>These are the jobs we can usually price without looking. Everything else on our <Link href="/services">services list</Link> needs a photo or a conversation first, so <Link href="/contact">describe it to us</Link>.</p>
        <p>The fixture prices are for replacing something that’s already there. A fan, light, toilet or faucet in a new spot needs a licensed electrician or plumber.</p>
      </section>
    </>
  );
}
