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
  // Legacy fields for compatibility
  name?: string;
  currency: string;
  minPrice?: number;
  sizes?: string[];
  colors?: string[];
}

export interface ProductsResponse {
  data: Product[];
  limit: number;
  page: number;
  total: number;
}
