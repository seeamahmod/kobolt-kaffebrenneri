import { bagPrice, bagSizes, coffeeBySlug, grinds, type BagSize, type Coffee, type Grind } from "../data/coffees";
import { gearBySlug, giftLimits } from "../data/gear";
import type { ImageName } from "../data/images";
import { planById, tastes, type Plan, type Taste } from "../data/plans";

export const BOX_PRICE = 279;
export const BOX_SIZE = 3;
const FREE_SHIPPING_FROM = 500;
const SHIPPING = 59;

/** What the basket shows for one product code. */
export type Product = { name: string; detail: string; price: number; to: string; image?: ImageName; freeShipping?: boolean; digital?: boolean };

/** Product codes are all the basket stores. Names and prices are always looked up here. */
export const sku = {
  coffee: (slug: string, size: BagSize = "250", grind: Grind = "whole") => `coffee/${slug}/${size}/${grind}`,
  box: (slugs: string[], grind: Grind) => `box/${[...slugs].sort().join("+")}/${grind}`,
  plan: (plan: Plan["id"], taste: Taste, grind: Grind) => `plan/${plan}/${taste}/${grind}`,
  gear: (slug: string) => `gear/${slug}`,
  gift: (amount: number) => `gift/${amount}`,
};

const grindLabel = (id: string) => grinds.find((g) => g.id === id)?.label;

/** Null when the code is unknown, for example after a coffee has left the shelf. */
export function productFor(code: string): Product | null {
  const [kind, a = "", b = "", c = ""] = code.split("/");
  if (kind === "coffee") {
    const coffee = coffeeBySlug(a);
    const size = bagSizes.find((s) => s.id === b);
    const grind = grindLabel(c);
    if (!coffee || !size || !grind) return null;
    return { name: coffee.name, detail: `${size.label}, ${grind.toLowerCase()}`, price: bagPrice(coffee, size.id), to: `/coffees/${coffee.slug}`, image: coffee.image };
  }
  if (kind === "box") {
    const picked = a.split("+").map(coffeeBySlug).filter((x): x is Coffee => Boolean(x));
    const grind = grindLabel(b);
    if (picked.length !== BOX_SIZE || !grind) return null;
    return { name: "Tasting box", detail: `${picked.map((x) => x.name).join(", ")}. 3 x 100 g, ${grind.toLowerCase()}`, price: BOX_PRICE, to: "/tasting-box", image: picked[0].image, freeShipping: true };
  }
  if (kind === "plan") {
    const plan = planById(a);
    const taste = tastes.find((t) => t.id === b);
    const grind = grindLabel(c);
    if (!plan || !taste || !grind) return null;
    return { name: `${plan.name} subscription`, detail: `${plan.amount}. ${taste.label}, ${grind.toLowerCase()}. Price per delivery`, price: plan.price, to: `/subscriptions?plan=${plan.id}`, image: "bag-pale", freeShipping: true };
  }
  if (kind === "gear") {
    const item = gearBySlug(a);
    return item ? { name: item.name, detail: item.kind, price: item.price, to: "/brewing-gear", image: item.image } : null;
  }
  if (kind === "gift") {
    const amount = Number(a);
    const valid = Number.isInteger(amount) && amount >= giftLimits.min && amount <= giftLimits.max;
    return valid ? { name: "Gift card", detail: "Sent by email, valid for two years", price: amount, to: "/gift-cards", digital: true } : null;
  }
  return null;
}

export type OrderLine = { code: string; qty: number; product: Product };

export function totals(lines: OrderLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const free = !lines.length || subtotal >= FREE_SHIPPING_FROM || lines.some((l) => l.product.freeShipping) || lines.every((l) => l.product.digital);
  const shipping = free ? 0 : SHIPPING;
  return { subtotal, shipping, total: subtotal + shipping, untilFree: free ? 0 : FREE_SHIPPING_FROM - subtotal };
}
