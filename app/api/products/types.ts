export interface ProductImage {
  id: string;
  productId: string;
  storageKey: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  sortOrder: number;
  width: number;
  height: number;
  mimeType: string;
  bytes: number;
  checksum: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
}

interface optionValue {
  id: string;
  position: number;
  value: string;
}

export interface ProductOptions {
  id: string;
  name: string;
  values: optionValue[];
}

export interface Product {
  id: string;
  storeId: string;
  title: string;
  slug: string;
  description: string;
  active: boolean;
  categoryId: string;
  profileId: string;
  createdAt: string;
  updatedAt: string;
  images: ProductImage[];
  category: ProductCategory;
  _count: {
    variants: number;
  };
  options: ProductOptions[];
  // Legacy fields for compatibility
  name?: string;
  currency: string;
  minPrice?: number;
  sizes?: string[];
  colors?: string[];
}

export interface ProductVariant {
  id: string;
  price: number;
  inStock: number;
  title: string;
  sku: string;
  optionValueMap: {
    Size: string;
    Color: string;
  };
}

export interface ProductDetail extends Product {
  variants: ProductVariant[];
}

export interface ProductsResponse {
  data: Product[];
  limit: number;
  page: number;
  total: number;
}
