import { PageHead, PostCard } from "@/components/blocks";
import { Cta } from "@/components/ui";
import { posts } from "@/lib/posts";
import { meta } from "@/lib/site";

export const metadata = meta("Home Repair Advice for Middle Tennessee", "Plain advice on small repairs, seasonal maintenance and rental turnovers for Middle Tennessee homes.", "/blog");

const shelves = [
  { name: "Around the house", slugs: ["why-is-my-door-sticking", "drywall-cracks-when-to-worry", "why-is-my-ceiling-fan-wobbling"] },
  { name: "Kitchen and bath", slugs: ["running-toilet-repair-or-replace", "when-to-recaulk-a-tub", "small-repairs-that-save-money"] },
  { name: "Outside", slugs: ["repair-or-replace-deck-boards", "how-to-fix-a-sagging-gate", "middle-tennessee-home-maintenance-checklist"] },
  { name: "Buying, selling and renting", slugs: ["home-inspection-repair-list-what-first", "rental-turnover-repair-planning"] },
];
const missing = posts.filter((p) => !shelves.some((s) => s.slugs.includes(p.slug))); // a new article always shows up somewhere

export default function Page() {
  return (
    <>
      <PageHead trail={[{ name: "Repair advice", path: "/blog" }]} title="Home repair advice" lead="What’s acting up? Find the problem, try the easy fix, and know when it’s time to call someone." scene="list" />
      <div className="wrap block shelves">
        {[...shelves, ...(missing.length ? [{ name: "More advice", slugs: missing.map((p) => p.slug) }] : [])].map((s) => (
          <section key={s.name}><h2>{s.name}</h2><ul className="cards cards-3">{s.slugs.map((slug) => <PostCard key={slug} p={posts.find((p) => p.slug === slug)!} />)}</ul></section>
        ))}
      </div>
      <Cta title="Rather have someone do it?" />
    </>
  );
}
