"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TiShoppingCart } from "react-icons/ti";
import { ProductDetail } from "../../api/products/types";
import VariantSelector from "./VariantSelector";
import QuantitySelector from "./QuantitySelector";
import { useCart } from "../../hooks/useCart";

interface ProductInfoProps {
  product: ProductDetail;
  storeSlug: string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ product, storeSlug }) => {
  const { addToCart, isPending, isError } = useCart(storeSlug);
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
    if (!selectedVariant) return;
    addToCart({
      storeSlug,
      variantId: selectedVariant.id,
      productId: product.id,
      currency: "AUD",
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

        {isError && (
          <p className="text-sm text-red-500">
            Failed to add to cart. Please try again.
          </p>
        )}
        <Button
          onClick={handleAddToCart}
          disabled={!isInStock || !selectedVariant || isPending}
          className="w-full text-white"
          size="lg"
        >
          <TiShoppingCart className="mr-2" />
          {isPending
            ? "Adding..."
            : !isInStock
              ? "Out of Stock"
              : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
};

export default ProductInfo;
