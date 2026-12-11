import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { money } from "@/lib/pos/format";
import type { DayRow } from "@/lib/pos/reports";

export function DailyChart({ rows }: { rows: DayRow[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={rows} barGap={4}>
        <CartesianGrid vertical={false} stroke="var(--color-line)" />
        <XAxis dataKey="label" tick={{ fill: "var(--color-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip
          cursor={{ fill: "var(--color-bg)" }}
          formatter={(value, name) => {
            const amount = Array.isArray(value) ? Number(value[0]) : Number(value ?? 0);
            const label = name === "profit" ? "الربح" : "المبيعات";
            return [money(amount), label];
          }}
        />
        <Bar dataKey="sales" fill="var(--color-primary)" radius={[6, 6, 0, 0]} maxBarSize={28} />
        <Bar dataKey="profit" fill="var(--color-accent)" radius={[6, 6, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}
