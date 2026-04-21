export interface Category {
  name: string;
  id: string;
  storeId: string;
  slug: string;
  parentId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoriesResponse {
  data: Category[];
}
