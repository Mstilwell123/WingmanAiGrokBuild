"use client";

import { useEffect, useState } from "react";
import { notesKey, readJson, writeJson } from "@/lib/storage";

export function NotePad({ slug, label = "Notes on this device" }: { slug: string; label?: string }) {
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setValue(readJson<string>(notesKey(slug), ""));
  }, [slug]);

  function save(next: string) {
    setValue(next);
    writeJson(notesKey(slug), next);
    setSaved(true);
  }

  return (
    <section className="wingman-card active-flow" aria-labelledby={`${slug}-notes`}>
      <h2 id={`${slug}-notes`}>{label}</h2>
      <p style={{ marginTop: 0, color: "var(--ink-muted)" }}>
        Saved only in this browser. Do not type Social Security, Medicare, bank,
        card numbers, passwords, or one-time codes.
      </p>
      <label htmlFor={`${slug}-notepad`} className="sr-only" style={{ position: "absolute", left: -9999 }}>
        {label}
      </label>
      <textarea
        id={`${slug}-notepad`}
        className="field"
        rows={5}
        value={value}
        onChange={(event) => save(event.target.value)}
        placeholder="Write what you want to remember…"
      />
      <p aria-live="polite" style={{ marginBottom: 0, color: "var(--ink-muted)" }}>
        {saved ? "Saved on this device." : "Notes stay on this device."}
      </p>
    </section>
  );
}
