import { create } from "zustand";
import { loadPersisted, savePersisted } from "@/lib/pos/db";
import { lineCost, lineSell, round2 } from "@/lib/pos/format";
import { buildSeed } from "@/lib/pos/seed";
import {
  emptyPersisted,
  type CartLine,
  type Invoice,
  type Persisted,
  type ProductDraft,
  type ScreenId,
} from "@/lib/pos/types";

type Notice = { text: string; at: number };

type PosState = Persisted & {
  ready: boolean;
  notice: Notice | null;
  receipt: Invoice | null;
  hydrate: () => Promise<void>;
  setScreen: (screen: ScreenId) => void;
  dismissNotice: () => void;
  dismissIntro: () => void;
  dismissReceipt: () => void;
  saveProduct: (draft: ProductDraft, editingId?: string, newImage?: { id: string; dataUrl: string }) => void;
  deleteProduct: (id: string) => void;
  restock: (productId: string, qty: number, unitCost: number, updateCost: boolean) => void;
  fundMachine: (added: number, paid: number, minBalance: number) => void;
  addToCart: (productId: string) => void;
  addVariable: (productId: string, unitPrice: number, unitCost: number, lineId?: string) => void;
  setQty: (lineId: string, qty: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
  checkout: () => { ok: true; invoice: Invoice } | { ok: false; error: string };
  resetAll: () => void;
  restoreDemo: () => void;
};

const SCREENS: ScreenId[] = ["cashier", "stock", "low", "accounts"];

function isPersisted(value: unknown): value is Persisted {
  if (!value || typeof value !== "object") return false;
  const row = value as Persisted;
  return (
    row.version === 1 &&
    Array.isArray(row.products) &&
    Array.isArray(row.invoices) &&
    Array.isArray(row.purchases) &&
    Array.isArray(row.cart) &&
    !!row.images &&
    typeof row.images === "object" &&
    typeof row.machineBalance === "number" &&
    typeof row.nextInvoiceNo === "number"
  );
}

function toPersisted(state: PosState): Persisted {
  return {
    version: 1,
    products: state.products,
    invoices: state.invoices,
    purchases: state.purchases,
    images: state.images,
    nextInvoiceNo: state.nextInvoiceNo,
    machineBalance: state.machineBalance,
    machineMin: state.machineMin,
    cart: state.cart,
    screen: SCREENS.includes(state.screen) ? state.screen : "cashier",
    introSeen: state.introSeen,
  };
}

let saveTimer: ReturnType<typeof setTimeout> | undefined;
let latest: Persisted | null = null;

function persistSoon(data: Persisted) {
  latest = data;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (latest) void savePersisted(latest);
  }, 180);
}

function flushPersist(data: Persisted) {
  latest = data;
  if (saveTimer) clearTimeout(saveTimer);
  void savePersisted(data);
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && latest) void savePersisted(latest);
  });
}

function notice(text: string): Notice {
  return { text, at: Date.now() };
}

