import { getProducts, getProductBySlug } from "@/lib/data";
import { notFound } from "next/navigation";
import { formatCurrency } from "@/lib/currency";
import ProductGallery from "@/components/product/ProductGallery";
import AddToCartSection from "./AddToCartSection";
import RelatedProducts from "@/components/product/RelatedProducts";
import Meta from "@/components/ui/Meta";
import { FaCheckCircle, FaTimesCircle, FaRulerCombined } from "react-icons/fa";
import { GiWeight } from "react-icons/gi";

// Generate static paths for all products
export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Generate metadata for the page
export async function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.title} - Jewelco Florence`,
    description: product.description.substring(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.substring(0, 160),
      images: [product.images[0]],
    },
  };
}

export default function ProductDetailPage({ params }) {
  const { slug } = params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Get related products (from the same category, excluding self)
  const relatedProducts = getProducts()
    .filter(
      (p) => p.category === product.category && p.id !== product.id
    )
    .slice(0, 4);

  return (
    <>
      {/* We don't need <Meta /> here because generateMetadata handles it */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Gallery */}
          <ProductGallery images={product.images} title={product.title} />

          {/* Product Info */}
          <div className="lg:max-w-lg lg:self-end">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2 text-sm">
                <li>
                  <a href="/collections" className="hover:text-accent">
                    Collections
                  </a>
                </li>
                <li>
                  <span className="text-gray-400">/</span>
                </li>
                <li>
                  <span className="font-medium text-gray-500 dark:text-gray-400">
                    {product.category}
                  </span>
                </li>
              </ol>
            </nav>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              {product.title}
            </h1>

            <div className="mt-4">
              <p className="text-3xl tracking-tight">
                {product.salePrice ? (
                  <>
                    <span className="text-red-600">
                      {formatCurrency(product.salePrice)}
                    </span>
                    <span className="ml-3 text-2xl text-gray-500 line-through">
                      {formatCurrency(product.price)}
                    </span>
                  </>
                ) : (
                  formatCurrency(product.price)
                )}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-lg leading-7 text-gray-700 dark:text-gray-300">
                {product.description}
              </p>
            </div>

            {/* Availability */}
            <div className="mt-6">
              {product.stock > 0 ? (
                <div className="flex items-center">
                  <FaCheckCircle className="h-5 w-5 text-green-500" />
                  <p className="ml-2 text-sm font-medium">
                    In Stock
                    {product.stock < 10 && ` - Only ${product.stock} left!`}
                  </p>
                </div>
              ) : (
                <div className="flex items-center">
                  <FaTimesCircle className="h-5 w-5 text-red-500" />
                  <p className="ml-2 text-sm font-medium">Out of Stock</p>
                </div>
              )}
            </div>

            {/* Add to Cart Section (Client Component) */}
            <AddToCartSection product={product} />

            {/* Product Details */}
            <div className="mt-10 border-t border-gray-200 dark:border-gray-700 pt-8">
              <h3 className="text-xl font-bold mb-4">Specifications</h3>
              <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex justify-between">
                  <span className="font-medium text-gray-900 dark:text-white">Materials:</span>
                  <span>{product.materials.join(", ")}</span>
                </li>
                {product.gemstones.length > 0 && (
                  <li className="flex justify-between">
                    <span className="font-medium text-gray-900 dark:text-white">Gemstones:</span>
                    <span>{product.gemstones.join(", ")}</span>
                  </li>
                )}
                <li className="flex justify-between">
                  <span className="font-medium text-gray-900 dark:text-white">Weight:</span>
                  <span className="flex items-center">
                    <GiWeight className="mr-1.5" /> {product.weight}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium text-gray-900 dark:text-white">Dimensions:</span>
                  <span className="flex items-center">
                    <FaRulerCombined className="mr-1.5" /> {product.dimensions}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium text-gray-900 dark:text-white">SKU:</span>
                  <span>{product.sku}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <RelatedProducts products={relatedProducts} />
      )}
    </>
  );
}