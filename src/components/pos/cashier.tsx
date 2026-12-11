import { useMemo, useState } from "react";
import { Minus, Plus, Search, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { cartTotals } from "@/lib/pos/cart";
import { money, norm } from "@/lib/pos/format";
import { usePos } from "@/lib/pos/store";
import { categoryHint, categoryLabel, type CategoryFilter, type Product } from "@/lib/pos/types";
import { FundDialog, VariableDialog } from "@/components/pos/dialogs";
import { Btn, CategoryBar, ProductVisual } from "@/components/pos/ui";

export function CashierScreen() {
  const products = usePos((state) => state.products);
  const images = usePos((state) => state.images);
  const cart = usePos((state) => state.cart);
  const balance = usePos((state) => state.machineBalance);
  const machineMin = usePos((state) => state.machineMin);
  const addToCart = usePos((state) => state.addToCart);
  const setQty = usePos((state) => state.setQty);
  const removeLine = usePos((state) => state.removeLine);
  const clearCart = usePos((state) => state.clearCart);
  const checkout = usePos((state) => state.checkout);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [sheet, setSheet] = useState(false);
  const [fundOpen, setFundOpen] = useState(false);
  const [variableFor, setVariableFor] = useState<{ product: Product; lineId?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const shown = useMemo(() => {
    const q = norm(query);
    return products
      .filter((product) => {
        if (category !== "all" && product.category !== category) return false;
        if (!q) return true;
        return norm(`${product.name} ${categoryLabel(product.category)}`).includes(q);
      })
      .sort((a, b) => a.name.localeCompare(b.name, "ar"));
  }, [products, query, category]);

  const totals = cartTotals(cart);
  const editingLine = variableFor?.lineId ? cart.find((line) => line.lineId === variableFor.lineId) : undefined;

  function pay() {
    const result = checkout();
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    setSheet(false);
  }

  const cartPanel = (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">فاتورة البيع الحالية</h2>
        {cart.length > 0 ? (
          <button type="button" className="h-11 px-2 text-sm text-muted" onClick={clearCart}>
            تفريغ
          </button>
        ) : null}
      </div>
      {cart.length === 0 ? (
        <p className="rounded-2xl bg-bg px-3 py-8 text-center text-sm text-muted">لم تُضف أصناف بعد. اختر منتجاً من القائمة.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {cart.map((line) => (
            <li key={line.lineId} className="rounded-2xl bg-bg p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-medium">{line.name}</p>
                  <p className="text-xs text-muted">
                    {categoryLabel(line.category)}
                    {line.variable ? " · عملية رصيد" : ""}
                  </p>
                </div>
                <button type="button" className="grid size-11 place-items-center text-accent" aria-label="حذف الصنف" onClick={() => removeLine(line.lineId)}>
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                {line.variable ? (
                  <button
                    type="button"
                    className="h-11 rounded-xl bg-surface px-3 text-sm font-semibold"
                    onClick={() => {
                      const product = products.find((item) => item.id === line.productId);
                      if (product) setVariableFor({ product, lineId: line.lineId });
                    }}
                  >
                    تعديل المبلغ
                  </button>
                ) : (
                  <div className="flex items-center gap-1">
                    <button type="button" className="grid size-11 place-items-center rounded-xl bg-surface" aria-label="إنقاص" onClick={() => setQty(line.lineId, line.qty - 1)}>
                      <Minus className="size-4" />
                    </button>
                    <span className="w-8 text-center font-semibold tabular-nums">{line.qty}</span>
                    <button type="button" className="grid size-11 place-items-center rounded-xl bg-surface" aria-label="زيادة" onClick={() => setQty(line.lineId, line.qty + 1)}>
                      <Plus className="size-4" />
                    </button>
                  </div>
                )}
                <div className="text-end">
                  <p className="font-semibold tabular-nums">{money(line.qty * line.unitPrice)}</p>
                  <p className="text-xs tabular-nums text-muted">تكلفة {money(line.qty * line.unitCost)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="rounded-2xl bg-bg p-3">
        <div className="flex items-end justify-between">
          <span className="text-sm text-muted">الإجمالي</span>
          <span className="text-2xl font-semibold tabular-nums">{money(totals.sales)}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm text-muted">
          <span>التكلفة {money(totals.cost)}</span>
          <span className="text-primary">الربح {money(totals.profit)}</span>
        </div>
      </div>
      {error ? <p className="text-sm text-accent">{error}</p> : null}
      <Btn className="w-full" disabled={cart.length === 0} onClick={pay}>
        إتمام البيع وتسجيل الفاتورة
      </Btn>
    </div>
  );

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-4">
      <section className="flex min-w-0 flex-col gap-3">
        <div>
          <h1 className="text-xl font-semibold">الكاشير</h1>
          <p className="text-sm text-muted">
            {category === "all" ? "كل أقسام المحل" : categoryHint(category)}
          </p>
        </div>
        <label className="relative block">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            className="h-12 w-full rounded-2xl border border-line bg-surface ps-11 pe-3 text-base outline-none focus:border-primary"
            placeholder="ابحث عن منتج أو خدمة"
            value={query}
            aria-label="بحث"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <CategoryBar value={category} onChange={setCategory} />
        <button
          type="button"
          onClick={() => setFundOpen(true)}
          className="flex h-12 items-center justify-between rounded-2xl bg-surface px-3 text-sm shadow-card"
        >
          <span className="text-muted">رصيد المكنة</span>
          <span className={cn("font-semibold tabular-nums", balance <= machineMin ? "text-accent" : "text-ink")}>
            {money(balance)}
          </span>
        </button>
        {shown.length === 0 ? (
          <p className="rounded-2xl bg-surface px-4 py-10 text-center text-sm text-muted shadow-card">لا توجد أصناف في هذا العرض.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {shown.map((product) => {
              const low = !product.variable && product.qty <= product.minQty;
              const empty = !product.variable && product.qty <= 0;
              return (
                <article key={product.id} className="flex flex-col rounded-2xl bg-surface p-2 shadow-card">
                  <div className="relative">
                    <ProductVisual visual={product.visual} images={images} className="aspect-square w-full rounded-lg" />
                    {low ? (
                      <span className="absolute start-2 top-2 rounded-full bg-accent px-2 py-1 text-xs font-semibold text-accent-ink">
                        {empty ? "نفد" : "قرب يخلص"}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 px-1.5 pt-2.5 pb-1.5">
                    <div>
                      <h2 className="line-clamp-2 text-sm font-semibold leading-snug">{product.name}</h2>
                      <p className="mt-1 text-xs text-muted">{categoryLabel(product.category)}</p>
                    </div>
                    <div className="mt-auto flex items-end justify-between gap-2">
                      <p className="font-semibold tabular-nums">{money(product.price)}</p>
                      <p className={cn("text-xs tabular-nums", low ? "text-accent" : "text-muted")}>
                        {product.variable ? "مبلغ مفتوح" : `متوفر ${product.qty}`}
                      </p>
                    </div>
                    <Btn
                      className="w-full"
                      variant={empty ? "ghost" : "primary"}
                      disabled={empty}
                      onClick={() => {
                        if (product.variable) setVariableFor({ product });
                        else addToCart(product.id);
                      }}
                    >
                      {empty ? "نفد" : product.variable ? "تسجيل عملية" : "إضافة"}
                    </Btn>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
      <aside className="sticky top-36 hidden lg:block">
        <div className="rounded-2xl bg-surface p-4 shadow-card">{cartPanel}</div>
      </aside>
      {totals.count > 0 ? (
        <button
          type="button"
          className="fixed inset-x-4 bottom-20 z-30 flex h-14 items-center justify-between rounded-2xl bg-primary px-4 text-primary-ink shadow-pop lg:hidden"
          onClick={() => setSheet(true)}
        >
          <span className="text-sm font-semibold">الفاتورة · {totals.count}</span>
          <span className="font-semibold tabular-nums">{money(totals.sales)}</span>
        </button>
      ) : null}
      {sheet ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-ink/40" aria-label="إغلاق الفاتورة" onClick={() => setSheet(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-2xl bg-surface p-4 shadow-pop">
            {cartPanel}
          </div>
        </div>
      ) : null}
      {fundOpen ? <FundDialog onClose={() => setFundOpen(false)} /> : null}
      {variableFor ? (
        <VariableDialog product={variableFor.product} line={editingLine} onClose={() => setVariableFor(null)} />
      ) : null}
    </div>
  );
}
