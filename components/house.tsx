"use client";

import Link from "next/link";
import { useState } from "react";
import { estimate, itemText, jobRange, jobs, range } from "@/lib/estimate";
import { site } from "@/lib/site";

const N = "#132740", D = "#0b1a2d", G = "#d9a441", W = "#fff", B = "#c08d3a", K = "#8f6522", L = "#b9c6d8", S = "#86a3c4", R = "#2c5282", E = "#0b1a2d";
// Where each button sits on the 720 by 600 picture.
const spots: { id: string; x: number; y: number }[] = [
  { id: "ceiling-fan", x: 200, y: 212 }, { id: "drywall-patch", x: 128, y: 304 }, { id: "paint-wall", x: 282, y: 304 }, { id: "tub-caulk", x: 392, y: 290 }, { id: "toilet", x: 505, y: 252 },
  { id: "tv-small", x: 166, y: 424 }, { id: "sticking-door", x: 296, y: 482 }, { id: "faucet", x: 452, y: 420 }, { id: "gate", x: 644, y: 484 },
];

function House({ on }: { on: (id: string) => boolean }) {
  const cls = (id: string) => (on(id) ? "fixed" : "broken");
  return (
    <svg viewBox="0 0 720 600" aria-hidden="true" focusable="false">
      <circle cx="640" cy="92" r="40" fill={G} /><path d="M20 118q8-28 36-20 14-28 42-8 30-4 26 28ZM500 60q6-20 26-14 10-20 30-6 22-2 18 20Z" fill="#25476f" />
      <path d="M-1600 556h4000v400h-4000Z" fill={E} />
      <path d="M36 420h12v138H36Z" fill={K} /><circle cx="42" cy="392" r="40" fill="#3a5f8c" /><circle cx="18" cy="430" r="26" fill="#2d4d75" />
      <path d="M470 70h38v90h-38Z" fill={R} /><path d="M464 62h50v14h-50Z" fill="#214067" />
      <path d="M50 186L325 34l275 152-12 18H62Z" fill={N} stroke={G} strokeWidth="9" strokeLinejoin="round" /><path d="M96 181L325 55l229 126" fill="none" stroke={W} strokeWidth="9" /><path d="M150 186L325 88l175 98Z" fill={W} /><path d="M302 128h20v20h-20ZM302 154h20v20h-20ZM328 154h20v20h-20Z" fill={N} /><path d="M328 128h20v20h-20Z" fill={G} />
      <path d="M84 190h482v370H84Z" fill={W} />
      {/* bedroom */}
      <path d="M96 200h238v168H96Z" fill="#f6dfa8" /><path className="wall" d="M96 200h238v168H96Z" fill="#9db6d3" opacity={on("paint-wall") ? 1 : 0} />
      <g className={`fan ${cls("ceiling-fan")}`}><path d="M197 200h6v22h-6Z" fill={N} /><path d="M138 226q62-10 124 0v9q-62-8-124 0Z" fill={B} /><path d="M188 220h24v18h-24Z" fill={N} /></g>
      {on("drywall-patch") ? null : <path d="M112 262l10 14-7 9 11 12-4 14" fill="none" stroke={N} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
      <path d="M176 318h128v50H176Z" fill={N} /><path d="M184 306h36v18h-36Z" fill={W} /><path d="M168 292h10v76h-10Z" fill={K} />
      {/* bathroom */}
      <path d="M346 200h208v168H346Z" fill="#dbe4ef" /><path d="M346 330h208v38H346Z" fill="#b9c6d8" />
      <path d="M358 316h104l-8 44q-2 8-12 8h-64q-10 0-12-8Z" fill={W} /><path d="M352 310h116v9H352Z" fill={W} /><path d="M354 308h112" stroke={on("tub-caulk") ? W : D} strokeWidth="5" strokeDasharray={on("tub-caulk") ? undefined : "9 8 3 6"} strokeLinecap="round" /><path d="M366 240v68M366 242h20" stroke={N} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M484 284h42v40h-42Z" fill={W} /><path d="M480 278h50v8h-50Z" fill={L} /><path d="M480 324h50q0 20-16 24l3 20h-24l3-20q-16-4-16-24Z" fill={W} />{on("toilet") ? null : <path d="M474 366q30-9 66 0Z" fill={S} />}
      {/* living room */}
      <path d="M96 380h272v178H96Z" fill="#f0cd82" /><path d="M106 516h132v42H106Z" fill={B} /><path d="M106 516h132v7H106Z" fill={K} />
      <g className={`tv ${cls("tv-small")}`}><path d="M118 444h108v66H118Z" fill={D} /><path d="M124 450h96v54h-96Z" fill={S} /><path d="M124 504v-14l24-18 18 14 20-24 34 30v12Z" fill={N} opacity=".6" /></g>
      <path d="M260 420h74v138h-74Z" fill={W} /><path d="M267 427h60v131h-60Z" fill={D} /><g className={`door ${cls("sticking-door")}`}><path d="M267 427h60v131h-60Z" fill={R} /><path d="M276 438h18v44h-18ZM300 438h18v44h-18ZM276 494h18v52h-18ZM300 494h18v52h-18Z" fill="#214067" /><circle cx="319" cy="490" r="4" fill={G} /></g>
      {/* kitchen */}
      <path d="M380 380h174v178H380Z" fill="#f7ecd2" /><path d="M380 490h174v10H380Z" fill={W} /><path d="M380 500h174v58H380Z" fill={N} /><path d="M390 510h46v48h-46ZM444 510h46v48h-46ZM498 510h46v48h-46Z" fill="#23446c" />
      <path d="M456 490v-24q0-14 13-14t13 14v5" stroke={D} strokeWidth="7" fill="none" strokeLinecap="round" />{on("faucet") ? null : <path className="drip" d="M482 474q-6 8 0 11 6-3 0-11Z" fill="#2c5282" />}<path d="M500 396h42v56h-42Z" fill={W} /><path d="M505 401h32v46h-32Z" fill={S} />
      {/* gate */}
      <path d="M572 470l8-9 8 9v88h-16ZM592 470l8-9 8 9v88h-16ZM696 470l8-9 8 9v88h-16Z" fill={W} /><path d="M568 484h44v7h-44ZM568 534h44v7h-44Z" fill={L} /><path d="M610 454h9v106h-9ZM684 454h9v106h-9Z" fill={N} />
      <g className={`gate ${cls("gate")}`}>{[621, 637, 653, 669].map((x) => <path key={x} d={`M${x} 474l6-8 7 8v78h-13Z`} fill={B} />)}<path d="M620 486h62v7h-62ZM620 534h62v7h-62Z" fill={K} /></g>
      {/* yard sign */}
      <path d="M20 500h6v64h-6ZM84 500h6v64h-6Z" fill={L} /><path d="M6 462h98v78H6Z" fill={W} stroke={G} strokeWidth="4" /><image href="/badge.webp" x="20" y="465" width="70" height="72" />
    </svg>
  );
}

export function HousePicker() {
  const [picked, setPicked] = useState<string[]>([]);
  const items = jobs.filter((j) => picked.includes(j.id)).map((job) => ({ job, qty: 1 }));
  const total = estimate(items);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <form className="picker" action="/contact">
      <div className="house">
        <House on={(id) => picked.includes(id)} />
        {spots.map(({ id, x, y }) => {
          const job = jobs.find((j) => j.id === id)!;
          const on = picked.includes(id);
          return (
            <button key={id} type="button" className="spot" aria-pressed={on} aria-label={`${job.name}, ${jobRange(job)}`} onClick={() => toggle(id)} style={{ left: `${x / 7.2}%`, top: `${y / 6}%` }}>
              <span aria-hidden="true">{on ? "✓" : "+"}</span><b aria-hidden="true">{job.name}<br />{jobRange(job)}</b>
            </button>
          );
        })}
      </div>
      <div className="tally">
        <div aria-live="polite" aria-atomic="true">
          {!items.length ? <p><strong>Tap what needs fixing.</strong> You’ll see a price range right away.</p>
            : total.call ? <p><strong>That’s a good-sized list.</strong> Let’s talk it through: <a href={site.tel}>{site.phone}</a></p>
            : <p><strong className="tally-sum">{range(total)}</strong> {items.length === 1 ? "for 1 job" : `for ${items.length} jobs`}, labor only. A range, not a quote.</p>}
          {items.length ? <p className="tally-list">{items.map((i, n) => (n ? itemText(i)[0].toLowerCase() + itemText(i).slice(1) : itemText(i))).join(", ")}</p> : null}
        </div>
        {items.map((i) => <input key={i.job.id} type="hidden" name="item" value={`${i.job.id}:1`} />)}
        {items.length ? <button className="btn btn-gold" type="submit">Send this list</button> : <Link className="btn btn-gold" href="/instant-estimate">See all prices</Link>}
      </div>
    </form>
  );
}
