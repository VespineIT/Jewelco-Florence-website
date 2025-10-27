import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/currency";

export default function ProductCard({ product }) {
  const { slug, title, category, price, salePrice, images, stock } = product;

  return (
    <Link
      href={`/product/${slug}`}
      className="group"
      aria-label={`View details for ${title}`}
    >
      <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-soft dark:shadow-soft-dark">
        <Image
          src={images[0]}
          alt={title}
          width={500}
          height={500}
          className="h-full w-full object-cover object-center transition-all duration-300 group-hover:scale-105"
        />
        {stock === 0 && (
          <div className="absolute top-3 left-3 bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded-full">
            SOLD OUT
          </div>
        )}
        {salePrice && (
           <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
             SALE
           </div>
        )}
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-accent">
            {title}
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {category}
          </p>
        </div>
        <p className="text-sm font-semibold">
          {salePrice ? (
            <span className="flex flex-col items-end">
              <span className="text-red-600">{formatCurrency(salePrice)}</span>
              <span className="text-gray-500 line-through text-xs">
                {formatCurrency(price)}
              </span>
            </span>
          ) : (
            formatCurrency(price)
          )}
        </p>
      </div>
    </Link>
  );
}