"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

export default function CartItem({ item, isEditable = false }) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(item.id);
    } else {
      updateQuantity(item.id, newQuantity);
    }
  };

  return (
    <li className="flex py-6">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
        <Image
          src={item.images[0]}
          alt={item.title}
          width={96}
          height={96}
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium">
            <h3>
              <Link href={`/product/${item.slug}`}>{item.title}</Link>
            </h3>
            <p className="ml-4">{formatCurrency(item.price * item.quantity)}</p>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {formatCurrency(item.price)} each
          </p>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          {isEditable ? (
            <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50"
                aria-label="Decrease quantity"
              >
                <FaMinus className="h-3 w-3" />
              </button>
              <span
                className="px-4 py-1 text-sm font-medium w-12 text-center"
                aria-live="polite"
              >
                {item.quantity}
              </span>
              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={item.quantity >= item.stock}
                className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50"
                aria-label="Increase quantity"
              >
                <FaPlus className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <p className="text-gray-500">Qty {item.quantity}</p>
          )}

          {isEditable && (
            <div className="flex">
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="font-medium text-red-600 hover:text-red-500 flex items-center"
                aria-label={`Remove ${item.title} from cart`}
              >
                <FaTrash className="mr-1 h-4 w-4" /> Remove
              </button>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}