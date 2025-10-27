"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, title }) {
  const [currentImage, setCurrentImage] = useState(images[0]);

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(image)}
            className={`flex-shrink-0 w-20 h-20 lg:w-24 lg:h-24 rounded-lg overflow-hidden border-2 transition-colors ${
              currentImage === image
                ? "border-accent"
                : "border-transparent hover:border-gray-300 dark:hover:border-gray-600"
            }`}
            aria-label={`View image ${index + 1} of ${title}`}
          >
            <Image
              src={image}
              alt={`${title} thumbnail ${index + 1}`}
              width={96}
              height={96}
              className="h-full w-full object-cover object-center"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 w-full aspect-square relative overflow-hidden rounded-2xl shadow-soft dark:shadow-soft-dark bg-gray-100 dark:bg-gray-800">
        <Image
          src={currentImage}
          alt={title}
          layout="fill"
          objectFit="cover"
          className="transition-opacity duration-300"
          priority // Prioritize loading the main image
        />
      </div>
    </div>
  );
}