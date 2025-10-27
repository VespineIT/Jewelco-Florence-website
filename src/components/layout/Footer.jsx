import Link from "next/link";
import { getSettings } from "@/lib/data";
import { FaInstagram, FaPinterest, FaFacebook } from "react-icons/fa6";

export default function Footer() {
  const { shopInfo } = getSettings();
  const socialIcons = {
    instagram: <FaInstagram />,
    pinterest: <FaPinterest />,
    facebook: <FaFacebook />,
  };

  const footerLinks = [
    { name: "About Us", href: "/about" },
    { name: "Collections", href: "/collections" },
    { name: "Custom Design", href: "/booking" },
    { name: "Repairs", href: "/booking" },
    { name: "Contact", href: "/contact" },
    { name: "Gallery", href: "/gallery" },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {/* Brand & Social */}
          <div className="md:col-span-3 lg:col-span-1">
            <span className="font-display text-3xl font-bold gold-shimmer-text">
              JF
            </span>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs">
              Exquisite jewelry and timeless craftsmanship from the heart of
              Florence.
            </p>
            <div className="flex space-x-5 mt-6">
              {Object.entries(shopInfo.social).map(([key, href]) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 dark:text-gray-400 hover:text-accent"
                  aria-label={`Jewelco Florence on ${key}`}
                >
                  <span className="text-2xl">{socialIcons[key]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold leading-6 font-display">
              Explore
            </h3>
            <ul role="list" className="mt-4 space-y-3">
              {footerLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-accent"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold leading-6 font-display">
              Visit Us
            </h3>
            <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <p>{shopInfo.address}</p>
              <p>{shopInfo.phone}</p>
              <p>{shopInfo.email}</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-semibold leading-6 font-display">
              Hours
            </h3>
            <ul
              role="list"
              className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-400"
            >
              <li>Weekdays: {shopInfo.hours.weekdays}</li>
              <li>Saturday: {shopInfo.hours.saturday}</li>
              <li>Sunday: {shopInfo.hours.sunday}</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 border-t border-gray-900/10 dark:border-gray-100/10 pt-8 text-center">
          <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} Jewelco Florence. All rights
            reserved. This is a fictional project for demonstration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}