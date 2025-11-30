// src/components/ShoppingForm.tsx
import React, { useMemo, useState } from "react";
import dayjs from "dayjs";
import type { ShoppingItem } from "../types/shopping";

const categoryOptions = [
  "Dairy",
  "Vegetables",
  "Meat",
  "Snacks",
  "Beverages",
  "Bakery",
  "Fruits",
  "Grains",
] as const;

const subcategoryMap: Record<string, string[]> = {
  Dairy: ["Milk", "Eggs", "Cheese"],
  Vegetables: ["Tomatoes", "Carrots", "Potatoes"],
  Meat: ["Chicken", "Fish", "Beef"],
  Snacks: ["Chips", "Biscuits", "Chocolate"],
  Beverages: ["Juice", "Soda", "Tea", "Coffee"],
  Bakery: ["Bread", "Buns", "Cakes"],
  Fruits: ["Apples", "Oranges", "Bananas"],
  Grains: ["Rice", "Pasta", "Oats"],
};

interface Props {
  onAddItem: (item: Omit<ShoppingItem, "id">) => void;
}

export const ShoppingForm: React.FC<Props> = ({ onAddItem }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>("Dairy");
  const [subcategory, setSubcategory] = useState<string>("");
  const [qty, setQty] = useState<number>(1);
  const [price, setPrice] = useState<number>(0);
  const [date, setDate] = useState<string>(dayjs().format("YYYY-MM-DD"));

  const subcategories = useMemo(
    () => subcategoryMap[category] || [],
    [category]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !subcategory || !qty || !price) return;

    const totalPrice = qty * price;
    const createdAt = Date.now();

    onAddItem({
      name,
      category,
      subcategory,
      qty,
      price,
      date,
      totalPrice,
      createdAt,
    });

    setName("");
    setCategory("Dairy");
    setSubcategory("");
    setQty(1);
    setPrice(0);
    setDate(dayjs().format("YYYY-MM-DD"));
  };

  return (
    <section className="bg-gray-100 dark:bg-slate-950 p-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_0.5fr] gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Add New Item</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Enter Item Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSubcategory("");
              }}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
            >
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Subcategory</label>
            <select
              required
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="">Select</option>
              {subcategories.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
           <div>
            <label className="block text-sm font-medium mb-1">Quantity</label>
            <input
              type="number"
              min={1}
              required
              value={qty}
              onChange={(e) => setQty(Number(e.target.value) || 0)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="number"
              min={0}
              required
              value={price}
              onChange={(e) => setPrice(Number(e.target.value) || 0)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-end justify-end">
            <button
              type="submit"
              className=" rounded-md bg-sky-600 hover:bg-sky-700 text-white dark:text-black text-sm font-medium px-2 py-2 transition-colors"
            >
             + Add Item
            </button>
          </div>
        </div>

       
      </form>
    </section>
  );
};
