import { dayKey, formatKey, lineCost, lineSell, round2 } from "@/lib/pos/format";
import { CATEGORIES, categoryLabel, type CategoryFilter, type Invoice, type Purchase } from "@/lib/pos/types";

export type DayRow = {
  key: string;
  label: string;
  sales: number;
  cost: number;
  profit: number;
  purchases: number;
  invoices: number;
};

export type CategoryRow = {
  id: (typeof CATEGORIES)[number]["id"];
  label: string;
  sales: number;
  cost: number;
  profit: number;
  purchases: number;
};

export function buildReport(
  invoices: Invoice[],
  purchases: Purchase[],
  from: number,
  to: number,
  category: CategoryFilter,
) {
  const dayMap = new Map<string, DayRow>();
  const catMap = new Map<CategoryRow["id"], CategoryRow>();
  for (const cat of CATEGORIES) {
    catMap.set(cat.id, { id: cat.id, label: cat.label, sales: 0, cost: 0, profit: 0, purchases: 0 });
  }

  const ensureDay = (ts: number) => {
    const key = dayKey(ts);
    let row = dayMap.get(key);
    if (!row) {
      row = { key, label: formatKey(key), sales: 0, cost: 0, profit: 0, purchases: 0, invoices: 0 };
      dayMap.set(key, row);
    }
    return row;
  };

  let sales = 0;
  let cost = 0;
  const matchedInvoices: Invoice[] = [];

  for (const invoice of invoices) {
    if (invoice.createdAt < from || invoice.createdAt > to) continue;
    const lines = invoice.lines.filter((line) => category === "all" || line.category === category);
    if (lines.length === 0) continue;
    const totalSell = round2(lines.reduce((sum, line) => sum + lineSell(line.qty, line.unitPrice), 0));
    const totalCost = round2(lines.reduce((sum, line) => sum + lineCost(line.qty, line.unitCost), 0));
    matchedInvoices.push({
      ...invoice,
      lines,
      totalSell,
      totalCost,
      profit: round2(totalSell - totalCost),
    });
    const day = ensureDay(invoice.createdAt);
    day.invoices += 1;
    for (const line of lines) {
      const sell = lineSell(line.qty, line.unitPrice);
      const cogs = lineCost(line.qty, line.unitCost);
      sales = round2(sales + sell);
      cost = round2(cost + cogs);
      day.sales = round2(day.sales + sell);
      day.cost = round2(day.cost + cogs);
      day.profit = round2(day.sales - day.cost);
      const bucket = catMap.get(line.category);
      if (bucket) {
        bucket.sales = round2(bucket.sales + sell);
        bucket.cost = round2(bucket.cost + cogs);
        bucket.profit = round2(bucket.sales - bucket.cost);
      }
    }
  }

  let purchased = 0;
  const purchaseRows: Purchase[] = [];
  for (const purchase of purchases) {
    if (purchase.createdAt < from || purchase.createdAt > to) continue;
    if (category !== "all" && purchase.category !== category) continue;
    purchaseRows.push(purchase);
    purchased = round2(purchased + purchase.total);
    const day = ensureDay(purchase.createdAt);
    day.purchases = round2(day.purchases + purchase.total);
    const bucket = catMap.get(purchase.category);
    if (bucket) bucket.purchases = round2(bucket.purchases + purchase.total);
  }

  const byDay = [...dayMap.values()].sort((a, b) => (a.key < b.key ? 1 : -1));
  const byCategory = [...catMap.values()].filter(
    (row) => category === "all" || row.id === category,
  );

  return {
    sales,
    cost,
    profit: round2(sales - cost),
    purchased,
    byDay,
    byCategory,
    invoices: matchedInvoices.sort((a, b) => b.createdAt - a.createdAt),
    purchaseRows: purchaseRows.sort((a, b) => b.createdAt - a.createdAt),
  };
}

export function lowProducts<T extends { variable: boolean; qty: number; minQty: number }>(products: T[]) {
  return products
    .filter((product) => !product.variable && product.qty <= product.minQty)
    .sort((a, b) => a.qty - b.qty);
}

export function invoiceCategoryLabel(lines: { category: CategoryRow["id"] }[]) {
  const ids = [...new Set(lines.map((line) => line.category))];
  if (ids.length === 1) return categoryLabel(ids[0]!);
  return "أقسام متعددة";
}
