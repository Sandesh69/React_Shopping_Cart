import React, { useState, useRef, useEffect } from "react";
import type { ShoppingItem } from "../types/shopping";

interface Props {
  items: ShoppingItem[];
}

export const ExportButtons: React.FC<Props> = ({ items }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shopping-data.json";
    a.click();
  };

  const exportCSV = () => {
    const csvRows: string[] = [];
    const headers = Object.keys(items[0] || {}) as Array<keyof ShoppingItem>;
    csvRows.push(headers.join(","));

    for (const item of items) {
      csvRows.push(
        headers
          .map((h) => {
            const val = item[h];
            return JSON.stringify(val ?? "");
          })
          .join(",")
      );
    }

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shopping-data.csv";
    a.click();
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
            className="border border-slate-400 rounded-md px-3 py-2 text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
      >
       📄 Export Data
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 z-20">
          <button
            onClick={exportJSON}
            className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Export JSON
          </button>
          <button
            onClick={exportCSV}
            className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Export CSV
          </button>
        </div>
      )}
    </div>
  );
};
