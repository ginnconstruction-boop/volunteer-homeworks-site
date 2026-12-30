import { Crumbs } from "@/components/ui";
import { meta, site } from "@/lib/site";

export const metadata = meta("Privacy", "What information Volunteer Homeworks collects through this website and how it is used.", "/privacy");

export default function Page() {
  return (
    <div className="wrap block prose">
      <Crumbs trail={[{ name: "Privacy", path: "/privacy" }]} />
      <h1>Privacy</h1>
      <p>Updated December 29, 2026</p>
      <h2>What we collect</h2>
      <p>When you use the estimate form, we receive what you type: your name, phone number, email address, town and the details of the job. If you came from the price page, we also get the jobs you picked there. If you add photos, they’re made smaller in your browser first, which also removes any location saved in them. This website doesn’t use advertising or tracking cookies.</p>
      <h2>How we use it</h2>
      <p>We use it to answer you, prepare an estimate and do the work. We don’t sell it.</p>
      <h2>Who handles it</h2>
      <p>The site is hosted by Vercel. Form messages are delivered by Resend to our Gmail inbox. Those companies process the information to provide their service, and the host keeps routine technical logs such as IP addresses.</p>
      <h2>Your choices</h2>
      <p>To ask what we have about you or to have it deleted, email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.tel}>{site.phone}</a>.</p>
    </div>
  );
}
