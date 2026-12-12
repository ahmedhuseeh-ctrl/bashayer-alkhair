import { G as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as money } from "./routes-C8Vo0GiE.mjs";
import { a as Bar, i as CartesianGrid, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/daily-chart-CX5ObE9X.js
var import_jsx_runtime = require_jsx_runtime();
function DailyChart({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			data: rows,
			barGap: 4,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					vertical: false,
					stroke: "var(--color-line)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "label",
					tick: {
						fill: "var(--color-muted)",
						fontSize: 11
					},
					axisLine: false,
					tickLine: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { hide: true }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
					cursor: { fill: "var(--color-bg)" },
					formatter: (value, name) => {
						const amount = Array.isArray(value) ? Number(value[0]) : Number(value ?? 0);
						const label = name === "profit" ? "الربح" : "المبيعات";
						return [money(amount), label];
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "sales",
					fill: "var(--color-primary)",
					radius: [
						6,
						6,
						0,
						0
					],
					maxBarSize: 28
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "profit",
					fill: "var(--color-accent)",
					radius: [
						6,
						6,
						0,
						0
					],
					maxBarSize: 28
				})
			]
		})
	});
}
//#endregion
export { DailyChart };
