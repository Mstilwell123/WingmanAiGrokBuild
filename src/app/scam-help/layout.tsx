import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scam help",
  description:
    "If a scam is happening now, stop, send nothing more, and call the AARP Fraud Watch Network Helpline at 877-908-3360.",
  alternates: { canonical: "/scam-help" },
};

export default function ScamHelpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
