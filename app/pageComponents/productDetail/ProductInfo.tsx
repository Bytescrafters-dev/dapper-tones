"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TiShoppingCart } from "react-icons/ti";
import { ProductDetail } from "../../api/products/types";
import VariantSelector from "./VariantSelector";
import QuantitySelector from "./QuantitySelector";

interface ProductInfoProps {
  product: ProductDetail;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product.variants && product.variants.length > 0) {
      const firstVariant = product.variants[0];
      setSelectedSize(firstVariant.optionValueMap.Size);
      setSelectedColor(firstVariant.optionValueMap.Color);
    }
  }, []);

  const selectedVariant = useMemo(() => {
    return product.variants?.find(
      (variant) =>
        variant.optionValueMap.Size === selectedSize &&
        variant.optionValueMap.Color === selectedColor,
    );
  }, [product.variants, selectedSize, selectedColor]);

  const price = (selectedVariant?.price || product.minPrice || 0) / 100;
  const stock = selectedVariant?.inStock || 0;
  const isInStock = stock > 0;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select size and color");
      return;
    }
    // TODO: Implement add to cart functionality
    console.log("Add to cart:", {
      product: product.id,
      variant: selectedVariant?.id,
      quantity,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
        <Badge variant="secondary" className="mb-4">
          {/* {product.category.name} */}Category
        </Badge>
        <p className="text-2xl font-semibold text-primary">
          {product.currency} {price.toFixed(2)}
        </p>
      </div>

      <Separator />

      <div>
        <h3 className="font-semibold mb-2">Description</h3>
        <p className="text-gray-600 leading-relaxed">{product.description}</p>
      </div>

      {product.variants && product.variants.length > 0 && (
        <>
          <Separator />
          <VariantSelector
            options={product.options}
            variants={product.variants}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            onSizeChange={setSelectedSize}
            onColorChange={setSelectedColor}
          />
        </>
      )}

      <Separator />

      <QuantitySelector
        quantity={quantity}
        onQuantityChange={setQuantity}
        maxQuantity={stock}
      />

      <div className="space-y-2">
        {selectedVariant && (
          <p className="text-sm text-gray-600">Stock: {stock} available</p>
        )}

        <Button
          onClick={handleAddToCart}
          disabled={!isInStock || !selectedSize || !selectedColor}
          className="w-full text-white"
          size="lg"
        >
          <TiShoppingCart className="mr-2" />
          {!isInStock ? "Out of Stock" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
};

export default ProductInfo;
