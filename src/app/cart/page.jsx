"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import CartItem from "@/components/cart/CartItem";
import { formatCurrency } from "@/lib/currency";
import { useState }from "react";
import { FaShoppingBag } from "react-icons/fa";
import Meta from "@/components/ui/Meta";

export default function CartPage() {
  const { cartItems, clearCart, getCartTotal } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = getCartTotal();
  // Mock tax and total
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Mock checkout process
    setTimeout(() => {
      alert(
        "Thank you for your purchase! (This is a demo)\n\nYour cart will now be cleared."
      );
      clearCart();
      setIsCheckingOut(false);
    }, 1500);
  };

  return (
    <>
      <Meta title="Your Cart - Jewelco Florence" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-28">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-center">
          Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center mt-16">
            <FaShoppingBag className="mx-auto h-16 w-16 text-gray-400" />
            <h2 className="mt-4 text-2xl font-semibold">
              Your cart is empty
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Looks like you haven&apos;t added any exquisite pieces yet.
            </p>
            <Button as={Link} href="/collections" className="mt-8">
              Explore Collections
            </Button>
          </div>
        ) : (
          <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">
            <section aria-labelledby="cart-heading" className="lg:col-span-7">
              <h2 id="cart-heading" className="sr-only">
                Items in your shopping cart
              </h2>

              <ul
                role="list"
                className="divide-y divide-gray-200 dark:divide-gray-700 border-b border-t border-gray-200 dark:border-gray-700"
              >
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} isEditable={true} />
                ))}
              </ul>
            </section>

            {/* Order summary */}
            <section
              aria-labelledby="summary-heading"
              className="mt-16 rounded-2xl bg-gray-50 dark:bg-gray-900/50 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8 shadow-soft dark:shadow-soft-dark"
            >
              <h2
                id="summary-heading"
                className="text-lg font-display font-medium"
              >
                Order summary
              </h2>

              <dl className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600 dark:text-gray-400">Subtotal</dt>
                  <dd className="text-sm font-medium">
                    {formatCurrency(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-4">
                  <dt className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <span>Shipping (Mock)</span>
                  </dt>
                  <dd className="text-sm font-medium">Free</dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-4">
                  <dt className="flex text-sm text-gray-600 dark:text-gray-400">
                    <span>Tax (Mock 8%)</span>
                  </dt>
                  <dd className="text-sm font-medium">
                    {formatCurrency(tax)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-4">
                  <dt className="text-base font-medium">Order total</dt>
                  <dd className="text-base font-medium">
                    {formatCurrency(total)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <Button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full"
                >
                  {isCheckingOut ? "Processing..." : "Mock Checkout"}
                </Button>
              </div>
              <div className="mt-4 text-center">
                <Button
                  onClick={clearCart}
                  variant="secondary"
                  className="text-sm"
                >
                  Clear Cart
                </Button>
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  );
}