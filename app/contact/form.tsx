"use client";

import { useActionState } from "react";
import { sendRequest, type FormState } from "./actions";

export function ContactForm({ options, picked, priced }: { options: string[]; picked: string[]; priced: { raw: string[]; lines: string[]; range: string | null } | null }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendRequest, { status: "idle", attempt: 0 });
  if (state.status === "sent") return <div className="paper" role="status"><h2>Request sent</h2><p>Your list is on its way to us. To add photos, email them to volunteerhomeworks@gmail.com.</p></div>;
  const v = state.values ?? {};
  const jobs = state.jobs ?? picked;
  return (
    <form className="paper" action={action} key={state.attempt}>
      <h2>Your repair list</h2>
      {state.message ? <p className="error" role="alert">{state.message}</p> : null}
      {priced ? (
        <div className="priced">
          <h3>From your price range</h3>
          <ul>{priced.lines.map((l) => <li key={l}>{l}</li>)}</ul>
          <p>{priced.range ? `${priced.range}, labor only` : "We’ll talk through the price"}. <a href="/instant-estimate">Start the list again</a></p>
          {priced.raw.map((r) => <input key={r} type="hidden" name="item" value={r} />)}
        </div>
      ) : null}
      <fieldset><legend>{priced ? "Anything else?" : "What needs fixing?"}</legend>{options.map((o) => <label key={o}><input type="checkbox" name="job" value={o} defaultChecked={jobs.includes(o)} /><span>{o}</span></label>)}</fieldset>
      <label className="field">Describe the job<textarea name="details" rows={5} maxLength={4000} defaultValue={v.details} /></label>
      <label className="field">Name<input name="name" autoComplete="name" required maxLength={100} defaultValue={v.name} /></label>
      <div className="pair">
        <label className="field">Phone<input name="phone" type="tel" autoComplete="tel" maxLength={40} defaultValue={v.phone} /></label>
        <label className="field">Email<input name="email" type="email" autoComplete="email" maxLength={200} defaultValue={v.email} /></label>
      </div>
      <p className="hint">Give us at least one way to reach you.</p>
      <label className="field">Town or neighborhood<input name="town" autoComplete="address-level2" maxLength={100} defaultValue={v.town} /></label>
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn btn-navy" type="submit" disabled={pending}>{pending ? "Sending" : "Send request"}</button>
    </form>
  );
}
