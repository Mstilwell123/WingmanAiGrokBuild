import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GenericCategoryPage } from "@/components/GenericCategoryPage";
import { categories, getCategoryBySlug } from "@/data/categories";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories
    .filter((category) => category.slug !== "medical" && category.slug !== "car-accident-scene-capture")
    .map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category" };
  return {
    title: category.name,
    description: `Prepare for ${category.name}: ${category.subtopics.join(", ")}. WingmanAI is an AI coach, not a lawyer or adviser.`,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  return <GenericCategoryPage category={category} />;
}
