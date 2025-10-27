"use client";

import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import Link from "next/link";
import { FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import CartIcon from "../cart/CartIcon";

export default function MobileNav({ isOpen, setIsOpen, navLinks }) {
  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="lg:hidden" onClose={setIsOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
        </Transition.Child>

        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-light-bg dark:bg-dark-bg px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:sm:ring-gray-100/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5" onClick={() => setIsOpen(false)}>
              <span className="sr-only">Jewelco Florence</span>
              <span className="font-display text-3xl font-bold gold-shimmer-text">
                JF
              </span>
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <FaTimes className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10 dark:divide-gray-100/10">
              <div className="space-y-2 py-6">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 hover:bg-gray-100 dark:hover:bg-gray-900"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6 flex items-center justify-between">
                <ThemeToggle />
                <div onClick={() => setIsOpen(false)}>
                  <CartIcon />
                </div>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </Transition.Root>
  );
}