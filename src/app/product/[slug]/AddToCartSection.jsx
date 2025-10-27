"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { FaMinus, FaPlus } from "react-icons/fa";

export default function AddToCartSection({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, openCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    openCart(); // Open the mini cart slide-over
  };

  const increment = () => {
    if (quantity < product.stock) {
      setQuantity(q => q + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  return (
    <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
      {/* Quantity Selector */}
      <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg">
        <button
          onClick={decrement}
          disabled={quantity === 1}
          className="p-3 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50"
          aria-label="Decrease quantity"
        >
          <FaMinus />
        </button>
        <span
          className="px-6 py-2.5 text-lg font-medium w-20 text-center"
          aria-live="polite"
        >
          {quantity}
        </span>
        <button
          onClick={increment}
          disabled={quantity >= product.stock}
          className="p-3 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50"
          aria-label="Increase quantity"
        >
          <FaPlus />
        </button>
      </div>
      
      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        disabled={product.stock === 0}
        className="flex-1"
        size="lg"
      >
        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
      </Button>
    </div>
  );
}