"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Guardrail } from "@/components/Guardrail";
import { PartnerCards } from "@/components/PartnerCards";
import { getPartnersForCategory } from "@/data/partners";
import { ACCIDENT_KEY, TRUSTED_CONTACT_KEY, readJson, writeJson } from "@/lib/storage";

const WALKAROUND = [
  "Wide view of the intersection or road",
  "Both vehicles’ positions",
  "All 4 sides of the damage",
  "License plates",
  "Street signs and signals",
  "Skid marks and debris",
  "Weather and lighting",
];

const HOME_CHECKS = ["Door handles", "Doors", "Panel alignment", "Lights", "Leaks"];

type TrustedContact = { name: string; phone: string };

type FollowUp = { id: string; date: string; time: string; summary: string; createdAt: string };

type Incident = {
  createdAt: string;
  injurySafe: boolean;
  movedToSafety: boolean;
  checklist: Record<string, "done" | "skipped" | "">;
  otherDriverName: string;
  otherDriverPhone: string;
  license: string;
  insurer: string;
  policyNumber: string;
  plate: string;
  vin: string;
  vehicle: string;
  witnesses: string;
  officer: string;
  badge: string;
  caseNumber: string;
  towCompany: string;
  towPhone: string;
  gpsEnabled: boolean;
  gpsStamp: string;
  conversationNotes: string;
  consentDeclined: boolean;
  homeChecks: Record<string, boolean>;
  followUps: FollowUp[];
  updatedAt: string;
};

function emptyIncident(): Incident {
  const now = new Date().toISOString();
  return {
    createdAt: now,
    injurySafe: false,
    movedToSafety: false,
    checklist: Object.fromEntries(WALKAROUND.map((step) => [step, ""])),
    otherDriverName: "",
    otherDriverPhone: "",
    license: "",
    insurer: "",
    policyNumber: "",
    plate: "",
    vin: "",
    vehicle: "",
    witnesses: "",
    officer: "",
    badge: "",
    caseNumber: "",
    towCompany: "",
    towPhone: "",
    gpsEnabled: false,
    gpsStamp: "",
    conversationNotes: "",
    consentDeclined: false,
    homeChecks: Object.fromEntries(HOME_CHECKS.map((item) => [item, false])),
    followUps: [],
    updatedAt: now,
  };
}

type Step = "safety" | "scene" | "data" | "talk" | "home" | "packet";

