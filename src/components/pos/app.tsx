import { useEffect, useMemo } from "react";
import { AlertTriangle, Package, ShoppingBasket, Wallet } from "lucide-react";
import { cn } from "@/lib/cn";
import { money, todayBounds } from "@/lib/pos/format";
import { buildReport, lowProducts } from "@/lib/pos/reports";
import { usePos } from "@/lib/pos/store";
import type { ScreenId } from "@/lib/pos/types";
import { AccountsScreen } from "@/components/pos/accounts";
import { CashierScreen } from "@/components/pos/cashier";
import { LowScreen, StockScreen } from "@/components/pos/inventory";
import { InvoiceBody, Modal } from "@/components/pos/ui";

const NAV: { id: ScreenId; label: string; icon: typeof Package }[] = [
  { id: "cashier", label: "الكاشير", icon: ShoppingBasket },
  { id: "stock", label: "المخزون", icon: Package },
  { id: "low", label: "قرب يخلص", icon: AlertTriangle },
  { id: "accounts", label: "الحسابات", icon: Wallet },
];

function BootScreen() {
  return (
    <main className="grid min-h-dvh place-items-center bg-bg px-6 text-ink">
      <div className="text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary font-display text-3xl text-primary-ink">
          ب
        </div>
        <h1 className="mt-4 font-display text-4xl">بشاير الخير</h1>
        <p className="mt-2 text-sm text-muted">جارٍ فتح دفتر المحل</p>
      </div>
    </main>
  );
}

export function App() {
  const ready = usePos((state) => state.ready);
  const hydrate = usePos((state) => state.hydrate);
  useEffect(() => {
    void hydrate();
  }, [hydrate]);
  if (!ready) return <BootScreen />;
  return <Shell />;
}

function Shell() {
  const screen = usePos((state) => state.screen);
  const setScreen = usePos((state) => state.setScreen);
  const products = usePos((state) => state.products);
  const invoices = usePos((state) => state.invoices);
  const balance = usePos((state) => state.machineBalance);
  const machineMin = usePos((state) => state.machineMin);
  const introSeen = usePos((state) => state.introSeen);
  const dismissIntro = usePos((state) => state.dismissIntro);
  const notice = usePos((state) => state.notice);
  const dismissNotice = usePos((state) => state.dismissNotice);
  const receipt = usePos((state) => state.receipt);
  const dismissReceipt = usePos((state) => state.dismissReceipt);
  const images = usePos((state) => state.images);
  const lowCount = lowProducts(products).length + (balance <= machineMin ? 1 : 0);
  const todayProfit = useMemo(() => {
    const bounds = todayBounds();
    return buildReport(invoices, [], bounds.start, bounds.end, "all").profit;
  }, [invoices]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => dismissNotice(), 3200);
    return () => window.clearTimeout(timer);
  }, [notice, dismissNotice]);

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary font-display text-2xl leading-none text-primary-ink" aria-hidden>
            ب
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl leading-tight">بشاير الخير</p>
            <p className="truncate text-xs text-muted">نقطة بيع · مخزون · حسابات</p>
          </div>
          <div className="hidden text-end md:block">
            <p className="text-xs text-muted">ربح اليوم</p>
            <p className={cn("text-sm font-semibold tabular-nums", todayProfit >= 0 ? "text-primary" : "text-accent")}>
              {money(todayProfit)}
            </p>
          </div>
        </div>
        <nav className="mx-auto hidden max-w-6xl gap-2 px-4 pb-3 lg:flex">
          {NAV.map((item) => (
            <NavButton key={item.id} item={item} active={screen === item.id} count={item.id === "low" ? lowCount : 0} onClick={() => setScreen(item.id)} />
          ))}
        </nav>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pt-4 pb-40 lg:pb-10">
        {introSeen ? null : (
          <div className="flex items-start gap-3 rounded-2xl bg-primary/10 p-3 text-sm">
            <p className="flex-1 text-pretty">
              البيانات المعروضة للتجربة. أي بيع أو تعديل أو صورة تحفظها تبقى على هذا الجهاز بعد تحديث الصفحة أو إعادة فتحها.
            </p>
            <button type="button" className="h-11 shrink-0 rounded-xl px-3 font-semibold text-primary" onClick={dismissIntro}>
              فهمت
            </button>
          </div>
        )}
        {screen === "cashier" ? <CashierScreen /> : null}
        {screen === "stock" ? <StockScreen /> : null}
        {screen === "low" ? <LowScreen /> : null}
        {screen === "accounts" ? <AccountsScreen /> : null}
      </main>
      <nav className="dock fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {NAV.map((item) => (
            <NavButton key={item.id} item={item} active={screen === item.id} count={item.id === "low" ? lowCount : 0} onClick={() => setScreen(item.id)} compact />
          ))}
        </div>
      </nav>
      {notice ? (
        <div className="fixed inset-x-4 top-20 z-40 rounded-xl bg-ink px-4 py-3 text-sm text-surface shadow-pop" role="status">
          {notice.text}
        </div>
      ) : null}
      {receipt ? (
        <Modal title="تم تسجيل الفاتورة" onClose={dismissReceipt}>
          <p className="mb-3 text-sm text-muted">خُصمت الكميات من المخزون، وخُصمت تكلفة الشحن من رصيد المكنة.</p>
          <InvoiceBody invoice={receipt} images={images} />
          <button
            type="button"
            className="mt-4 h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-ink"
            onClick={dismissReceipt}
          >
            بيع جديد
          </button>
        </Modal>
      ) : null}
    </div>
  );
}

function NavButton({
  item,
  active,
  count,
  compact,
  onClick,
}: {
  item: (typeof NAV)[number];
  active: boolean;
  count: number;
  compact?: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex items-center justify-center gap-2 font-semibold",
        compact ? "h-16 flex-col gap-1 px-1 text-xs leading-none" : "h-11 rounded-full px-4 text-sm",
        active ? (compact ? "text-primary" : "bg-primary text-primary-ink") : "text-muted",
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} />
      <span className={compact ? "max-w-full truncate" : undefined}>{item.label}</span>
      {count > 0 ? (
        <span
          className={cn(
            "grid min-w-5 place-items-center rounded-full bg-accent px-1 text-xs text-accent-ink",
            compact ? "absolute top-1 end-1" : "",
          )}
        >
          {count > 9 ? "9+" : count}
        </span>
      ) : null}
    </button>
  );
}
