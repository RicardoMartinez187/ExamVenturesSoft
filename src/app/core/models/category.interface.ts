export interface Category {
  id: number;
  name: string;
  description?: string;
  isActive?: boolean;
  imageUrl?: string;
  sortOrder?: number;
}

export interface CategoryDetail {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  imageUrl: string;
  originalPrice?: number;
  discountPrice?: number;
  discountPercentage?: number;
  isActive: boolean;
  brandName: string;
  validUntil?: Date;
}

export interface CategoryResponse {
  categories: Category[];
  total: number;
  page: number;
  pageSize: number;
}

export interface CategoryDetailResponse {
  items: CategoryDetail[];
  total: number;
  page: number;
  pageSize: number;
  categoryInfo: Category;
}

export interface MenuItem {
  idMenu: number;
  descripción: string;
}

export interface MenuItemsResponse {
  error: boolean;
  codigo: string;
  message: string;
  menuItems: MenuItem[];
}

export interface BrandCategory {
  id: number;
  name: string;
  description: string;
  image: string;
  active: boolean;
  featured: boolean;
}

export interface BrandItem {
  idItem: number;
  nombreMarca: string;
  descripción: string;
  imagen: string;
}

export interface BrandItemsResponse {
  error: boolean;
  codigo: string;
  message: string;
  menuItems: BrandItem[];
}
