"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Photos } from "@/components/photos";
import { sendRequest, type FormState } from "./actions";

export function ContactForm({ options, picked, priced, quote = false }: { quote?: boolean; options: string[]; picked: string[]; priced: { raw: string[]; lines: string[]; summary: string } | null }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendRequest, { status: "idle", attempt: 0 });
  const [photos, setPhotos] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const top = useRef<HTMLDivElement & HTMLParagraphElement>(null);
  // The form gets shorter once it sends, so bring the result (or the error) back into view.
  useEffect(() => {
    if (state.status === "idle") return;
    top.current?.scrollIntoView({ block: "center" });
    top.current?.focus({ preventScroll: true });
  }, [state]);
  if (state.status === "sent") return <div className="paper sent" role="status" ref={top} tabIndex={-1}><h2>Request sent</h2><p>{quote ? "Your details are" : "Your list is"} on the way to us. To add more photos, email them to volunteerhomeworks@gmail.com.</p></div>;
  const v = state.values ?? {};
  const jobs = state.jobs ?? picked;
  return (
    <form className="paper" action={action} key={state.attempt}>
      <h2>{quote ? "Get a price quote" : "Your repair list"}</h2>
      {state.message ? <p className="error" role="alert" ref={top} tabIndex={-1}>{state.message}</p> : null}
      {priced ? (
        <div className="priced">
          <h3>From your price range</h3>
          <ul>{priced.lines.map((l) => <li key={l}>{l}</li>)}</ul>
          <p>{priced.summary}. <a href="/instant-estimate">Start the list again</a></p>
          {priced.raw.map((r) => <input key={r} type="hidden" name="item" value={r} />)}
        </div>
      ) : null}
      {quote ? picked.map((p) => <input key={p} type="hidden" name="job" value={p} />) : <fieldset><legend>{priced ? "Anything else?" : "What needs fixing?"}</legend>{options.map((o) => <label key={o}><input type="checkbox" name="job" value={o} defaultChecked={jobs.includes(o)} /><span>{o}</span></label>)}</fieldset>}
      <label className="field">{quote ? "What needs to go, and where is it?" : "Describe the job"}<textarea name="details" rows={5} required={quote} maxLength={4000} defaultValue={v.details} /></label>
      <Photos photos={photos} onChange={setPhotos} onBusy={setBusy} />
      <label className="field">Name<input name="name" autoComplete="name" required maxLength={100} defaultValue={v.name} /></label>
      <div className="pair">
        <label className="field">Phone<input name="phone" type="tel" autoComplete="tel" maxLength={40} defaultValue={v.phone} /></label>
        <label className="field">Email<input name="email" type="email" autoComplete="email" maxLength={200} defaultValue={v.email} /></label>
      </div>
      <p className="hint">Give us at least one way to reach you.</p>
      <label className="field">Town or neighborhood<input name="town" autoComplete="address-level2" maxLength={100} defaultValue={v.town} /></label>
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn btn-navy" type="submit" disabled={pending || busy}>{busy ? "Preparing photos" : pending ? "Sending" : quote ? "Ask for a price" : "Send request"}</button>
    </form>
  );
}
