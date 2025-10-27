import { getProducts } from "@/lib/data";
import ProductCard from "@/components/ui/ProductCard";
import Meta from "@/components/ui/Meta";

export default function CollectionsPage() {
  const products = getProducts();

  return (
    <>
      <Meta
        title="Our Collections - Jewelco Florence"
        description="Explore all collections of handcrafted jewelry, including rings, necklaces, watches, and more."
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl gold-shimmer-text">
            Our Collections
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300">
            Discover pieces designed to be cherished. From the fire of a
            perfect diamond to the timeless elegance of Italian gold, our
            collections are curated for the discerning eye.
          </p>
        </div>

        {/* Product Grid */}
        <div className="mt-16 sm:mt-24">
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}