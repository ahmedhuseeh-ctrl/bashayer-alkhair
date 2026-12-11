export const CATEGORIES = [
  {
    id: "market",
    label: "سوبر ماركت",
    hint: "بقالة، مشروبات، ألبان، بسكوت، منظفات",
  },
  { id: "phones", label: "موبايلات", hint: "هواتف جديدة ومتداولة" },
  {
    id: "accessories",
    label: "إكسسوارات موبايلات",
    hint: "شواحن، كابلات، جرابات، سماعات",
  },
  { id: "cigarettes", label: "سجائر", hint: "عبوات السجائر" },
  {
    id: "topup",
    label: "مكنة رصيد فوري",
    hint: "كروت شحن وعمليات بمبلغ التحصيل والتكلفة",
  },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export type ScreenId = "cashier" | "stock" | "low" | "accounts";
export type CategoryFilter = CategoryId | "all";

export type Visual =
  | { kind: "icon"; icon: string }
  | { kind: "url"; url: string }
  | { kind: "file"; imageId: string };

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  visual: Visual;
  cost: number;
  price: number;
  qty: number;
  minQty: number;
  variable: boolean;
  updatedAt: number;
};

export type CartLine = {
  lineId: string;
  productId: string;
  name: string;
  category: CategoryId;
  variable: boolean;
  qty: number;
  unitCost: number;
  unitPrice: number;
};

export type InvoiceLine = {
  lineId: string;
  productId: string;
  name: string;
  category: CategoryId;
  variable: boolean;
  qty: number;
  unitCost: number;
  unitPrice: number;
  visual: Visual;
};

export type Invoice = {
  id: string;
  number: number;
  createdAt: number;
  lines: InvoiceLine[];
  totalSell: number;
  totalCost: number;
  profit: number;
};

export type Purchase = {
  id: string;
  createdAt: number;
  kind: "goods" | "balance";
  category: CategoryId;
  productId?: string;
  name: string;
  qty: number;
  unitCost: number;
  total: number;
  balanceAdded?: number;
};

export type Persisted = {
  version: 1;
  products: Product[];
  invoices: Invoice[];
  purchases: Purchase[];
  images: Record<string, string>;
  nextInvoiceNo: number;
  machineBalance: number;
  machineMin: number;
  cart: CartLine[];
  screen: ScreenId;
  introSeen: boolean;
};

export type ProductDraft = {
  name: string;
  category: CategoryId;
  visual: Visual;
  cost: number;
  price: number;
  qty: number;
  minQty: number;
  variable: boolean;
};

export function categoryLabel(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function categoryHint(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)?.hint ?? "";
}

export function emptyPersisted(): Persisted {
  return {
    version: 1,
    products: [],
    invoices: [],
    purchases: [],
    images: {},
    nextInvoiceNo: 1001,
    machineBalance: 0,
    machineMin: 200,
    cart: [],
    screen: "cashier",
    introSeen: true,
  };
}
