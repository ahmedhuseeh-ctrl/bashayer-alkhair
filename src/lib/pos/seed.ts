import { lineCost, lineSell, round2 } from "@/lib/pos/format";
import type { CategoryId, Invoice, InvoiceLine, Persisted, Product, Purchase, Visual } from "@/lib/pos/types";

type Draft = {
  id: string;
  name: string;
  category: CategoryId;
  icon: string;
  cost: number;
  price: number;
  target: number;
  minQty: number;
  variable?: boolean;
};

type SaleLine = { id: string; qty: number; price?: number; cost?: number };
type Sale = { daysAgo: number; h: number; m: number; lines: SaleLine[] };

const CATALOG: Draft[] = [
  { id: "p-rice", name: "أرز أبيض 1 كجم", category: "market", icon: "basket", cost: 40, price: 50, target: 18, minQty: 6 },
  { id: "p-sugar", name: "سكر ناعم 1 كجم", category: "market", icon: "package", cost: 30, price: 38, target: 26, minQty: 8 },
  { id: "p-oil", name: "زيت خليط 1 لتر", category: "market", icon: "drops", cost: 70, price: 85, target: 4, minQty: 6 },
  { id: "p-milk", name: "لبن كامل 1 لتر", category: "market", icon: "milk", cost: 28, price: 34, target: 16, minQty: 8 },
  { id: "p-cheese", name: "جبنة مثلثات", category: "market", icon: "package", cost: 18, price: 25, target: 14, minQty: 6 },
  { id: "p-biscuit", name: "بسكويت شاي", category: "market", icon: "cookie", cost: 10, price: 15, target: 28, minQty: 10 },
  { id: "p-water", name: "مياه معدنية 1.5 لتر", category: "market", icon: "soda", cost: 5, price: 8, target: 32, minQty: 12 },
  { id: "p-tea", name: "شاي 100 فتلة", category: "market", icon: "coffee", cost: 50, price: 65, target: 9, minQty: 4 },
  { id: "p-detergent", name: "مسحوق غسيل 1 كجم", category: "market", icon: "spray", cost: 65, price: 80, target: 3, minQty: 5 },
  { id: "p-soap", name: "صابون سائل", category: "market", icon: "spark", cost: 20, price: 28, target: 5, minQty: 6 },
  { id: "p-samsung", name: "سامسونج جالاكسي A16", category: "phones", icon: "phone", cost: 5500, price: 6400, target: 1, minQty: 1 },
  { id: "p-realme", name: "ريلمي نوت 50", category: "phones", icon: "phone", cost: 4400, price: 5100, target: 2, minQty: 1 },
  { id: "p-infinix", name: "إنفينيكس سمارت 8", category: "phones", icon: "phone", cost: 3300, price: 3900, target: 3, minQty: 1 },
  { id: "p-charger", name: "شاحن 25 واط", category: "accessories", icon: "battery", cost: 80, price: 150, target: 3, minQty: 4 },
  { id: "p-headset", name: "سماعة سلكية", category: "accessories", icon: "headset", cost: 30, price: 60, target: 11, minQty: 4 },
  { id: "p-case", name: "جراب شفاف", category: "accessories", icon: "package", cost: 15, price: 40, target: 20, minQty: 8 },
  { id: "p-cable", name: "كابل تايب سي", category: "accessories", icon: "cable", cost: 20, price: 50, target: 14, minQty: 5 },
  { id: "p-cleo", name: "كليوباترا كينج سايز", category: "cigarettes", icon: "cigarette", cost: 65, price: 75, target: 26, minQty: 10 },
  { id: "p-lm", name: "إل إم أحمر", category: "cigarettes", icon: "cigarette", cost: 80, price: 95, target: 15, minQty: 8 },
  { id: "p-marl", name: "مارلبورو أحمر", category: "cigarettes", icon: "cigarette", cost: 100, price: 120, target: 8, minQty: 6 },
  { id: "p-vod-card", name: "كارت فودافون 15 جنيه", category: "topup", icon: "card", cost: 14, price: 15, target: 24, minQty: 8 },
  { id: "p-etis-card", name: "كارت اتصالات 25 جنيه", category: "topup", icon: "card", cost: 24, price: 25, target: 12, minQty: 6 },
  { id: "p-vod", name: "شحن فودافون", category: "topup", icon: "zap", cost: 97, price: 100, target: 0, minQty: 0, variable: true },
  { id: "p-etis", name: "شحن اتصالات", category: "topup", icon: "signal", cost: 97, price: 100, target: 0, minQty: 0, variable: true },
  { id: "p-orange", name: "شحن أورنج", category: "topup", icon: "zap", cost: 97, price: 100, target: 0, minQty: 0, variable: true },
  { id: "p-we", name: "شحن وي", category: "topup", icon: "signal", cost: 97, price: 100, target: 0, minQty: 0, variable: true },
  { id: "p-bills", name: "دفع فواتير فوري", category: "topup", icon: "wallet", cost: 100, price: 100, target: 0, minQty: 0, variable: true },
];

