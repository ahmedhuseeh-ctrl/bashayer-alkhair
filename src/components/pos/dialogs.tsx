import { useState } from "react";
import { money, parseMoney, round2, suggestCost } from "@/lib/pos/format";
import { usePos } from "@/lib/pos/store";
import type { CartLine, Product } from "@/lib/pos/types";
import { Btn, Field, Modal, fieldClass } from "@/components/pos/ui";

export function ConfirmDialog({
  title,
  body,
  confirmLabel,
  onConfirm,
  onClose,
}: {
  title: string;
  body: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className="text-sm text-pretty text-muted">{body}</p>
      <div className="mt-4 flex gap-2">
        <Btn variant="ghost" className="flex-1" onClick={onClose}>
          رجوع
        </Btn>
        <Btn
          variant="accent"
          className="flex-1"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel}
        </Btn>
      </div>
    </Modal>
  );
}

export function FundDialog({ onClose }: { onClose: () => void }) {
  const balance = usePos((state) => state.machineBalance);
  const min = usePos((state) => state.machineMin);
  const fundMachine = usePos((state) => state.fundMachine);
  const [added, setAdded] = useState("");
  const [paid, setPaid] = useState("");
  const [paidTouched, setPaidTouched] = useState(false);
  const [minValue, setMinValue] = useState(String(min));
  const [error, setError] = useState<string | null>(null);

  function submit() {
    const nextAdded = added.trim() === "" ? 0 : parseMoney(added);
    const nextPaid = paid.trim() === "" ? 0 : parseMoney(paid);
    const nextMin = parseMoney(minValue);
    if (nextAdded === null || nextPaid === null || nextMin === null) {
      setError("راجع الأرقام. لا تستخدم قيماً سالبة.");
      return;
    }
    fundMachine(nextAdded, nextPaid, nextMin);
    onClose();
  }

  return (
    <Modal title="رصيد مكنة الفوري" onClose={onClose}>
      <p className="mb-4 text-sm text-muted">
        الرصيد الحالي <span className="font-semibold tabular-nums text-ink">{money(balance)}</span>. المبلغ
        المدفوع يُسجل ضمن مشتريات الفترة، والرصيد المضاف هو ما يمكن الشحن منه.
      </p>
      <div className="flex flex-col gap-3">
        <Field label="الرصيد المضاف للمكنة">
          <input
            className={fieldClass}
            inputMode="decimal"
            value={added}
            onChange={(event) => {
              const value = event.target.value;
              setAdded(value);
              if (!paidTouched) setPaid(value);
            }}
          />
        </Field>
        <Field label="المبلغ المدفوع (التكلفة)">
          <input
            className={fieldClass}
            inputMode="decimal"
            value={paid}
            onChange={(event) => {
              setPaidTouched(true);
              setPaid(event.target.value);
            }}
          />
        </Field>
        <Field label="حد التنبيه">
          <input
            className={fieldClass}
            inputMode="decimal"
            value={minValue}
            onChange={(event) => setMinValue(event.target.value)}
          />
        </Field>
        {error ? <p className="text-sm text-accent">{error}</p> : null}
        <Btn className="w-full" onClick={submit}>
          حفظ الرصيد
        </Btn>
      </div>
    </Modal>
  );
}

