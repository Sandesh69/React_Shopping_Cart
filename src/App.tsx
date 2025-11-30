// src/App.tsx
import React, { lazy, Suspense, useMemo, useState } from "react";
import { mapRawToItems } from "./utils/stats";
import type { ShoppingItem } from "./types/shopping";
import { ShoppingForm } from "./components/ShoppingForm";
import { ShoppingTable } from "./components/ShoppingTable";
import {
  ZETA_LOGO,
  SHOPPING_CART,
  SHOPPING_CART_DARK,
} from "./utils/constants";
const SalesReport = lazy(() => import("./components/SalesReport"));

export type SortKey =
  | "name"
  | "category"
  | "qty"
  | "price"
  | "totalPrice"
  | "date";
export type SortDirection = "asc" | "desc";

const App: React.FC = () => {
  const [dark, setDark] = useState(false);
  const [items, setItems] = useState<ShoppingItem[]>(() => mapRawToItems());
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>();
  const [subcategoryFilter, setSubcategoryFilter] = useState<
    string | undefined
  >();
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDirection>("desc");
  const [showReport, setShowReport] = useState(false);

  const filteredSortedItems = useMemo(() => {
    let list = [...items];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((item) => item.name.toLowerCase().includes(q));
    }

    if (categoryFilter) {
      list = list.filter((item) => item.category === categoryFilter);
    }

    if (subcategoryFilter) {
      list = list.filter((item) => item.subcategory === subcategoryFilter);
    }

    list.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      let va: string | number | undefined = a[sortKey] as unknown as
        | string
        | number
        | undefined;
      let vb: string | number | undefined = b[sortKey] as unknown as
        | string
        | number
        | undefined;

      if (sortKey === "date") {
        va = new Date(a.date).getTime();
        vb = new Date(b.date).getTime();
      }
      if (va === undefined && vb === undefined) return 0;
      if (va === undefined) return -1 * dir;
      if (vb === undefined) return 1 * dir;

      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
      return 0;
    });

    return list;
  }, [items, search, categoryFilter, subcategoryFilter, sortKey, sortDir]);

  const handleAddItem = (item: Omit<ShoppingItem, "id">) => {
    setItems((prev) => [
      {
        ...item,
        id: String(prev.length + 1),
      },
      ...prev,
    ]);
  };

  return (
    // ✅ Dark class should be applied when dark === true
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-slate-900 dark:text-slate-100 transition-colors">
        <header className="w-full bg-black text-white dark:bg-black">
          <div className=" mx-auto flex items-center justify-between px-4 py-3">
            <img src={ZETA_LOGO} alt="Logo" className="h-8 w-20" />
            <button
              onClick={() => setDark((d) => !d)}
              className="flex items-center gap-2   px-3 py-1 "
            >
              <span>Dark Mode</span>

              <span
                className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors ${
                  dark ? "bg-blue-500" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    dark ? "translate-x-6" : "translate-x-1"
                  }`}
                />{" "}
              </span>
            </button>
          </div>
        </header>

        <div className="flex items-center justify-between gap-2 flex-wrap bg-white dark:bg-slate-950 px-4 py-1 shadow-sm">
          <div className="flex ">
            <img
              src={dark ? SHOPPING_CART_DARK : SHOPPING_CART}
              alt="Shopping Cart"
              className="h-16 w-16 ml-4"
            />
            <h1 className="text-xl font-semibold content-center">
              Shopping List Application
            </h1>
          </div>

          <button
            onClick={() => setShowReport((v) => !v)}
            className="border border-slate-400 rounded-md px-3 py-2 text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {showReport ? "Hide Report" : "View Report"}
          </button>
        </div>

        <main className=" mx-auto px-4 py-6 space-y-4">
          <ShoppingForm onAddItem={handleAddItem} />

         

          {showReport && (
  <Suspense fallback={<p className="text-sm text-slate-500">Loading report...</p>}>
    <SalesReport
      items={filteredSortedItems}
      dark={dark}            // ← ADD THIS
      onClose={() => setShowReport(false)}
    />
  </Suspense>
)}



          <ShoppingTable items={filteredSortedItems} 
                  itemsData={items}
                  search={search}
                  onSearchChange={setSearch}
                  category={categoryFilter}
                  onCategoryChange={setCategoryFilter}
                  subcategory={subcategoryFilter}
                  onSubcategoryChange={setSubcategoryFilter}
                  sortKey={sortKey}
                  sortDir={sortDir}
                  onSortChange={(key, dir) => {
                    setSortKey(key);
                    setSortDir(dir);
                  }} />
        </main>
      </div>
    </div>
  );
};

export default App;
