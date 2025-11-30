// src/components/FiltersBar.tsx
import React, { useMemo } from "react";
import type { ShoppingItem } from "../types/shopping";
import type { SortDirection, SortKey } from "../App";
import { ExportButtons } from "./ExportButtons";

interface Props {
  items: ShoppingItem[];
  filteredSortedItems: ShoppingItem[];
  search: string;
  onSearchChange: (v: string) => void;
  category?: string;
  onCategoryChange: (v: string | undefined) => void;
  subcategory?: string;
  onSubcategoryChange: (v: string | undefined) => void;
  sortKey: SortKey;
  sortDir: SortDirection;
  onSortChange: (key: SortKey, dir: SortDirection) => void;
}

export const FiltersBar: React.FC<Props> = ({
  items,
  filteredSortedItems,
  search,
  onSearchChange,
  category,
  onCategoryChange,
  subcategory,
  onSubcategoryChange,
}) => {
  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category))).filter(Boolean),
    [items]
  );

  const subcategories = useMemo(() => {
    const filtered = category
      ? items.filter((i) => i.category === category)
      : items;
    return Array.from(new Set(filtered.map((i) => i.subcategory))).filter(Boolean);
  }, [items, category]);

  return (
    <section className="bg-white dark:bg-slate-950  p-4 flex justify-between">
        <h2 className="text-lg font-semibold mt-2">Shopping List</h2>
        <div className="flex">
              <span className="pt-2 mr-2">  Filter By </span>
       
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <select
          value={category || ""}
          onChange={(e) => {
            const value = e.target.value || undefined;
            onCategoryChange(value);
            onSubcategoryChange(undefined);
          }}
          className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={subcategory || ""}
          onChange={(e) => onSubcategoryChange(e.target.value || undefined)}
          className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
        >
          <option value="">All subcategories</option>
          {subcategories.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          placeholder="🔍 Search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
        />

        <ExportButtons items={filteredSortedItems} />

        {/* <select
          value={`${sortKey}-${sortDir}`}
          onChange={(e) => {
            const [k, d] = e.target.value.split("-");
            onSortChange(k as SortKey, d as SortDirection);
          }}
          className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
        >
          <option value="price-asc">Price (low → high)</option>
          <option value="price-desc">Price (high → low)</option>
          <option value="qty-desc">Quantity</option>
          <option value="date-desc">Date (newest)</option>
          <option value="date-asc">Date (oldest)</option>
        </select> */}
      </div>
        </div>
        
      
    </section>
  );
};
