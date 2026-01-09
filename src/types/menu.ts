export interface MenuItem {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  categoryName: string;
  cuisineType: string;
  dietaryType: 'VEG' | 'NON_VEG' | 'VEGAN' | 'JAIN';
  spiceLevel: 'MILD' | 'MEDIUM' | 'HOT' | 'EXTRA_HOT';
  allergens: string[];
  imageUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  displayOrder: number;
  isActive: boolean;
}

export interface VendorItem {
  id: string;
  vendorId: string;
  menuItemId: string;
  menuItem: MenuItem;
  pricePerUnit: number;
  minimumQuantity: number;
  unit: string;
  preparationTime: number;
  isAvailable: boolean;
  customizations?: VendorItemCustomization[];
}

export interface VendorItemCustomization {
  id: string;
  name: string;
  options: CustomizationOption[];
  isRequired: boolean;
  maxSelections: number;
}

export interface CustomizationOption {
  id: string;
  name: string;
  priceModifier: number;
}

export interface MenuFilters {
  categoryId?: string;
  cuisineType?: string;
  dietaryType?: string;
  spiceLevel?: string;
  minPrice?: number;
  maxPrice?: number;
  vendorId?: string;
  search?: string;
}

export interface MenuListParams {
  page?: number;
  size?: number;
  filters?: MenuFilters;
}
