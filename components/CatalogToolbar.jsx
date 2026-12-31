"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SUITABLE_FOR } from "@/lib/catalog";

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name A-Z" },
];

export default function CatalogToolbar({ categories = [], colors = [], brands = [] }) {
  const router = useRouter();
  const params = useSearchParams();
  const category = (params.get("category") || "").toLowerCase();

  const update = (key, value) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page"); // any filter change resets pagination
    router.push(`/?${next.toString()}#products`, { scroll: false });
  };

  const [q, setQ] = useState(params.get("q") || "");
  useEffect(() => setQ(params.get("q") || ""), [params]);

  const selectClass = "input min-w-0 flex-[1_1_150px] rounded-full py-2.5";

  return (
    <div className="flex flex-col gap-4">
      {/* Categories as one-tap chips: the first choice most customers make. */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {[{ value: "", label: "All" }, ...categories.map((c) => ({ value: c, label: c }))].map((c) => {
            return (
              <button
                key={c.label}
                onClick={() => update("category", c.value)}
                aria-pressed={category === c.value.toLowerCase()}
                className="chip first-letter:uppercase"
              >
                {c.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <form
          role="search"
          className="flex-[2_1_260px]"
          onSubmit={(e) => {
            e.preventDefault();
            update("q", q.trim());
          }}
        >
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search product or brand"
            aria-label="Search products"
            className="input rounded-full py-2.5"
          />
        </form>
        <select
          value={params.get("suitableFor") || ""}
          onChange={(e) => update("suitableFor", e.target.value)}
          className={selectClass}
          aria-label="Filter by wig type"
        >
          <option value="">Any wig type</option>
          {SUITABLE_FOR.filter((h) => h !== "Both").map((h) => (
            <option key={h} value={h}>
              For {h.toLowerCase()}
            </option>
          ))}
        </select>

        {brands.length > 0 && (
          <select
            value={params.get("brand") || ""}
            onChange={(e) => update("brand", e.target.value)}
            className={selectClass}
            aria-label="Filter by brand"
          >
            <option value="">Any brand</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        )}

        {colors.length > 0 && (
          <select
            value={params.get("color") || ""}
            onChange={(e) => update("color", e.target.value)}
            className={selectClass}
            aria-label="Filter by colour"
          >
            <option value="">Any colour</option>
            {colors.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}

        <select
          value={params.get("sort") || "newest"}
          onChange={(e) => update("sort", e.target.value)}
          className={selectClass}
          aria-label="Sort products"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
