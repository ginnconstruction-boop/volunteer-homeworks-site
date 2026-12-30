"use client";

import { useEffect, useState } from "react";

export const MAX_PHOTOS = 4;

/** Shrinks a photo in the browser so it can be emailed. Redrawing it also drops the location a phone saves in the file. */
async function shrink(file: File, n: number): Promise<File> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  for (const quality of [0.8, 0.6, 0.4]) {
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
    if (blob && blob.size <= 900_000) return new File([blob], `photo-${n}.jpg`, { type: "image/jpeg" });
  }
  throw new Error("too big");
}

export function Photos({ photos, onChange, onBusy }: { photos: File[]; onChange: (p: File[]) => void; onBusy: (b: boolean) => void }) {
  const [ready, setReady] = useState(false); // the shrinking needs JavaScript, so the field appears once it runs
  const [note, setNote] = useState("");
  useEffect(() => setReady(true), []);
  if (!ready) return null;

  async function pick(list: FileList | null) {
    const files = [...(list ?? [])];
    if (!files.length) return;
    onBusy(true);
    const done: File[] = [];
    let unread = 0;
    for (const f of files.slice(0, MAX_PHOTOS)) {
      try { done.push(await shrink(f, done.length + 1)); } catch { unread++; }
    }
    onChange(done);
    onBusy(false);
    setNote([
      done.length ? `${done.length} ${done.length === 1 ? "photo" : "photos"} ready to send.` : "",
      files.length > MAX_PHOTOS ? `Only the first ${MAX_PHOTOS} are included.` : "",
      unread ? `${unread} couldn’t be read. Please email ${unread === 1 ? "it" : "them"} instead.` : "",
    ].filter(Boolean).join(" "));
  }

  return (
    <label className="field">Photos, up to {MAX_PHOTOS}
      <input
        type="file" name="photo" accept="image/*" multiple
        ref={(el) => {
          // Puts the shrunk photos in the field, and back again if the form has to be corrected.
          if (!el) return;
          const files = new DataTransfer();
          photos.forEach((p) => files.items.add(p));
          el.files = files.files;
        }}
        onChange={(e) => pick(e.target.files)}
      />
      <span className="hint" role="status">{note || "Please leave out people and anything private."}</span>
    </label>
  );
}
