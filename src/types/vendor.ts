export interface Vendor {
  id: string;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  description?: string;
  logoUrl?: string;
  bannerUrl?: string;
  address: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  cuisineTypes: string[];
  serviceRadius: number;
  minimumOrderValue: number;
  averageRating: number;
  totalReviews: number;
  isActive: boolean;
  certifications: string[];
  operatingHours: OperatingHours[];
  createdAt: string;
  updatedAt: string;
}

export interface OperatingHours {
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  openTime: string; // HH:mm format
  closeTime: string; // HH:mm format
  isClosed: boolean;
}

export interface VendorSearchParams {
  search?: string;
  cuisineType?: string;
  city?: string;
  minRating?: number;
  page?: number;
  size?: number;
}
