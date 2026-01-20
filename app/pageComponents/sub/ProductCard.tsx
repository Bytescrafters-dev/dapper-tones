"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductImage from "./ProductImage";
import { Product } from "../../api/products/types";
import { TiShoppingCart } from "react-icons/ti";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const imageUrl = primaryImage?.url || "";
  const imageAlt = primaryImage?.alt || product.title;

  return (
    <Card className="w-full max-w-sm py-0">
      <CardContent className="p-4">
        <ProductImage src={imageUrl} alt={imageAlt} />

        <div className="mt-2 space-y-3">
          <h3 className="font-semibold text-lg">{product.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-1">
            {product.description}
          </p>

          {/* <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium">Size</label>
              <Select>
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="S" />
                </SelectTrigger>
                <SelectContent>
                  {product.sizes?.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium">Color</label>
              <div className="flex gap-2 mt-1">
                {product.colors?.map((color) => (
                  <button
                    key={color}
                    className={`w-6 h-6 rounded-full border-2 border-gray-300`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          </div> */}

          <div className="flex items-center justify-between">
            <span className="text-base font-semibold">
              {product.minPrice
                ? `${product.currency} ${product.minPrice.toFixed(2)}`
                : "Price TBD"}
            </span>
            <Button size="sm" className="text-white">
              <TiShoppingCart />
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
