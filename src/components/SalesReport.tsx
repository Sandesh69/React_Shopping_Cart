// src/components/SalesReport.tsx
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import type { ShoppingItem } from "../types/shopping";
import {
  calcAverageCost,
  calcTotalSpending,
  findHighestCostItem,
} from "../utils/stats";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface Props {
  items: ShoppingItem[];
  onClose: () => void;
  dark: boolean;  // ← THEME FLAG
}

const SalesReport: React.FC<Props> = ({ items, onClose, dark }) => {
  const total = calcTotalSpending(items);
  const highest = findHighestCostItem(items);
  const avg = calcAverageCost(items);

  // X-axis: item names
  const labels = items.map((i) => i.name);
  const values = items.map((i) => i.totalPrice);

  // 🎨 Dark / Light Theme Colors
  const textColor = dark ? "#e2e8f0" : "#1e293b";      // slate-300 / slate-800
  const gridColor = dark ? "#33415555" : "#94a3b855";  // subtle gridlines
  const barColor = dark ? "#60a5fa" : "#3b82f6";       // blue-400 / blue-500

  const data = {
    labels,
    datasets: [
      {
        label: "Total Spend (₹)",
        data: values,
        backgroundColor: barColor,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
        labels: {
          color: textColor,
        },
      },
      tooltip: {
        bodyColor: textColor,
        titleColor: textColor,
        backgroundColor: dark ? "#1e293b" : "#ffffff",
        borderColor: dark ? "#334155" : "#cbd5e1",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: {
          color: textColor,
        },
        grid: {
          display: false,
        },
      },
      y: {
        ticks: {
          color: textColor,
        },
        grid: {
          color: gridColor,
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-4xl mx-4 rounded-2xl bg-white dark:bg-slate-950 shadow-xl border border-slate-200 dark:border-slate-800 p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base md:text-lg font-semibold">Report</h2>
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full w-8 h-8 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        {/* Top stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Total Spending */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Total Spending
            </p>
            <p className="text-xl font-semibold text-sky-600 dark:text-sky-400">
              ₹{total.toFixed(2)}
            </p>
            <p className="text-xs text-slate-500">{items.length} items in total</p>
          </div>

          {/* Highest Cost */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Highest Cost Item
            </p>
            <p className="text-xl font-semibold text-sky-600 dark:text-sky-400">
              {highest ? `₹${highest.totalPrice.toFixed(2)}` : "—"}
            </p>
            <p className="text-xs text-slate-500">
              {highest ? `${highest.name} (${highest.qty} unit)` : "No data"}
            </p>
          </div>

          {/* Average */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Average Cost
            </p>
            <p className="text-xl font-semibold text-sky-600 dark:text-sky-400">
              ₹{avg.toFixed(2)}
            </p>
            <p className="text-xs text-slate-500">Per item</p>
          </div>
        </div>

        {/* Chart */}
        <p className="text-sm font-semibold mb-2">Sales Report</p>
        <div className="h-72 md:h-80">
          <Bar data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default SalesReport;
