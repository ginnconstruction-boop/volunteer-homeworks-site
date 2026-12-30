import Link from "next/link";
import { Crumbs } from "@/components/ui";
import { postScene, Scene, serviceScene, tone, type SceneName } from "@/components/scenes";
import { jobRange, jobs } from "@/lib/estimate";
import type { posts } from "@/lib/posts";
import type { Service } from "@/lib/site";

type Trail = { name: string; path: string }[];

/** The colored band with a picture at the top of every inside page. */
export function PageHead({ trail, title, lead, scene, children }: { trail: Trail; title: string; lead?: string; scene: SceneName; children?: React.ReactNode }) {
  return (
    <div className="head"><div className="wrap head-row">
      <div className="head-text"><Crumbs trail={trail} /><h1>{title}</h1>{lead ? <p className="lead">{lead}</p> : null}{children}</div>
      <div className="head-art"><div className={tone[scene]}><Scene name={scene} /></div></div>
    </div></div>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  const scene = serviceScene[s.slug];
  const first = jobs.find((j) => j.service === s.slug && j.hours);
  return (
    <li className="card"><Link href={`/services/${s.slug}`}>
      <span className={`card-art ${tone[scene]}`}><Scene name={scene} /></span>
      <span className="card-text"><strong>{s.name}</strong><span>{s.jobs.slice(0, 3).map((j, i) => (i && !/^[A-Z]{2}/.test(j) ? j[0].toLowerCase() + j.slice(1) : j)).join(", ")}</span>
        {first ? <span className="card-price">{first.name}: <b>{jobRange(first)}</b></span> : null}</span>
    </Link></li>
  );
}

export const AskCard = () => <li className="card card-ask"><Link href="/contact"><strong>Something else?</strong><span>Describe it or send photos. We’ll tell you if it’s one for us.</span><span className="btn btn-gold">Ask about a job</span></Link></li>;

export function PostCard({ p, big }: { p: (typeof posts)[number]; big?: boolean }) {
  const scene = postScene[p.slug];
  return (
    <li className={big ? "card card-big" : "card"}><Link href={`/blog/${p.slug}`}>
      <span className={`card-art ${tone[scene]}`}><Scene name={scene} /></span>
      <span className="card-text"><strong>{p.title}</strong><span>{p.description}</span></span>
    </Link></li>
  );
}
