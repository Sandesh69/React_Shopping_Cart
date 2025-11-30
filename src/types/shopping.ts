export type Category =
  | "Dairy"
  | "Vegetables"
  | "Meat"
  | "Snacks"
  | "Beverages"
  | "Bakery"
  | "Fruits"
  | "Grains";

export interface ShoppingItem {
  id: string;
  name: string;
  category: Category | string;
  subcategory: string;
  qty: number;
  price: number;
  date: string;      // ISO string
  totalPrice: number;
  createdAt: number; // timestamp for "New" label
}
