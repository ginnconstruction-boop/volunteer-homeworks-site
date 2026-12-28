"use client";

import { useState } from "react";
import { estimate, groups, itemText, jobRange, jobs, maxQty, MINIMUM, range } from "@/lib/estimate";
import { site } from "@/lib/site";

export function Estimator() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const items = jobs.filter((j) => qty[j.id]).map((job) => ({ job, qty: qty[job.id] }));
  const total = estimate(items);
  const set = (id: string, n: number) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(maxQty, n)) }));
  return (
    <form className="wrap estimator" action="/contact">
      <div>
        {groups.map((g) => (
          <section key={g.name}>
            <h2>{g.name}</h2>
            <ul>
              {g.jobs.map((j) => {
                const n = qty[j.id] ?? 0;
                return (
                  <li key={j.id} className={n ? "on" : undefined}>
                    <div><h3>{j.name}</h3><p>{j.includes}</p><p className="alone">{jobRange(j)}{j.hours ? <span> on its own</span> : null}</p></div>
                    <div className="stepper" role="group" aria-label={j.name}>
                      <button type="button" onClick={() => set(j.id, n - 1)} disabled={!n} aria-label={`Remove one: ${j.name}`}>−</button>
                      <output>{n}</output>
                      <button type="button" onClick={() => set(j.id, n + 1)} disabled={n === maxQty} aria-label={`Add one: ${j.name}`}>+</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <div className="slip">
        <h2>Your price range</h2>
        <div aria-live="polite" aria-atomic="true">
          {!items.length ? <p>Add a job to see the range.</p> : total.call ? (
            <><p className="sum words">Let’s talk this one through</p><p>That’s a big list, and a call will get you a better number than a calculator. Call <a href={site.tel}>{site.phone}</a> or send us the list.</p></>
          ) : !total.priced ? (
            <><p className="sum words">We’ll price this from a photo</p><p>Send us the list, then email a photo of the wall to <a href={`mailto:${site.email}`}>{site.email}</a>.</p></>
          ) : (
            <><p className="sum">{range(total)}</p><p className="fine">Labor for one visit. Materials are extra. This is a range, not a quote.{total.photo ? " The brick or stone TV is extra, priced from a photo." : ""}</p></>
          )}
        </div>
        {items.length ? (
          <>
            <ul className="lines">{items.map((i) => <li key={i.job.id}>{itemText(i)}<input type="hidden" name="item" value={`${i.job.id}:${i.qty}`} /></li>)}</ul>
            <button className="btn btn-gold" type="submit">Send us this list</button>
            <button className="clear" type="button" onClick={() => setQty({})}>Clear the list</button>
          </>
        ) : <p className="fine">The ${MINIMUM} minimum covers the whole visit, so adding a small job can cost less than booking it alone.</p>}
      </div>
    </form>
  );
}
