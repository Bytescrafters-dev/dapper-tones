"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProductImage } from "../../api/products/types";

interface ProductImageViewerProps {
  images: ProductImage[];
  productTitle: string;
}

const ProductImageViewer: React.FC<ProductImageViewerProps> = ({
  images,
  productTitle,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
        <span className="text-gray-500">No image available</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="aspect-square relative overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={images[selectedImage]?.url || ""}
          alt={images[selectedImage]?.alt || productTitle}
          fill
          className="object-cover"
          priority
        />
      </div>
      
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedImage(index)}
              className={`relative w-20 h-20 rounded-md overflow-hidden border-2 flex-shrink-0 ${
                selectedImage === index ? "border-black" : "border-gray-200"
              }`}
            >
              <Image
                src={image.url}
                alt={image.alt || productTitle}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImageViewer;