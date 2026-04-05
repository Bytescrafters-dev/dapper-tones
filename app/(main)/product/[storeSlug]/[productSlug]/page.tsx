"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useProductDetail } from "../../../../hooks/useProductDetail";
import ProductImageViewer from "../../../../pageComponents/productDetail/ProductImageViewer";
import ProductInfo from "../../../../pageComponents/productDetail/ProductInfo";

export default function ProductDetailPage() {
  const params = useParams();
  const storeSlug = params.storeSlug as string;
  const productSlug = params.productSlug as string;

  const {
    data: product,
    isLoading,
    error,
  } = useProductDetail(storeSlug, productSlug);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="aspect-square bg-gray-200 rounded-lg animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
            <div className="h-6 bg-gray-200 rounded animate-pulse w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-gray-600">
            The product you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <ProductImageViewer
            images={product.images}
            productTitle={product.title}
          />
        </div>
        <div>
          <ProductInfo product={product} storeSlug={storeSlug} />
        </div>
      </div>
    </div>
  );
}
