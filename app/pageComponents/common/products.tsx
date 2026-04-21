"use client";

import React, { useState } from "react";
import CategorySelector from "../sub/CategorySelector";
import ProductCard from "../sub/ProductCard";
import { useProducts } from "../../hooks/useProducts";
import { env } from "@/lib/env";
import { useCategories } from "@/app/hooks/useCategories";

//const categories = ["All", "Men", "Women", "Oversized", "Regular"];
const STORE_SLUG = env.STORE_SLUG;

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, error } = useProducts(STORE_SLUG, currentPage);
  const { data: categories, error: categoryError } = useCategories(STORE_SLUG);

  const displayCategories =
    categories && categories.data && categories.data.length > 0
      ? categories.data.map((category) => category.name)
      : [];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-500">Error loading products</div>
      </div>
    );
  }

  const products = data?.data || [];
  const totalPages = Math.ceil((data?.total || 0) / (data?.limit || 10));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        {categoryError ? (
          <div className="text-center text-red-500">Error loading products</div>
        ) : (
          <CategorySelector
            categories={["All", ...displayCategories]}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            storeSlug={STORE_SLUG}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-8 gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
