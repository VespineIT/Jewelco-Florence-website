"use client";

import { useCart } from "@/context/CartContext";
import { FaShoppingBag } from "react-icons/fa";

export default function CartIcon() {
  const { openCart, getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <button
      onClick={openCart}
      className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label={`Open cart (${itemCount} items)`}
    >
      <FaShoppingBag className="h-6 w-6" />
      {itemCount > 0 && (
        <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center transform translate-x-1/3 -translate-y-1/3">
          {itemCount}
        </span>
      )}
    </button>
  );
}