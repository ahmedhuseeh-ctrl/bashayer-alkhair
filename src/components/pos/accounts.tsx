import { useEffect, useMemo, useState, type ComponentType } from "react";
import { formatDateTime, monthBounds, parseDayEnd, parseDayStart, todayBounds, toInputDate, weekBounds } from "@/lib/pos/format";
import { money } from "@/lib/pos/format";
import { buildReport, invoiceCategoryLabel, type DayRow } from "@/lib/pos/reports";
import { usePos } from "@/lib/pos/store";
import { CATEGORIES, type CategoryFilter } from "@/lib/pos/types";
import { ConfirmDialog, FundDialog } from "@/components/pos/dialogs";
import { Btn, InvoiceBody, Stat, fieldClass } from "@/components/pos/ui";

type Preset = "today" | "week" | "month" | "custom";

function Trend({ rows }: { rows: DayRow[] }) {
  const [Chart, setChart] = useState<ComponentType<{ rows: DayRow[] }> | null>(null);
  useEffect(() => {
    let live = true;
    void import("@/components/pos/daily-chart").then((mod) => {
      if (live) setChart(() => mod.DailyChart);
    });
    return () => {
      live = false;
    };
  }, []);
  const data = [...rows].reverse().slice(-14);
  if (!Chart || data.length === 0) return null;
  return (
    <div className="rounded-2xl bg-surface p-3 shadow-card">
      <div className="mb-2 flex gap-4 text-xs text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary" /> المبيعات
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent" /> الربح
        </span>
      </div>
      <div className="h-52">
        <Chart rows={data} />
      </div>
    </div>
  );
}

