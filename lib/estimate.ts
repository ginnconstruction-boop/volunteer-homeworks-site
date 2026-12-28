// Instant estimate prices. To change a price, edit the hours here; every page and the form email use this list.
const RATE = 85; // dollars per hour, labor only
export const MINIMUM = 150; // once per visit
export const CALL_ABOVE = 1500; // bigger lists get a call instead of a number
const MAX_QTY = 10;

export type Job = { id: string; name: string; many: string; hours: [low: number, high: number] | null; /* null = priced from a photo */ includes: string; service: string };

export const groups: { name: string; jobs: Job[] }[] = [
  {
    name: "Walls and painting",
    jobs: [
      { id: "drywall-patch", name: "Patch a small drywall hole", many: "holes", hours: [2, 4], includes: "Up to about the size of a doorknob, ready for paint", service: "drywall-repair" },
      { id: "paint-wall", name: "Paint one wall", many: "walls", hours: [2, 4], includes: "One bedroom-size wall, standard ceiling height", service: "interior-painting" },
      { id: "paint-room", name: "Paint a bedroom", many: "rooms", hours: [6, 10], includes: "About 12 by 12 feet, walls only", service: "interior-painting" },
    ],
  },
  {
    name: "Fixtures, new for old",
    jobs: [
      { id: "ceiling-fan", name: "Replace a ceiling fan", many: "fans", hours: [1.5, 3], includes: "Where a fan hangs now, standard ceiling height", service: "ceiling-fan-light-replacement" },
      { id: "light", name: "Replace a light fixture", many: "lights", hours: [1, 2], includes: "Where a light is now, standard ceiling height", service: "ceiling-fan-light-replacement" },
      { id: "toilet", name: "Replace a toilet", many: "toilets", hours: [2, 3], includes: "Same spot, sound floor, working shutoff valve", service: "toilet-faucet-sink-replacement" },
      { id: "faucet", name: "Replace a faucet", many: "faucets", hours: [1.5, 2.5], includes: "Kitchen or bathroom sink, working shutoff valves", service: "toilet-faucet-sink-replacement" },
    ],
  },
  {
    name: "Doors, shelves and caulk",
    jobs: [
      { id: "sticking-door", name: "Fix a sticking door", many: "doors", hours: [1, 2], includes: "Adjusting the hinges, latch or edge of an inside door", service: "door-trim-repair" },
      { id: "shelves-mirror", name: "Hang shelves or a mirror", many: "pieces", hours: [1, 2.5], includes: "One set of shelves or one mirror", service: "shelf-mirror-hardware-installation" },
      { id: "tub-caulk", name: "Recaulk a tub or shower", many: "tubs or showers", hours: [1.5, 2.5], includes: "Old caulk removed, new caulk run", service: "caulking-weatherproofing" },
    ],
  },
  {
    name: "TV mounting",
    jobs: [
      { id: "tv-small", name: "Mount a TV up to 55 inches", many: "TVs", hours: [1.5, 2.5], includes: "On drywall over wood studs, with your mount", service: "tv-mounting" },
      { id: "tv-large", name: "Mount a TV from 56 to 75 inches", many: "TVs", hours: [2, 3], includes: "On drywall over wood studs, with your mount", service: "tv-mounting" },
      { id: "tv-masonry", name: "Mount a TV on brick or stone", many: "TVs", hours: null, includes: "Any size. The wall decides how long it takes", service: "tv-mounting" },
    ],
  },
  {
    name: "Outside",
    jobs: [
      { id: "gate", name: "Fix a sagging gate", many: "gates", hours: [1.5, 3], includes: "One wooden gate, posts still solid", service: "deck-fence-gate-repair" },
      { id: "deck-boards", name: "Replace deck boards", many: "sets of 5 boards", hours: [2, 3.5], includes: "Up to 5 boards, frame underneath still sound", service: "deck-fence-gate-repair" },
    ],
  },
];

export const jobs = groups.flatMap((g) => g.jobs);

export type Picked = { job: Job; qty: number };

/** Reads "ceiling-fan:2" style values. Unknown jobs and odd quantities are dropped, so a made-up link can't make a price. */
export function readItems(raw: string[]): Picked[] {
  const qty = new Map<string, number>();
  for (const r of raw.slice(0, 40)) {
    const [id, n = ""] = r.split(":");
    if (/^\d{1,2}$/.test(n) && Number(n) > 0) qty.set(id, Math.min(Number(n), MAX_QTY));
  }
  return jobs.filter((j) => qty.has(j.id)).map((job) => ({ job, qty: qty.get(job.id)! }));
}

const dollars = (hours: number) => Math.max(MINIMUM, Math.ceil((hours * RATE) / 5) * 5);

export function estimate(items: Picked[]) {
  const hours = (i: 0 | 1) => items.reduce((sum, { job, qty }) => sum + (job.hours ? job.hours[i] * qty : 0), 0);
  const low = dollars(hours(0));
  const high = dollars(hours(1));
  return { low, high, call: high > CALL_ABOVE, priced: items.some((i) => i.job.hours), photo: items.some((i) => !i.job.hours) };
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
export const range = ({ low, high }: { low: number; high: number }) => (low === high ? money(low) : `${money(low)} to ${money(high)}`);
export const jobRange = (job: Job) => (job.hours ? range(estimate([{ job, qty: 1 }])) : "Priced from a photo");
/** One line for the request form and the email. */
export const summary = (t: ReturnType<typeof estimate>) => (t.call ? "Price to be talked through" : !t.priced ? "To be priced from a photo" : `${range(t)}, labor only${t.photo ? ", plus the brick or stone TV, to be priced from a photo" : ""}`);
export const itemText = ({ job, qty }: Picked) => (qty > 1 ? `${job.name}, ${qty} ${job.many}` : job.name);
export const maxQty = MAX_QTY;
