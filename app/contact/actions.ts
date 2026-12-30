"use server";

import { estimate, itemText, readItems, summary } from "@/lib/estimate";
import { site } from "@/lib/site";

export type FormState = { status: "idle" | "sent" | "error"; message?: string; values?: Record<string, string>; jobs?: string[]; attempt: number };

export async function sendRequest(prev: FormState, data: FormData): Promise<FormState> {
  const get = (k: string, max: number) => String(data.get(k) ?? "").trim().slice(0, max);
  const values = { name: get("name", 100).replace(/[\r\n]+/g, " "), phone: get("phone", 40), email: get("email", 200), town: get("town", 100), details: get("details", 4000) };
  const jobs = data.getAll("job").map((j) => String(j).slice(0, 80)).slice(0, 20);
  const items = readItems(data.getAll("item").map(String)); // priced again here, never taken from the browser
  const photos: { filename: string; content: string; content_type: string }[] = [];
  for (const f of data.getAll("photo").slice(0, 4)) {
    if (typeof f === "string" || !f.size || f.size > 1_000_000) continue;
    const bytes = Buffer.from(await f.arrayBuffer());
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) photos.push({ filename: `photo-${photos.length + 1}.jpg`, content: bytes.toString("base64"), content_type: "image/jpeg" }); // real JPEGs only
  }
  const attempt = prev.attempt + 1;
  const fail = (message: string): FormState => ({ status: "error", message, values, jobs, attempt });

  if (get("website", 200)) return { status: "sent", attempt }; // hidden field that only bots fill in
  if (!values.name) return fail("Add your name so we know who to ask for.");
  if (!values.phone && !values.email) return fail("Add a phone number or an email address so we can reply.");
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return fail("Check the email address. It should look like name@example.com.");
  if (!values.details && !jobs.length && !items.length) return fail("Tick at least one repair or describe the job.");

  const key = process.env.ResendKey; // named this way in Vercel
  const from = process.env.CONTACT_FROM;
  const backup = `Your request was not sent. Please call ${site.phone} or email ${site.email}.`;
  if (!key || !from) return fail(backup);

  const total = estimate(items);
  const priced = items.length ? ["Instant estimate shown to the customer:", ...items.map((i) => `- ${itemText(i)}`), `Price: ${summary(total)}`, ""] : [];
  const text = [`Name: ${values.name}`, `Phone: ${values.phone || "not given"}`, `Email: ${values.email || "not given"}`, `Town: ${values.town || "not given"}`, "", ...priced, "Repairs:", ...(jobs.length ? jobs.map((j) => `- ${j}`) : ["none ticked"]), "", "Details:", values.details || "none", "", `Photos attached: ${photos.length}`].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [process.env.CONTACT_TO ?? site.email], subject: `Estimate request from ${values.name}`, text, ...(values.email ? { reply_to: values.email } : {}), ...(photos.length ? { attachments: photos } : {}) }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) { console.error("Contact email failed", res.status); return fail(backup); }
    return { status: "sent", attempt };
  } catch {
    console.error("Contact email failed: network");
    return fail(backup);
  }
}
