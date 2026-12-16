"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import FadeIn from "./FadeIn";
import { CloseIcon, FilterIcon } from "./Icons";
import { categories, getProductsBySection, type Section } from "@/data/products";
import { formatPrice } from "@/lib/format";

type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "name";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "New Arrivals" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A–Z" },
];

type PriceRange = { id: string; label: string; min: number; max: number };

function priceRanges(section: Section): PriceRange[] {
  const steps = section === "traditional" ? [10000, 30000, 75000] : [7500, 15000, 25000];
  const [a, b, c] = steps;
  return [
    { id: "p1", label: `Under ${formatPrice(a)}`, min: 0, max: a },
    { id: "p2", label: `${formatPrice(a)} – ${formatPrice(b)}`, min: a, max: b },
    { id: "p3", label: `${formatPrice(b)} – ${formatPrice(c)}`, min: b, max: c },
    { id: "p4", label: `${formatPrice(c)} & above`, min: c, max: Infinity },
  ];
}

export default function ProductListing({
  section,
  initialCategory,
}: {
  section: Section;
  initialCategory?: string;
}) {
  const all = useMemo(() => getProductsBySection(section), [section]);
  const cats = categories[section];
  const ranges = useMemo(() => priceRanges(section), [section]);
  const allSizes = useMemo(() => {
    const order = ["Free Size", "XS", "S", "M", "L", "XL", "XXL"];
    const set = new Set(all.flatMap((p) => p.sizes));
    return order.filter((s) => set.has(s));
  }, [all]);

  const [category, setCategory] = useState<string>(
    initialCategory && cats.some((c) => c.slug === initialCategory) ? initialCategory : "all"
  );
  const [sizes, setSizes] = useState<string[]>([]);
  const [priceIds, setPriceIds] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>("featured");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const chooseCategory = (slug: string) => {
    setCategory(slug);
    const url = new URL(window.location.href);
    if (slug === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", slug);
    window.history.replaceState(null, "", url.toString());
  };

  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const results = useMemo(() => {
    const selectedRanges = ranges.filter((r) => priceIds.includes(r.id));
    const filtered = all.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (sizes.length === 0 || p.sizes.some((s) => sizes.includes(s))) &&
        (selectedRanges.length === 0 || selectedRanges.some((r) => p.price >= r.min && p.price < r.max))
    );
    const sorted = [...filtered];
    switch (sort) {
      case "newest":
        sorted.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return sorted;
  }, [all, category, sizes, priceIds, ranges, sort]);

  const activeFilters = sizes.length + priceIds.length;
  const clearAll = () => {
    setSizes([]);
    setPriceIds([]);
    chooseCategory("all");
  };

  const filters = (
    <div className="space-y-10">
      <fieldset>
        <legend className="eyebrow mb-4">Category</legend>
        <ul className="space-y-2.5 text-sm">
          {[{ slug: "all", name: "View All" }, ...cats].map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                onClick={() => chooseCategory(c.slug)}
                className={`transition-colors ${
                  category === c.slug ? "text-ink underline decoration-gold underline-offset-[6px]" : "text-ink/60 hover:text-ink"
                }`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-4">Size</legend>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => {
            const on = sizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => setSizes((v) => toggle(v, s))}
                className={`min-w-11 border px-3 py-2 text-xs transition-colors ${
                  on ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-4">Price</legend>
        <div className="space-y-3 text-sm">
          {ranges.map((r) => (
            <label key={r.id} className="flex cursor-pointer items-center gap-3 text-ink/80">
              <input
                type="checkbox"
                checked={priceIds.includes(r.id)}
                onChange={() => setPriceIds((v) => toggle(v, r.id))}
                className="h-4 w-4 accent-ink"
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      {(activeFilters > 0 || category !== "all") && (
        <button type="button" onClick={clearAll} className="link-underline text-[11px] uppercase tracking-luxe text-gold-dark">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-luxe pb-12">
      {/* Category pills */}
      <div className="no-scrollbar -mx-5 mb-10 flex gap-6 overflow-x-auto border-b border-ink/10 px-5 sm:mx-0 sm:justify-center sm:px-0">
        {[{ slug: "all", name: "All" }, ...cats].map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => chooseCategory(c.slug)}
            className={`-mb-px shrink-0 border-b py-4 text-[11px] uppercase tracking-luxe transition-colors ${
              category === c.slug ? "border-ink text-ink" : "border-transparent text-ink/50 hover:text-ink"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mb-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-2 text-[11px] uppercase tracking-luxe lg:hidden"
        >
          <FilterIcon /> Filter{activeFilters > 0 ? ` (${activeFilters})` : ""}
        </button>
        <p className="hidden text-xs uppercase tracking-[0.2em] text-stone-450 lg:block">
          {results.length} {results.length === 1 ? "piece" : "pieces"}
        </p>
        <label className="flex items-center gap-3 text-[11px] uppercase tracking-luxe">
          <span className="hidden sm:inline text-stone-450">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="cursor-pointer border-0 border-b border-ink/20 bg-transparent py-1 pr-6 text-[11px] uppercase tracking-[0.15em] focus:border-gold focus:outline-none"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28">{filters}</div>
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-3xl">No pieces match your selection</p>
              <button type="button" onClick={clearAll} className="btn-outline mt-8">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-16">
              {results.map((p, i) => (
                <FadeIn key={p.id} delay={(i % 3) * 90}>
                  <ProductCard product={p} priority={i < 3} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${drawerOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!drawerOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setDrawerOpen(false)}
        />
        <div
          className={`absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-ivory transition-transform duration-500 ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
            <p className="font-serif text-2xl">Filter</p>
            <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters">
              <CloseIcon />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-8">{filters}</div>
          <div className="border-t border-ink/10 p-6">
            <button type="button" onClick={() => setDrawerOpen(false)} className="btn-dark w-full">
              Show {results.length} {results.length === 1 ? "piece" : "pieces"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
