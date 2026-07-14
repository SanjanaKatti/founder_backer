"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PortfolioCompany } from "@/app/data/portfolio";

type Props = {
  companies: PortfolioCompany[];
  categories: string[];
  limit?: number;
  showViewAll?: boolean;
};

export default function PortfolioGrid({
  companies,
  categories,
  limit,
  showViewAll = false,
}: Props) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    const list =
      activeCategory === "All"
        ? companies
        : companies.filter((c) => c.category === activeCategory);
    return limit ? list.slice(0, limit) : list;
  }, [companies, activeCategory, limit]);

  return (
    <div>
      {!limit && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-navy text-white"
                  : "bg-navy/5 text-muted hover:bg-navy/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((company) => (
          <Link
            key={company.slug}
            href={`/portfolio/${company.slug}`}
            className="group rounded-xl border border-border bg-background p-6 transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-gold/5"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-semibold text-navy transition-colors group-hover:text-gold">
                {company.name}
              </h3>
              <span className="shrink-0 rounded-full bg-navy/5 px-2.5 py-0.5 text-xs font-medium text-muted">
                {company.category}
              </span>
            </div>
            <p className="mt-1 text-xs text-gold">{company.city}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {company.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy group-hover:text-gold">
              View spotlight
              <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>

      {showViewAll && (
        <div className="mt-8 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light"
          >
            View full portfolio
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
