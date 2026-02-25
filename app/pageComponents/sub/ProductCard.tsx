"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductImage from "./ProductImage";
import { Product } from "../../api/products/types";
import { TiShoppingCart } from "react-icons/ti";

interface ProductCardProps {
  product: Product;
  storeSlug?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  storeSlug = "default",
}) => {
  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const imageUrl = primaryImage?.url || "";
  const imageAlt = primaryImage?.alt || product.title;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: Implement add to cart functionality
    console.log("Add to cart:", product.id);
  };

  return (
    <Link href={`/product/${storeSlug}/${product.slug}`}>
      <Card className="w-full max-w-sm py-0 cursor-pointer hover:shadow-lg transition-shadow">
        <CardContent className="p-4">
          <ProductImage src={imageUrl} alt={imageAlt} />

          <div className="mt-2 space-y-3">
            <h3 className="font-semibold text-lg">{product.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-1">
              {product.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-base font-semibold">
                {product.minPrice
                  ? `${product.currency} ${(product.minPrice / 100).toFixed(2)}`
                  : "Price TBD"}
              </span>
              <Button
                size="sm"
                className="text-white"
                onClick={handleAddToCart}
              >
                <TiShoppingCart />
                Add to Cart
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProductCard;
