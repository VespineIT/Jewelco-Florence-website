"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import CartIcon from "../cart/CartIcon";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Collections", href: "/collections" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/booking" }, // Links to booking page
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-80 dark:bg-opacity-80 bg-light-bg dark:bg-dark-bg border-b border-gray-200 dark:border-gray-800">
        {/* Top Banner */}
        <div className="bg-gray-900 dark:bg-gray-950 text-white text-center py-2 px-6 text-sm">
          <p>
            Complimentary Shipping on All Orders |{" "}
            <Link href="/booking" className="font-semibold underline hover:text-gold-200">
              Book a Private Consultation
            </Link>
          </p>
        </div>

        <nav
          className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20"
          aria-label="Global"
        >
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Jewelco Florence</span>
              {/* Using text as logo placeholder, styled as requested */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center"
              >
                {/* We'll use a styled "FJ" monogram as the logo */}
                <span className="font-display text-4xl font-bold gold-shimmer-text">
                  JF
                </span>
                <span className="font-display text-2xl ml-3 hidden sm:block">
                  Jewelco Florence
                </span>
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open main menu"
            >
              <FaBars className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex lg:gap-x-10">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-semibold leading-6 transition-colors ${
                  pathname === item.href
                    ? "text-accent"
                    : "hover:text-accent"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Icons */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center gap-x-6">
            <ThemeToggle />
            <CartIcon />
          </div>
        </nav>
      </header>

      {/* Mobile Nav Panel */}
      <MobileNav
        isOpen={mobileMenuOpen}
        setIsOpen={setMobileMenuOpen}
        navLinks={navLinks}
      />
    </>
  );
}