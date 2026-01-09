export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: NotificationType;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
}

export type NotificationType =
  | 'ORDER_CONFIRMED'
  | 'ORDER_PREPARING'
  | 'ORDER_READY'
  | 'ORDER_DELIVERED'
  | 'ORDER_CANCELLED'
  | 'BID_RECEIVED'
  | 'BID_ACCEPTED'
  | 'BID_EXPIRED'
  | 'PAYMENT_SUCCESS'
  | 'PAYMENT_FAILED'
  | 'REFUND_PROCESSED'
  | 'LOYALTY_EARNED'
  | 'SUPPORT_RESPONSE'
  | 'PROMOTION'
  | 'GENERAL';

export interface NotificationSettings {
  orderUpdates: boolean;
  bidUpdates: boolean;
  paymentUpdates: boolean;
  promotions: boolean;
  email: boolean;
  push: boolean;
  sms: boolean;
}
