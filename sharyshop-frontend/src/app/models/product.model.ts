export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  categoryId: string;
  category?: Category;
  type: ProductType;
  gender: Gender;
  size?: string;
  featured: boolean;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  products?: Product[];
  _count?: {
    products: number;
  };
  createdAt: string;
  updatedAt: string;
}

export type ProductType = 'Pulsera' | 'Collar' | 'Arete' | 'Anillo' | 'Accesorio' | 'Set';
export type Gender = 'Hombre' | 'Mujer' | 'Unisex';
export type SortOption = 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'newest';

export interface ProductFilters {
  type?: string;
  gender?: string;
  size?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  isNew?: boolean;
  categoryId?: string;
  search?: string;
  sort?: SortOption;
  page?: number;
  limit?: number;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
