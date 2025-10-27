"use client";

import { CartProvider as AppCartProvider } from "@/context/CartContext";

// This component ensures the CartContext (which uses client-side
// hooks like useLocalStorage) is only rendered on the client.
export function CartProvider({ children }) {
  return <AppCartProvider>{children}</AppCartProvider>;
}