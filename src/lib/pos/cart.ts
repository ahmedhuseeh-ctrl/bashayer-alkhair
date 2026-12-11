import { round2 } from "@/lib/pos/format";
import type { CartLine } from "@/lib/pos/types";

export function cartTotals(cart: CartLine[]) {
  const sales = round2(cart.reduce((sum, line) => sum + line.qty * line.unitPrice, 0));
  const cost = round2(cart.reduce((sum, line) => sum + line.qty * line.unitCost, 0));
  const count = cart.reduce((sum, line) => sum + (line.variable ? 1 : line.qty), 0);
  return { sales, cost, profit: round2(sales - cost), count };
}
