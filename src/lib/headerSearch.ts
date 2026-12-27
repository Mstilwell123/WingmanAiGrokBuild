import { categories, type Category } from "@/data/categories";

export type HeaderSearchResult = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  seeded: boolean;
};

type IndexedItem = HeaderSearchResult & {
  kind: "seed" | "category" | "subtopic";
  titleNorm: string;
  haystack: string;
  related: string[];
};

const RESULT_LIMIT = 8;

const SEEDED_ITEMS: IndexedItem[] = [
  {
    id: "seed-doctor-appointment",
    title: "Doctor appointment",
    subtitle: "Medical · Doctor visit",
    href: "/category/medical",
    seeded: true,
    kind: "seed",
    titleNorm: "doctor appointment",
    haystack: "doctor appointment medical doctor visit physician checkup",
    related: ["doctor", "physician", "checkup"],
  },
  {
    id: "seed-hospital-appointment",
    title: "Hospital appointment",
    subtitle: "Medical · Doctor visit & bills",
    href: "/category/medical",
    seeded: true,
    kind: "seed",
    titleNorm: "hospital appointment",
    haystack: "hospital appointment medical doctor visit bills er emergency",
    related: ["hospital", "er"],
  },
  {
    id: "seed-medical",
    title: "Medical",
    subtitle: "Health and Medical Care",
    href: "/category/medical",
    seeded: true,
    kind: "seed",
    titleNorm: "medical",
    haystack: "medical health and medical care doctor hospital",
    related: ["health", "doctor", "hospital"],
  },
  {
    id: "seed-car-accident",
    title: "Car accident",
    subtitle: "Scene capture, 911 check & evidence",
    href: "/category/car-accident-scene-capture",
    seeded: true,
    kind: "seed",
    titleNorm: "car accident",
    haystack: "car accident scene capture 911 check evidence crash wreck",
    related: ["accident", "crash", "wreck", "911"],
  },
  {
    id: "seed-attorney",
    title: "Attorney",
    subtitle: "Choosing a lawyer or trusted adviser",
    href: "/category/trusted-professionals",
    seeded: true,
    kind: "seed",
    titleNorm: "attorney",
    haystack: "attorney lawyer trusted adviser trusted professionals",
    related: ["lawyer", "counsel", "adviser", "advisor"],
  },
];

const RELATED_BY_SLUG: Record<string, string[]> = {
  medical: ["doctor", "hospital", "physician", "appointment"],
  "car-accident-scene-capture": ["accident", "crash", "wreck", "911"],
  "trusted-professionals": ["attorney", "lawyer", "adviser", "advisor"],
  "power-of-attorney": ["attorney", "lawyer", "poa"],
  "debt-lawsuits": ["attorney", "lawyer", "lawsuit", "sued", "court"],
  "roofing-and-siding": ["roof", "roofer"],
  "eviction-notices": ["eviction", "evict"],
  "medicare-and-medicaid": ["medicare", "medicaid"],
  "vet-visits": ["vet", "veterinarian"],
  "trusts-and-wills": ["trust", "will"],
  "home-insurance-claims": ["insurance"],
  "car-insurance-claims": ["insurance"],
};

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function categoryItem(category: Category): IndexedItem {
  const related = RELATED_BY_SLUG[category.slug] ?? [];
  return {
    id: `category-${category.slug}`,
    title: category.name,
    subtitle: category.cluster,
    href: `/category/${category.slug}`,
    seeded: false,
    kind: "category",
    titleNorm: normalize(category.name),
    haystack: normalize(
      [
        category.name,
        category.cluster,
        category.slug.replace(/-/g, " "),
        category.safetyTag,
        ...category.subtopics,
        ...related,
      ].join(" "),
    ),
    related,
  };
}

