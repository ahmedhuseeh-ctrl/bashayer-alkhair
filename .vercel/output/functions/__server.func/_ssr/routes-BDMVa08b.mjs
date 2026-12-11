import { i as __toESM } from "../_runtime.mjs";
import { G as require_jsx_runtime, K as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as CreditCard, D as Cable, E as Cigarette, O as BatteryCharging, S as CupSoda, T as Coffee, _ as Milk, a as TriangleAlert, b as Headphones, c as Sparkles, d as ShoppingBasket, f as Shapes, g as Minus, h as Package, i as Wallet, k as Apple, l as Smartphone, m as Plus, n as X, o as Trash2, p as Search, r as Watch, s as SprayCan, t as Zap, u as Signal, v as Link2, w as Cookie, x as Droplets, y as ImagePlus } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BDMVa08b.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var moneyFmt = new Intl.NumberFormat("ar-EG", {
	numberingSystem: "latn",
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
});
var dayFmt = new Intl.DateTimeFormat("ar-EG", {
	numberingSystem: "latn",
	weekday: "short",
	day: "numeric",
	month: "short"
});
var dateTimeFmt = new Intl.DateTimeFormat("ar-EG", {
	numberingSystem: "latn",
	weekday: "long",
	day: "numeric",
	month: "long",
	hour: "2-digit",
	minute: "2-digit"
});
function round2(n) {
	if (!Number.isFinite(n)) return 0;
	return Math.round(n * 100) / 100;
}
function money(n) {
	return `${moneyFmt.format(round2(n))} ج.م`;
}
function formatDateTime(ts) {
	return dateTimeFmt.format(ts);
}
function dayKey(ts) {
	const d = new Date(ts);
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${d.getFullYear()}-${m}-${day}`;
}
function formatKey(key) {
	const [y, m, d] = key.split("-").map(Number);
	return dayFmt.format(new Date(y, (m ?? 1) - 1, d ?? 1));
}
function todayBounds(now = Date.now()) {
	const d = new Date(now);
	return {
		start: new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(),
		end: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).getTime()
	};
}
function weekBounds(now = Date.now()) {
	const d = new Date(now);
	const diff = (d.getDay() + 1) % 7;
	return {
		start: new Date(d.getFullYear(), d.getMonth(), d.getDate() - diff).getTime(),
		end: todayBounds(now).end
	};
}
function monthBounds(now = Date.now()) {
	const d = new Date(now);
	return {
		start: new Date(d.getFullYear(), d.getMonth(), 1).getTime(),
		end: todayBounds(now).end
	};
}
function toInputDate(ts) {
	const d = new Date(ts);
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${d.getFullYear()}-${m}-${day}`;
}
function parseDayStart(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	if (!y || !m || !d) return null;
	return new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
}
function parseDayEnd(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	if (!y || !m || !d) return null;
	return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
}
function norm(value) {
	return value.trim().toLowerCase().replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ");
}
function parseMoney(value) {
	const n = Number(value.replace(/,/g, ".").trim());
	if (!Number.isFinite(n) || n < 0) return null;
	return round2(n);
}
function parseQty(value) {
	const n = Number(value.replace(/,/g, ".").trim());
	if (!Number.isFinite(n) || n < 0) return null;
	return Math.round(n);
}
function suggestCost(amount, listPrice, listCost) {
	if (listPrice > 0 && listCost >= 0) return round2(amount * (listCost / listPrice));
	return round2(amount);
}
function lineSell(qty, unitPrice) {
	return round2(qty * unitPrice);
}
function lineCost(qty, unitCost) {
	return round2(qty * unitCost);
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var CATEGORIES = [
	{
		id: "market",
		label: "سوبر ماركت",
		hint: "بقالة، مشروبات، ألبان، بسكوت، منظفات"
	},
	{
		id: "phones",
		label: "موبايلات",
		hint: "هواتف جديدة ومتداولة"
	},
	{
		id: "accessories",
		label: "إكسسوارات موبايلات",
		hint: "شواحن، كابلات، جرابات، سماعات"
	},
	{
		id: "cigarettes",
		label: "سجائر",
		hint: "عبوات السجائر"
	},
	{
		id: "topup",
		label: "مكنة رصيد فوري",
		hint: "كروت شحن وعمليات بمبلغ التحصيل والتكلفة"
	}
];
function categoryLabel(id) {
	return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
function categoryHint(id) {
	return CATEGORIES.find((c) => c.id === id)?.hint ?? "";
}
function emptyPersisted() {
	return {
		version: 1,
		products: [],
		invoices: [],
		purchases: [],
		images: {},
		nextInvoiceNo: 1001,
		machineBalance: 0,
		machineMin: 200,
		cart: [],
		screen: "cashier",
		introSeen: true
	};
}
function buildReport(invoices, purchases, from, to, category) {
	const dayMap = /* @__PURE__ */ new Map();
	const catMap = /* @__PURE__ */ new Map();
	for (const cat of CATEGORIES) catMap.set(cat.id, {
		id: cat.id,
		label: cat.label,
		sales: 0,
		cost: 0,
		profit: 0,
		purchases: 0
	});
	const ensureDay = (ts) => {
		const key = dayKey(ts);
		let row = dayMap.get(key);
		if (!row) {
			row = {
				key,
				label: formatKey(key),
				sales: 0,
				cost: 0,
				profit: 0,
				purchases: 0,
				invoices: 0
			};
			dayMap.set(key, row);
		}
		return row;
	};
	let sales = 0;
	let cost = 0;
	const matchedInvoices = [];
	for (const invoice of invoices) {
		if (invoice.createdAt < from || invoice.createdAt > to) continue;
		const lines = invoice.lines.filter((line) => category === "all" || line.category === category);
		if (lines.length === 0) continue;
		const totalSell = round2(lines.reduce((sum, line) => sum + lineSell(line.qty, line.unitPrice), 0));
		const totalCost = round2(lines.reduce((sum, line) => sum + lineCost(line.qty, line.unitCost), 0));
		matchedInvoices.push({
			...invoice,
			lines,
			totalSell,
			totalCost,
			profit: round2(totalSell - totalCost)
		});
		const day = ensureDay(invoice.createdAt);
		day.invoices += 1;
		for (const line of lines) {
			const sell = lineSell(line.qty, line.unitPrice);
			const cogs = lineCost(line.qty, line.unitCost);
			sales = round2(sales + sell);
			cost = round2(cost + cogs);
			day.sales = round2(day.sales + sell);
			day.cost = round2(day.cost + cogs);
			day.profit = round2(day.sales - day.cost);
			const bucket = catMap.get(line.category);
			if (bucket) {
				bucket.sales = round2(bucket.sales + sell);
				bucket.cost = round2(bucket.cost + cogs);
				bucket.profit = round2(bucket.sales - bucket.cost);
			}
		}
	}
	let purchased = 0;
	const purchaseRows = [];
	for (const purchase of purchases) {
		if (purchase.createdAt < from || purchase.createdAt > to) continue;
		if (category !== "all" && purchase.category !== category) continue;
		purchaseRows.push(purchase);
		purchased = round2(purchased + purchase.total);
		const day = ensureDay(purchase.createdAt);
		day.purchases = round2(day.purchases + purchase.total);
		const bucket = catMap.get(purchase.category);
		if (bucket) bucket.purchases = round2(bucket.purchases + purchase.total);
	}
	const byDay = [...dayMap.values()].sort((a, b) => a.key < b.key ? 1 : -1);
	const byCategory = [...catMap.values()].filter((row) => category === "all" || row.id === category);
	return {
		sales,
		cost,
		profit: round2(sales - cost),
		purchased,
		byDay,
		byCategory,
		invoices: matchedInvoices.sort((a, b) => b.createdAt - a.createdAt),
		purchaseRows: purchaseRows.sort((a, b) => b.createdAt - a.createdAt)
	};
}
function lowProducts(products) {
	return products.filter((product) => !product.variable && product.qty <= product.minQty).sort((a, b) => a.qty - b.qty);
}
function invoiceCategoryLabel(lines) {
	const ids = [...new Set(lines.map((line) => line.category))];
	if (ids.length === 1) return categoryLabel(ids[0]);
	return "أقسام متعددة";
}
var DB_NAME = "bashayer-alkhair";
var STORE = "kv";
var KEY = "pos-v1";
var LS_KEY = "bashayer-alkhair-pos-v1";
function openDb() {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, 1);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}
async function idbGet() {
	const db = await openDb();
	return new Promise((resolve, reject) => {
		const req = db.transaction(STORE, "readonly").objectStore(STORE).get(KEY);
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}
async function idbSet(value) {
	const db = await openDb();
	return new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		tx.objectStore(STORE).put(value, KEY);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
}
async function loadPersisted() {
	try {
		if (typeof indexedDB !== "undefined") {
			const value = await idbGet();
			if (value) return value;
		}
	} catch {}
	try {
		const raw = localStorage.getItem(LS_KEY);
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
async function savePersisted(value) {
	try {
		if (typeof indexedDB !== "undefined") {
			await idbSet(value);
			return;
		}
	} catch {}
	localStorage.setItem(LS_KEY, JSON.stringify(value));
}
var CATALOG = [
	{
		id: "p-rice",
		name: "أرز أبيض 1 كجم",
		category: "market",
		icon: "basket",
		cost: 40,
		price: 50,
		target: 18,
		minQty: 6
	},
	{
		id: "p-sugar",
		name: "سكر ناعم 1 كجم",
		category: "market",
		icon: "package",
		cost: 30,
		price: 38,
		target: 26,
		minQty: 8
	},
	{
		id: "p-oil",
		name: "زيت خليط 1 لتر",
		category: "market",
		icon: "drops",
		cost: 70,
		price: 85,
		target: 4,
		minQty: 6
	},
	{
		id: "p-milk",
		name: "لبن كامل 1 لتر",
		category: "market",
		icon: "milk",
		cost: 28,
		price: 34,
		target: 16,
		minQty: 8
	},
	{
		id: "p-cheese",
		name: "جبنة مثلثات",
		category: "market",
		icon: "package",
		cost: 18,
		price: 25,
		target: 14,
		minQty: 6
	},
	{
		id: "p-biscuit",
		name: "بسكويت شاي",
		category: "market",
		icon: "cookie",
		cost: 10,
		price: 15,
		target: 28,
		minQty: 10
	},
	{
		id: "p-water",
		name: "مياه معدنية 1.5 لتر",
		category: "market",
		icon: "soda",
		cost: 5,
		price: 8,
		target: 32,
		minQty: 12
	},
	{
		id: "p-tea",
		name: "شاي 100 فتلة",
		category: "market",
		icon: "coffee",
		cost: 50,
		price: 65,
		target: 9,
		minQty: 4
	},
	{
		id: "p-detergent",
		name: "مسحوق غسيل 1 كجم",
		category: "market",
		icon: "spray",
		cost: 65,
		price: 80,
		target: 3,
		minQty: 5
	},
	{
		id: "p-soap",
		name: "صابون سائل",
		category: "market",
		icon: "spark",
		cost: 20,
		price: 28,
		target: 5,
		minQty: 6
	},
	{
		id: "p-samsung",
		name: "سامسونج جالاكسي A16",
		category: "phones",
		icon: "phone",
		cost: 5500,
		price: 6400,
		target: 1,
		minQty: 1
	},
	{
		id: "p-realme",
		name: "ريلمي نوت 50",
		category: "phones",
		icon: "phone",
		cost: 4400,
		price: 5100,
		target: 2,
		minQty: 1
	},
	{
		id: "p-infinix",
		name: "إنفينيكس سمارت 8",
		category: "phones",
		icon: "phone",
		cost: 3300,
		price: 3900,
		target: 3,
		minQty: 1
	},
	{
		id: "p-charger",
		name: "شاحن 25 واط",
		category: "accessories",
		icon: "battery",
		cost: 80,
		price: 150,
		target: 3,
		minQty: 4
	},
	{
		id: "p-headset",
		name: "سماعة سلكية",
		category: "accessories",
		icon: "headset",
		cost: 30,
		price: 60,
		target: 11,
		minQty: 4
	},
	{
		id: "p-case",
		name: "جراب شفاف",
		category: "accessories",
		icon: "package",
		cost: 15,
		price: 40,
		target: 20,
		minQty: 8
	},
	{
		id: "p-cable",
		name: "كابل تايب سي",
		category: "accessories",
		icon: "cable",
		cost: 20,
		price: 50,
		target: 14,
		minQty: 5
	},
	{
		id: "p-cleo",
		name: "كليوباترا كينج سايز",
		category: "cigarettes",
		icon: "cigarette",
		cost: 65,
		price: 75,
		target: 26,
		minQty: 10
	},
	{
		id: "p-lm",
		name: "إل إم أحمر",
		category: "cigarettes",
		icon: "cigarette",
		cost: 80,
		price: 95,
		target: 15,
		minQty: 8
	},
	{
		id: "p-marl",
		name: "مارلبورو أحمر",
		category: "cigarettes",
		icon: "cigarette",
		cost: 100,
		price: 120,
		target: 8,
		minQty: 6
	},
	{
		id: "p-vod-card",
		name: "كارت فودافون 15 جنيه",
		category: "topup",
		icon: "card",
		cost: 14,
		price: 15,
		target: 24,
		minQty: 8
	},
	{
		id: "p-etis-card",
		name: "كارت اتصالات 25 جنيه",
		category: "topup",
		icon: "card",
		cost: 24,
		price: 25,
		target: 12,
		minQty: 6
	},
	{
		id: "p-vod",
		name: "شحن فودافون",
		category: "topup",
		icon: "zap",
		cost: 97,
		price: 100,
		target: 0,
		minQty: 0,
		variable: true
	},
	{
		id: "p-etis",
		name: "شحن اتصالات",
		category: "topup",
		icon: "signal",
		cost: 97,
		price: 100,
		target: 0,
		minQty: 0,
		variable: true
	},
	{
		id: "p-orange",
		name: "شحن أورنج",
		category: "topup",
		icon: "zap",
		cost: 97,
		price: 100,
		target: 0,
		minQty: 0,
		variable: true
	},
	{
		id: "p-we",
		name: "شحن وي",
		category: "topup",
		icon: "signal",
		cost: 97,
		price: 100,
		target: 0,
		minQty: 0,
		variable: true
	},
	{
		id: "p-bills",
		name: "دفع فواتير فوري",
		category: "topup",
		icon: "wallet",
		cost: 100,
		price: 100,
		target: 0,
		minQty: 0,
		variable: true
	}
];
var SALES = [
	{
		daysAgo: 6,
		h: 12,
		m: 10,
		lines: [
			{
				id: "p-rice",
				qty: 2
			},
			{
				id: "p-milk",
				qty: 3
			},
			{
				id: "p-water",
				qty: 6
			},
			{
				id: "p-cleo",
				qty: 4
			},
			{
				id: "p-vod",
				qty: 1,
				price: 50,
				cost: 48.5
			}
		]
	},
	{
		daysAgo: 6,
		h: 18,
		m: 40,
		lines: [
			{
				id: "p-biscuit",
				qty: 4
			},
			{
				id: "p-sugar",
				qty: 2
			},
			{
				id: "p-soap",
				qty: 1
			},
			{
				id: "p-case",
				qty: 2
			}
		]
	},
	{
		daysAgo: 5,
		h: 11,
		m: 5,
		lines: [
			{
				id: "p-oil",
				qty: 1
			},
			{
				id: "p-tea",
				qty: 1
			},
			{
				id: "p-lm",
				qty: 2
			},
			{
				id: "p-charger",
				qty: 1
			},
			{
				id: "p-etis",
				qty: 1,
				price: 100,
				cost: 97
			}
		]
	},
	{
		daysAgo: 4,
		h: 13,
		m: 20,
		lines: [
			{
				id: "p-water",
				qty: 8
			},
			{
				id: "p-milk",
				qty: 2
			},
			{
				id: "p-biscuit",
				qty: 5
			},
			{
				id: "p-vod-card",
				qty: 4
			},
			{
				id: "p-we",
				qty: 1,
				price: 20,
				cost: 19.4
			}
		]
	},
	{
		daysAgo: 3,
		h: 16,
		m: 15,
		lines: [
			{
				id: "p-samsung",
				qty: 1
			},
			{
				id: "p-cable",
				qty: 1
			},
			{
				id: "p-headset",
				qty: 1
			},
			{
				id: "p-marl",
				qty: 2
			}
		]
	},
	{
		daysAgo: 2,
		h: 10,
		m: 45,
		lines: [
			{
				id: "p-sugar",
				qty: 3
			},
			{
				id: "p-rice",
				qty: 1
			},
			{
				id: "p-cheese",
				qty: 2
			},
			{
				id: "p-cleo",
				qty: 5
			},
			{
				id: "p-detergent",
				qty: 1
			},
			{
				id: "p-orange",
				qty: 1,
				price: 30,
				cost: 29.1
			},
			{
				id: "p-bills",
				qty: 1,
				price: 180,
				cost: 180
			}
		]
	},
	{
		daysAgo: 1,
		h: 12,
		m: 30,
		lines: [
			{
				id: "p-water",
				qty: 5
			},
			{
				id: "p-oil",
				qty: 1
			},
			{
				id: "p-biscuit",
				qty: 3
			},
			{
				id: "p-etis-card",
				qty: 2
			},
			{
				id: "p-lm",
				qty: 3
			},
			{
				id: "p-soap",
				qty: 2
			}
		]
	},
	{
		daysAgo: 1,
		h: 19,
		m: 5,
		lines: [
			{
				id: "p-charger",
				qty: 1
			},
			{
				id: "p-case",
				qty: 1
			},
			{
				id: "p-cable",
				qty: 2
			},
			{
				id: "p-tea",
				qty: 1
			},
			{
				id: "p-cleo",
				qty: 3
			},
			{
				id: "p-vod",
				qty: 1,
				price: 100,
				cost: 97
			},
			{
				id: "p-we",
				qty: 1,
				price: 50,
				cost: 48.5
			}
		]
	}
];
function atDaysAgo(days, hour, minute) {
	const date = /* @__PURE__ */ new Date();
	date.setDate(date.getDate() - days);
	date.setHours(hour, minute, 0, 0);
	return date.getTime();
}
function visualOf(icon) {
	return {
		kind: "icon",
		icon
	};
}
function buildSeed() {
	const byId = new Map(CATALOG.map((item) => [item.id, item]));
	const sold = /* @__PURE__ */ new Map();
	const invoices = [];
	let number = 1042;
	let variableCost = 0;
	for (const sale of SALES) {
		const lines = sale.lines.map((line) => {
			const item = byId.get(line.id);
			if (!item) throw new Error(`unknown seed item ${line.id}`);
			const unitPrice = line.price ?? item.price;
			const unitCost = line.cost ?? item.cost;
			if (!item.variable) sold.set(item.id, (sold.get(item.id) ?? 0) + line.qty);
			else variableCost = round2(variableCost + lineCost(line.qty, unitCost));
			return {
				lineId: `${sale.daysAgo}-${sale.h}-${line.id}`,
				productId: item.id,
				name: item.name,
				category: item.category,
				variable: Boolean(item.variable),
				qty: line.qty,
				unitCost,
				unitPrice,
				visual: visualOf(item.icon)
			};
		});
		const totalSell = round2(lines.reduce((sum, line) => sum + lineSell(line.qty, line.unitPrice), 0));
		const totalCost = round2(lines.reduce((sum, line) => sum + lineCost(line.qty, line.unitCost), 0));
		invoices.push({
			id: `inv-${number}`,
			number,
			createdAt: atDaysAgo(sale.daysAgo, sale.h, sale.m),
			lines,
			totalSell,
			totalCost,
			profit: round2(totalSell - totalCost)
		});
		number += 1;
	}
	const stockedAt = atDaysAgo(6, 8, 20);
	const products = [];
	const purchases = [];
	for (const item of CATALOG) {
		const variable = Boolean(item.variable);
		const soldQty = sold.get(item.id) ?? 0;
		const opening = variable ? 0 : item.target + soldQty;
		products.push({
			id: item.id,
			name: item.name,
			category: item.category,
			visual: visualOf(item.icon),
			cost: item.cost,
			price: item.price,
			qty: variable ? 0 : item.target,
			minQty: item.minQty,
			variable,
			updatedAt: stockedAt
		});
		if (!variable && opening > 0) purchases.push({
			id: `buy-${item.id}`,
			createdAt: stockedAt,
			kind: "goods",
			category: item.category,
			productId: item.id,
			name: item.name,
			qty: opening,
			unitCost: item.cost,
			total: round2(opening * item.cost)
		});
	}
	const fund = 900;
	purchases.push({
		id: "buy-machine",
		createdAt: stockedAt,
		kind: "balance",
		category: "topup",
		name: "شحن رصيد المكنة",
		qty: 1,
		unitCost: fund,
		total: fund,
		balanceAdded: fund
	});
	return {
		version: 1,
		products,
		invoices,
		purchases,
		images: {},
		nextInvoiceNo: number,
		machineBalance: round2(fund - variableCost),
		machineMin: 400,
		cart: [],
		screen: "cashier",
		introSeen: false
	};
}
var SCREENS = [
	"cashier",
	"stock",
	"low",
	"accounts"
];
function isPersisted(value) {
	if (!value || typeof value !== "object") return false;
	const row = value;
	return row.version === 1 && Array.isArray(row.products) && Array.isArray(row.invoices) && Array.isArray(row.purchases) && Array.isArray(row.cart) && !!row.images && typeof row.images === "object" && typeof row.machineBalance === "number" && typeof row.nextInvoiceNo === "number";
}
function toPersisted(state) {
	return {
		version: 1,
		products: state.products,
		invoices: state.invoices,
		purchases: state.purchases,
		images: state.images,
		nextInvoiceNo: state.nextInvoiceNo,
		machineBalance: state.machineBalance,
		machineMin: state.machineMin,
		cart: state.cart,
		screen: SCREENS.includes(state.screen) ? state.screen : "cashier",
		introSeen: state.introSeen
	};
}
var saveTimer;
var latest = null;
function persistSoon(data) {
	latest = data;
	if (saveTimer) clearTimeout(saveTimer);
	saveTimer = setTimeout(() => {
		if (latest) savePersisted(latest);
	}, 180);
}
function flushPersist(data) {
	latest = data;
	if (saveTimer) clearTimeout(saveTimer);
	savePersisted(data);
}
if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
	if (document.visibilityState === "hidden" && latest) savePersisted(latest);
});
function notice(text) {
	return {
		text,
		at: Date.now()
	};
}
var usePos = create((set, get) => ({
	...emptyPersisted(),
	ready: false,
	notice: null,
	receipt: null,
	hydrate: async () => {
		if (get().ready) return;
		const saved = await loadPersisted();
		set({
			...isPersisted(saved) ? {
				...saved,
				screen: SCREENS.includes(saved.screen) ? saved.screen : "cashier"
			} : buildSeed(),
			ready: true,
			notice: null,
			receipt: null
		});
	},
	setScreen: (screen) => set({ screen }),
	dismissNotice: () => set({ notice: null }),
	dismissIntro: () => set({ introSeen: true }),
	dismissReceipt: () => set({ receipt: null }),
	saveProduct: (draft, editingId, newImage) => {
		const name = draft.name.trim();
		if (!name) {
			set({ notice: notice("اكتب اسم المنتج") });
			return;
		}
		const now = Date.now();
		const variable = draft.category === "topup" && draft.variable;
		const products = get().products.map((product) => ({ ...product }));
		const images = { ...get().images };
		if (newImage) images[newImage.id] = newImage.dataUrl;
		const purchases = [...get().purchases];
		if (!editingId) {
			const id = crypto.randomUUID();
			const qty = variable ? 0 : draft.qty;
			products.unshift({
				id,
				name,
				category: draft.category,
				visual: draft.visual,
				cost: draft.cost,
				price: draft.price,
				qty,
				minQty: variable ? 0 : draft.minQty,
				variable,
				updatedAt: now
			});
			if (!variable && qty > 0) purchases.push({
				id: crypto.randomUUID(),
				createdAt: now,
				kind: "goods",
				category: draft.category,
				productId: id,
				name,
				qty,
				unitCost: draft.cost,
				total: round2(qty * draft.cost)
			});
			set({
				products,
				images,
				purchases,
				notice: notice("تمت إضافة الصنف")
			});
			return;
		}
		const index = products.findIndex((product) => product.id === editingId);
		if (index < 0) return;
		const prev = products[index];
		const qty = variable ? 0 : draft.qty;
		const delta = variable || prev.variable ? 0 : qty - prev.qty;
		products[index] = {
			...prev,
			name,
			category: draft.category,
			visual: draft.visual,
			cost: draft.cost,
			price: draft.price,
			qty,
			minQty: variable ? 0 : draft.minQty,
			variable,
			updatedAt: now
		};
		if (delta > 0) purchases.push({
			id: crypto.randomUUID(),
			createdAt: now,
			kind: "goods",
			category: draft.category,
			productId: editingId,
			name,
			qty: delta,
			unitCost: draft.cost,
			total: round2(delta * draft.cost)
		});
		set({
			products,
			images,
			purchases,
			notice: notice("تم حفظ التعديل")
		});
	},
	deleteProduct: (id) => {
		set({
			products: get().products.filter((product) => product.id !== id),
			cart: get().cart.filter((line) => line.productId !== id),
			notice: notice("تم حذف الصنف. الفواتير السابقة تبقى محفوظة")
		});
	},
	restock: (productId, qty, unitCost, updateCost) => {
		if (qty <= 0) {
			set({ notice: notice("أدخل كمية التوريد") });
			return;
		}
		const now = Date.now();
		const products = get().products.map((product) => {
			if (product.id !== productId || product.variable) return product;
			return {
				...product,
				qty: product.qty + qty,
				cost: updateCost ? unitCost : product.cost,
				updatedAt: now
			};
		});
		const product = products.find((item) => item.id === productId);
		if (!product || product.variable) return;
		set({
			products,
			purchases: [...get().purchases, {
				id: crypto.randomUUID(),
				createdAt: now,
				kind: "goods",
				category: product.category,
				productId,
				name: product.name,
				qty,
				unitCost,
				total: round2(qty * unitCost)
			}],
			notice: notice("تم توريد الكمية وتسجيلها في المشتريات")
		});
	},
	fundMachine: (added, paid, minBalance) => {
		const min = Math.max(0, round2(minBalance));
		if (added <= 0 && paid <= 0) {
			set({
				machineMin: min,
				notice: notice("تم تحديث حد تنبيه الرصيد")
			});
			return;
		}
		if (added <= 0 || paid < 0) {
			set({ notice: notice("أدخل الرصيد المضاف والمبلغ المدفوع") });
			return;
		}
		const now = Date.now();
		set({
			machineBalance: round2(get().machineBalance + added),
			machineMin: min,
			purchases: [...get().purchases, {
				id: crypto.randomUUID(),
				createdAt: now,
				kind: "balance",
				category: "topup",
				name: "شحن رصيد المكنة",
				qty: 1,
				unitCost: paid,
				total: round2(paid),
				balanceAdded: round2(added)
			}],
			notice: notice("تم إضافة الرصيد وتسجيل تكلفته")
		});
	},
	addToCart: (productId) => {
		const product = get().products.find((item) => item.id === productId);
		if (!product || product.variable) return;
		if (product.qty <= 0) {
			set({ notice: notice("نفدت كمية هذا الصنف") });
			return;
		}
		const cart = get().cart;
		const existing = cart.find((line) => line.productId === productId && !line.variable);
		if ((existing?.qty ?? 0) + 1 > product.qty) {
			set({ notice: notice("لا توجد كمية إضافية في المخزون") });
			return;
		}
		if (existing) {
			set({ cart: cart.map((line) => line.lineId === existing.lineId ? {
				...line,
				qty: line.qty + 1
			} : line) });
			return;
		}
		const line = {
			lineId: crypto.randomUUID(),
			productId: product.id,
			name: product.name,
			category: product.category,
			variable: false,
			qty: 1,
			unitCost: product.cost,
			unitPrice: product.price
		};
		set({ cart: [...cart, line] });
	},
	addVariable: (productId, unitPrice, unitCost, lineId) => {
		const product = get().products.find((item) => item.id === productId);
		if (!product) return;
		if (unitPrice <= 0) {
			set({ notice: notice("أدخل مبلغ التحصيل") });
			return;
		}
		const cart = get().cart;
		if (lineId) {
			set({
				cart: cart.map((line) => line.lineId === lineId ? {
					...line,
					unitPrice: round2(unitPrice),
					unitCost: round2(unitCost),
					qty: 1
				} : line),
				notice: notice("تم تعديل العملية")
			});
			return;
		}
		const line = {
			lineId: crypto.randomUUID(),
			productId: product.id,
			name: product.name,
			category: product.category,
			variable: true,
			qty: 1,
			unitCost: round2(unitCost),
			unitPrice: round2(unitPrice)
		};
		set({
			cart: [...cart, line],
			notice: notice("أُضيفت العملية للفاتورة")
		});
	},
	setQty: (lineId, qty) => {
		const line = get().cart.find((item) => item.lineId === lineId);
		if (!line || line.variable) return;
		if (qty <= 0) {
			set({ cart: get().cart.filter((item) => item.lineId !== lineId) });
			return;
		}
		const product = get().products.find((item) => item.id === line.productId);
		let nextQty = qty;
		if (product && nextQty > product.qty) {
			nextQty = product.qty;
			set({ notice: notice("تم ضبط الكمية على المتاح") });
		}
		set({ cart: get().cart.map((item) => item.lineId === lineId ? {
			...item,
			qty: nextQty
		} : item) });
	},
	removeLine: (lineId) => set({ cart: get().cart.filter((line) => line.lineId !== lineId) }),
	clearCart: () => set({ cart: [] }),
	checkout: () => {
		const state = get();
		if (state.cart.length === 0) return {
			ok: false,
			error: "الفاتورة فارغة"
		};
		const products = state.products.map((product) => ({ ...product }));
		const byId = new Map(products.map((product) => [product.id, product]));
		let balance = state.machineBalance;
		for (const line of state.cart) {
			const product = byId.get(line.productId);
			if (!product) return {
				ok: false,
				error: `الصنف «${line.name}» لم يعد موجوداً`
			};
			if (line.variable) {
				const cost = lineCost(line.qty, line.unitCost);
				if (cost > balance + .001) return {
					ok: false,
					error: "رصيد المكنة لا يكفي لتكلفة عمليات الشحن"
				};
				balance = round2(balance - cost);
			} else if (line.qty > product.qty) return {
				ok: false,
				error: `الكمية غير متاحة: ${product.name}`
			};
			else {
				product.qty = round2(product.qty - line.qty);
				product.updatedAt = Date.now();
			}
		}
		const lines = state.cart.map((line) => {
			const product = byId.get(line.productId);
			return {
				lineId: line.lineId,
				productId: product.id,
				name: line.name,
				category: line.category,
				variable: line.variable,
				qty: line.qty,
				unitCost: line.unitCost,
				unitPrice: line.unitPrice,
				visual: product.visual
			};
		});
		const totalSell = round2(lines.reduce((sum, line) => sum + lineSell(line.qty, line.unitPrice), 0));
		const totalCost = round2(lines.reduce((sum, line) => sum + lineCost(line.qty, line.unitCost), 0));
		const invoice = {
			id: crypto.randomUUID(),
			number: state.nextInvoiceNo,
			createdAt: Date.now(),
			lines,
			totalSell,
			totalCost,
			profit: round2(totalSell - totalCost)
		};
		set({
			products,
			machineBalance: balance,
			invoices: [invoice, ...state.invoices],
			nextInvoiceNo: state.nextInvoiceNo + 1,
			cart: [],
			receipt: invoice,
			notice: notice("تم تسجيل الفاتورة وخصم المخزون")
		});
		flushPersist(toPersisted({ ...get() }));
		return {
			ok: true,
			invoice
		};
	},
	resetAll: () => {
		const data = emptyPersisted();
		set({
			...data,
			ready: true,
			notice: notice("تم مسح البيانات والبدء من جديد"),
			receipt: null
		});
		flushPersist(data);
	},
	restoreDemo: () => {
		const data = buildSeed();
		set({
			...data,
			ready: true,
			notice: notice("عادت البيانات التجريبية"),
			receipt: null
		});
		flushPersist(data);
	}
}));
usePos.subscribe((state) => {
	if (!state.ready) return;
	persistSoon(toPersisted(state));
});
var PRODUCT_ICONS = [
	{
		id: "basket",
		label: "بقالة",
		Icon: ShoppingBasket
	},
	{
		id: "milk",
		label: "ألبان",
		Icon: Milk
	},
	{
		id: "cookie",
		label: "بسكوت",
		Icon: Cookie
	},
	{
		id: "soda",
		label: "مشروب",
		Icon: CupSoda
	},
	{
		id: "apple",
		label: "فاكهة",
		Icon: Apple
	},
	{
		id: "coffee",
		label: "شاي وبن",
		Icon: Coffee
	},
	{
		id: "drops",
		label: "زيت",
		Icon: Droplets
	},
	{
		id: "spray",
		label: "منظف",
		Icon: SprayCan
	},
	{
		id: "spark",
		label: "صابون",
		Icon: Sparkles
	},
	{
		id: "phone",
		label: "موبايل",
		Icon: Smartphone
	},
	{
		id: "headset",
		label: "سماعة",
		Icon: Headphones
	},
	{
		id: "cable",
		label: "كابل",
		Icon: Cable
	},
	{
		id: "battery",
		label: "شاحن",
		Icon: BatteryCharging
	},
	{
		id: "watch",
		label: "ساعة",
		Icon: Watch
	},
	{
		id: "cigarette",
		label: "سجائر",
		Icon: Cigarette
	},
	{
		id: "zap",
		label: "شحن",
		Icon: Zap
	},
	{
		id: "signal",
		label: "شبكة",
		Icon: Signal
	},
	{
		id: "wallet",
		label: "محفظة",
		Icon: Wallet
	},
	{
		id: "card",
		label: "كارت",
		Icon: CreditCard
	},
	{
		id: "package",
		label: "عبوة",
		Icon: Package
	}
];
var iconMap = new Map(PRODUCT_ICONS.map((item) => [item.id, item.Icon]));
function iconById(id) {
	return iconMap.get(id) ?? Package;
}
var CATEGORY_ICON = {
	market: "basket",
	phones: "phone",
	accessories: "cable",
	cigarettes: "cigarette",
	topup: "zap"
};
var fieldClass = "h-11 w-full rounded-xl border border-line bg-bg px-3 text-base text-ink outline-none placeholder:text-muted focus:border-primary";
function Btn({ variant = "primary", className, type = "button", ...props }) {
	const styles = {
		primary: "bg-primary text-primary-ink",
		ghost: "bg-surface text-ink shadow-card",
		soft: "bg-primary/10 text-primary",
		accent: "bg-accent text-accent-ink"
	}[variant];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:opacity-50", styles, className),
		...props
	});
}
function Modal({ title, onClose, children }) {
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center sm:items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0 bg-ink/40",
			"aria-label": "إغلاق",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": title,
			className: "relative z-10 max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl bg-surface p-4 shadow-pop sm:max-w-lg sm:rounded-2xl sm:p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "grid size-11 place-items-center rounded-xl text-muted",
					"aria-label": "إغلاق",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), children]
		})]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block text-sm font-medium",
			children: label
		}), children]
	});
}
function CategoryBar({ value, onChange }) {
	const items = [{
		id: "all",
		label: "الكل"
	}, ...CATEGORIES.map((category) => ({
		id: category.id,
		label: category.label
	}))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "scroll-x pb-1",
		children: items.map((item) => {
			const active = value === item.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": active,
				onClick: () => onChange(item.id),
				className: cn("h-11 shrink-0 rounded-full px-4 text-sm font-semibold", active ? "bg-primary text-primary-ink" : "bg-surface text-ink shadow-card"),
				children: item.label
			}, item.id);
		})
	});
}
function ProductVisual({ visual, images, className, iconClass = "size-10" }) {
	const raw = visual.kind === "url" ? visual.url : visual.kind === "file" ? images[visual.imageId] : void 0;
	const [failed, setFailed] = (0, import_react.useState)(null);
	const src = raw && failed !== raw ? raw : void 0;
	if (src) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: "",
		className: cn("bg-bg object-cover", className),
		onError: () => setFailed(raw ?? null)
	});
	const Icon = iconById(visual.kind === "icon" ? visual.icon : "package");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("grid place-items-center bg-bg text-primary", className),
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: iconClass,
			strokeWidth: 1.75
		})
	});
}
function Stat({ label, value, tone = "ink" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-surface p-3 shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("mt-1 text-lg font-semibold tabular-nums", tone === "primary" ? "text-primary" : tone === "accent" ? "text-accent" : "text-ink"),
			children: value
		})]
	});
}
function InvoiceBody({ invoice, images }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold",
					children: ["فاتورة ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						dir: "ltr",
						children: ["#", invoice.number]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: formatDateTime(invoice.createdAt)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: invoiceCategoryLabel(invoice.lines)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-3",
				children: invoice.lines.map((line) => {
					const sell = lineSell(line.qty, line.unitPrice);
					const cost = lineCost(line.qty, line.unitCost);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductVisual, {
								visual: line.visual,
								images,
								className: "size-14 shrink-0 rounded-lg",
								iconClass: "size-6"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-medium",
										children: line.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted",
										children: [categoryLabel(line.category), line.variable ? " · عملية رصيد" : ` · × ${line.qty}`]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs tabular-nums text-muted",
										children: [
											"شراء ",
											money(line.unitCost),
											" · بيع ",
											money(line.unitPrice)
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold tabular-nums",
									children: money(sell)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs tabular-nums text-primary",
									children: ["ربح ", money(sell - cost)]
								})]
							})
						]
					}, line.lineId);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid grid-cols-3 gap-2 border-t border-line pt-3 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "الإجمالي"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-sm font-semibold tabular-nums",
						children: money(invoice.totalSell)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "التكلفة"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-sm font-semibold tabular-nums",
						children: money(invoice.totalCost)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "الربح"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-sm font-semibold tabular-nums text-primary",
						children: money(invoice.profit)
					})] })
				]
			})
		]
	});
}
function ConfirmDialog({ title, body, confirmLabel, onConfirm, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title,
		onClose,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-pretty text-muted",
			children: body
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "ghost",
				className: "flex-1",
				onClick: onClose,
				children: "رجوع"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: "accent",
				className: "flex-1",
				onClick: () => {
					onConfirm();
					onClose();
				},
				children: confirmLabel
			})]
		})]
	});
}
function FundDialog({ onClose }) {
	const balance = usePos((state) => state.machineBalance);
	const min = usePos((state) => state.machineMin);
	const fundMachine = usePos((state) => state.fundMachine);
	const [added, setAdded] = (0, import_react.useState)("");
	const [paid, setPaid] = (0, import_react.useState)("");
	const [paidTouched, setPaidTouched] = (0, import_react.useState)(false);
	const [minValue, setMinValue] = (0, import_react.useState)(String(min));
	const [error, setError] = (0, import_react.useState)(null);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: "رصيد مكنة الفوري",
		onClose,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-4 text-sm text-muted",
			children: [
				"الرصيد الحالي ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold tabular-nums text-ink",
					children: money(balance)
				}),
				". المبلغ المدفوع يُسجل ضمن مشتريات الفترة، والرصيد المضاف هو ما يمكن الشحن منه."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "الرصيد المضاف للمكنة",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						value: added,
						onChange: (event) => {
							const value = event.target.value;
							setAdded(value);
							if (!paidTouched) setPaid(value);
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "المبلغ المدفوع (التكلفة)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						value: paid,
						onChange: (event) => {
							setPaidTouched(true);
							setPaid(event.target.value);
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "حد التنبيه",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						value: minValue,
						onChange: (event) => setMinValue(event.target.value)
					})
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-accent",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "w-full",
					onClick: submit,
					children: "حفظ الرصيد"
				})
			]
		})]
	});
}
function RestockDialog({ product, onClose }) {
	const restock = usePos((state) => state.restock);
	const [qty, setQty] = (0, import_react.useState)("1");
	const [cost, setCost] = (0, import_react.useState)(String(product.cost));
	const [updateCost, setUpdateCost] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: `توريد ${product.name}`,
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "الكمية المضافة",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: qty,
						onChange: (event) => setQty(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "سعر شراء الوحدة",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						value: cost,
						onChange: (event) => setCost(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: updateCost,
						onChange: (event) => setUpdateCost(event.target.checked)
					}), "تحديث سعر الشراء في بطاقة المنتج"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"تكلفة هذا التوريد",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold tabular-nums text-ink",
							children: parsedQty !== null && parsedCost !== null ? money(parsedQty * parsedCost) : "—"
						})
					]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-accent",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "w-full",
					onClick: submit,
					children: "تسجيل التوريد"
				})
			]
		})
	});
}
function VariableDialog({ product, line, onClose }) {
	const balance = usePos((state) => state.machineBalance);
	const addVariable = usePos((state) => state.addVariable);
	const [price, setPrice] = (0, import_react.useState)(line ? String(line.unitPrice) : product.price > 0 ? String(product.price) : "");
	const [cost, setCost] = (0, import_react.useState)(line ? String(line.unitCost) : product.price > 0 ? String(product.cost) : "");
	const [costTouched, setCostTouched] = (0, import_react.useState)(Boolean(line));
	const [error, setError] = (0, import_react.useState)(null);
	const parsedPrice = parseMoney(price);
	const parsedCost = parseMoney(cost);
	const profit = parsedPrice !== null && parsedCost !== null ? round2(parsedPrice - parsedCost) : null;
	function applyAmount(amount) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: product.name,
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-sm text-muted",
				children: [
					"رصيد المكنة المتاح ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold tabular-nums text-ink",
						children: money(balance)
					}),
					". الربح = التحصيل من العميل − التكلفة المخصومة من الرصيد."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap gap-2",
				children: [
					10,
					20,
					50,
					100,
					200
				].map((amount) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => applyAmount(amount),
					className: "h-11 rounded-full bg-bg px-4 text-sm font-semibold tabular-nums",
					children: amount
				}, amount))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "مبلغ التحصيل من العميل",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "decimal",
							value: price,
							onChange: (event) => {
								const value = event.target.value;
								setPrice(value);
								const amount = parseMoney(value);
								if (!costTouched && amount !== null) setCost(String(suggestCost(amount, product.price, product.cost)));
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "التكلفة المخصومة من الرصيد",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "decimal",
							value: cost,
							onChange: (event) => {
								setCostTouched(true);
								setCost(event.target.value);
							}
						})
					}),
					profit !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: profit < 0 ? "text-sm text-accent" : "text-sm text-primary",
						children: [
							"الربح المتوقع ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold tabular-nums",
								children: money(profit)
							}),
							parsedCost !== null && parsedCost > balance ? " · التكلفة أعلى من الرصيد الحالي" : ""
						]
					}) : null,
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-accent",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						className: "w-full",
						onClick: submit,
						children: line ? "حفظ العملية" : "إضافة للفاتورة"
					})
				]
			})
		]
	});
}
function Trend({ rows }) {
	const [Chart, setChart] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./daily-chart-DFqWPmCJ.mjs").then((mod) => {
			if (live) setChart(() => mod.DailyChart);
		});
		return () => {
			live = false;
		};
	}, []);
	const data = [...rows].reverse().slice(-14);
	if (!Chart || data.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-surface p-3 shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex gap-4 text-xs text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-primary" }), " المبيعات"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-accent" }), " الربح"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-52",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chart, { rows: data })
		})]
	});
}
function InvoiceList({ invoices }) {
	const images = usePos((state) => state.images);
	const [open, setOpen] = (0, import_react.useState)(invoices[0]?.id ?? null);
	if (invoices.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-2xl bg-surface px-4 py-8 text-center text-sm text-muted shadow-card",
		children: "لا فواتير في هذا النطاق."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "flex flex-col gap-2",
		children: invoices.map((invoice) => {
			const expanded = open === invoice.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-2xl bg-surface shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex w-full items-center justify-between gap-3 px-3 py-3 text-start",
					"aria-expanded": expanded,
					onClick: () => setOpen(expanded ? null : invoice.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							dir: "ltr",
							children: ["#", invoice.number]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ms-2 text-sm font-normal text-muted",
							children: invoiceCategoryLabel(invoice.lines)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: formatDateTime(invoice.createdAt)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold tabular-nums",
							children: money(invoice.totalSell)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs tabular-nums text-primary",
							children: ["ربح ", money(invoice.profit)]
						})]
					})]
				}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-line px-3 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceBody, {
						invoice,
						images
					})
				}) : null]
			}, invoice.id);
		})
	});
}
function AccountsScreen() {
	const invoices = usePos((state) => state.invoices);
	const purchases = usePos((state) => state.purchases);
	const balance = usePos((state) => state.machineBalance);
	const machineMin = usePos((state) => state.machineMin);
	const setScreen = usePos((state) => state.setScreen);
	const resetAll = usePos((state) => state.resetAll);
	const restoreDemo = usePos((state) => state.restoreDemo);
	const [tab, setTab] = (0, import_react.useState)("today");
	const [category, setCategory] = (0, import_react.useState)("all");
	const [preset, setPreset] = (0, import_react.useState)("week");
	const [from, setFrom] = (0, import_react.useState)(() => toInputDate(weekBounds().start));
	const [to, setTo] = (0, import_react.useState)(() => toInputDate(Date.now()));
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	const [fundOpen, setFundOpen] = (0, import_react.useState)(false);
	function applyPreset(next) {
		setPreset(next);
		const now = Date.now();
		const bounds = next === "today" ? todayBounds(now) : next === "month" ? monthBounds(now) : weekBounds(now);
		if (next !== "custom") {
			setFrom(toInputDate(bounds.start));
			setTo(toInputDate(bounds.end));
		}
	}
	const range = (0, import_react.useMemo)(() => {
		if (tab === "today") return todayBounds();
		const start = parseDayStart(from) ?? todayBounds().start;
		const end = parseDayEnd(to) ?? todayBounds().end;
		return {
			start,
			end: end < start ? start : end
		};
	}, [
		tab,
		from,
		to
	]);
	const report = (0, import_react.useMemo)(() => buildReport(invoices, purchases, range.start, range.end, category), [
		invoices,
		purchases,
		range.start,
		range.end,
		category
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-semibold",
				children: "الحسابات"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "مبيعات اليوم، السجل اليومي، وملخص ما تم شراؤه وربحه."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					{
						id: "today",
						label: "اليوم"
					},
					{
						id: "days",
						label: "يوم بيوم"
					},
					{
						id: "period",
						label: "الفترة"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": tab === item.id,
					onClick: () => setTab(item.id),
					className: tab === item.id ? "h-11 rounded-xl bg-primary text-sm font-semibold text-primary-ink" : "h-11 rounded-xl bg-surface text-sm font-semibold shadow-card",
					children: item.label
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block text-sm font-medium",
					children: "القسم"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: fieldClass,
					value: category,
					onChange: (event) => setCategory(event.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "all",
						children: "كل الأقسام"
					}), CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item.id,
						children: item.label
					}, item.id))]
				})]
			}),
			tab !== "today" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "scroll-x",
					children: [
						["today", "اليوم"],
						["week", "هذا الأسبوع"],
						["month", "هذا الشهر"],
						["custom", "مخصص"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => applyPreset(id),
						className: preset === id ? "h-11 shrink-0 rounded-full bg-ink px-4 text-sm font-semibold text-surface" : "h-11 shrink-0 rounded-full bg-surface px-4 text-sm font-semibold shadow-card",
						children: label
					}, id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: ["من", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							className: fieldClass,
							value: from,
							onChange: (event) => {
								setPreset("custom");
								setFrom(event.target.value);
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: ["إلى", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							className: fieldClass,
							value: to,
							onChange: (event) => {
								setPreset("custom");
								setTo(event.target.value);
							}
						})]
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "إجمالي المبيعات",
						value: money(report.sales)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "تكلفة المباع",
						value: money(report.cost)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "صافي الربح",
						value: money(report.profit),
						tone: report.profit >= 0 ? "primary" : "accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: tab === "today" ? "مشتريات اليوم" : "مشتريات البضاعة والرصيد",
						value: money(report.purchased)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setFundOpen(true),
				className: "flex h-12 items-center justify-between rounded-2xl bg-surface px-3 text-sm shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رصيد المكنة المتاح" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: balance <= machineMin ? "font-semibold tabular-nums text-accent" : "font-semibold tabular-nums",
					children: money(balance)
				})]
			}),
			tab === "days" || tab === "period" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trend, { rows: report.byDay }) : null,
			tab !== "today" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "clip-x rounded-2xl bg-surface shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "table-wide w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "اليوم"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "المبيعات"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "التكلفة"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "الربح"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "المشتريات"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: report.byDay.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 5,
						className: "px-3 py-8 text-center text-muted",
						children: "لا حركة في هذه الأيام."
					}) }) : report.byDay.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3",
								children: row.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums",
								children: money(row.sales)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums",
								children: money(row.cost)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums text-primary",
								children: money(row.profit)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums",
								children: money(row.purchases)
							})
						]
					}, row.key)) })]
				})
			}) : null,
			tab === "period" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "clip-x rounded-2xl bg-surface shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "table-wide w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "القسم"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "المبيعات"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "التكلفة"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "الربح"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-start font-medium",
									children: "المشتريات"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: report.byCategory.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3",
								children: row.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums",
								children: money(row.sales)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums",
								children: money(row.cost)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums text-primary",
								children: money(row.profit)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular-nums",
								children: money(row.purchases)
							})
						]
					}, row.id)) })]
				})
			}) : null,
			tab === "period" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "rounded-2xl bg-surface p-4 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "text-sm font-semibold",
					children: [
						"تفاصيل المشتريات (",
						report.purchaseRows.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 flex flex-col gap-2",
					children: [report.purchaseRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted",
						children: "لا مشتريات في الفترة."
					}) : null, report.purchaseRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start justify-between gap-3 border-b border-line pb-2 text-sm last:border-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium",
							children: row.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								formatDateTime(row.createdAt),
								row.kind === "goods" ? ` · ${row.qty} × ${money(row.unitCost)}` : "",
								row.balanceAdded ? ` · رصيد مضاف ${money(row.balanceAdded)}` : ""
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: money(row.total)
						})]
					}, row.id))]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-2 text-base font-semibold",
				children: tab === "today" ? "فواتير اليوم" : "الفواتير"
			}), tab === "today" && report.invoices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-surface px-4 py-8 text-center shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "لا توجد مبيعات اليوم بعد."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mt-3",
					onClick: () => setScreen("cashier"),
					children: "ابدأ بيعاً من الكاشير"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceList, { invoices: report.invoices }, `${tab}-${category}-${range.start}-${range.end}`)] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-2xl bg-surface p-4 text-sm shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-pretty text-muted",
					children: "كل المنتجات والصور والفواتير والمشتريات محفوظة على هذا الجهاز، وتبقى بعد تحديث الصفحة أو إغلاقها."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						variant: "ghost",
						className: "flex-1",
						onClick: () => setConfirm("demo"),
						children: "استعادة البيانات التجريبية"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						variant: "accent",
						className: "flex-1",
						onClick: () => setConfirm("reset"),
						children: "مسح كل البيانات"
					})]
				})]
			}),
			confirm === "reset" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				title: "مسح كل البيانات",
				body: "سيُحذف المخزون والفواتير والصور ورصيد المكنة من هذا الجهاز. لا يمكن التراجع.",
				confirmLabel: "مسح",
				onConfirm: resetAll,
				onClose: () => setConfirm(null)
			}) : null,
			confirm === "demo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				title: "استعادة التجربة",
				body: "ستُستبدل البيانات الحالية ببيانات المحل التجريبي، بما في ذلك ما أضفته.",
				confirmLabel: "استعادة",
				onConfirm: restoreDemo,
				onClose: () => setConfirm(null)
			}) : null,
			fundOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundDialog, { onClose: () => setFundOpen(false) }) : null
		]
	});
}
function cartTotals(cart) {
	const sales = round2(cart.reduce((sum, line) => sum + line.qty * line.unitPrice, 0));
	const cost = round2(cart.reduce((sum, line) => sum + line.qty * line.unitCost, 0));
	const count = cart.reduce((sum, line) => sum + (line.variable ? 1 : line.qty), 0);
	return {
		sales,
		cost,
		profit: round2(sales - cost),
		count
	};
}
function CashierScreen() {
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
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("all");
	const [sheet, setSheet] = (0, import_react.useState)(false);
	const [fundOpen, setFundOpen] = (0, import_react.useState)(false);
	const [variableFor, setVariableFor] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const shown = (0, import_react.useMemo)(() => {
		const q = norm(query);
		return products.filter((product) => {
			if (category !== "all" && product.category !== category) return false;
			if (!q) return true;
			return norm(`${product.name} ${categoryLabel(product.category)}`).includes(q);
		}).sort((a, b) => a.name.localeCompare(b.name, "ar"));
	}, [
		products,
		query,
		category
	]);
	const totals = cartTotals(cart);
	const editingLine = variableFor?.lineId ? cart.find((line) => line.lineId === variableFor.lineId) : void 0;
	function pay() {
		const result = checkout();
		if (!result.ok) {
			setError(result.error);
			return;
		}
		setError(null);
		setSheet(false);
	}
	const cartPanel = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "فاتورة البيع الحالية"
				}), cart.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 px-2 text-sm text-muted",
					onClick: clearCart,
					children: "تفريغ"
				}) : null]
			}),
			cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl bg-bg px-3 py-8 text-center text-sm text-muted",
				children: "لم تُضف أصناف بعد. اختر منتجاً من القائمة."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: cart.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl bg-bg p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-medium",
								children: line.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [categoryLabel(line.category), line.variable ? " · عملية رصيد" : ""]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center text-accent",
							"aria-label": "حذف الصنف",
							onClick: () => removeLine(line.lineId),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-center justify-between gap-2",
						children: [line.variable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-xl bg-surface px-3 text-sm font-semibold",
							onClick: () => {
								const product = products.find((item) => item.id === line.productId);
								if (product) setVariableFor({
									product,
									lineId: line.lineId
								});
							},
							children: "تعديل المبلغ"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "grid size-11 place-items-center rounded-xl bg-surface",
									"aria-label": "إنقاص",
									onClick: () => setQty(line.lineId, line.qty - 1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-8 text-center font-semibold tabular-nums",
									children: line.qty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "grid size-11 place-items-center rounded-xl bg-surface",
									"aria-label": "زيادة",
									onClick: () => setQty(line.lineId, line.qty + 1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold tabular-nums",
								children: money(line.qty * line.unitPrice)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs tabular-nums text-muted",
								children: ["تكلفة ", money(line.qty * line.unitCost)]
							})]
						})]
					})]
				}, line.lineId))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-bg p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "الإجمالي"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-2xl font-semibold tabular-nums",
						children: money(totals.sales)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex justify-between text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["التكلفة ", money(totals.cost)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-primary",
						children: ["الربح ", money(totals.profit)]
					})]
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-accent",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				className: "w-full",
				disabled: cart.length === 0,
				onClick: pay,
				children: "إتمام البيع وتسجيل الفاتورة"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex min-w-0 flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-semibold",
						children: "الكاشير"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: category === "all" ? "كل أقسام المحل" : categoryHint(category)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "relative block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-12 w-full rounded-2xl border border-line bg-surface ps-11 pe-3 text-base outline-none focus:border-primary",
							placeholder: "ابحث عن منتج أو خدمة",
							value: query,
							"aria-label": "بحث",
							onChange: (event) => setQuery(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBar, {
						value: category,
						onChange: setCategory
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFundOpen(true),
						className: "flex h-12 items-center justify-between rounded-2xl bg-surface px-3 text-sm shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: "رصيد المكنة"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("font-semibold tabular-nums", balance <= machineMin ? "text-accent" : "text-ink"),
							children: money(balance)
						})]
					}),
					shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-2xl bg-surface px-4 py-10 text-center text-sm text-muted shadow-card",
						children: "لا توجد أصناف في هذا العرض."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4",
						children: shown.map((product) => {
							const low = !product.variable && product.qty <= product.minQty;
							const empty = !product.variable && product.qty <= 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex flex-col rounded-2xl bg-surface p-2 shadow-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductVisual, {
										visual: product.visual,
										images,
										className: "aspect-square w-full rounded-lg"
									}), low ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute start-2 top-2 rounded-full bg-accent px-2 py-1 text-xs font-semibold text-accent-ink",
										children: empty ? "نفد" : "قرب يخلص"
									}) : null]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-1 flex-col gap-2 px-1.5 pt-2.5 pb-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "line-clamp-2 text-sm font-semibold leading-snug",
											children: product.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted",
											children: categoryLabel(product.category)
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-auto flex items-end justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold tabular-nums",
												children: money(product.price)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: cn("text-xs tabular-nums", low ? "text-accent" : "text-muted"),
												children: product.variable ? "مبلغ مفتوح" : `متوفر ${product.qty}`
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
											className: "w-full",
											variant: empty ? "ghost" : "primary",
											disabled: empty,
											onClick: () => {
												if (product.variable) setVariableFor({ product });
												else addToCart(product.id);
											},
											children: empty ? "نفد" : product.variable ? "تسجيل عملية" : "إضافة"
										})
									]
								})]
							}, product.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "sticky top-36 hidden lg:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl bg-surface p-4 shadow-card",
					children: cartPanel
				})
			}),
			totals.count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "fixed inset-x-4 bottom-20 z-30 flex h-14 items-center justify-between rounded-2xl bg-primary px-4 text-primary-ink shadow-pop lg:hidden",
				onClick: () => setSheet(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm font-semibold",
					children: ["الفاتورة · ", totals.count]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold tabular-nums",
					children: money(totals.sales)
				})]
			}) : null,
			sheet ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-ink/40",
					"aria-label": "إغلاق الفاتورة",
					onClick: () => setSheet(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-2xl bg-surface p-4 shadow-pop",
					children: cartPanel
				})]
			}) : null,
			fundOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundDialog, { onClose: () => setFundOpen(false) }) : null,
			variableFor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VariableDialog, {
				product: variableFor.product,
				line: editingLine,
				onClose: () => setVariableFor(null)
			}) : null
		]
	});
}
async function compressImage(file) {
	const bitmap = await createImageBitmap(file);
	try {
		const scale = Math.min(1, 720 / Math.max(bitmap.width, bitmap.height));
		const width = Math.max(1, Math.round(bitmap.width * scale));
		const height = Math.max(1, Math.round(bitmap.height * scale));
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("canvas");
		ctx.fillStyle = "#fffcf8";
		ctx.fillRect(0, 0, width, height);
		ctx.drawImage(bitmap, 0, 0, width, height);
		return canvas.toDataURL("image/jpeg", .72);
	} finally {
		bitmap.close();
	}
}
function ProductForm({ product, initialCategory, onClose }) {
	const images = usePos((state) => state.images);
	const saveProduct = usePos((state) => state.saveProduct);
	const [name, setName] = (0, import_react.useState)(product?.name ?? "");
	const [category, setCategory] = (0, import_react.useState)(product?.category ?? initialCategory);
	const [cost, setCost] = (0, import_react.useState)(product ? String(product.cost) : "");
	const [price, setPrice] = (0, import_react.useState)(product ? String(product.price) : "");
	const [qty, setQty] = (0, import_react.useState)(product ? String(product.qty) : "");
	const [minQty, setMinQty] = (0, import_react.useState)(product ? String(product.minQty) : "3");
	const [variable, setVariable] = (0, import_react.useState)(product?.variable ?? false);
	const initialMode = product?.visual.kind ?? "icon";
	const [mode, setMode] = (0, import_react.useState)(initialMode);
	const [icon, setIcon] = (0, import_react.useState)(product?.visual.kind === "icon" ? product.visual.icon : CATEGORY_ICON[initialCategory] ?? "package");
	const [iconTouched, setIconTouched] = (0, import_react.useState)(product?.visual.kind === "icon");
	const [url, setUrl] = (0, import_react.useState)(product?.visual.kind === "url" ? product.visual.url : "");
	const [fileId, setFileId] = (0, import_react.useState)(product?.visual.kind === "file" ? product.visual.imageId : "");
	const [pendingUrl, setPendingUrl] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const previewImages = pendingUrl ? {
		...images,
		preview: pendingUrl
	} : images;
	const preview = mode === "url" && /^https?:\/\//i.test(url.trim()) ? {
		kind: "url",
		url: url.trim()
	} : mode === "file" && (pendingUrl || fileId) ? {
		kind: "file",
		imageId: pendingUrl ? "preview" : fileId
	} : {
		kind: "icon",
		icon
	};
	function onCategory(next) {
		setCategory(next);
		if (next !== "topup") setVariable(false);
		if (!iconTouched) setIcon(CATEGORY_ICON[next] ?? "package");
	}
	async function onFile(file) {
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
		let visual;
		let newImage;
		if (mode === "icon") visual = {
			kind: "icon",
			icon
		};
		else if (mode === "url") {
			const nextUrl = url.trim();
			if (!/^https?:\/\//i.test(nextUrl)) {
				setError("رابط الصورة يجب أن يبدأ بـ http:// أو https://");
				return;
			}
			visual = {
				kind: "url",
				url: nextUrl
			};
		} else if (pendingUrl) {
			const id = crypto.randomUUID();
			newImage = {
				id,
				dataUrl: pendingUrl
			};
			visual = {
				kind: "file",
				imageId: id
			};
		} else if (fileId) visual = {
			kind: "file",
			imageId: fileId
		};
		else {
			setError("اختر صورة، أو بدّل إلى أيقونة جاهزة.");
			return;
		}
		saveProduct({
			name,
			category,
			visual,
			cost: parsedCost,
			price: parsedPrice,
			qty: parsedQty ?? 0,
			minQty: parsedMin ?? 0,
			variable: isVariable
		}, product?.id, newImage);
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: product ? "تعديل الصنف" : "إضافة صنف",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductVisual, {
						visual: preview,
						images: previewImages,
						className: "size-20 rounded-xl"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-pretty text-muted",
						children: "صورة من الجهاز، أو رابط، أو أيقونة إن لم تتوفر صورة."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						{
							id: "icon",
							label: "أيقونة",
							Icon: Shapes
						},
						{
							id: "file",
							label: "من الجهاز",
							Icon: ImagePlus
						},
						{
							id: "url",
							label: "رابط",
							Icon: Link2
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setMode(item.id),
						className: cn("flex h-11 items-center justify-center gap-1 rounded-xl text-sm font-semibold", mode === item.id ? "bg-primary text-primary-ink" : "bg-bg text-ink"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.Icon, { className: "size-4" }), item.label]
					}, item.id))
				}),
				mode === "icon" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5 gap-2",
					children: PRODUCT_ICONS.map((item) => {
						const active = icon === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": item.label,
							"aria-pressed": active,
							onClick: () => {
								setIconTouched(true);
								setIcon(item.id);
							},
							className: cn("grid h-11 place-items-center rounded-xl", active ? "bg-primary text-primary-ink" : "bg-bg text-ink"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.Icon, { className: "size-5" })
						}, item.id);
					})
				}) : null,
				mode === "url" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "رابط الصورة",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: url,
						placeholder: "https://",
						onChange: (event) => setUrl(event.target.value)
					})
				}) : null,
				mode === "file" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex h-11 cursor-pointer items-center justify-center rounded-xl bg-bg text-sm font-semibold",
					children: [busy ? "جارٍ تجهيز الصورة…" : pendingUrl || fileId ? "تغيير الصورة" : "اختيار صورة من الجهاز", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "image/*",
						className: "sr-only",
						onChange: (event) => void onFile(event.target.files?.[0])
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "اسم المنتج أو الخدمة",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: name,
						onChange: (event) => setName(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "القسم",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: fieldClass,
						value: category,
						onChange: (event) => onCategory(event.target.value),
						children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item.id,
							children: item.label
						}, item.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: variable && category === "topup" ? "تكلفة افتراضية" : "سعر الشراء",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "decimal",
							value: cost,
							onChange: (event) => setCost(event.target.value)
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: variable && category === "topup" ? "تحصيل افتراضي" : "سعر البيع",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "decimal",
							value: price,
							onChange: (event) => setPrice(event.target.value)
						})
					})]
				}),
				category === "topup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-start gap-2 rounded-xl bg-bg p-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "mt-1",
						checked: variable,
						onChange: (event) => setVariable(event.target.checked)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "عملية بمبلغ مفتوح (شحن أو خدمة). يُدخل مبلغ التحصيل والتكلفة عند البيع، وتُخصم التكلفة من رصيد المكنة لا من كمية." })]
				}) : null,
				!(category === "topup" && variable) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "الكمية المتاحة",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "numeric",
							value: qty,
							onChange: (event) => setQty(event.target.value)
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "حد التنبيه",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "numeric",
							value: minQty,
							onChange: (event) => setMinQty(event.target.value)
						})
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "سعرا الشراء والبيع هنا نسبة إرشادية فقط. مثال: 97 تكلفة مقابل 100 تحصيل تعني ربح 3٪ على أي مبلغ."
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-accent",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "w-full",
					onClick: submit,
					disabled: busy,
					children: product ? "حفظ التعديل" : "إضافة الصنف"
				})
			]
		})
	});
}
function useFiltered(category, query, onlyLow) {
	const products = usePos((state) => state.products);
	return (0, import_react.useMemo)(() => {
		const q = norm(query);
		return (onlyLow ? lowProducts(products) : products).filter((product) => {
			if (category !== "all" && product.category !== category) return false;
			if (!q) return true;
			return norm(`${product.name} ${categoryLabel(product.category)}`).includes(q);
		}).sort((a, b) => onlyLow ? a.qty - b.qty || a.name.localeCompare(b.name, "ar") : a.name.localeCompare(b.name, "ar"));
	}, [
		products,
		category,
		query,
		onlyLow
	]);
}
function StockCard({ product, onEdit, onRestock, onDelete }) {
	const images = usePos((state) => state.images);
	const low = !product.variable && product.qty <= product.minQty;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-2xl bg-surface p-3 shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductVisual, {
				visual: product.visual,
				images,
				className: "size-20 shrink-0 rounded-lg",
				iconClass: "size-8"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "truncate font-semibold",
						children: product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: categoryLabel(product.category)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm font-semibold tabular-nums",
						children: ["بيع ", money(product.price)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs tabular-nums text-muted",
						children: ["شراء ", money(product.cost)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("text-sm tabular-nums", low ? "font-semibold text-accent" : "text-muted"),
						children: product.variable ? "عملية بمبلغ مفتوح" : `المتبقي ${product.qty} · حد ${product.minQty}`
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					className: "flex-1",
					onClick: onEdit,
					children: "تعديل"
				}),
				product.variable ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "soft",
					className: "flex-1",
					onClick: onRestock,
					children: "توريد"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "accent",
					className: "px-3",
					"aria-label": "حذف",
					onClick: onDelete,
					children: "حذف"
				})
			]
		})]
	});
}
function StockScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InventoryView, {
		title: "المخزون",
		onlyLow: false
	});
}
function LowScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InventoryView, {
		title: "قرب يخلص",
		onlyLow: true
	});
}
function InventoryView({ title, onlyLow }) {
	const balance = usePos((state) => state.machineBalance);
	const machineMin = usePos((state) => state.machineMin);
	const deleteProduct = usePos((state) => state.deleteProduct);
	const [category, setCategory] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [restock, setRestock] = (0, import_react.useState)(null);
	const [removing, setRemoving] = (0, import_react.useState)(null);
	const [fundOpen, setFundOpen] = (0, import_react.useState)(false);
	const shown = useFiltered(category, query, onlyLow);
	const machineLow = balance <= machineMin;
	const initialCategory = category === "all" ? "market" : category;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: onlyLow ? "أصناف وصلت لحد التنبيه أو أقل" : `${shown.length} صنف في هذا العرض`
				})] }), onlyLow ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
					className: "hidden lg:inline-flex",
					onClick: () => setEditing("new"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "إضافة منتج"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "relative block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "h-12 w-full rounded-2xl border border-line bg-surface ps-11 pe-3 text-base outline-none focus:border-primary",
					placeholder: "بحث في المخزون",
					"aria-label": "بحث في المخزون",
					value: query,
					onChange: (event) => setQuery(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBar, {
				value: category,
				onChange: setCategory
			}),
			machineLow || !onlyLow ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setFundOpen(true),
				className: "flex h-12 items-center justify-between rounded-2xl bg-surface px-3 text-sm shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: machineLow ? "رصيد المكنة قرب الحد" : "رصيد المكنة" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("font-semibold tabular-nums", machineLow ? "text-accent" : "text-ink"),
					children: money(balance)
				})]
			}) : null,
			shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl bg-surface px-4 py-10 text-center text-sm text-muted shadow-card",
				children: onlyLow ? "لا يوجد نقص حالياً. الكميات فوق حد التنبيه." : "لا توجد أصناف. أضف أول منتج للمحل."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: shown.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockCard, {
					product,
					onEdit: () => setEditing(product),
					onRestock: () => setRestock(product),
					onDelete: () => setRemoving(product)
				}, product.id))
			}),
			onlyLow ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "fixed end-4 bottom-24 z-30 grid size-14 place-items-center rounded-2xl bg-primary text-primary-ink shadow-pop lg:hidden",
				"aria-label": "إضافة منتج",
				onClick: () => setEditing("new"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-6" })
			}),
			editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductForm, {
				product: editing === "new" ? void 0 : editing,
				initialCategory: editing === "new" ? initialCategory : editing.category,
				onClose: () => setEditing(null)
			}) : null,
			restock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RestockDialog, {
				product: restock,
				onClose: () => setRestock(null)
			}) : null,
			removing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				title: "حذف الصنف",
				body: `سيُحذف «${removing.name}» من المخزون. الفواتير القديمة تبقى بتفاصيلها.`,
				confirmLabel: "حذف",
				onConfirm: () => deleteProduct(removing.id),
				onClose: () => setRemoving(null)
			}) : null,
			fundOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundDialog, { onClose: () => setFundOpen(false) }) : null
		]
	});
}
var NAV = [
	{
		id: "cashier",
		label: "الكاشير",
		icon: ShoppingBasket
	},
	{
		id: "stock",
		label: "المخزون",
		icon: Package
	},
	{
		id: "low",
		label: "قرب يخلص",
		icon: TriangleAlert
	},
	{
		id: "accounts",
		label: "الحسابات",
		icon: Wallet
	}
];
function BootScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-dvh place-items-center bg-bg px-6 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid size-14 place-items-center rounded-2xl bg-primary font-display text-3xl text-primary-ink",
					children: "ب"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-4xl",
					children: "بشاير الخير"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "جارٍ فتح دفتر المحل"
				})
			]
		})
	});
}
function App() {
	const ready = usePos((state) => state.ready);
	const hydrate = usePos((state) => state.hydrate);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BootScreen, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {});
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
	const todayProfit = (0, import_react.useMemo)(() => {
		const bounds = todayBounds();
		return buildReport(invoices, [], bounds.start, bounds.end, "all").profit;
	}, [invoices]);
	(0, import_react.useEffect)(() => {
		if (!notice) return;
		const timer = window.setTimeout(() => dismissNotice(), 3200);
		return () => window.clearTimeout(timer);
	}, [notice, dismissNotice]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-bg/95",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center gap-3 px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-11 shrink-0 place-items-center rounded-xl bg-primary font-display text-2xl leading-none text-primary-ink",
							"aria-hidden": true,
							children: "ب"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl leading-tight",
								children: "بشاير الخير"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted",
								children: "نقطة بيع · مخزون · حسابات"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden text-end md:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "ربح اليوم"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("text-sm font-semibold tabular-nums", todayProfit >= 0 ? "text-primary" : "text-accent"),
								children: money(todayProfit)
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mx-auto hidden max-w-6xl gap-2 px-4 pb-3 lg:flex",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						item,
						active: screen === item.id,
						count: item.id === "low" ? lowCount : 0,
						onClick: () => setScreen(item.id)
					}, item.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pt-4 pb-40 lg:pb-10",
				children: [
					introSeen ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3 rounded-2xl bg-primary/10 p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "flex-1 text-pretty",
							children: "البيانات المعروضة للتجربة. أي بيع أو تعديل أو صورة تحفظها تبقى على هذا الجهاز بعد تحديث الصفحة أو إعادة فتحها."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 shrink-0 rounded-xl px-3 font-semibold text-primary",
							onClick: dismissIntro,
							children: "فهمت"
						})]
					}),
					screen === "cashier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CashierScreen, {}) : null,
					screen === "stock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockScreen, {}) : null,
					screen === "low" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LowScreen, {}) : null,
					screen === "accounts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountsScreen, {}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "dock fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid max-w-lg grid-cols-4",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						item,
						active: screen === item.id,
						count: item.id === "low" ? lowCount : 0,
						onClick: () => setScreen(item.id),
						compact: true
					}, item.id))
				})
			}),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-4 top-20 z-40 rounded-xl bg-ink px-4 py-3 text-sm text-surface shadow-pop",
				role: "status",
				children: notice.text
			}) : null,
			receipt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
				title: "تم تسجيل الفاتورة",
				onClose: dismissReceipt,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 text-sm text-muted",
						children: "خُصمت الكميات من المخزون، وخُصمت تكلفة الشحن من رصيد المكنة."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceBody, {
						invoice: receipt,
						images
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-ink",
						onClick: dismissReceipt,
						children: "بيع جديد"
					})
				]
			}) : null
		]
	});
}
function NavButton({ item, active, count, compact, onClick }) {
	const Icon = item.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-current": active ? "page" : void 0,
		className: cn("relative flex items-center justify-center gap-2 font-semibold", compact ? "h-16 flex-col gap-1 px-1 text-xs leading-none" : "h-11 rounded-full px-4 text-sm", active ? compact ? "text-primary" : "bg-primary text-primary-ink" : "text-muted"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "size-5",
				strokeWidth: 1.75
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: compact ? "max-w-full truncate" : void 0,
				children: item.label
			}),
			count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("grid min-w-5 place-items-center rounded-full bg-accent px-1 text-xs text-accent-ink", compact ? "absolute top-1 end-1" : ""),
				children: count > 9 ? "9+" : count
			}) : null
		]
	});
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => SplitComponent });
var SplitComponent = App;
//#endregion
export { money as n, routes_exports as t };
