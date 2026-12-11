import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { money, norm } from "@/lib/pos/format";
import { lowProducts } from "@/lib/pos/reports";
import { usePos } from "@/lib/pos/store";
import { categoryLabel, type CategoryFilter, type CategoryId, type Product } from "@/lib/pos/types";
import { ConfirmDialog, FundDialog, RestockDialog } from "@/components/pos/dialogs";
import { ProductForm } from "@/components/pos/product-form";
import { Btn, CategoryBar, ProductVisual } from "@/components/pos/ui";

function useFiltered(category: CategoryFilter, query: string, onlyLow: boolean) {
  const products = usePos((state) => state.products);
  return useMemo(() => {
    const q = norm(query);
    const base = onlyLow ? lowProducts(products) : products;
    return base
      .filter((product) => {
        if (category !== "all" && product.category !== category) return false;
        if (!q) return true;
        return norm(`${product.name} ${categoryLabel(product.category)}`).includes(q);
      })
      .sort((a, b) => (onlyLow ? a.qty - b.qty || a.name.localeCompare(b.name, "ar") : a.name.localeCompare(b.name, "ar")));
  }, [products, category, query, onlyLow]);
}

function StockCard({
  product,
  onEdit,
  onRestock,
  onDelete,
}: {
  product: Product;
  onEdit: () => void;
  onRestock: () => void;
  onDelete: () => void;
}) {
  const images = usePos((state) => state.images);
  const low = !product.variable && product.qty <= product.minQty;
  return (
    <article className="rounded-2xl bg-surface p-3 shadow-card">
      <div className="flex gap-3">
        <ProductVisual visual={product.visual} images={images} className="size-20 shrink-0 rounded-lg" iconClass="size-8" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold">{product.name}</h2>
          <p className="text-xs text-muted">{categoryLabel(product.category)}</p>
          <p className="mt-1 text-sm font-semibold tabular-nums">بيع {money(product.price)}</p>
          <p className="text-xs tabular-nums text-muted">شراء {money(product.cost)}</p>
          <p className={cn("text-sm tabular-nums", low ? "font-semibold text-accent" : "text-muted")}>
            {product.variable ? "عملية بمبلغ مفتوح" : `المتبقي ${product.qty} · حد ${product.minQty}`}
          </p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Btn variant="ghost" className="flex-1" onClick={onEdit}>
          تعديل
        </Btn>
        {product.variable ? null : (
          <Btn variant="soft" className="flex-1" onClick={onRestock}>
            توريد
          </Btn>
        )}
        <Btn variant="accent" className="px-3" aria-label="حذف" onClick={onDelete}>
          حذف
        </Btn>
      </div>
    </article>
  );
}

export function StockScreen() {
  return <InventoryView title="المخزون" onlyLow={false} />;
}

export function LowScreen() {
  return <InventoryView title="قرب يخلص" onlyLow />;
}

function InventoryView({ title, onlyLow }: { title: string; onlyLow: boolean }) {
  const balance = usePos((state) => state.machineBalance);
  const machineMin = usePos((state) => state.machineMin);
  const deleteProduct = usePos((state) => state.deleteProduct);
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [restock, setRestock] = useState<Product | null>(null);
  const [removing, setRemoving] = useState<Product | null>(null);
  const [fundOpen, setFundOpen] = useState(false);
  const shown = useFiltered(category, query, onlyLow);
  const machineLow = balance <= machineMin;
  const initialCategory: CategoryId = category === "all" ? "market" : category;

  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{title}</h1>
          <p className="text-sm text-muted">
            {onlyLow ? "أصناف وصلت لحد التنبيه أو أقل" : `${shown.length} صنف في هذا العرض`}
          </p>
        </div>
        {onlyLow ? null : (
          <Btn className="hidden lg:inline-flex" onClick={() => setEditing("new")}>
            <Plus className="size-4" />
            إضافة منتج
          </Btn>
        )}
      </div>
      <label className="relative block">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          className="h-12 w-full rounded-2xl border border-line bg-surface ps-11 pe-3 text-base outline-none focus:border-primary"
          placeholder="بحث في المخزون"
          aria-label="بحث في المخزون"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <CategoryBar value={category} onChange={setCategory} />
      {machineLow || !onlyLow ? (
        <button
          type="button"
          onClick={() => setFundOpen(true)}
          className="flex h-12 items-center justify-between rounded-2xl bg-surface px-3 text-sm shadow-card"
        >
          <span>{machineLow ? "رصيد المكنة قرب الحد" : "رصيد المكنة"}</span>
          <span className={cn("font-semibold tabular-nums", machineLow ? "text-accent" : "text-ink")}>{money(balance)}</span>
        </button>
      ) : null}
      {shown.length === 0 ? (
        <p className="rounded-2xl bg-surface px-4 py-10 text-center text-sm text-muted shadow-card">
          {onlyLow ? "لا يوجد نقص حالياً. الكميات فوق حد التنبيه." : "لا توجد أصناف. أضف أول منتج للمحل."}
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {shown.map((product) => (
            <StockCard
              key={product.id}
              product={product}
              onEdit={() => setEditing(product)}
              onRestock={() => setRestock(product)}
              onDelete={() => setRemoving(product)}
            />
          ))}
        </div>
      )}
      {onlyLow ? null : (
        <button
          type="button"
          className="fixed end-4 bottom-24 z-30 grid size-14 place-items-center rounded-2xl bg-primary text-primary-ink shadow-pop lg:hidden"
          aria-label="إضافة منتج"
          onClick={() => setEditing("new")}
        >
          <Plus className="size-6" />
        </button>
      )}
      {editing ? (
        <ProductForm
          product={editing === "new" ? undefined : editing}
          initialCategory={editing === "new" ? initialCategory : editing.category}
          onClose={() => setEditing(null)}
        />
      ) : null}
      {restock ? <RestockDialog product={restock} onClose={() => setRestock(null)} /> : null}
      {removing ? (
        <ConfirmDialog
          title="حذف الصنف"
          body={`سيُحذف «${removing.name}» من المخزون. الفواتير القديمة تبقى بتفاصيلها.`}
          confirmLabel="حذف"
          onConfirm={() => deleteProduct(removing.id)}
          onClose={() => setRemoving(null)}
        />
      ) : null}
      {fundOpen ? <FundDialog onClose={() => setFundOpen(false)} /> : null}
    </section>
  );
}
