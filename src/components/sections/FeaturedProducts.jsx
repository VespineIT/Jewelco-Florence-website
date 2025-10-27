import ProductCard from "../ui/ProductCard";
import Link from "next/link";
import { Button } from "../ui/Button";

export default function FeaturedProducts({ products }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900/50 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Featured Pieces
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            A selection of our most sought-after designs and latest
            acquisitions.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button as={Link} href="/collections" size="lg">
            Shop All Collections
          </Button>
        </div>
      </div>
    </div>
  );
}