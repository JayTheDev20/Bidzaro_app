export interface Review {
  id: string;
  userId: string;
  userName: string;
  userImage?: string;
  vendorId: string;
  orderId: string;
  rating: number; // 1-5
  comment?: string;
  images?: string[];
  response?: VendorResponse;
  createdAt: string;
  updatedAt: string;
}

export interface VendorResponse {
  message: string;
  respondedAt: string;
}

export interface CreateReviewRequest {
  vendorId: string;
  orderId: string;
  rating: number;
  comment?: string;
  images?: string[];
}

export interface UpdateReviewRequest {
  rating?: number;
  comment?: string;
  images?: string[];
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}
