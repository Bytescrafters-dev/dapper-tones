import React from "react";
import Image from "next/image";

interface ProductImageProps {
  src: string;
  alt: string;
}

const ProductImage: React.FC<ProductImageProps> = ({ src, alt }) => {
  if (!src) {
    return (
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500 text-sm">No Image</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
};

export default ProductImage;