const SALES: Sale[] = [
  {
    daysAgo: 6,
    h: 12,
    m: 10,
    lines: [
      { id: "p-rice", qty: 2 },
      { id: "p-milk", qty: 3 },
      { id: "p-water", qty: 6 },
      { id: "p-cleo", qty: 4 },
      { id: "p-vod", qty: 1, price: 50, cost: 48.5 },
    ],
  },
  {
    daysAgo: 6,
    h: 18,
    m: 40,
    lines: [
      { id: "p-biscuit", qty: 4 },
      { id: "p-sugar", qty: 2 },
      { id: "p-soap", qty: 1 },
      { id: "p-case", qty: 2 },
    ],
  },
  {
    daysAgo: 5,
    h: 11,
    m: 5,
    lines: [
      { id: "p-oil", qty: 1 },
      { id: "p-tea", qty: 1 },
      { id: "p-lm", qty: 2 },
      { id: "p-charger", qty: 1 },
      { id: "p-etis", qty: 1, price: 100, cost: 97 },
    ],
  },
  {
    daysAgo: 4,
    h: 13,
    m: 20,
    lines: [
      { id: "p-water", qty: 8 },
      { id: "p-milk", qty: 2 },
      { id: "p-biscuit", qty: 5 },
      { id: "p-vod-card", qty: 4 },
      { id: "p-we", qty: 1, price: 20, cost: 19.4 },
    ],
  },
  {
    daysAgo: 3,
    h: 16,
    m: 15,
    lines: [
      { id: "p-samsung", qty: 1 },
      { id: "p-cable", qty: 1 },
      { id: "p-headset", qty: 1 },
      { id: "p-marl", qty: 2 },
    ],
  },
  {
    daysAgo: 2,
    h: 10,
    m: 45,
    lines: [
      { id: "p-sugar", qty: 3 },
      { id: "p-rice", qty: 1 },
      { id: "p-cheese", qty: 2 },
      { id: "p-cleo", qty: 5 },
      { id: "p-detergent", qty: 1 },
      { id: "p-orange", qty: 1, price: 30, cost: 29.1 },
      { id: "p-bills", qty: 1, price: 180, cost: 180 },
    ],
  },
  {
    daysAgo: 1,
    h: 12,
    m: 30,
    lines: [
      { id: "p-water", qty: 5 },
      { id: "p-oil", qty: 1 },
      { id: "p-biscuit", qty: 3 },
      { id: "p-etis-card", qty: 2 },
      { id: "p-lm", qty: 3 },
      { id: "p-soap", qty: 2 },
    ],
  },
  {
    daysAgo: 1,
    h: 19,
    m: 5,
    lines: [
      { id: "p-charger", qty: 1 },
      { id: "p-case", qty: 1 },
      { id: "p-cable", qty: 2 },
      { id: "p-tea", qty: 1 },
      { id: "p-cleo", qty: 3 },
      { id: "p-vod", qty: 1, price: 100, cost: 97 },
      { id: "p-we", qty: 1, price: 50, cost: 48.5 },
    ],
  },
];

function atDaysAgo(days: number, hour: number, minute: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date.getTime();
}

function visualOf(icon: string): Visual {
  return { kind: "icon", icon };
}

export function buildSeed(): Persisted {
  const byId = new Map(CATALOG.map((item) => [item.id, item]));
  const sold = new Map<string, number>();
  const invoices: Invoice[] = [];
  let number = 1042;
  let variableCost = 0;

  for (const sale of SALES) {
    const lines: InvoiceLine[] = sale.lines.map((line) => {
      const item = byId.get(line.id);
      if (!item) throw new Error(`unknown seed item ${line.id}`);
      const unitPrice = line.price ?? item.price;
      const unitCost = line.cost ?? item.cost;
      if (!item.variable) sold.set(item.id, (sold.get(item.id) ?? 0) + line.qty);
      else variableCost = round2(variableCost + lineCost(line.qty, unitCost));
      return {
        lineId: `${sale.daysAgo}-${sale.h}-${line.id}`,
        productId: item.id,
        name: item.name,
        category: item.category,
        variable: Boolean(item.variable),
        qty: line.qty,
        unitCost,
        unitPrice,
        visual: visualOf(item.icon),
      };
    });
    const totalSell = round2(lines.reduce((sum, line) => sum + lineSell(line.qty, line.unitPrice), 0));
    const totalCost = round2(lines.reduce((sum, line) => sum + lineCost(line.qty, line.unitCost), 0));
    invoices.push({
      id: `inv-${number}`,
      number,
      createdAt: atDaysAgo(sale.daysAgo, sale.h, sale.m),
      lines,
      totalSell,
      totalCost,
      profit: round2(totalSell - totalCost),
    });
    number += 1;
  }

  const stockedAt = atDaysAgo(6, 8, 20);
  const products: Product[] = [];
  const purchases: Purchase[] = [];

  for (const item of CATALOG) {
    const variable = Boolean(item.variable);
    const soldQty = sold.get(item.id) ?? 0;
    const opening = variable ? 0 : item.target + soldQty;
    products.push({
      id: item.id,
      name: item.name,
      category: item.category,
      visual: visualOf(item.icon),
      cost: item.cost,
      price: item.price,
      qty: variable ? 0 : item.target,
      minQty: item.minQty,
      variable,
      updatedAt: stockedAt,
    });
    if (!variable && opening > 0) {
      purchases.push({
        id: `buy-${item.id}`,
        createdAt: stockedAt,
        kind: "goods",
        category: item.category,
        productId: item.id,
        name: item.name,
        qty: opening,
        unitCost: item.cost,
        total: round2(opening * item.cost),
      });
    }
  }

  const fund = 900;
  purchases.push({
    id: "buy-machine",
    createdAt: stockedAt,
    kind: "balance",
    category: "topup",
    name: "شحن رصيد المكنة",
    qty: 1,
    unitCost: fund,
    total: fund,
    balanceAdded: fund,
  });

  return {
    version: 1,
    products,
    invoices,
    purchases,
    images: {},
    nextInvoiceNo: number,
    machineBalance: round2(fund - variableCost),
    machineMin: 400,
    cart: [],
    screen: "cashier",
    introSeen: false,
  };
}
