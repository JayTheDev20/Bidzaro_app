import { ORDER_STATUS, BID_REQUEST_STATUS, PAYMENT_STATUS } from '@/constants';
import type { OrderStatus, PaymentStatus } from '@/types';

interface StatusConfig {
  label: string;
  color: string;
  bgColor: string;
}

/**
 * Get order status configuration
 */
export function getOrderStatusConfig(status: OrderStatus): StatusConfig {
  const configs: Record<OrderStatus, StatusConfig> = {
    PENDING: {
      label: 'Pending',
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
    CONFIRMED: {
      label: 'Confirmed',
      color: '#3B82F6',
      bgColor: '#DBEAFE',
    },
    PREPARING: {
      label: 'Preparing',
      color: '#8B5CF6',
      bgColor: '#EDE9FE',
    },
    READY: {
      label: 'Ready',
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
    OUT_FOR_DELIVERY: {
      label: 'Out for Delivery',
      color: '#06B6D4',
      bgColor: '#CFFAFE',
    },
    DELIVERED: {
      label: 'Delivered',
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
    CANCELLED: {
      label: 'Cancelled',
      color: '#EF4444',
      bgColor: '#FEE2E2',
    },
  };

  return configs[status] || configs.PENDING;
}

/**
 * Get payment status configuration
 */
export function getPaymentStatusConfig(status: PaymentStatus): StatusConfig {
  const configs: Record<PaymentStatus, StatusConfig> = {
    PENDING: {
      label: 'Pending',
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
    ADVANCE_PAID: {
      label: 'Advance Paid',
      color: '#3B82F6',
      bgColor: '#DBEAFE',
    },
    FULLY_PAID: {
      label: 'Paid',
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
    FAILED: {
      label: 'Failed',
      color: '#EF4444',
      bgColor: '#FEE2E2',
    },
    REFUNDED: {
      label: 'Refunded',
      color: '#6B7280',
      bgColor: '#F3F4F6',
    },
  };

  return configs[status] || configs.PENDING;
}

/**
 * Get bid request status configuration
 */
export function getBidStatusConfig(status: string): StatusConfig {
  const configs: Record<string, StatusConfig> = {
    OPEN: {
      label: 'Open',
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
    COOLING: {
      label: 'Cooling Period',
      color: '#3B82F6',
      bgColor: '#DBEAFE',
    },
    ACCEPTED: {
      label: 'Accepted',
      color: '#8B5CF6',
      bgColor: '#EDE9FE',
    },
    EXPIRED: {
      label: 'Expired',
      color: '#6B7280',
      bgColor: '#F3F4F6',
    },
    CANCELLED: {
      label: 'Cancelled',
      color: '#EF4444',
      bgColor: '#FEE2E2',
    },
  };

  return configs[status] || configs.OPEN;
}

/**
 * Calculate time remaining
 */
export function getTimeRemaining(expiresAt: string): {
  isExpired: boolean;
  hours: number;
  minutes: number;
  formatted: string;
} {
  const now = new Date();
  const expiry = new Date(expiresAt);
  const diff = expiry.getTime() - now.getTime();

  if (diff <= 0) {
    return {
      isExpired: true,
      hours: 0,
      minutes: 0,
      formatted: 'Expired',
    };
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return {
    isExpired: false,
    hours,
    minutes,
    formatted: `${hours}h ${minutes}m remaining`,
  };
}

/**
 * Get order status color (for backwards compatibility)
 */
export function getOrderStatusColor(status: OrderStatus): string {
  return getOrderStatusConfig(status).color;
}

/**
 * Get bid status color (for backwards compatibility)
 */
export function getBidStatusColor(status: string): string {
  return getBidStatusConfig(status).color;
}

/**
 * Get bid status variant for Badge component
 */
export function getBidStatusVariant(status: string): 'default' | 'success' | 'error' | 'warning' | 'info' {
  const variantMap: Record<string, 'default' | 'success' | 'error' | 'warning' | 'info'> = {
    OPEN: 'success',
    COOLING: 'info',
    ACCEPTED: 'success',
    EXPIRED: 'default',
    CANCELLED: 'error',
  };
  
  return variantMap[status] || 'default';
}

/**
 * Get order status variant for Badge component
 */
export function getOrderStatusVariant(status: OrderStatus): 'default' | 'success' | 'error' | 'warning' | 'info' {
  const variantMap: Record<OrderStatus, 'default' | 'success' | 'error' | 'warning' | 'info'> = {
    PENDING: 'warning',
    CONFIRMED: 'info',
    PREPARING: 'info',
    READY: 'success',
    OUT_FOR_DELIVERY: 'info',
    DELIVERED: 'success',
    CANCELLED: 'error',
  };

  return variantMap[status] || 'default';
}
