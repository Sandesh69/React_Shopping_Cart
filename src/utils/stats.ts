import rawItems from "../data/mock-data.json";
import type { ShoppingItem } from "../types/shopping";

type RawItem = Omit<ShoppingItem, "id" | "totalPrice" | "createdAt">;

export const mapRawToItems = (): ShoppingItem[] => {
  const now = Date.now();
  return (rawItems as RawItem[]).map((item, idx) => ({
    id: String(idx + 1),
    name: item.name,
    category: item.category,
    subcategory: item.subcategory,
    qty: item.qty,
    price: item.price,
    date: item.date,
    totalPrice: item.qty * item.price,
    createdAt: now - 1000 * 60 * 60 // mark mock data as "old", not New
  }));
};

export const calcTotalSpending = (items: ShoppingItem[]) =>
  items.reduce((sum, item) => sum + item.totalPrice, 0);

export const findHighestCostItem = (items: ShoppingItem[]) =>
  items.reduce<ShoppingItem | null>((max, item) => {
    if (!max) return item;
    return item.totalPrice > max.totalPrice ? item : max;
  }, null);

export const calcAverageCost = (items: ShoppingItem[]) =>
  items.length ? calcTotalSpending(items) / items.length : 0;

export const groupByCategoryTotal = (items: ShoppingItem[]) => {
  const map = new Map<string, number>();
  items.forEach((item) => {
    const key = `${item.category}`;
    map.set(key, (map.get(key) || 0) + item.totalPrice);
  });
  return Array.from(map.entries()).map(([label, value]) => ({ label, value }));
};
