import { FTC_DISCLOSURE, type Partner } from "@/data/partners";

export function PartnerCards({
  partners,
  heading = "Trusted Next Steps (Partner)",
}: {
  partners: Partner[];
  heading?: string;
}) {
  if (!partners.length) return null;

  return (
    <section aria-labelledby="partner-heading" style={{ marginTop: 24 }}>
      <h2 id="partner-heading">{heading}</h2>
      <p style={{ color: "var(--ink-muted)" }}>
        These links appear after the coaching, never during 911, roadside, or
        scam-in-progress screens. {FTC_DISCLOSURE} Disclosure required by FTC 16
        CFR § 255.5.
      </p>
      <div className="card-grid">
        {partners.map((partner) => (
          <article key={partner.id} className="wingman-card">
            <h3>{partner.name}</h3>
            <p>{partner.blurb}</p>
            <p style={{ color: "var(--ink-muted)", fontSize: "1rem" }}>{FTC_DISCLOSURE}</p>
            <a className="btn btn-secondary" href={partner.url} rel="sponsored noopener noreferrer" target="_blank">
              Visit {partner.name}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
