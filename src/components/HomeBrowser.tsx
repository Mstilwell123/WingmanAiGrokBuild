"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  SAFETY_TAGS,
  categories,
  clusters,
  searchCategories,
  type SafetyTag,
} from "@/data/categories";

export function HomeBrowser() {
  const [query, setQuery] = useState("");
  const [clusterId, setClusterId] = useState<string>("all");
  const [safety, setSafety] = useState<SafetyTag | "all">("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    return searchCategories(query).filter((category) => {
      const clusterOk = clusterId === "all" || category.clusterId === clusterId;
      const safetyOk = safety === "all" || category.safetyTag === safety;
      return clusterOk && safetyOk;
    });
  }, [query, clusterId, safety]);

  const grouped = clusters
    .map((cluster) => ({
      cluster,
      items: filtered.filter((category) => category.clusterId === cluster.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <section aria-labelledby="search-heading" className="wingman-card" style={{ marginBottom: 16 }}>
        <h2 id="search-heading">Find a category</h2>
        <label htmlFor="category-search">Search all 85 categories and 255 subtopics</label>
        <input
          id="category-search"
          className="field"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try medical, accident, scam, lease…"
          autoComplete="off"
        />
        <button
          type="button"
          className="btn btn-secondary filters-toggle"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((open) => !open)}
        >
          {filtersOpen ? "Hide filters" : "Show filters"}
        </button>
        <div className={filtersOpen ? "filter-panel is-open" : "filter-panel"}>
        <div className="pill-row" role="group" aria-label="Filter by cluster">
          <button
            type="button"
            className="pill"
            aria-pressed={clusterId === "all"}
            onClick={() => setClusterId("all")}
          >
            All clusters
          </button>
          {clusters.map((cluster) => (
            <button
              key={cluster.id}
              type="button"
              className="pill"
              aria-pressed={clusterId === cluster.id}
              onClick={() => setClusterId(cluster.id)}
            >
              {cluster.name}
            </button>
          ))}
        </div>
        <div className="pill-row" role="group" aria-label="Filter by safety tag">
          <button
            type="button"
            className="pill"
            aria-pressed={safety === "all"}
            onClick={() => setSafety("all")}
          >
            All safety tags
          </button>
          {SAFETY_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className="pill"
              aria-pressed={safety === tag}
              onClick={() => setSafety(tag)}
            >
            {tag}
          </button>
        ))}
        </div>
        </div>
        <p aria-live="polite" style={{ marginBottom: 0 }}>
          {filtered.length} {filtered.length === 1 ? "category" : "categories"} match.
        </p>
      </section>

      {grouped.length === 0 ? (
        <p className="wingman-card">No categories match that search. Try a shorter word.</p>
      ) : (
        grouped.map(({ cluster, items }) => (
          <section key={cluster.id} aria-labelledby={`cluster-${cluster.id}`} style={{ marginBottom: 28 }}>
            <h2 id={`cluster-${cluster.id}`}>{cluster.name}</h2>
            <div className="card-grid">
              {items.map((category) => (
                <article key={category.slug} className="wingman-card">
                  <h3>
                    <Link href={`/category/${category.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                      {category.name}
                    </Link>
                  </h3>
                  <p style={{ marginTop: 0, color: "var(--ink-muted)", fontSize: "1rem" }}>
                    {category.number} · {category.safetyTag}
                  </p>
                  {category.subtopics.map((subtopic) => (
                    <Link
                      key={subtopic}
                      href={`/category/${category.slug}`}
                      className="subtopic-row"
                    >
                      <span className="subtopic-dot" aria-hidden="true" />
                      {subtopic}
                    </Link>
                  ))}
                </article>
              ))}
            </div>
          </section>
        ))
      )}
      <p style={{ color: "var(--ink-muted)" }}>
        Showing {filtered.length} of {categories.length} categories.
      </p>
    </>
  );
}
