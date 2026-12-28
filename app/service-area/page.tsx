import { AreaMap } from "@/components/area-map";
import { Crumbs, Cta } from "@/components/ui";
import { areas, meta } from "@/lib/site";

export const metadata = meta("Service Area: Hendersonville, Nashville & Nearby", "Where Volunteer Homeworks does small repairs: Hendersonville, Gallatin, East Nashville, Woodbine, Antioch, Hillsboro, Mt. Juliet, Franklin and more.", "/service-area");

export default function Page() {
  return (
    <>
      <div className="wrap page-head"><Crumbs trail={[{ name: "Service area", path: "/service-area" }]} /><h1>Where we work</h1><p className="lead">Based in Hendersonville, working across Nashville and Middle Tennessee.</p></div>
      <div className="wrap block split area">
        <div>{areas.map((a) => <section key={a.name}><h2>{a.name}</h2><p>{a.note}</p><ul className="towns">{a.towns.map((t) => <li key={t}>{t}</li>)}</ul></section>)}</div>
        <AreaMap />
      </div>
      <section className="tint"><div className="wrap block prose"><h2>Don’t see your town?</h2><p>Call or send your address with the repair list, and we’ll tell you if we can get there.</p></div></section>
      <Cta />
    </>
  );
}
