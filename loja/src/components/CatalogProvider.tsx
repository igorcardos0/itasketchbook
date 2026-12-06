"use client";
import { createContext, useContext } from "react";
import type { Product } from "@/lib/catalog";

const Ctx = createContext<Product[]>([]);

/* Entrega aos componentes do navegador os produtos publicados que o painel guardou. */
export function CatalogProvider({ products, children }: { products: Product[]; children: React.ReactNode }) {
  return <Ctx.Provider value={products}>{children}</Ctx.Provider>;
}
export const useProducts = () => useContext(Ctx);
