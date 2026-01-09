export interface BidRequest {
  id: string;
  userId: string;
  eventName: string;
  eventDate: string;
  eventTime: string;
  guestCount: number;
  venue: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  requirements: string;
  budgetRange?: {
    min: number;
    max: number;
  };
  status: 'OPEN' | 'COOLING' | 'ACCEPTED' | 'EXPIRED' | 'CANCELLED';
  items: BidRequestItem[];
  proposals?: VendorBid[];
  createdAt: string;
  expiresAt: string;
  coolingEndsAt?: string;
  acceptedBidId?: string;
}

export interface BidRequestItem {
  id: string;
  vendorItemId: string;
  menuItemName?: string;
  quantity: number;
  customizations?: {
    customizationId: string;
    optionId: string;
    optionName?: string;
  }[];
}

export interface VendorBid {
  id: string;
  bidRequestId: string;
  vendorId: string;
  vendorName: string;
  vendorLogo?: string;
  vendorRating: number;
  totalAmount: number;
  itemCost?: number;
  serviceCharges?: number;
  taxes?: number;
  discount?: number;
  advanceAmount: number;
  message?: string;
  notes?: string;
  estimatedPreparationTime: number;
  terms?: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  createdAt: string;
  expiresAt: string;
  validUntil?: string;
}

export interface CreateBidRequestRequest {
  eventName: string;
  eventDate: string;
  eventTime: string;
  guestCount: number;
  venue: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  requirements: string;
  budgetRange?: {
    min: number;
    max: number;
  };
  items: {
    vendorItemId: string;
    quantity: number;
    customizations?: {
      customizationId: string;
      optionId: string;
    }[];
  }[];
}
