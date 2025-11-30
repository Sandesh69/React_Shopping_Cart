import type { ShoppingItem } from "../types/shopping";

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportJSON = (items: ShoppingItem[]) => {
  const blob = new Blob([JSON.stringify(items, null, 2)], {
    type: "application/json"
  });
  downloadBlob(blob, "shopping-list.json");
};

export const exportCSV = (items: ShoppingItem[]) => {
  const header = ["Name", "Category", "Subcategory", "Qty", "Price", "TotalPrice", "Date"];
  const rows = items.map((i) => [
    i.name,
    i.category,
    i.subcategory,
    i.qty,
    i.price,
    i.totalPrice,
    i.date
  ]);

  const csv =
    [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  downloadBlob(blob, "shopping-list.csv");
};
