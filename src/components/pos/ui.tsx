import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { iconById } from "@/lib/pos/icons";
import { lineCost, lineSell, money, formatDateTime } from "@/lib/pos/format";
import { invoiceCategoryLabel } from "@/lib/pos/reports";
import {
  CATEGORIES,
  categoryLabel,
  type CategoryFilter,
  type Invoice,
  type Visual,
} from "@/lib/pos/types";

export const fieldClass =
  "h-11 w-full rounded-xl border border-line bg-bg px-3 text-base text-ink outline-none placeholder:text-muted focus:border-primary";

export function Btn({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "soft" | "accent" }) {
  const styles = {
    primary: "bg-primary text-primary-ink",
    ghost: "bg-surface text-ink shadow-card",
    soft: "bg-primary/10 text-primary",
    accent: "bg-accent text-accent-ink",
  }[variant];
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:opacity-50",
        styles,
        className,
      )}
      {...props}
    />
  );
}

export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button type="button" className="absolute inset-0 bg-ink/40" aria-label="إغلاق" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative z-10 max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl bg-surface p-4 shadow-pop sm:max-w-lg sm:rounded-2xl sm:p-5"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-xl text-muted"
            aria-label="إغلاق"
          >
            <X className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export function CategoryBar({
  value,
  onChange,
}: {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}) {
  const items: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "الكل" },
    ...CATEGORIES.map((category) => ({ id: category.id, label: category.label })),
  ];
  return (
    <div className="scroll-x pb-1">
      {items.map((item) => {
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "h-11 shrink-0 rounded-full px-4 text-sm font-semibold",
              active ? "bg-primary text-primary-ink" : "bg-surface text-ink shadow-card",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function ProductVisual({
  visual,
  images,
  className,
  iconClass = "size-10",
}: {
  visual: Visual;
  images: Record<string, string>;
  className?: string;
  iconClass?: string;
}) {
  const raw = visual.kind === "url" ? visual.url : visual.kind === "file" ? images[visual.imageId] : undefined;
  const [failed, setFailed] = useState<string | null>(null);
  const src = raw && failed !== raw ? raw : undefined;
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={cn("bg-bg object-cover", className)}
        onError={() => setFailed(raw ?? null)}
      />
    );
  }
  const Icon = iconById(visual.kind === "icon" ? visual.icon : "package");
  return (
    <div className={cn("grid place-items-center bg-bg text-primary", className)} aria-hidden>
      <Icon className={iconClass} strokeWidth={1.75} />
    </div>
  );
}

export function Stat({
  label,
  value,
  tone = "ink",
}: {
  label: string;
  value: string;
  tone?: "ink" | "primary" | "accent";
}) {
  const toneClass = tone === "primary" ? "text-primary" : tone === "accent" ? "text-accent" : "text-ink";
  return (
    <div className="rounded-2xl bg-surface p-3 shadow-card">
      <p className="text-xs text-muted">{label}</p>
      <p className={cn("mt-1 text-lg font-semibold tabular-nums", toneClass)}>{value}</p>
    </div>
  );
}

export function InvoiceBody({ invoice, images }: { invoice: Invoice; images: Record<string, string> }) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="font-semibold">
          فاتورة <span dir="ltr">#{invoice.number}</span>
        </p>
        <p className="text-sm text-muted">{formatDateTime(invoice.createdAt)}</p>
        <p className="text-sm text-muted">{invoiceCategoryLabel(invoice.lines)}</p>
      </div>
      <ul className="flex flex-col gap-3">
        {invoice.lines.map((line) => {
          const sell = lineSell(line.qty, line.unitPrice);
          const cost = lineCost(line.qty, line.unitCost);
          return (
            <li key={line.lineId} className="flex items-center gap-3">
              <ProductVisual
                visual={line.visual}
                images={images}
                className="size-14 shrink-0 rounded-lg"
                iconClass="size-6"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{line.name}</p>
                <p className="text-xs text-muted">
                  {categoryLabel(line.category)}
                  {line.variable ? " · عملية رصيد" : ` · × ${line.qty}`}
                </p>
                <p className="text-xs tabular-nums text-muted">
                  شراء {money(line.unitCost)} · بيع {money(line.unitPrice)}
                </p>
              </div>
              <div className="text-end">
                <p className="text-sm font-semibold tabular-nums">{money(sell)}</p>
                <p className="text-xs tabular-nums text-primary">ربح {money(sell - cost)}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <dl className="grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
        <div>
          <dt className="text-xs text-muted">الإجمالي</dt>
          <dd className="text-sm font-semibold tabular-nums">{money(invoice.totalSell)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">التكلفة</dt>
          <dd className="text-sm font-semibold tabular-nums">{money(invoice.totalCost)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">الربح</dt>
          <dd className="text-sm font-semibold tabular-nums text-primary">{money(invoice.profit)}</dd>
        </div>
      </dl>
    </div>
  );
}
