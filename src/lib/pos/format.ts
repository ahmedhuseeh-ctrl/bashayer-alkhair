const moneyFmt = new Intl.NumberFormat("ar-EG", {
  numberingSystem: "latn",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dayFmt = new Intl.DateTimeFormat("ar-EG", {
  numberingSystem: "latn",
  weekday: "short",
  day: "numeric",
  month: "short",
});

const dateTimeFmt = new Intl.DateTimeFormat("ar-EG", {
  numberingSystem: "latn",
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

export function round2(n: number) {
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100) / 100;
}

export function money(n: number) {
  return `${moneyFmt.format(round2(n))} ج.م`;
}

export function formatDay(ts: number) {
  return dayFmt.format(ts);
}

export function formatDateTime(ts: number) {
  return dateTimeFmt.format(ts);
}

export function dayKey(ts: number) {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function formatKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return dayFmt.format(new Date(y, (m ?? 1) - 1, d ?? 1));
}

export function todayBounds(now = Date.now()) {
  const d = new Date(now);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).getTime();
  return { start, end };
}

export function weekBounds(now = Date.now()) {
  const d = new Date(now);
  const diff = (d.getDay() + 1) % 7;
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate() - diff).getTime();
  return { start, end: todayBounds(now).end };
}

export function monthBounds(now = Date.now()) {
  const d = new Date(now);
  const start = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
  return { start, end: todayBounds(now).end };
}

export function toInputDate(ts: number) {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function parseDayStart(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
}

export function parseDayEnd(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
}

export function norm(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ");
}

export function parseMoney(value: string) {
  const n = Number(value.replace(/,/g, ".").trim());
  if (!Number.isFinite(n) || n < 0) return null;
  return round2(n);
}

export function parseQty(value: string) {
  const n = Number(value.replace(/,/g, ".").trim());
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n);
}

export function suggestCost(amount: number, listPrice: number, listCost: number) {
  if (listPrice > 0 && listCost >= 0) return round2(amount * (listCost / listPrice));
  return round2(amount);
}

export function lineSell(qty: number, unitPrice: number) {
  return round2(qty * unitPrice);
}

export function lineCost(qty: number, unitCost: number) {
  return round2(qty * unitCost);
}
