import type { Metadata } from "next";
import Link from "next/link";
import { Guardrail } from "@/components/Guardrail";
import { MedicalFlow } from "@/components/MedicalFlow";
import { NotePad } from "@/components/NotePad";
import { PartnerCards } from "@/components/PartnerCards";
import { getCategoryBySlug } from "@/data/categories";
import { getPartnersForCategory } from "@/data/partners";
import { MEDICAL_LINE } from "@/lib/site";

const category = getCategoryBySlug("medical")!;

export const metadata: Metadata = {
  title: "Medical",
  description:
    "Prepare for a doctor visit, health insurance questions, and senior care. WingmanAI helps you prepare. Your doctor makes the diagnosis.",
  alternates: { canonical: "/category/medical" },
};

export default function MedicalPage() {
  const partners = getPartnersForCategory({
    clusterId: category.clusterId,
    slug: category.slug,
  });

  return (
    <div className="page-wrap">
      <p>
        <Link href="/">Home</Link> &gt; Medical
      </p>
      <h1 style={{ fontSize: "1.75rem", marginTop: 0 }}>Medical</h1>
      <p className="guardrail">{MEDICAL_LINE}</p>
      <Guardrail />

      <section className="wingman-card" style={{ margin: "16px 0" }}>
        <h2>Three subtopics</h2>
        {category.subtopics.map((subtopic) => (
          <div key={subtopic} className="subtopic-row">
            <span className="subtopic-dot" aria-hidden="true" />
            {subtopic}
          </div>
        ))}
      </section>

      <MedicalFlow />

      <div style={{ marginTop: 16 }}>
        <NotePad slug="medical" label="Medical notes on this device" />
      </div>

      <PartnerCards partners={partners} />
    </div>
  );
}
