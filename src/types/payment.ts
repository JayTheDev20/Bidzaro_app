export interface Payment {
  id: string;
  userId: string;
  orderId: string;
  amount: number;
  currency: string;
  type: 'ADVANCE' | 'FINAL' | 'REFUND';
  method: 'RAZORPAY' | 'WALLET' | 'LOYALTY_POINTS';
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  failureReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InitiatePaymentRequest {
  orderId: string;
  amount: number;
  type: 'ADVANCE' | 'FINAL';
  useLoyaltyPoints?: number;
}

export interface InitiatePaymentResponse {
  paymentId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  razorpayKeyId: string;
}

export interface VerifyPaymentRequest {
  paymentId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  payment: Payment;
  order?: any; // Updated order object
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'PAYMENT' | 'REFUND' | 'LOYALTY_EARN' | 'LOYALTY_REDEEM';
  amount: number;
  description: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  createdAt: string;
}
