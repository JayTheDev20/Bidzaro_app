import { VendorItem } from './menu';

export interface CartItem {
  id: string;
  userId: string;
  vendorItemId: string;
  vendorItem: VendorItem;
  quantity: number;
  customizations?: CartItemCustomization[];
  createdAt: string;
  updatedAt: string;
}

export interface CartItemCustomization {
  customizationId: string;
  optionId: string;
  name: string;
  optionName: string;
  priceModifier: number;
}

export interface GroupedCart {
  vendorId: string;
  vendorName: string;
  items: CartItem[];
  subtotal: number;
  itemCount: number;
}

export interface CartSummary {
  items: CartItem[];
  groupedByVendor: GroupedCart[];
  totalItems: number;
  totalAmount: number;
}

export interface AddToCartRequest {
  vendorItemId: string;
  quantity: number;
  customizations?: {
    customizationId: string;
    optionId: string;
  }[];
}

export interface UpdateCartItemRequest {
  quantity: number;
}
