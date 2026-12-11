import {
  Apple,
  BatteryCharging,
  Cable,
  Coffee,
  Cookie,
  CreditCard,
  CupSoda,
  Cigarette,
  Droplets,
  Headphones,
  Milk,
  Package,
  ShoppingBasket,
  Signal,
  Smartphone,
  Sparkles,
  SprayCan,
  Wallet,
  Watch,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const PRODUCT_ICONS: { id: string; label: string; Icon: LucideIcon }[] = [
  { id: "basket", label: "بقالة", Icon: ShoppingBasket },
  { id: "milk", label: "ألبان", Icon: Milk },
  { id: "cookie", label: "بسكوت", Icon: Cookie },
  { id: "soda", label: "مشروب", Icon: CupSoda },
  { id: "apple", label: "فاكهة", Icon: Apple },
  { id: "coffee", label: "شاي وبن", Icon: Coffee },
  { id: "drops", label: "زيت", Icon: Droplets },
  { id: "spray", label: "منظف", Icon: SprayCan },
  { id: "spark", label: "صابون", Icon: Sparkles },
  { id: "phone", label: "موبايل", Icon: Smartphone },
  { id: "headset", label: "سماعة", Icon: Headphones },
  { id: "cable", label: "كابل", Icon: Cable },
  { id: "battery", label: "شاحن", Icon: BatteryCharging },
  { id: "watch", label: "ساعة", Icon: Watch },
  { id: "cigarette", label: "سجائر", Icon: Cigarette },
  { id: "zap", label: "شحن", Icon: Zap },
  { id: "signal", label: "شبكة", Icon: Signal },
  { id: "wallet", label: "محفظة", Icon: Wallet },
  { id: "card", label: "كارت", Icon: CreditCard },
  { id: "package", label: "عبوة", Icon: Package },
];

const iconMap = new Map(PRODUCT_ICONS.map((item) => [item.id, item.Icon]));

export function iconById(id: string) {
  return iconMap.get(id) ?? Package;
}

export const CATEGORY_ICON: Record<string, string> = {
  market: "basket",
  phones: "phone",
  accessories: "cable",
  cigarettes: "cigarette",
  topup: "zap",
};
