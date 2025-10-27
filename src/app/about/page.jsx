import Meta from "@/components/ui/Meta";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <Meta
        title="About Jewelco Florence"
        description="Learn about the legacy, craftsmanship, and artisans at Jewelco Florence."
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-base font-semibold leading-7 text-accent">
            Our Legacy
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl gold-shimmer-text">
            Artistry from Florence
          </h1>
          <p className="mt-6 text-xl leading-8 text-gray-700 dark:text-gray-300">
            For over three generations, Jewelco Florence has been synonymous
            with exquisite craftsmanship and timeless design. Our atelier,
            nestled near the Ponte Vecchio, is where precious metals and rare
            gemstones are transformed into wearable art.
          </p>
        </div>

        <div className="relative overflow-hidden mt-16 sm:mt-24 rounded-2xl shadow-soft dark:shadow-soft-dark">
          <Image
            src="https://www.belljeweler.com/images/repair-full-width-mobile.jpg"
            alt="Jeweler's hands working on a gold ring"
            width={1600}
            height={900}
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
            <p className="mt-6 text-lg leading-7 text-gray-700 dark:text-gray-300">
              Our mission is to create jewelry that transcends time. We are
              committed to ethical sourcing, sustainable practices, and the
              preservation of traditional Florentine jewelry-making techniques.
              Each piece is a promise of quality, beauty, and integrity.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Meet the Artisans
            </h2>
            <p className="mt-6 text-lg leading-7 text-gray-700 dark:text-gray-300">
              Our team is comprised of GIA-certified gemologists, master
              setters, and visionary designers. (Mock: Signor Lorenzo, our head
              goldsmith, has over 40 years of experience, ensuring every curve
              and setting is flawless.)
            </p>
          </div>
        </div>
      </div>
    </>
  );
}