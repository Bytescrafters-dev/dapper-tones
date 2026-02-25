"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductOptions, ProductVariant } from "../../api/products/types";

interface VariantSelectorProps {
  options: ProductOptions[];
  variants: ProductVariant[];
  selectedSize: string;
  selectedColor: string;
  onSizeChange: (size: string) => void;
  onColorChange: (color: string) => void;
}

const VariantSelector: React.FC<VariantSelectorProps> = ({
  options,
  variants,
  selectedSize,
  selectedColor,
  onSizeChange,
  onColorChange,
}) => {
  const availableSizes =
    options
      .find((option) => option.name === "Size")
      ?.values.sort((a, b) => a.position - b.position)
      .map((v) => v.value) || [];
  const availableColors =
    options
      .find((option) => option.name === "Color")
      ?.values.sort((a, b) => a.position - b.position)
      .map((v) => v.value) || [];

  // const availableSizes = [
  //   ...new Set(variants.map((variant) => variant.optionValueMap.Size)),
  // ];

  // const availableColors = [
  //   ...new Set(variants.map((variant) => variant.optionValueMap.Color)),
  // ];

  const getColor = (color: string) => {
    switch (color.toLowerCase()) {
      case "white":
        return "bg-white border-gray-300";
      case "black":
        return "bg-black border-gray-300";
      case "red":
        return "bg-red-500";
      case "blue":
        return "bg-blue-500";
      case "green":
        return "bg-green-500";
      case "yellow":
        return "bg-yellow-500";
      case "purple":
        return "bg-purple-500";
      case "pink":
        return "bg-pink-500";
      case "orange":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium mb-2 block">Size</label>
        <Select value={selectedSize} onValueChange={onSizeChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select size" />
          </SelectTrigger>
          <SelectContent>
            {availableSizes.map((size) => (
              <SelectItem key={size} value={size}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm font-medium mb-2 block">Color</label>
        <div className="flex gap-2 flex-wrap">
          {availableColors.map((color) => (
            <Button
              key={color}
              variant={selectedColor === color ? "default" : "outline"}
              size="sm"
              onClick={() => onColorChange(color)}
              className={`capitalize ${selectedColor === color ? `${getColor(color)} ${color.toLowerCase() == "white" ? "text-black" : "text-white"}` : ""}`}
            >
              {color}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VariantSelector;
