"use client";
import { useSyncExternalStore } from "react";
import type { Selection } from "./pricing";

export type CartItem = { id: string; slug: string; sel: Selection; note: string; qty: number };

const KEY = "ita-cart-v1";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    items = Array.isArray(raw) ? raw : EMPTY;
  } catch {
    items = EMPTY;
  }
}
function commit(next: CartItem[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
  subs.forEach((f) => f());
}

export function useCart() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => {
      load();
      return items;
    },
    () => EMPTY,
  );
}

export const addItem = (i: Omit<CartItem, "id">) => {
  load();
  const same = items.find((x) => x.slug === i.slug && x.note === i.note && JSON.stringify(x.sel) === JSON.stringify(i.sel));
  commit(
    same
      ? items.map((x) => (x === same ? { ...x, qty: Math.min(20, x.qty + i.qty) } : x))
      : [...items, { ...i, id: Math.random().toString(36).slice(2, 10) }],
  );
};
export const setQty = (id: string, qty: number) =>
  commit(qty < 1 ? items.filter((x) => x.id !== id) : items.map((x) => (x.id === id ? { ...x, qty: Math.min(20, qty) } : x)));
export const removeItem = (id: string) => commit(items.filter((x) => x.id !== id));
export const clearCart = () => commit(EMPTY);
