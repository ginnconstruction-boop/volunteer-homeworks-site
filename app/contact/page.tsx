import Link from "next/link";
import { Scene } from "@/components/scenes";
import { Crumbs } from "@/components/ui";
import { estimate, itemText, readItems, summary } from "@/lib/estimate";
import { meta, services, site } from "@/lib/site";
import { ContactForm } from "./form";

export const metadata = meta("Request a Handyman Estimate", "Send your repair list to Volunteer Homeworks in Hendersonville, TN, or call 615-613-5169, Monday to Friday, 8 AM to 5 PM.", "/contact");

export default async function Page({ searchParams }: { searchParams: Promise<{ job?: string | string[]; item?: string | string[] }> }) {
  const { job, item } = await searchParams;
  const picked = [job ?? []].flat().map((j) => j.slice(0, 80)).slice(0, 10);
  const options = [...new Set([...picked, ...services.map((s) => s.name)])];
  const items = readItems([item ?? []].flat());
  const total = estimate(items);
  const priced = items.length ? { raw: items.map((i) => `${i.job.id}:${i.qty}`), lines: items.map(itemText), summary: summary(total) } : null;
  return (
    <div className="contact-page"><div className="wrap block split contact">
      <div className="intro">
        <Crumbs trail={[{ name: "Request an estimate", path: "/contact" }]} />
        <h1>Request an estimate</h1>
        <p className="lead">Tell us what needs fixing and where.</p>
      </div>
      <ContactForm options={options} picked={picked} priced={priced} />
      <div className="direct">
        <h2>Or reach us directly</h2>
        <p className="big"><a href={site.tel}>{site.phone}</a></p>
        <p><a href={`mailto:${site.email}`}>{site.email}</a><br />{site.hours}</p>
        <h2>Photos help</h2>
        <p>Add a wide shot and a close-up of each repair to the form. If you have more than four, email the rest.</p>
        <p><Link href="/service-area">See where we work</Link></p>
        <Scene name="list" />
      </div>
    </div></div>
  );
}
