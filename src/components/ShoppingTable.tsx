// src/components/ShoppingTable.tsx
import React, { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import type { ShoppingItem } from "../types/shopping";
import type { SortDirection, SortKey } from "../App";
import { FiltersBar } from "./FiltersBar";

interface Props {
  items: ShoppingItem[];
   itemsData: ShoppingItem[];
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

const NEW_LABEL_MS = 5 * 60 * 1000; // 5 minutes

export const ShoppingTable: React.FC<Props> = ({ items,itemsData
, search, onSearchChange, category, onCategoryChange, subcategory, onSubcategoryChange, sortKey, sortDir, onSortChange
 }) => {
  const [visibleCount, setVisibleCount] = useState(20);

  const [sortConfig, setSortConfig] = useState<{
    key: keyof ShoppingItem | null;
    direction: "asc" | "desc";
  }>({
    key: null,
    direction: "asc",
  });

  const fetchMore = () => {
    setVisibleCount((c) => c + 20);
  };

  const handleSort = (key: keyof ShoppingItem) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const getSortIcon = (key: keyof ShoppingItem) => {
    if (sortConfig.key !== key) return "↕"; // neutral icon
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return isoDate; // fallback if invalid
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const sortedItems = React.useMemo(() => {
    const sortable = [...items];

    if (sortConfig.key) {
      const key = sortConfig.key;

      sortable.sort((a, b) => {
        const valA = a[key] as any;
        const valB = b[key] as any;

        // Special handling for 'date' string (e.g., "2025-02-25")
        if (key === "date") {
          const timeA = new Date(valA as string).getTime();
          const timeB = new Date(valB as string).getTime();
          return sortConfig.direction === "asc" ? timeA - timeB : timeB - timeA;
        }

        // If you ever sort by 'createdAt' (timestamp)
        if (key === "createdAt") {
          return sortConfig.direction === "asc"
            ? (valA as number) - (valB as number)
            : (valB as number) - (valA as number);
        }

        // Numbers
        if (typeof valA === "number" && typeof valB === "number") {
          return sortConfig.direction === "asc" ? valA - valB : valB - valA;
        }

        // Strings (name, category, subcategory, etc.)
        return sortConfig.direction === "asc"
          ? String(valA).localeCompare(String(valB))
          : String(valB).localeCompare(String(valA));
      });
    }

    return sortable;
  }, [items, sortConfig]);

  const visibleItems = sortedItems.slice(0, visibleCount);
  const hasMore = visibleCount < sortedItems.length;
  const [now, setNow] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setNow(Date.now()), 0);
    return () => clearTimeout(id);
  }, []);

  return (
    <section className="bg-white dark:bg-slate-950 shadow-sm rounded-xl p-4">

      <FiltersBar
        filteredSortedItems={items}
        items={itemsData}
        search={search}
        onSearchChange={onSearchChange}
        category={category}
        onCategoryChange={onCategoryChange}
        subcategory={subcategory}
        onSubcategoryChange={onSubcategoryChange}
        sortKey={sortKey}
        sortDir={sortDir}
        onSortChange={onSortChange}
      />
      <div
        id="scrollableDiv"
        className="max-h-96 overflow-auto border border-slate-200 dark:border-slate-800 rounded-lg"
      >
        <InfiniteScroll
          dataLength={visibleItems.length}
          next={fetchMore}
          hasMore={hasMore}
          loader={
            <p className="text-center text-xs text-slate-500 py-2">
              Loading...
            </p>
          }
          scrollableTarget="scrollableDiv"
        >
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900 sticky top-0 z-10">
              <tr>
                <th
                  className="px-3 py-2 text-left font-medium cursor-pointer select-none"
                  onClick={() => handleSort("name")}
                >
                  <div className="flex items-center gap-1">
                    Item Name
                    <span className="text-xs opacity-70">
                      {getSortIcon("name")}
                    </span>
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-left font-medium cursor-pointer select-none"
                  onClick={() => handleSort("category")}
                >
                  <div className="flex items-center gap-1">
                    Category
                    <span className="text-xs opacity-70">
                      {getSortIcon("category")}
                    </span>
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-left font-medium cursor-pointer select-none"
                  onClick={() => handleSort("subcategory")}
                >
                  <div className="flex items-center gap-1">
                    Subcategory
                    <span className="text-xs opacity-70">
                      {getSortIcon("subcategory")}
                    </span>
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-right font-medium cursor-pointer select-none"
                  onClick={() => handleSort("qty")}
                >
                  <div className="flex justify-end items-center gap-1">
                    Quantity
                    <span className="text-xs opacity-70">
                      {getSortIcon("qty")}
                    </span>
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-right font-medium cursor-pointer select-none"
                  onClick={() => handleSort("price")}
                >
                  <div className="flex justify-end items-center gap-1">
                    Price
                    <span className="text-xs opacity-70">
                      {getSortIcon("price")}
                    </span>
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-right font-medium cursor-pointer select-none"
                  onClick={() => handleSort("totalPrice")}
                >
                  <div className="flex justify-end items-center gap-1">
                    Total Price
                    <span className="text-xs opacity-70">
                      {getSortIcon("totalPrice")}
                    </span>
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-left font-medium cursor-pointer select-none"
                  onClick={() => handleSort("date")}
                >
                  <div className="flex items-center gap-1">
                    Date
                    <span className="text-xs opacity-70">
                      {getSortIcon("date")}
                    </span>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {visibleItems.map((record) => {
                const isNew = now - record.createdAt < NEW_LABEL_MS;

                return (
                  <tr
                    key={record.id}
                    className="border-t border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900"
                  >
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span>{record.name}</span>
                        {isNew && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300">
                            New
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-2">{record.category}</td>
                    <td className="px-3 py-2">{record.subcategory}</td>
                    <td className="px-3 py-2 text-right">{record.qty}</td>
                    <td className="px-3 py-2 text-right">
                      ₹{record.price.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 text-right">
                      <span className="inline-flex items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200 px-2 py-0.5 text-xs font-semibold">
                        ₹{record.totalPrice.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      {formatDate(record.date as unknown as string)}
                    </td>
                  </tr>
                );
              })}

              {visibleItems.length === 0 && (
                <tr>
                  <td
                    className="px-3 py-4 text-center text-sm text-slate-500"
                    colSpan={7}
                  >
                    No items found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </InfiniteScroll>
      </div>
    </section>
  );
};
