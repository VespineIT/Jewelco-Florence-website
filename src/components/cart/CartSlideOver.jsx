"use client";

import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { FaTimes, FaShoppingBag } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import CartItem from "./CartItem";
import { formatCurrency } from "@/lib/currency";
import { Button } from "../ui/Button";
import Link from "next/link";

export default function CartSlideOver() {
  const { isCartOpen, closeCart, cartItems, getCartTotal } = useCart();
  const subtotal = getCartTotal();

  return (
    <Transition.Root show={isCartOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeCart}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col overflow-y-scroll bg-light-bg dark:bg-dark-bg shadow-xl">
                    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                      <div className="flex items-start justify-between">
                        <Dialog.Title className="text-lg font-display font-medium">
                          Shopping Cart
                        </Dialog.Title>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            className="-m-2 p-2"
                            onClick={closeCart}
                            aria-label="Close cart"
                          >
                            <FaTimes className="h-6 w-6" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-8">
                        {cartItems.length === 0 ? (
                          <div className="text-center py-10">
                            <FaShoppingBag className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-4 text-lg font-medium">
                              Your cart is empty
                            </h3>
                            <p className="mt-2 text-sm text-gray-500">
                              Add items to your cart to see them here.
                            </p>
                            <Button
                              as={Link}
                              href="/collections"
                              onClick={closeCart}
                              className="mt-6"
                            >
                              Start Shopping
                            </Button>
                          </div>
                        ) : (
                          <div className="flow-root">
                            <ul
                              role="list"
                              className="-my-6 divide-y divide-gray-200 dark:divide-gray-700"
                            >
                              {cartItems.map((item) => (
                                <CartItem key={item.id} item={item} isEditable={true} />
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {cartItems.length > 0 && (
                      <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-6 sm:px-6">
                        <div className="flex justify-between text-base font-medium">
                          <p>Subtotal</p>
                          <p>{formatCurrency(subtotal)}</p>
                        </div>
                        <p className="mt-0.5 text-sm text-gray-500">
                          Shipping and taxes calculated at checkout.
                        </p>
                        <div className="mt-6">
                          <Button
                            as={Link}
                            href="/cart"
                            onClick={closeCart}
                            className="w-full"
                          >
                            Go to Cart & Checkout
                          </Button>
                        </div>
                        <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                          <p>
                            or&nbsp;
                            <button
                              type="button"
                              className="font-medium text-accent hover:text-gold-100"
                              onClick={closeCart}
                            >
                              Continue Shopping
                              <span aria-hidden="true"> &rarr;</span>
                            </button>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}