function InvoiceList({ invoices }: { invoices: ReturnType<typeof buildReport>["invoices"] }) {
  const images = usePos((state) => state.images);
  const [open, setOpen] = useState<string | null>(invoices[0]?.id ?? null);
  if (invoices.length === 0) {
    return <p className="rounded-2xl bg-surface px-4 py-8 text-center text-sm text-muted shadow-card">لا فواتير في هذا النطاق.</p>;
  }
  return (
    <ul className="flex flex-col gap-2">
      {invoices.map((invoice) => {
        const expanded = open === invoice.id;
        return (
          <li key={invoice.id} className="rounded-2xl bg-surface shadow-card">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-3 py-3 text-start"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : invoice.id)}
            >
              <span>
                <span className="block font-semibold">
                  <span dir="ltr">#{invoice.number}</span>
                  <span className="ms-2 text-sm font-normal text-muted">{invoiceCategoryLabel(invoice.lines)}</span>
                </span>
                <span className="text-xs text-muted">{formatDateTime(invoice.createdAt)}</span>
              </span>
              <span className="text-end">
                <span className="block font-semibold tabular-nums">{money(invoice.totalSell)}</span>
                <span className="text-xs tabular-nums text-primary">ربح {money(invoice.profit)}</span>
              </span>
            </button>
            {expanded ? (
              <div className="border-t border-line px-3 py-3">
                <InvoiceBody invoice={invoice} images={images} />
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function AccountsScreen() {
  const invoices = usePos((state) => state.invoices);
  const purchases = usePos((state) => state.purchases);
  const balance = usePos((state) => state.machineBalance);
  const machineMin = usePos((state) => state.machineMin);
  const setScreen = usePos((state) => state.setScreen);
  const resetAll = usePos((state) => state.resetAll);
  const restoreDemo = usePos((state) => state.restoreDemo);
  const [tab, setTab] = useState<"today" | "days" | "period">("today");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [preset, setPreset] = useState<Preset>("week");
  const [from, setFrom] = useState(() => toInputDate(weekBounds().start));
  const [to, setTo] = useState(() => toInputDate(Date.now()));
  const [confirm, setConfirm] = useState<"reset" | "demo" | null>(null);
  const [fundOpen, setFundOpen] = useState(false);

  function applyPreset(next: Preset) {
    setPreset(next);
    const now = Date.now();
    const bounds = next === "today" ? todayBounds(now) : next === "month" ? monthBounds(now) : weekBounds(now);
    if (next !== "custom") {
      setFrom(toInputDate(bounds.start));
      setTo(toInputDate(bounds.end));
    }
  }

  const range = useMemo(() => {
    if (tab === "today") return todayBounds();
    const start = parseDayStart(from) ?? todayBounds().start;
    const end = parseDayEnd(to) ?? todayBounds().end;
    return { start, end: end < start ? start : end };
  }, [tab, from, to]);

  const report = useMemo(
    () => buildReport(invoices, purchases, range.start, range.end, category),
    [invoices, purchases, range.start, range.end, category],
  );

  const tabs = [
    { id: "today" as const, label: "اليوم" },
    { id: "days" as const, label: "يوم بيوم" },
    { id: "period" as const, label: "الفترة" },
  ];

  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div>
        <h1 className="text-xl font-semibold">الحسابات</h1>
        <p className="text-sm text-muted">مبيعات اليوم، السجل اليومي، وملخص ما تم شراؤه وربحه.</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={tab === item.id}
            onClick={() => setTab(item.id)}
            className={
              tab === item.id
                ? "h-11 rounded-xl bg-primary text-sm font-semibold text-primary-ink"
                : "h-11 rounded-xl bg-surface text-sm font-semibold shadow-card"
            }
          >
            {item.label}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">القسم</span>
        <select
          className={fieldClass}
          value={category}
          onChange={(event) => setCategory(event.target.value as CategoryFilter)}
        >
          <option value="all">كل الأقسام</option>
          {CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      {tab !== "today" ? (
        <div className="flex flex-col gap-2">
          <div className="scroll-x">
            {(
              [
                ["today", "اليوم"],
                ["week", "هذا الأسبوع"],
                ["month", "هذا الشهر"],
                ["custom", "مخصص"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => applyPreset(id)}
                className={
                  preset === id
                    ? "h-11 shrink-0 rounded-full bg-ink px-4 text-sm font-semibold text-surface"
                    : "h-11 shrink-0 rounded-full bg-surface px-4 text-sm font-semibold shadow-card"
                }
              >
                {label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="block text-sm">
              من
              <input
                type="date"
                className={fieldClass}
                value={from}
                onChange={(event) => {
                  setPreset("custom");
                  setFrom(event.target.value);
                }}
              />
            </label>
            <label className="block text-sm">
              إلى
              <input
                type="date"
                className={fieldClass}
                value={to}
                onChange={(event) => {
                  setPreset("custom");
                  setTo(event.target.value);
                }}
              />
            </label>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Stat label="إجمالي المبيعات" value={money(report.sales)} />
        <Stat label="تكلفة المباع" value={money(report.cost)} />
        <Stat label="صافي الربح" value={money(report.profit)} tone={report.profit >= 0 ? "primary" : "accent"} />
        <Stat label={tab === "today" ? "مشتريات اليوم" : "مشتريات البضاعة والرصيد"} value={money(report.purchased)} />
      </div>

      <button
        type="button"
        onClick={() => setFundOpen(true)}
        className="flex h-12 items-center justify-between rounded-2xl bg-surface px-3 text-sm shadow-card"
      >
        <span>رصيد المكنة المتاح</span>
        <span className={balance <= machineMin ? "font-semibold tabular-nums text-accent" : "font-semibold tabular-nums"}>
          {money(balance)}
        </span>
      </button>

      {tab === "days" || tab === "period" ? <Trend rows={report.byDay} /> : null}

      {tab !== "today" ? (
        <div className="clip-x rounded-2xl bg-surface shadow-card">
          <table className="table-wide w-full text-sm">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th className="px-3 py-3 text-start font-medium">اليوم</th>
                <th className="px-3 py-3 text-start font-medium">المبيعات</th>
                <th className="px-3 py-3 text-start font-medium">التكلفة</th>
                <th className="px-3 py-3 text-start font-medium">الربح</th>
                <th className="px-3 py-3 text-start font-medium">المشتريات</th>
              </tr>
            </thead>
            <tbody>
              {report.byDay.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-3 py-8 text-center text-muted">
                    لا حركة في هذه الأيام.
                  </td>
                </tr>
              ) : (
                report.byDay.map((row) => (
                  <tr key={row.key} className="border-b border-line last:border-0">
                    <td className="px-3 py-3">{row.label}</td>
                    <td className="px-3 py-3 tabular-nums">{money(row.sales)}</td>
                    <td className="px-3 py-3 tabular-nums">{money(row.cost)}</td>
                    <td className="px-3 py-3 tabular-nums text-primary">{money(row.profit)}</td>
                    <td className="px-3 py-3 tabular-nums">{money(row.purchases)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : null}

      {tab === "period" ? (
        <div className="clip-x rounded-2xl bg-surface shadow-card">
          <table className="table-wide w-full text-sm">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th className="px-3 py-3 text-start font-medium">القسم</th>
                <th className="px-3 py-3 text-start font-medium">المبيعات</th>
                <th className="px-3 py-3 text-start font-medium">التكلفة</th>
                <th className="px-3 py-3 text-start font-medium">الربح</th>
                <th className="px-3 py-3 text-start font-medium">المشتريات</th>
              </tr>
            </thead>
            <tbody>
              {report.byCategory.map((row) => (
                <tr key={row.id} className="border-b border-line last:border-0">
                  <td className="px-3 py-3">{row.label}</td>
                  <td className="px-3 py-3 tabular-nums">{money(row.sales)}</td>
                  <td className="px-3 py-3 tabular-nums">{money(row.cost)}</td>
                  <td className="px-3 py-3 tabular-nums text-primary">{money(row.profit)}</td>
                  <td className="px-3 py-3 tabular-nums">{money(row.purchases)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {tab === "period" ? (
        <details className="rounded-2xl bg-surface p-4 shadow-card">
          <summary className="text-sm font-semibold">تفاصيل المشتريات ({report.purchaseRows.length})</summary>
          <ul className="mt-3 flex flex-col gap-2">
            {report.purchaseRows.length === 0 ? <li className="text-sm text-muted">لا مشتريات في الفترة.</li> : null}
            {report.purchaseRows.map((row) => (
              <li key={row.id} className="flex items-start justify-between gap-3 border-b border-line pb-2 text-sm last:border-0">
                <span>
                  <span className="block font-medium">{row.name}</span>
                  <span className="text-xs text-muted">
                    {formatDateTime(row.createdAt)}
                    {row.kind === "goods" ? ` · ${row.qty} × ${money(row.unitCost)}` : ""}
                    {row.balanceAdded ? ` · رصيد مضاف ${money(row.balanceAdded)}` : ""}
                  </span>
                </span>
                <span className="tabular-nums">{money(row.total)}</span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      <div>
        <h2 className="mb-2 text-base font-semibold">{tab === "today" ? "فواتير اليوم" : "الفواتير"}</h2>
        {tab === "today" && report.invoices.length === 0 ? (
          <div className="rounded-2xl bg-surface px-4 py-8 text-center shadow-card">
            <p className="text-sm text-muted">لا توجد مبيعات اليوم بعد.</p>
            <Btn className="mt-3" onClick={() => setScreen("cashier")}>
              ابدأ بيعاً من الكاشير
            </Btn>
          </div>
        ) : (
          <InvoiceList key={`${tab}-${category}-${range.start}-${range.end}`} invoices={report.invoices} />
        )}
      </div>

      <div className="mt-4 rounded-2xl bg-surface p-4 text-sm shadow-card">
        <p className="text-pretty text-muted">
          كل المنتجات والصور والفواتير والمشتريات محفوظة على هذا الجهاز، وتبقى بعد تحديث الصفحة أو إغلاقها.
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <Btn variant="ghost" className="flex-1" onClick={() => setConfirm("demo")}>
            استعادة البيانات التجريبية
          </Btn>
          <Btn variant="accent" className="flex-1" onClick={() => setConfirm("reset")}>
            مسح كل البيانات
          </Btn>
        </div>
      </div>

      {confirm === "reset" ? (
        <ConfirmDialog
          title="مسح كل البيانات"
          body="سيُحذف المخزون والفواتير والصور ورصيد المكنة من هذا الجهاز. لا يمكن التراجع."
          confirmLabel="مسح"
          onConfirm={resetAll}
          onClose={() => setConfirm(null)}
        />
      ) : null}
      {confirm === "demo" ? (
        <ConfirmDialog
          title="استعادة التجربة"
          body="ستُستبدل البيانات الحالية ببيانات المحل التجريبي، بما في ذلك ما أضفته."
          confirmLabel="استعادة"
          onConfirm={restoreDemo}
          onClose={() => setConfirm(null)}
        />
      ) : null}
      {fundOpen ? <FundDialog onClose={() => setFundOpen(false)} /> : null}
    </section>
  );
}
