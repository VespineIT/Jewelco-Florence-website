"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";

export default function GalleryGrid({ images }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl shadow-soft dark:shadow-soft-dark break-inside-avoid"
          >
            <button
              onClick={() => openLightbox(image)}
              className="w-full h-auto block"
              aria-label={`View larger image for ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={500}
                height={500}
                className="w-full h-auto object-cover transition-all duration-300 hover:scale-105"
              />
            </button>
          </div>
        ))}
      </div>

      {selectedImage && (
        <Lightbox image={selectedImage} onClose={closeLightbox} />
      )}
    </>
  );
}