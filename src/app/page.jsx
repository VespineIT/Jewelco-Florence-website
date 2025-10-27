import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import ServicesHighlight from "@/components/sections/ServicesHighlight";
import Testimonials from "@/components/sections/Testimonials";
import { getProducts, getServices, getTestimonials } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Meta from "@/components/ui/Meta";

export default function HomePage() {
  // Fetch data for the homepage sections
  // This runs on the server (RSC)
  const featuredProducts = getProducts().slice(0, 4);
  const services = getServices().slice(0, 3);
  const testimonials = getTestimonials();

  return (
    <>
      <Meta title="Jewelco Florence - Exquisite Jewelry & Timeless Craftsmanship" />
      <div className="flex flex-col">
        <Hero />

        {/* About Us Summary */}
        <section className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl gold-shimmer-text">
              Our Legacy
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300">
              Rooted in the heart of Florence, Jewelco carries a tradition of
              unmatched craftsmanship. We blend timeless techniques with modern
              artistry to create pieces that are not just worn, but cherished
              for generations.
            </p>
            <div className="mt-10">
              <Button as={Link} href="/about" variant="secondary">
                Discover Our Story
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <FeaturedProducts products={featuredProducts} />

        {/* Services Highlight Section */}
        <ServicesHighlight services={services} />

        {/* Testimonials Section */}
        <Testimonials testimonials={testimonials} />
      </div>
    </>
  );
}