import ProductCard from "../ui/ProductCard";

export default function RelatedProducts({ products }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900/50 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center">
          You Might Also Like
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}