export function RestockDialog({ product, onClose }: { product: Product; onClose: () => void }) {
  const restock = usePos((state) => state.restock);
  const [qty, setQty] = useState("1");
  const [cost, setCost] = useState(String(product.cost));
  const [updateCost, setUpdateCost] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const parsedQty = parseMoney(qty);
  const parsedCost = parseMoney(cost);

  function submit() {
    if (parsedQty === null || parsedQty <= 0 || parsedCost === null) {
      setError("أدخل كمية وتكلفة صحيحتين.");
      return;
    }
    restock(product.id, Math.round(parsedQty), parsedCost, updateCost);
    onClose();
  }

  return (
    <Modal title={`توريد ${product.name}`} onClose={onClose}>
      <div className="flex flex-col gap-3">
        <Field label="الكمية المضافة">
          <input className={fieldClass} inputMode="numeric" value={qty} onChange={(event) => setQty(event.target.value)} />
        </Field>
        <Field label="سعر شراء الوحدة">
          <input className={fieldClass} inputMode="decimal" value={cost} onChange={(event) => setCost(event.target.value)} />
        </Field>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={updateCost} onChange={(event) => setUpdateCost(event.target.checked)} />
          تحديث سعر الشراء في بطاقة المنتج
        </label>
        <p className="text-sm text-muted">
          تكلفة هذا التوريد{" "}
          <span className="font-semibold tabular-nums text-ink">
            {parsedQty !== null && parsedCost !== null ? money(parsedQty * parsedCost) : "—"}
          </span>
        </p>
        {error ? <p className="text-sm text-accent">{error}</p> : null}
        <Btn className="w-full" onClick={submit}>
          تسجيل التوريد
        </Btn>
      </div>
    </Modal>
  );
}

export function VariableDialog({
  product,
  line,
  onClose,
}: {
  product: Product;
  line?: CartLine;
  onClose: () => void;
}) {
  const balance = usePos((state) => state.machineBalance);
  const addVariable = usePos((state) => state.addVariable);
  const [price, setPrice] = useState(line ? String(line.unitPrice) : product.price > 0 ? String(product.price) : "");
  const [cost, setCost] = useState(line ? String(line.unitCost) : product.price > 0 ? String(product.cost) : "");
  const [costTouched, setCostTouched] = useState(Boolean(line));
  const [error, setError] = useState<string | null>(null);
  const parsedPrice = parseMoney(price);
  const parsedCost = parseMoney(cost);
  const profit = parsedPrice !== null && parsedCost !== null ? round2(parsedPrice - parsedCost) : null;

  function applyAmount(amount: number) {
    setPrice(String(amount));
    setCostTouched(false);
    setCost(String(suggestCost(amount, product.price, product.cost)));
  }

  function submit() {
    if (parsedPrice === null || parsedPrice <= 0 || parsedCost === null) {
      setError("أدخل مبلغ التحصيل والتكلفة.");
      return;
    }
    addVariable(product.id, parsedPrice, parsedCost, line?.lineId);
    onClose();
  }

  return (
    <Modal title={product.name} onClose={onClose}>
      <p className="mb-3 text-sm text-muted">
        رصيد المكنة المتاح <span className="font-semibold tabular-nums text-ink">{money(balance)}</span>. الربح
        = التحصيل من العميل − التكلفة المخصومة من الرصيد.
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        {[10, 20, 50, 100, 200].map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => applyAmount(amount)}
            className="h-11 rounded-full bg-bg px-4 text-sm font-semibold tabular-nums"
          >
            {amount}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <Field label="مبلغ التحصيل من العميل">
          <input
            className={fieldClass}
            inputMode="decimal"
            value={price}
            onChange={(event) => {
              const value = event.target.value;
              setPrice(value);
              const amount = parseMoney(value);
              if (!costTouched && amount !== null) setCost(String(suggestCost(amount, product.price, product.cost)));
            }}
          />
        </Field>
        <Field label="التكلفة المخصومة من الرصيد">
          <input
            className={fieldClass}
            inputMode="decimal"
            value={cost}
            onChange={(event) => {
              setCostTouched(true);
              setCost(event.target.value);
            }}
          />
        </Field>
        {profit !== null ? (
          <p className={profit < 0 ? "text-sm text-accent" : "text-sm text-primary"}>
            الربح المتوقع <span className="font-semibold tabular-nums">{money(profit)}</span>
            {parsedCost !== null && parsedCost > balance ? " · التكلفة أعلى من الرصيد الحالي" : ""}
          </p>
        ) : null}
        {error ? <p className="text-sm text-accent">{error}</p> : null}
        <Btn className="w-full" onClick={submit}>
          {line ? "حفظ العملية" : "إضافة للفاتورة"}
        </Btn>
      </div>
    </Modal>
  );
}
