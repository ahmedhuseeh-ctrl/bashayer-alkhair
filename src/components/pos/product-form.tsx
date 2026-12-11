import { useState } from "react";
import { ImagePlus, Link2, Shapes } from "lucide-react";
import { cn } from "@/lib/cn";
import { compressImage } from "@/lib/pos/image";
import { CATEGORY_ICON, PRODUCT_ICONS } from "@/lib/pos/icons";
import { parseMoney, parseQty } from "@/lib/pos/format";
import { usePos } from "@/lib/pos/store";
import { CATEGORIES, type CategoryId, type Product, type Visual } from "@/lib/pos/types";
import { Btn, Field, Modal, ProductVisual, fieldClass } from "@/components/pos/ui";

export function ProductForm({
  product,
  initialCategory,
  onClose,
}: {
  product?: Product;
  initialCategory: CategoryId;
  onClose: () => void;
}) {
  const images = usePos((state) => state.images);
  const saveProduct = usePos((state) => state.saveProduct);
  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState<CategoryId>(product?.category ?? initialCategory);
  const [cost, setCost] = useState(product ? String(product.cost) : "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [qty, setQty] = useState(product ? String(product.qty) : "");
  const [minQty, setMinQty] = useState(product ? String(product.minQty) : "3");
  const [variable, setVariable] = useState(product?.variable ?? false);
  const initialMode = product?.visual.kind ?? "icon";
  const [mode, setMode] = useState<"icon" | "url" | "file">(initialMode);
  const [icon, setIcon] = useState(product?.visual.kind === "icon" ? product.visual.icon : CATEGORY_ICON[initialCategory] ?? "package");
  const [iconTouched, setIconTouched] = useState(product?.visual.kind === "icon");
  const [url, setUrl] = useState(product?.visual.kind === "url" ? product.visual.url : "");
  const [fileId, setFileId] = useState(product?.visual.kind === "file" ? product.visual.imageId : "");
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previewImages = pendingUrl ? { ...images, preview: pendingUrl } : images;
  const preview: Visual =
    mode === "url" && /^https?:\/\//i.test(url.trim())
      ? { kind: "url", url: url.trim() }
      : mode === "file" && (pendingUrl || fileId)
        ? { kind: "file", imageId: pendingUrl ? "preview" : fileId }
        : { kind: "icon", icon };

  function onCategory(next: CategoryId) {
    setCategory(next);
    if (next !== "topup") setVariable(false);
    if (!iconTouched) setIcon(CATEGORY_ICON[next] ?? "package");
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const dataUrl = await compressImage(file);
      setPendingUrl(dataUrl);
      setMode("file");
    } catch {
      setError("تعذّر قراءة الصورة. جرّب ملفاً آخر أو رابطاً.");
    } finally {
      setBusy(false);
    }
  }

  function submit() {
    const parsedCost = parseMoney(cost);
    const parsedPrice = parseMoney(price);
    if (!name.trim()) {
      setError("اكتب اسم المنتج أو الخدمة.");
      return;
    }
    if (parsedCost === null || parsedPrice === null) {
      setError("أدخل سعر الشراء وسعر البيع بشكل صحيح.");
      return;
    }
    const isVariable = category === "topup" && variable;
    const parsedQty = isVariable ? 0 : parseQty(qty);
    const parsedMin = isVariable ? 0 : parseQty(minQty);
    if (!isVariable && (parsedQty === null || parsedMin === null)) {
      setError("أدخل الكمية وحد التنبيه.");
      return;
    }
    let visual: Visual;
    let newImage: { id: string; dataUrl: string } | undefined;
    if (mode === "icon") {
      visual = { kind: "icon", icon };
    } else if (mode === "url") {
      const nextUrl = url.trim();
      if (!/^https?:\/\//i.test(nextUrl)) {
        setError("رابط الصورة يجب أن يبدأ بـ http:// أو https://");
        return;
      }
      visual = { kind: "url", url: nextUrl };
    } else if (pendingUrl) {
      const id = crypto.randomUUID();
      newImage = { id, dataUrl: pendingUrl };
      visual = { kind: "file", imageId: id };
    } else if (fileId) {
      visual = { kind: "file", imageId: fileId };
    } else {
      setError("اختر صورة، أو بدّل إلى أيقونة جاهزة.");
      return;
    }
    saveProduct(
      {
        name,
        category,
        visual,
        cost: parsedCost,
        price: parsedPrice,
        qty: parsedQty ?? 0,
        minQty: parsedMin ?? 0,
        variable: isVariable,
      },
      product?.id,
      newImage,
    );
    onClose();
  }

  const modes = [
    { id: "icon" as const, label: "أيقونة", Icon: Shapes },
    { id: "file" as const, label: "من الجهاز", Icon: ImagePlus },
    { id: "url" as const, label: "رابط", Icon: Link2 },
  ];

  return (
    <Modal title={product ? "تعديل الصنف" : "إضافة صنف"} onClose={onClose}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <ProductVisual visual={preview} images={previewImages} className="size-20 rounded-xl" />
          <p className="text-sm text-pretty text-muted">صورة من الجهاز، أو رابط، أو أيقونة إن لم تتوفر صورة.</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={cn(
                "flex h-11 items-center justify-center gap-1 rounded-xl text-sm font-semibold",
                mode === item.id ? "bg-primary text-primary-ink" : "bg-bg text-ink",
              )}
            >
              <item.Icon className="size-4" />
              {item.label}
            </button>
          ))}
        </div>
        {mode === "icon" ? (
          <div className="grid grid-cols-5 gap-2">
            {PRODUCT_ICONS.map((item) => {
              const active = icon === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={active}
                  onClick={() => {
                    setIconTouched(true);
                    setIcon(item.id);
                  }}
                  className={cn(
                    "grid h-11 place-items-center rounded-xl",
                    active ? "bg-primary text-primary-ink" : "bg-bg text-ink",
                  )}
                >
                  <item.Icon className="size-5" />
                </button>
              );
            })}
          </div>
        ) : null}
        {mode === "url" ? (
          <Field label="رابط الصورة">
            <input
              className={fieldClass}
              value={url}
              placeholder="https://"
              onChange={(event) => setUrl(event.target.value)}
            />
          </Field>
        ) : null}
        {mode === "file" ? (
          <label className="flex h-11 cursor-pointer items-center justify-center rounded-xl bg-bg text-sm font-semibold">
            {busy ? "جارٍ تجهيز الصورة…" : pendingUrl || fileId ? "تغيير الصورة" : "اختيار صورة من الجهاز"}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => void onFile(event.target.files?.[0])}
            />
          </label>
        ) : null}
        <Field label="اسم المنتج أو الخدمة">
          <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} />
        </Field>
        <Field label="القسم">
          <select
            className={fieldClass}
            value={category}
            onChange={(event) => onCategory(event.target.value as CategoryId)}
          >
            {CATEGORIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label={variable && category === "topup" ? "تكلفة افتراضية" : "سعر الشراء"}>
            <input className={fieldClass} inputMode="decimal" value={cost} onChange={(event) => setCost(event.target.value)} />
          </Field>
          <Field label={variable && category === "topup" ? "تحصيل افتراضي" : "سعر البيع"}>
            <input className={fieldClass} inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} />
          </Field>
        </div>
        {category === "topup" ? (
          <label className="flex items-start gap-2 rounded-xl bg-bg p-3 text-sm">
            <input
              type="checkbox"
              className="mt-1"
              checked={variable}
              onChange={(event) => setVariable(event.target.checked)}
            />
            <span>
              عملية بمبلغ مفتوح (شحن أو خدمة). يُدخل مبلغ التحصيل والتكلفة عند البيع، وتُخصم التكلفة من رصيد المكنة
              لا من كمية.
            </span>
          </label>
        ) : null}
        {!(category === "topup" && variable) ? (
          <div className="grid grid-cols-2 gap-2">
            <Field label="الكمية المتاحة">
              <input className={fieldClass} inputMode="numeric" value={qty} onChange={(event) => setQty(event.target.value)} />
            </Field>
            <Field label="حد التنبيه">
              <input
                className={fieldClass}
                inputMode="numeric"
                value={minQty}
                onChange={(event) => setMinQty(event.target.value)}
              />
            </Field>
          </div>
        ) : (
          <p className="text-xs text-muted">
            سعرا الشراء والبيع هنا نسبة إرشادية فقط. مثال: 97 تكلفة مقابل 100 تحصيل تعني ربح 3٪ على أي مبلغ.
          </p>
        )}
        {error ? <p className="text-sm text-accent">{error}</p> : null}
        <Btn className="w-full" onClick={submit} disabled={busy}>
          {product ? "حفظ التعديل" : "إضافة الصنف"}
        </Btn>
      </div>
    </Modal>
  );
}
