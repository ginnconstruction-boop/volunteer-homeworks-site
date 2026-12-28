"use server";

import { estimate, itemText, range, readItems } from "@/lib/estimate";
import { site } from "@/lib/site";

export type FormState = { status: "idle" | "sent" | "error"; message?: string; values?: Record<string, string>; jobs?: string[]; attempt: number };

export async function sendRequest(prev: FormState, data: FormData): Promise<FormState> {
  const get = (k: string, max: number) => String(data.get(k) ?? "").trim().slice(0, max);
  const values = { name: get("name", 100).replace(/[\r\n]+/g, " "), phone: get("phone", 40), email: get("email", 200), town: get("town", 100), details: get("details", 4000) };
  const jobs = data.getAll("job").map((j) => String(j).slice(0, 80)).slice(0, 20);
  const items = readItems(data.getAll("item").map(String)); // priced again here, never taken from the browser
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
  const priced = items.length ? ["Instant estimate shown to the customer:", ...items.map((i) => `- ${itemText(i)}`), total.call ? "Range: none shown, asked to call" : `Range: ${range(total)}, labor only`, ""] : [];
  const text = [`Name: ${values.name}`, `Phone: ${values.phone || "not given"}`, `Email: ${values.email || "not given"}`, `Town: ${values.town || "not given"}`, "", ...priced, "Repairs:", ...(jobs.length ? jobs.map((j) => `- ${j}`) : ["none ticked"]), "", "Details:", values.details || "none"].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [process.env.CONTACT_TO ?? site.email], subject: `Estimate request from ${values.name}`, text, ...(values.email ? { reply_to: values.email } : {}) }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) { console.error("Contact email failed", res.status); return fail(backup); }
    return { status: "sent", attempt };
  } catch {
    console.error("Contact email failed: network");
    return fail(backup);
  }
}
