import { useMemo, useSyncExternalStore } from "react";
import { dropBean } from "./dropBean";
import { productFor, type OrderLine } from "./catalogue";

const KEY = "kobolt-basket";
export const MAX_QTY = 20;

type Entry = { code: string; qty: number };
/** `arriving` counts bags whose bean is still in the air, so the count in the header ticks when it lands. */
type State = { entries: Entry[]; arriving: number; message: string };

const empty: State = { entries: [], arriving: 0, message: "" };
let state: State | null = null;
const listeners = new Set<() => void>();

function read(): Entry[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((e): e is Entry => typeof e?.code === "string" && Number.isInteger(e?.qty) && e.qty > 0 && productFor(e.code) !== null)
      .map((e) => ({ code: e.code, qty: Math.min(e.qty, MAX_QTY) }));
  } catch {
    return [];
  }
}

function write(entries: Entry[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(entries));
  } catch {
    // Private mode or a full disk: the basket still works until the tab closes.
  }
}

const current = () => (state ??= { ...empty, entries: read() });

function update(change: Partial<State>) {
  state = { ...current(), ...change };
  if (change.entries) write(change.entries);
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const otherTab = (e: StorageEvent) => e.key === KEY && update({ entries: read() });
  window.addEventListener("storage", otherTab);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", otherTab);
  };
}

/** Adds a product and lets a bean fall from `from` into the basket in the header. */
export function addToBasket(code: string, qty = 1, from?: Element | null) {
  const product = productFor(code);
  if (!product) return;
  const { entries, arriving } = current();
  const known = entries.find((e) => e.code === code);
  const next = known
    ? entries.map((e) => (e === known ? { ...e, qty: Math.min(e.qty + qty, MAX_QTY) } : e))
    : [...entries, { code, qty: Math.min(qty, MAX_QTY) }];
  const added = count(next) - count(entries);
  update({ entries: next, arriving: arriving + added, message: added ? `${product.name} added to basket` : `You already have ${MAX_QTY} of ${product.name}` });
  dropBean(from).then(() => update({ arriving: Math.max(0, current().arriving - added) }));
}

export const setQty = (code: string, qty: number) =>
  update({
    entries: current()
      .entries.map((e) => (e.code === code ? { ...e, qty: Math.min(qty, MAX_QTY) } : e))
      .filter((e) => e.qty > 0),
  });

export const clearBasket = () => update({ entries: [], message: "Basket emptied" });

const count = (entries: Entry[]) => entries.reduce((sum, e) => sum + e.qty, 0);

/** Empty on the server and while hydrating, then the saved basket. */
export function useBasket() {
  const { entries, arriving, message } = useSyncExternalStore(subscribe, current, () => empty);
  const lines = useMemo(() => entries.flatMap(({ code, qty }): OrderLine[] => {
    const product = productFor(code);
    return product ? [{ code, qty, product }] : [];
  }), [entries]);
  return { lines, message, isArriving: arriving > 0, landed: Math.max(0, count(entries) - arriving) };
}
