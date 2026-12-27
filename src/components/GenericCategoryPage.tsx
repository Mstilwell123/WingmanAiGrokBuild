import Link from "next/link";
import { Guardrail } from "@/components/Guardrail";
import { NotePad } from "@/components/NotePad";
import { PartnerCards } from "@/components/PartnerCards";
import type { Category } from "@/data/categories";
import { getPartnersForCategory } from "@/data/partners";
import { coachingFor } from "@/lib/coaching";
import { MEDICAL_LINE } from "@/lib/site";

export function GenericCategoryPage({ category }: { category: Category }) {
  const pack = coachingFor(category);
  const urgent =
    category.safetyTag === "Scam / Urgent" || category.safetyTag === "High-Stakes / Urgent";
  const partners = getPartnersForCategory({
    clusterId: category.clusterId,
    slug: category.slug,
    urgentActive: false,
  });
  const medicalish = ["health-medical"].includes(category.clusterId);

  return (
    <div className="page-wrap">
      <p>
        <Link href="/">Home</Link> &gt; {category.name}
      </p>
      <h1 style={{ fontSize: "1.75rem", marginTop: 0 }}>{category.name}</h1>
      <p style={{ color: "var(--ink-muted)" }}>
        Category {category.number} · {category.cluster} · {category.status} · {category.safetyTag}
      </p>
      <Guardrail />
      {medicalish ? <p className="guardrail">{MEDICAL_LINE}</p> : null}
      {urgent ? (
        <div className="urgent-banner" style={{ margin: "12px 0" }}>
          <strong>Safety first.</strong> If someone wants money, secrecy, or account
          details right now, stop.{" "}
          <Link href="/scam-help">Open Scam help</Link>. If anyone is in danger, call 911.
        </div>
      ) : null}

      <section className="wingman-card active-flow" style={{ marginTop: 16 }}>
        <h2>Three subtopics</h2>
        {category.subtopics.map((subtopic) => (
          <div key={subtopic} className="subtopic-row">
            <span className="subtopic-dot" aria-hidden="true" />
            {subtopic}
          </div>
        ))}
      </section>

      <section className="wingman-card" style={{ marginTop: 16 }}>
        <h2>Preparation checklist</h2>
        <p>{pack.intro}</p>
        <ol>
          {pack.checklist.map((item) => (
            <li key={item} style={{ marginBottom: 8 }}>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className="wingman-card" style={{ marginTop: 16 }}>
        <h2>Questions to ask</h2>
        <ul>
          {pack.questions.map((item) => (
            <li key={item} style={{ marginBottom: 8 }}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="wingman-card" style={{ marginTop: 16 }}>
        <h2>Watch-outs</h2>
        <ul>
          {pack.watchouts.map((item) => (
            <li key={item} style={{ marginBottom: 8 }}>
              {item}
            </li>
          ))}
        </ul>
        <p>{pack.humanRoute}</p>
      </section>

      <div style={{ marginTop: 16 }}>
        <NotePad slug={category.slug} />
      </div>

      <PartnerCards partners={partners} />
    </div>
  );
}
