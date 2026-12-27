import type { Metadata } from "next";
import Link from "next/link";
import { HomeBrowser } from "@/components/HomeBrowser";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "WingmanAI — check a high-stakes moment before you decide",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="page-wrap">
      <h1 style={{ fontSize: "1.5rem", margin: "4px 0 6px" }}>
        A calm coach before you sign, pay, or decide
      </h1>
      <p style={{ marginTop: 0, maxWidth: "65ch" }}>
        Browse 85 situations, prepare questions, and keep notes on this device.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "8px 0 12px" }}>
        <Link className="btn btn-primary btn-lg" href="/category/car-accident-scene-capture">
          Car accident and scene capture
        </Link>
        <Link className="btn btn-urgent btn-lg" href="/scam-help">
          Scam urgent help
        </Link>
      </div>
      <HomeBrowser />
    </div>
  );
}
