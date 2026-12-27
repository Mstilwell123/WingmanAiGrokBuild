"use client";

import Link from "next/link";
import { useState } from "react";
import { Guardrail } from "@/components/Guardrail";

type Path = "start" | "active" | "sent" | "danger" | "lockout" | "safe";

export default function ScamHelpPage() {
  const [path, setPath] = useState<Path>("start");

  return (
    <div className="page-wrap">
      <p>
        <Link href="/">Home</Link> &gt; Scam help
      </p>
      <h1 style={{ fontSize: "1.75rem", marginTop: 0 }}>Scam check</h1>
      <Guardrail />

      {path === "start" ? (
        <section className="wingman-card active-flow" style={{ marginTop: 16 }}>
          <h2>What is happening right now?</h2>
          <p>Pick the closest match. This first screen works without an account.</p>
          <div style={{ display: "grid", gap: 10 }}>
            <button className="btn btn-urgent btn-lg" type="button" onClick={() => setPath("danger")}>
              Someone is in danger
            </button>
            <button className="btn btn-primary btn-lg" type="button" onClick={() => setPath("active")}>
              Someone wants money, gift cards, bank details, or secrecy now
            </button>
            <button className="btn btn-secondary btn-lg" type="button" onClick={() => setPath("sent")}>
              Money was already sent
            </button>
            <button className="btn btn-secondary btn-lg" type="button" onClick={() => setPath("lockout")}>
              Lockout, shutoff, or elder abuse in progress
            </button>
            <button className="btn btn-secondary btn-lg" type="button" onClick={() => setPath("safe")}>
              I am checking something that already ended
            </button>
          </div>
        </section>
      ) : null}

      {path === "danger" ? (
        <section className="urgent-banner" style={{ marginTop: 16 }}>
          <h2>If anyone is in danger, please call 911</h2>
          <p>WingmanAI stops coaching here. Call 911 from a phone you trust.</p>
          <a className="btn btn-urgent btn-lg" href="tel:911">
            Call 911
          </a>
        </section>
      ) : null}

      {path === "active" || path === "sent" ? (
        <section className="urgent-banner" style={{ marginTop: 16 }}>
          <h2>Stop. Do not send anything more.</h2>
          <p>Exit line: “I don’t do business on calls I didn’t start.” Then hang up.</p>
          <p>
            AARP Fraud Watch Network Helpline:{" "}
            <a href="tel:18779083360">877-908-3360</a>
          </p>
          <p>
            Tell a trusted person if you want to. WingmanAI contacts no one for you.
          </p>
          {path === "sent" ? (
            <>
              <p>Contact your bank or payment company quickly from a known number.</p>
              <p>
                Report:{" "}
                <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noreferrer">
                  FTC ReportFraud
                </a>{" "}
                and{" "}
                <a href="https://www.ic3.gov/" target="_blank" rel="noreferrer">
                  FBI IC3
                </a>
                .
              </p>
            </>
          ) : null}
          <a className="btn btn-primary btn-lg" href="tel:18779083360">
            Call AARP helpline
          </a>
        </section>
      ) : null}

      {path === "lockout" ? (
        <section className="urgent-banner" style={{ marginTop: 16 }}>
          <h2>Get a named human route</h2>
          <p>If anyone is in danger, call 911.</p>
          <ul>
            <li>Lockout or shutoff: local legal aid, and police non-emergency if you are locked out.</li>
            <li>Elder abuse: Adult Protective Services, or the long-term care ombudsman for a care home.</li>
          </ul>
        </section>
      ) : null}

      {path === "safe" ? (
        <section className="wingman-card" style={{ marginTop: 16 }}>
          <h2>You can keep checking</h2>
          <p>Smart people check first. Browse scam categories when you are safe.</p>
          <Link className="btn btn-primary" href="/#cluster-phone-scams">
            Browse scam categories
          </Link>
        </section>
      ) : null}

      {path !== "start" ? (
        <p style={{ marginTop: 16 }}>
          <button className="btn btn-secondary" type="button" onClick={() => setPath("start")}>
            Back to scam check
          </button>
        </p>
      ) : null}
    </div>
  );
}
