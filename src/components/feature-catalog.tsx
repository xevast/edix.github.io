"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  featureLevels,
  featureSections,
  totalRequirements,
} from "@/lib/feature-sections";

const sourcePdf =
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/docs/requirements/PDF_Editor_App_Complete_Features_List.pdf`;

export function FeatureCatalog() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("all");
  const matchingSections = useMemo(() => {
    const search = query.trim().toLowerCase();
    return featureSections.filter((section) => {
      const matchesQuery =
        search.length === 0 ||
        `${section.title} ${section.summary} ${featureLevels[section.level - 1]}`
          .toLowerCase()
          .includes(search);
      return matchesQuery && (level === "all" || section.level === Number(level));
    });
  }, [level, query]);

  return (
    <section className="section feature-catalog" id="feature-catalog">
      <div className="section-heading">
        <p className="eyebrow">MASTER FEATURE INVENTORY</p>
        <h2>Every section, accounted for.</h2>
        <p className="catalog-intro">
          Search the 41 sections from the supplied requirements. Status shows
          EDIX progress—not a claim that every requirement in a section is done.
        </p>
      </div>
      <div className="catalog-summary">
        <div><strong>{featureSections.length}</strong><span>sections</span></div>
        <div><strong>{totalRequirements}</strong><span>requirements</span></div>
        <a href={sourcePdf} target="_blank" rel="noreferrer">
          Open full requirements PDF <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="catalog-controls">
        <label className="catalog-search">
          <Search size={17} aria-hidden="true" />
          <span className="visually-hidden">Search feature sections</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Search sections or capabilities"
          />
        </label>
        <label className="catalog-level">
          <span>Level</span>
          <select value={level} onChange={(event) => setLevel(event.currentTarget.value)}>
            <option value="all">All levels</option>
            {featureLevels.map((name, index) => (
              <option key={name} value={index + 1}>
                Level {index + 1} · {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="catalog-count" role="status" aria-live="polite">
        Showing {matchingSections.length} of {featureSections.length} sections
        {" · "}{totalRequirements} requirements mapped
      </p>
      {matchingSections.length > 0 ? (
        <div className="catalog-grid">
          {matchingSections.map((section) => (
            <article className="catalog-card" key={section.id}>
              <div className="catalog-card-meta">
                <span>SECTION {String(section.id).padStart(2, "0")}</span>
                <span>LEVEL {section.level}</span>
              </div>
              <h3>{section.title}</h3>
              <p>{section.summary}</p>
              <div className="catalog-card-footer">
                <span>{section.count} requirements</span>
                <span className={section.status === "In progress" ? "catalog-progress" : ""}>
                  {section.status}
                </span>
              </div>
              <a
                href={`${sourcePdf}#page=${section.page}`}
                target="_blank"
                rel="noreferrer"
              >
                Source PDF · page {section.page}
              </a>
            </article>
          ))}
        </div>
      ) : (
        <p className="catalog-empty">No sections match. Try another search or level.</p>
      )}
    </section>
  );
}
