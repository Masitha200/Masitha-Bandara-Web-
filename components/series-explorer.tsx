"use client";

import { useMemo, useState } from "react";
import { Search } from "@/components/icons";
import { SeriesCard } from "@/components/series-card";
import type { Series } from "@/lib/content";

type SeriesExplorerProps = {
  items: Series[];
  categories: string[];
};

export function SeriesExplorer({ items, categories }: SeriesExplorerProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();

    return items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => {
        const matchesCategory =
          active === "All" || item.category === active;
        if (!matchesCategory) return false;
        if (!term) return true;

        return [item.title, item.tagline, item.description, item.category, item.sinhala]
          .join(" ")
          .toLowerCase()
          .includes(term);
      });
  }, [items, query, active]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {["All", ...categories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`min-h-11 rounded-full border px-4 py-2 text-[12.5px] transition-colors ${
                active === category
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="relative flex w-full items-center lg:w-72">
          <span className="sr-only">Search series</span>
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search series and topics…"
            className="w-full rounded-full border border-line bg-surface py-2.5 pl-10 pr-4 text-[13.5px] outline-none transition-colors placeholder:text-muted/70 focus:border-ink"
          />
        </label>
      </div>

      <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
        {filtered.length} {filtered.length === 1 ? "series" : "series"} ·{" "}
        {filtered.reduce((sum, entry) => sum + entry.item.lessons.length, 0)}{" "}
        lessons
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ item, index }) => (
            <SeriesCard key={item.slug} series={item} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center">
          <p className="font-display text-2xl">Nothing matched that search.</p>
          <p className="mt-2 text-sm text-muted">
            Try a broader term, or clear the filters to see every series.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActive("All");
            }}
            className="btn btn-outline btn-sm mt-5"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
