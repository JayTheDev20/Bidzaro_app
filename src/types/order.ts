export interface Order {
  id: string;
  userId: string;
  vendorId: string;
  vendorName: string;
  bidRequestId: string;
  bidId: string;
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
  items: OrderItem[];
  totalAmount: number;
  itemTotal?: number;
  serviceCharges?: number;
  taxes?: number;
  discount?: number;
  advanceAmount: number;
  remainingAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  orderNumber?: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  statusHistory: OrderStatusHistory[];
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  vendorItemId: string;
  menuItemName: string;
  quantity: number;
  pricePerUnit: number;
  customizations?: {
    name: string;
    optionName: string;
    priceModifier: number;
  }[];
  subtotal: number;
}

export type OrderStatus = 
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export type PaymentStatus = 
  | 'PENDING'
  | 'ADVANCE_PAID'
  | 'FULLY_PAID'
  | 'REFUNDED'
  | 'FAILED';

export interface OrderStatusHistory {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface CreateOrderRequest {
  bidRequestId: string;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
  note?: string;
}