export const usePos = create<PosState>((set, get) => ({
  ...emptyPersisted(),
  ready: false,
  notice: null,
  receipt: null,

  hydrate: async () => {
    if (get().ready) return;
    const saved = await loadPersisted();
    const data = isPersisted(saved) ? { ...saved, screen: SCREENS.includes(saved.screen) ? saved.screen : "cashier" } : buildSeed();
    set({ ...data, ready: true, notice: null, receipt: null });
  },

  setScreen: (screen) => set({ screen }),
  dismissNotice: () => set({ notice: null }),
  dismissIntro: () => set({ introSeen: true }),
  dismissReceipt: () => set({ receipt: null }),

  saveProduct: (draft, editingId, newImage) => {
    const name = draft.name.trim();
    if (!name) {
      set({ notice: notice("اكتب اسم المنتج") });
      return;
    }
    const now = Date.now();
    const variable = draft.category === "topup" && draft.variable;
    const products = get().products.map((product) => ({ ...product }));
    const images = { ...get().images };
    if (newImage) images[newImage.id] = newImage.dataUrl;
    const purchases = [...get().purchases];

    if (!editingId) {
      const id = crypto.randomUUID();
      const qty = variable ? 0 : draft.qty;
      products.unshift({
        id,
        name,
        category: draft.category,
        visual: draft.visual,
        cost: draft.cost,
        price: draft.price,
        qty,
        minQty: variable ? 0 : draft.minQty,
        variable,
        updatedAt: now,
      });
      if (!variable && qty > 0) {
        purchases.push({
          id: crypto.randomUUID(),
          createdAt: now,
          kind: "goods",
          category: draft.category,
          productId: id,
          name,
          qty,
          unitCost: draft.cost,
          total: round2(qty * draft.cost),
        });
      }
      set({ products, images, purchases, notice: notice("تمت إضافة الصنف") });
      return;
    }

    const index = products.findIndex((product) => product.id === editingId);
    if (index < 0) return;
    const prev = products[index]!;
    const qty = variable ? 0 : draft.qty;
    const delta = variable || prev.variable ? 0 : qty - prev.qty;
    products[index] = {
      ...prev,
      name,
      category: draft.category,
      visual: draft.visual,
      cost: draft.cost,
      price: draft.price,
      qty,
      minQty: variable ? 0 : draft.minQty,
      variable,
      updatedAt: now,
    };
    if (delta > 0) {
      purchases.push({
        id: crypto.randomUUID(),
        createdAt: now,
        kind: "goods",
        category: draft.category,
        productId: editingId,
        name,
        qty: delta,
        unitCost: draft.cost,
        total: round2(delta * draft.cost),
      });
    }
    set({ products, images, purchases, notice: notice("تم حفظ التعديل") });
  },

  deleteProduct: (id) => {
    set({
      products: get().products.filter((product) => product.id !== id),
      cart: get().cart.filter((line) => line.productId !== id),
      notice: notice("تم حذف الصنف. الفواتير السابقة تبقى محفوظة"),
    });
  },

  restock: (productId, qty, unitCost, updateCost) => {
    if (qty <= 0) {
      set({ notice: notice("أدخل كمية التوريد") });
      return;
    }
    const now = Date.now();
    const products = get().products.map((product) => {
      if (product.id !== productId || product.variable) return product;
      return {
        ...product,
        qty: product.qty + qty,
        cost: updateCost ? unitCost : product.cost,
        updatedAt: now,
      };
    });
    const product = products.find((item) => item.id === productId);
    if (!product || product.variable) return;
    set({
      products,
      purchases: [
        ...get().purchases,
        {
          id: crypto.randomUUID(),
          createdAt: now,
          kind: "goods",
          category: product.category,
          productId,
          name: product.name,
          qty,
          unitCost,
          total: round2(qty * unitCost),
        },
      ],
      notice: notice("تم توريد الكمية وتسجيلها في المشتريات"),
    });
  },

  fundMachine: (added, paid, minBalance) => {
    const min = Math.max(0, round2(minBalance));
    if (added <= 0 && paid <= 0) {
      set({ machineMin: min, notice: notice("تم تحديث حد تنبيه الرصيد") });
      return;
    }
    if (added <= 0 || paid < 0) {
      set({ notice: notice("أدخل الرصيد المضاف والمبلغ المدفوع") });
      return;
    }
    const now = Date.now();
    set({
      machineBalance: round2(get().machineBalance + added),
      machineMin: min,
      purchases: [
        ...get().purchases,
        {
          id: crypto.randomUUID(),
          createdAt: now,
          kind: "balance",
          category: "topup",
          name: "شحن رصيد المكنة",
          qty: 1,
          unitCost: paid,
          total: round2(paid),
          balanceAdded: round2(added),
        },
      ],
      notice: notice("تم إضافة الرصيد وتسجيل تكلفته"),
    });
  },

  addToCart: (productId) => {
    const product = get().products.find((item) => item.id === productId);
    if (!product || product.variable) return;
    if (product.qty <= 0) {
      set({ notice: notice("نفدت كمية هذا الصنف") });
      return;
    }
    const cart = get().cart;
    const existing = cart.find((line) => line.productId === productId && !line.variable);
    const used = existing?.qty ?? 0;
    if (used + 1 > product.qty) {
      set({ notice: notice("لا توجد كمية إضافية في المخزون") });
      return;
    }
    if (existing) {
      set({
        cart: cart.map((line) => (line.lineId === existing.lineId ? { ...line, qty: line.qty + 1 } : line)),
      });
      return;
    }
    const line: CartLine = {
      lineId: crypto.randomUUID(),
      productId: product.id,
      name: product.name,
      category: product.category,
      variable: false,
      qty: 1,
      unitCost: product.cost,
      unitPrice: product.price,
    };
    set({ cart: [...cart, line] });
  },

  addVariable: (productId, unitPrice, unitCost, lineId) => {
    const product = get().products.find((item) => item.id === productId);
    if (!product) return;
    if (unitPrice <= 0) {
      set({ notice: notice("أدخل مبلغ التحصيل") });
      return;
    }
    const cart = get().cart;
    if (lineId) {
      set({
        cart: cart.map((line) =>
          line.lineId === lineId ? { ...line, unitPrice: round2(unitPrice), unitCost: round2(unitCost), qty: 1 } : line,
        ),
        notice: notice("تم تعديل العملية"),
      });
      return;
    }
    const line: CartLine = {
      lineId: crypto.randomUUID(),
      productId: product.id,
      name: product.name,
      category: product.category,
      variable: true,
      qty: 1,
      unitCost: round2(unitCost),
      unitPrice: round2(unitPrice),
    };
    set({ cart: [...cart, line], notice: notice("أُضيفت العملية للفاتورة") });
  },

  setQty: (lineId, qty) => {
    const line = get().cart.find((item) => item.lineId === lineId);
    if (!line || line.variable) return;
    if (qty <= 0) {
      set({ cart: get().cart.filter((item) => item.lineId !== lineId) });
      return;
    }
    const product = get().products.find((item) => item.id === line.productId);
    let nextQty = qty;
    if (product && nextQty > product.qty) {
      nextQty = product.qty;
      set({ notice: notice("تم ضبط الكمية على المتاح") });
    }
    set({
      cart: get().cart.map((item) => (item.lineId === lineId ? { ...item, qty: nextQty } : item)),
    });
  },

  removeLine: (lineId) => set({ cart: get().cart.filter((line) => line.lineId !== lineId) }),
  clearCart: () => set({ cart: [] }),

  checkout: () => {
    const state = get();
    if (state.cart.length === 0) return { ok: false, error: "الفاتورة فارغة" };
    const products = state.products.map((product) => ({ ...product }));
    const byId = new Map(products.map((product) => [product.id, product]));
    let balance = state.machineBalance;
    for (const line of state.cart) {
      const product = byId.get(line.productId);
      if (!product) return { ok: false, error: `الصنف «${line.name}» لم يعد موجوداً` };
      if (line.variable) {
        const cost = lineCost(line.qty, line.unitCost);
        if (cost > balance + 0.001) {
          return { ok: false, error: "رصيد المكنة لا يكفي لتكلفة عمليات الشحن" };
        }
        balance = round2(balance - cost);
      } else if (line.qty > product.qty) {
        return { ok: false, error: `الكمية غير متاحة: ${product.name}` };
      } else {
        product.qty = round2(product.qty - line.qty);
        product.updatedAt = Date.now();
      }
    }
    const lines = state.cart.map((line) => {
      const product = byId.get(line.productId)!;
      return {
        lineId: line.lineId,
        productId: product.id,
        name: line.name,
        category: line.category,
        variable: line.variable,
        qty: line.qty,
        unitCost: line.unitCost,
        unitPrice: line.unitPrice,
        visual: product.visual,
      };
    });
    const totalSell = round2(lines.reduce((sum, line) => sum + lineSell(line.qty, line.unitPrice), 0));
    const totalCost = round2(lines.reduce((sum, line) => sum + lineCost(line.qty, line.unitCost), 0));
    const invoice: Invoice = {
      id: crypto.randomUUID(),
      number: state.nextInvoiceNo,
      createdAt: Date.now(),
      lines,
      totalSell,
      totalCost,
      profit: round2(totalSell - totalCost),
    };
    const next: Partial<PosState> = {
      products,
      machineBalance: balance,
      invoices: [invoice, ...state.invoices],
      nextInvoiceNo: state.nextInvoiceNo + 1,
      cart: [],
      receipt: invoice,
      notice: notice("تم تسجيل الفاتورة وخصم المخزون"),
    };
    set(next);
    flushPersist(toPersisted({ ...get() }));
    return { ok: true, invoice };
  },

  resetAll: () => {
    const data = emptyPersisted();
    set({ ...data, ready: true, notice: notice("تم مسح البيانات والبدء من جديد"), receipt: null });
    flushPersist(data);
  },

  restoreDemo: () => {
    const data = buildSeed();
    set({ ...data, ready: true, notice: notice("عادت البيانات التجريبية"), receipt: null });
    flushPersist(data);
  },
}));

usePos.subscribe((state) => {
  if (!state.ready) return;
  persistSoon(toPersisted(state));
});
