import { getProducts } from "@/lib/data";
import Meta from "@/components/ui/Meta";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export default function GalleryPage() {
  // Get all images from all products
  const products = getProducts();
  const allImages = products.flatMap((product) =>
    product.images.map((img) => ({
      src: img,
      alt: product.title,
    }))
  );

  // Shuffle for a more dynamic gallery (optional)
  const shuffledImages = allImages.sort(() => 0.5 - Math.random());

  return (
    <>
      <Meta
        title="Gallery - Jewelco Florence"
        description="A visual journey through our finest creations and handcrafted details."
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl gold-shimmer-text">
            Our Gallery
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300">
            A visual celebration of craftsmanship. Explore the fine details,
            brilliant facets, and elegant forms that define Jewelco Florence.
          </p>
        </div>

        <div className="mt-16 sm:mt-24">
          <GalleryGrid images={shuffledImages} />
        </div>
      </div>
    </>
  );
}