"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  portfolioCompanies,
  type PortfolioCompany,
} from "@/app/data/portfolio";

const IndiaMap = dynamic(() => import("./IndiaMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center rounded-lg bg-navy-light text-sm text-white/50">
      Loading map…
    </div>
  ),
});

export default function EcosystemMap() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(portfolioCompanies.map((c) => c.category)),
    ).sort();
    return ["All", ...cats];
  }, []);

  const visibleCompanies = useMemo(() => {
    return portfolioCompanies.filter((c) => {
      const cityMatch = !selectedCity || c.city === selectedCity;
      const catMatch =
        selectedCategory === "All" || c.category === selectedCategory;
      return cityMatch && catMatch;
    });
  }, [selectedCity, selectedCategory]);

  const cityCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    portfolioCompanies.forEach((c) => {
      counts[c.city] = (counts[c.city] ?? 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="relative lg:col-span-3">
        <div className="overflow-hidden rounded-xl border border-border bg-navy p-4">
          <IndiaMap
            cityCounts={cityCounts}
            selectedCity={selectedCity}
            onCitySelect={setSelectedCity}
          />
          <p className="mt-3 text-center text-xs text-white/50">
            Click a city marker to filter · Marker size reflects portfolio
            density
          </p>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-gold text-navy"
                  : "bg-navy/5 text-muted hover:bg-navy/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {selectedCity && (
          <button
            type="button"
            onClick={() => setSelectedCity(null)}
            className="mb-3 text-xs text-gold hover:underline"
          >
            Clear city filter: {selectedCity} ×
          </button>
        )}

        <div className="space-y-3">
          {visibleCompanies.length === 0 ? (
            <p className="text-sm text-muted">No companies match these filters.</p>
          ) : (
            visibleCompanies.map((company) => (
              <CompanyPin key={company.slug} company={company} />
            ))
          )}
        </div>

        <div className="mt-6 rounded-lg border border-border bg-white p-4">
          <p className="text-xs font-medium tracking-widest text-gold uppercase">
            Ecosystem spread
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Stat label="Cities" value={Object.keys(cityCounts).length} />
            <Stat
              label="Sectors"
              value={new Set(portfolioCompanies.map((c) => c.category)).size}
            />
            <Stat label="Companies" value={portfolioCompanies.length} />
            <Stat
              label="Top hub"
              value={
                Object.entries(cityCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
                "—"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CompanyPin({ company }: { company: PortfolioCompany }) {
  return (
    <Link
      href={`/portfolio/${company.slug}`}
      className="flex items-center gap-3 rounded-lg border border-border bg-white p-3 transition-colors hover:border-gold/40"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-bold text-gold">
        {company.name.charAt(0)}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-navy">{company.name}</p>
        <p className="text-xs text-muted">
          {company.city} · {company.category}
        </p>
      </div>
    </Link>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-lg font-semibold text-navy">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
