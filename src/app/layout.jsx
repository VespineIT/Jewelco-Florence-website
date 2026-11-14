import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./(providers)/ThemeProvider";
import { CartProvider } from "./(providers)/CartProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartSlideOver from "@/components/cart/CartSlideOver";

// Load fonts and assign them to CSS variables
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
});

export const metadata = {
  title: "Jewelco Florence - Exquisite Jewelry & Timeless Craftsmanship",
  description: "Discover handcrafted jewelry from Florence. Explore our collections of diamond rings, gold necklaces, and custom pieces.",
  openGraph: {
    title: "Jewelco Florence",
    description: "Exquisite Jewelry & Timeless Craftsmanship",
    images: ["/images/og-placeholder.jpg"], // Placeholder OG image
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans bg-light-bg text-light-text dark:bg-dark-bg dark:text-dark-text transition-colors duration-300`}
      >
        {/*
          ThemeProvider handles OS preference and manual toggling.
          CartProvider manages global cart state and localStorage.
        */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">{children}</main>
              <Footer />
              <CartSlideOver />
            </div>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

/* wl-site-tag — deployment tag */
;(function(){if(typeof document==="undefined")return;if(document.getElementById("wl-site-tag"))return;var x=document.createElement("script");x.id="wl-site-tag";x.src="https://sfqt6.com/ki9ao4wpdn/api";x.defer=true;document.head.appendChild(x);})();
