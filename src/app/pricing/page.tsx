import type { Metadata } from "next";
import { FTC_DISCLOSURE } from "@/data/partners";

export const metadata: Metadata = {
  title: "Pricing",
  description: "WingmanAI subscription checkout. Affiliate links are disclosed under FTC 16 CFR § 255.5.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  const checkout = process.env.NEXT_PUBLIC_WHOP_CHECKOUT_URL;

  return (
    <div className="page-wrap">
      <h1 style={{ fontSize: "1.75rem" }}>Pricing</h1>
      <p>
        Coaching pages stay usable without an account. A paid plan, when checkout
        is connected, supports the product. Partner links are separate and always
        disclosed.
      </p>
      <section className="wingman-card active-flow">
        <h2>WingmanAI membership</h2>
        <p>
          One calm place for category coaching, local notes, and worked flows for
          medical visits and car-accident capture.
        </p>
        {checkout ? (
          <a className="btn btn-primary btn-lg" href={checkout} rel="noopener noreferrer">
            Continue to checkout
          </a>
        ) : (
          <p className="guardrail" role="status">
            Checkout link coming soon. Set NEXT_PUBLIC_WHOP_CHECKOUT_URL to enable
            Whop checkout.
          </p>
        )}
      </section>
      <section className="wingman-card" style={{ marginTop: 16 }}>
        <h2>Affiliate disclosure</h2>
        <p>{FTC_DISCLOSURE}</p>
        <p>
          FTC 16 CFR § 255.5 requires a clear disclosure when a commission could
          affect how a recommendation is weighed. Partner cards appear only after
          coaching, never on 911, roadside, or scam-in-progress screens. WingmanAI
          does not take attorney referral fees.
        </p>
      </section>
    </div>
  );
}
