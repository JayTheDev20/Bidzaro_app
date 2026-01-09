import { VendorItem } from './menu';

export interface WishlistItem {
  id: string;
  userId: string;
  vendorItemId: string;
  vendorItem: VendorItem;
  createdAt: string;
}

export interface WishlistSummary {
  items: WishlistItem[];
  totalItems: number;
}