function subtopicItems(category: Category): IndexedItem[] {
  return category.subtopics.map((subtopic) => ({
    id: `subtopic-${category.slug}-${normalize(subtopic).replace(/\s+/g, "-")}`,
    title: subtopic,
    subtitle: `${category.name} · ${category.cluster}`,
    href: `/category/${category.slug}`,
    seeded: false,
    kind: "subtopic",
    titleNorm: normalize(subtopic),
    haystack: normalize(`${subtopic} ${category.name} ${category.cluster}`),
    related: RELATED_BY_SLUG[category.slug] ?? [],
  }));
}

const INDEX: IndexedItem[] = [
  ...SEEDED_ITEMS,
  ...categories.map(categoryItem),
  ...categories.flatMap(subtopicItems),
];

function tokensOf(query: string): string[] {
  return query.split(" ").filter(Boolean);
}

function wordsOf(value: string): string[] {
  return value.split(/[^a-z0-9]+/).filter(Boolean);
}

function hasWordPrefix(value: string, token: string): boolean {
  return wordsOf(value).some((word) => word.startsWith(token));
}

function hasAllTokens(item: IndexedItem, tokens: string[]): boolean {
  return tokens.every(
    (token) =>
      hasWordPrefix(item.titleNorm, token) ||
      hasWordPrefix(item.haystack, token) ||
      item.related.some((term) => term.startsWith(token) || token.startsWith(term)),
  );
}

function scoreItem(item: IndexedItem, query: string): number {
  if (!query) {
    return item.seeded ? 1000 - SEEDED_ITEMS.findIndex((seed) => seed.id === item.id) : 0;
  }

  const title = item.titleNorm;
  const tokens = tokensOf(query);
  let score = 0;

  if (title === query) score = 1200;
  else if (title.startsWith(query)) score = 1040;
  else if (title.split(" ").some((word) => word.startsWith(query))) score = 900;
  else if (hasWordPrefix(title, query)) score = 780;
  else if (item.related.some((term) => term === query || term.startsWith(query))) {
    score = 720;
  } else if (hasWordPrefix(item.haystack, query) || item.haystack.includes(` ${query}`)) score = 560;
  else if (tokens.length > 1 && hasAllTokens(item, tokens)) {
    score = 640;
  } else {
    return 0;
  }

  if (item.kind === "seed") score += 90;
  if (item.kind === "category") score += 55;
  if (query.includes("attorney") || query.includes("lawyer")) {
    if (item.id === "seed-attorney") score += 80;
    if (item.kind === "category" && item.href === "/category/power-of-attorney") score += 120;
    if (item.kind === "category" && item.href === "/category/debt-lawsuits") score += 110;
  }
  if (query.includes("doctor") && item.id === "seed-doctor-appointment") score += 40;
  if (query.includes("hospital") && item.id === "seed-hospital-appointment") score += 40;
  if ((query.includes("accident") || query.includes("crash")) && item.id === "seed-car-accident") score += 30;

  return score;
}

function dedupeKey(item: IndexedItem): string {
  return `${item.href}|${item.titleNorm}`;
}

export function searchHeaderCatalog(rawQuery: string, limit = RESULT_LIMIT): HeaderSearchResult[] {
  const query = normalize(rawQuery);
  const ranked = INDEX.map((item) => ({ item, score: scoreItem(item, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const kindRank = { seed: 0, category: 1, subtopic: 2 };
      if (kindRank[a.item.kind] !== kindRank[b.item.kind]) {
        return kindRank[a.item.kind] - kindRank[b.item.kind];
      }
      return a.item.title.localeCompare(b.item.title);
    });

  const seen = new Set<string>();
  const results: HeaderSearchResult[] = [];

  for (const { item } of ranked) {
    const key = dedupeKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    results.push({
      id: item.id,
      title: item.title,
      subtitle: item.subtitle,
      href: item.href,
      seeded: item.seeded,
    });
    if (results.length >= limit) break;
  }

  return results;
}

export function seededHeaderResults(): HeaderSearchResult[] {
  return SEEDED_ITEMS.map(({ id, title, subtitle, href, seeded }) => ({
    id,
    title,
    subtitle,
    href,
    seeded,
  }));
}
