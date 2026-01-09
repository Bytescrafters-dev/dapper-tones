"use client";

import React, { useState } from "react";
import CategorySelector from "../sub/CategorySelector";
import ProductCard from "../sub/ProductCard";

const categories = ["All", "Men", "Women", "Oversized", "Regular"];

const mockProducts = [
  {
    id: "1",
    name: "Adidas CoreFit T-Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
    price: 39.9,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#6B7280", "#8B5CF6", "#10B981"],
  },
  {
    id: "2",
    name: "Puma Ultra Warm Zip",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop&crop=center",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#6B7280", "#10B981"],
  },
  {
    id: "3",
    name: "Nike Air Essentials Reflective",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
    price: 89.9,
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300&h=300&fit=crop&crop=center",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#10B981", "#FFFFFF"],
  },
  {
    id: "4",
    name: "Nike Dri Flex T-Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit lorem ipsum dolor sit.",
    price: 29.9,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#F3F4F6", "#FFC0CB"],
  },
];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <CategorySelector
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