export function CarAccidentFlow() {
  const [step, setStep] = useState<Step>("safety");
  const [hurt, setHurt] = useState<"unknown" | "yes" | "no">("unknown");
  const [incident, setIncident] = useState<Incident>(emptyIncident);
  const [contact, setContact] = useState<TrustedContact>({ name: "", phone: "" });
  const [recording, setRecording] = useState(false);
  const [recordError, setRecordError] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [packet, setPacket] = useState("");
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const videoPreviewRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const saved = readJson<Incident | null>(ACCIDENT_KEY, null);
    if (saved) setIncident({ ...emptyIncident(), ...saved });
    setContact(readJson<TrustedContact>(TRUSTED_CONTACT_KEY, { name: "", phone: "" }));
  }, []);

  function persist(next: Incident) {
    const stamped = { ...next, updatedAt: new Date().toISOString() };
    setIncident(stamped);
    writeJson(ACCIDENT_KEY, stamped);
  }

  function saveContact(next: TrustedContact) {
    setContact(next);
    writeJson(TRUSTED_CONTACT_KEY, next);
  }

  async function startRecording() {
    setRecordError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: true,
      });
      streamRef.current = stream;
      if (videoPreviewRef.current) {
        videoPreviewRef.current.srcObject = stream;
        await videoPreviewRef.current.play();
      }
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "video/webm" });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
      };
      mediaRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setRecordError(
        "Camera permission or hardware is not available. Use the fallback capture button to record or choose a video.",
      );
    }
  }

  function stopRecording() {
    mediaRef.current?.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    setRecording(false);
  }

  function onFallbackFile(file: File | undefined) {
    if (!file) return;
    setVideoUrl(URL.createObjectURL(file));
  }

  function toggleGps(enabled: boolean) {
    if (!enabled) {
      persist({ ...incident, gpsEnabled: false, gpsStamp: "" });
      return;
    }
    if (!navigator.geolocation) {
      persist({ ...incident, gpsEnabled: true, gpsStamp: "Location unavailable on this device." });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        persist({
          ...incident,
          gpsEnabled: true,
          gpsStamp: `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`,
        });
      },
      () => persist({ ...incident, gpsEnabled: true, gpsStamp: "Location permission denied." }),
    );
  }

  function buildPacket() {
    const payload = {
      builtAt: new Date().toISOString(),
      incident,
      trustedContactSaved: Boolean(contact.phone),
    };
    const text = [
      "WingmanAI Accident Packet",
      `Built: ${payload.builtAt}`,
      `Incident started: ${incident.createdAt}`,
      `Updated: ${incident.updatedAt}`,
      "",
      "Safety",
      `Moved to safety: ${incident.movedToSafety ? "yes" : "not marked"}`,
      "",
      "Walkaround",
      ...WALKAROUND.map((item) => `- ${item}: ${incident.checklist[item] || "not marked"}`),
      "",
      "Other driver and insurance",
      `Name: ${incident.otherDriverName}`,
      `Phone: ${incident.otherDriverPhone}`,
      `License: ${incident.license}`,
      `Insurer: ${incident.insurer}`,
      `Policy: ${incident.policyNumber}`,
      `Vehicle: ${incident.vehicle}`,
      `Plate: ${incident.plate}`,
      `VIN: ${incident.vin}`,
      `Witnesses: ${incident.witnesses}`,
      `Officer: ${incident.officer} badge ${incident.badge} case ${incident.caseNumber}`,
      `Tow: ${incident.towCompany} ${incident.towPhone}`,
      incident.gpsEnabled ? `GPS: ${incident.gpsStamp}` : "GPS: off",
      "",
      "Conversation notes",
      incident.conversationNotes || "(none)",
      "",
      "After you get home",
      ...HOME_CHECKS.map((item) => `- ${item}: ${incident.homeChecks[item] ? "checked" : "not checked"}`),
      "",
      "Follow-up log",
      ...(incident.followUps.length
        ? incident.followUps.map((entry) => `- ${entry.date} ${entry.time}: ${entry.summary}`)
        : ["(none)"]),
    ].join("\n");
    setPacket(text);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "wingmanai-accident-packet.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  const partners = useMemo(
    () =>
      getPartnersForCategory({
        clusterId: "cars-auto",
        slug: "car-accident-scene-capture",
      }),
    [],
  );

  const roadside = step !== "packet" && step !== "home";

  return (
    <div className="page-wrap">
      <Guardrail />

      {step === "safety" ? (
        <section className="urgent-banner" style={{ marginTop: 12 }}>
          <h2>Is anyone hurt?</h2>
          <p>If anyone is hurt or in danger, call 911 first.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button className="btn btn-urgent btn-lg" type="button" onClick={() => setHurt("yes")}>
              Someone is hurt
            </button>
            <button
              className="btn btn-primary btn-lg"
              type="button"
              onClick={() => {
                setHurt("no");
                persist({ ...incident, injurySafe: true });
              }}
            >
              No one is hurt
            </button>
          </div>
          {hurt === "yes" ? (
            <p>
              Call 911 now.{" "}
              <a className="btn btn-urgent btn-lg" href="tel:911">
                Call 911
              </a>
            </p>
          ) : null}
          {hurt === "no" ? (
            <>
              <label style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 48, marginTop: 12 }}>
                <input
                  type="checkbox"
                  checked={incident.movedToSafety}
                  onChange={(event) => persist({ ...incident, movedToSafety: event.target.checked })}
                  style={{ width: 22, height: 22 }}
                />
                We are out of traffic, hazards on, in a safer spot.
              </label>
              <button className="btn btn-primary btn-lg" type="button" onClick={() => setStep("scene")}>
                Continue to scene capture
              </button>
            </>
          ) : null}
        </section>
      ) : null}

      <section className="wingman-card active-flow" style={{ marginTop: 12 }}>
        <h2>Call My Wingman</h2>
        <p>Save a trusted contact on this device. You place the call. WingmanAI never auto-calls.</p>
        <label htmlFor="wingman-name">Trusted contact name</label>
        <input
          id="wingman-name"
          className="field"
          value={contact.name}
          onChange={(event) => saveContact({ ...contact, name: event.target.value })}
        />
        <label htmlFor="wingman-phone">Trusted contact phone</label>
        <input
          id="wingman-phone"
          className="field"
          inputMode="tel"
          autoComplete="tel"
          value={contact.phone}
          onChange={(event) => saveContact({ ...contact, phone: event.target.value })}
        />
        {contact.phone ? (
          <a className="btn btn-primary btn-lg" href={`tel:${contact.phone}`} style={{ marginTop: 10 }}>
            Call {contact.name || "My Wingman"}
          </a>
        ) : (
          <p>Add a phone number to enable the dialer button.</p>
        )}
      </section>

      {step === "scene" ? (
        <section className="wingman-card active-flow" style={{ marginTop: 16 }}>
          <h2>Scene video and safety first</h2>
          <p>
            Read aloud: <strong>I’m recording the scene for both of our insurance records.</strong>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {!recording ? (
              <button className="btn btn-primary btn-lg" type="button" onClick={startRecording}>
                Keep Camera Recording
              </button>
            ) : (
              <button className="btn btn-urgent btn-lg" type="button" onClick={stopRecording}>
                Stop recording
              </button>
            )}
          </div>
          {recording ? <p role="status">Recording… keep the phone aimed at the scene.</p> : null}
          {recordError ? <p>{recordError}</p> : null}
          <video ref={videoPreviewRef} muted playsInline style={{ width: "100%", marginTop: 10, background: "#000" }} />
          <label htmlFor="fallback-capture" style={{ display: "block", marginTop: 12 }}>
            Fallback: record or choose a video or photo
          </label>
          <input
            id="fallback-capture"
            type="file"
            accept="video/*,image/*"
            capture="environment"
            onChange={(event) => onFallbackFile(event.target.files?.[0])}
          />
          {videoUrl ? (
            <p>
              <a className="btn btn-secondary btn-lg" href={videoUrl} download="wingmanai-scene.webm">
                Save scene video
              </a>
            </p>
          ) : null}
          <h3>Walkaround checklist</h3>
          {WALKAROUND.map((item) => (
            <div key={item} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
              <span style={{ flex: "1 1 180px" }}>{item}</span>
              <button
                className="btn btn-secondary btn-lg"
                type="button"
                onClick={() =>
                  persist({
                    ...incident,
                    checklist: { ...incident.checklist, [item]: "done" },
                  })
                }
              >
                Covered
              </button>
              <button
                className="btn btn-secondary btn-lg"
                type="button"
                onClick={() =>
                  persist({
                    ...incident,
                    checklist: { ...incident.checklist, [item]: "skipped" },
                  })
                }
              >
                Couldn’t get this
              </button>
            </div>
          ))}
          <button className="btn btn-primary btn-lg" type="button" onClick={() => setStep("data")}>
            Next: insurance and driver data
          </button>
        </section>
      ) : null}

      {step === "data" ? (
        <section className="wingman-card active-flow" style={{ marginTop: 16 }}>
          <h2>Insurance, driver and witness data</h2>
          <p>Saved on this device with an automatic timestamp. GPS stamp stays off unless you turn it on.</p>
          {(
            [
              ["otherDriverName", "Other driver name"],
              ["otherDriverPhone", "Other driver phone"],
              ["license", "Driver’s license"],
              ["insurer", "Insurance company"],
              ["policyNumber", "Policy number"],
              ["vehicle", "Vehicle make and model"],
              ["plate", "Plate"],
              ["vin", "VIN"],
              ["witnesses", "Witness names and phones"],
              ["officer", "Responding officer"],
              ["badge", "Badge number"],
              ["caseNumber", "Case or report number"],
              ["towCompany", "Tow company"],
              ["towPhone", "Tow company phone"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} style={{ marginBottom: 10 }}>
              <label htmlFor={key}>{label}</label>
              <input
                id={key}
                className="field"
                value={incident[key]}
                onChange={(event) => persist({ ...incident, [key]: event.target.value })}
              />
            </div>
          ))}
          <label style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 48 }}>
            <input
              type="checkbox"
              checked={incident.gpsEnabled}
              onChange={(event) => toggleGps(event.target.checked)}
              style={{ width: 22, height: 22 }}
            />
            Optional GPS stamp (off by default)
          </label>
          {incident.gpsEnabled ? <p>GPS: {incident.gpsStamp || "Waiting for location…"}</p> : null}
          <p>Last saved: {incident.updatedAt}</p>
          <button className="btn btn-primary btn-lg" type="button" onClick={() => setStep("talk")}>
            Next: conversation and what to say
          </button>
        </section>
      ) : null}

      {step === "talk" ? (
        <section className="wingman-card active-flow" style={{ marginTop: 16 }}>
          <h2>Conversation and what to say</h2>
          <p>
            Recording rules differ by state. Some states allow recording when one person agrees.
            Others require everyone to agree. Say out loud: “I’m recording this conversation, is
            that okay?” If the other person says no, or you are not sure, stop recording the
            conversation and use notes. WingmanAI never suggests recording anyone secretly.
          </p>
          <p>Take a breath. You don’t have to decide anything here.</p>
          <button
            className="btn btn-secondary btn-lg"
            type="button"
            onClick={() => persist({ ...incident, consentDeclined: true })}
          >
            They objected — switch to notes
          </button>
          <article className="wingman-card" style={{ marginTop: 12 }}>
            <h3>Minimizing damage</h3>
            <p>If they say it is just a scratch or a $2 fix:</p>
            <p>
              <strong>I’m not estimating damage at the roadside; I’ll have a shop look at it.</strong>
            </p>
          </article>
          <article className="wingman-card" style={{ marginTop: 12 }}>
            <h3>Pushing to skip insurance</h3>
            <p>
              <strong>I always exchange insurance info so everything is documented cleanly.</strong>
            </p>
          </article>
          <article className="wingman-card" style={{ marginTop: 12 }}>
            <h3>Intimidation, rushing, or blame-shifting</h3>
            <p>
              <strong>
                Let’s stick to exchanging license and insurance details — we don’t need to argue
                fault here.
              </strong>
            </p>
          </article>
          <label htmlFor="conversation-notes">After-conversation notes</label>
          <textarea
            id="conversation-notes"
            className="field"
            rows={4}
            value={incident.conversationNotes}
            onChange={(event) => persist({ ...incident, conversationNotes: event.target.value })}
          />
          <button className="btn btn-primary btn-lg" type="button" onClick={() => setStep("home")}>
            After you get home
          </button>
        </section>
      ) : null}

      {step === "home" ? (
        <section className="wingman-card active-flow" style={{ marginTop: 16 }}>
          <h2>After you get home</h2>
          <p>Check delayed damage calmly, then log any later call if the story changes.</p>
          {HOME_CHECKS.map((item) => (
            <label key={item} style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 48 }}>
              <input
                type="checkbox"
                checked={Boolean(incident.homeChecks[item])}
                onChange={(event) =>
                  persist({
                    ...incident,
                    homeChecks: { ...incident.homeChecks, [item]: event.target.checked },
                  })
                }
                style={{ width: 22, height: 22 }}
              />
              {item}
            </label>
          ))}
          <FollowUpForm
            onAdd={(entry) => persist({ ...incident, followUps: [...incident.followUps, entry] })}
          />
          <ul>
            {incident.followUps.map((entry) => (
              <li key={entry.id}>
                {entry.date} {entry.time}: {entry.summary}
              </li>
            ))}
          </ul>
          <button className="btn btn-primary btn-lg" type="button" onClick={() => setStep("packet")}>
            Go to accident packet
          </button>
        </section>
      ) : null}

      {step === "packet" ? (
        <section className="wingman-card active-flow" style={{ marginTop: 16 }}>
          <h2>Build accident packet</h2>
          <p>The packet is created only when you tap. Nothing is sent unless you share it yourself.</p>
          <button className="btn btn-primary btn-lg" type="button" onClick={buildPacket}>
            One-tap Build Accident Packet
          </button>
          {packet ? (
            <>
              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  background: "var(--bg-tint)",
                  padding: 12,
                  borderRadius: 12,
                  overflowX: "auto",
                }}
              >
                {packet}
              </pre>
              <button className="btn btn-secondary btn-lg" type="button" onClick={() => window.print()}>
                Print summary
              </button>
            </>
          ) : null}
          <PartnerCards partners={partners} />
        </section>
      ) : null}

      {roadside ? (
        <p className="guardrail" style={{ marginTop: 16 }}>
          Partner cards stay off these roadside screens. Finish capture first.
        </p>
      ) : null}

      {step !== "safety" ? (
        <p style={{ marginTop: 12 }}>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() =>
              setStep(
                step === "scene"
                  ? "safety"
                  : step === "data"
                    ? "scene"
                    : step === "talk"
                      ? "data"
                      : step === "home"
                        ? "talk"
                        : "home",
              )
            }
          >
            Back
          </button>
        </p>
      ) : null}
    </div>
  );
}

function FollowUpForm({ onAdd }: { onAdd: (entry: FollowUp) => void }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [summary, setSummary] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!summary.trim()) return;
        onAdd({
          id: crypto.randomUUID(),
          date,
          time,
          summary,
          createdAt: new Date().toISOString(),
        });
        setSummary("");
      }}
      style={{ marginTop: 12 }}
    >
      <h3>Follow-up call / story-flip log</h3>
      <label htmlFor="fu-date">Date</label>
      <input id="fu-date" className="field" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <label htmlFor="fu-time">Time</label>
      <input id="fu-time" className="field" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      <label htmlFor="fu-summary">Summary</label>
      <textarea
        id="fu-summary"
        className="field"
        rows={3}
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
      />
      <button className="btn btn-secondary btn-lg" type="submit" style={{ marginTop: 8 }}>
        Save follow-up
      </button>
    </form>
  );
}
