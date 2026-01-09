/**
 * Storage Keys
 */
export const STORAGE_KEYS = {
  // Auth
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_ID: 'user_id',
  BIOMETRIC_ENABLED: 'biometric_enabled',
  
  // Preferences
  THEME: 'theme',
  LANGUAGE: 'language',
  NOTIFICATION_SETTINGS: 'notification_settings',
  
  // Cache
  CART_CACHE: 'cart_cache',
  WISHLIST_CACHE: 'wishlist_cache',
  LAST_LOCATION: 'last_location',
} as const;

/**
 * App Constants
 */
export const APP_CONSTANTS = {
  // Bid timing
  BID_DURATION_HOURS: 72,
  BID_COOLING_PERIOD_HOURS: 24,
  
  // Pagination
  DEFAULT_PAGE_SIZE: 20,
  
  // File upload
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg'],
  
  // Validation
  MIN_PASSWORD_LENGTH: 8,
  OTP_LENGTH: 6,
  OTP_RESEND_COOLDOWN_SECONDS: 60,
  MAX_LOGIN_ATTEMPTS: 5,
  
  // UI
  DEBOUNCE_DELAY: 300,
  ANIMATION_DURATION: 200,
  TOAST_DURATION: 3000,
} as const;

/**
 * Dietary Preferences
 */
export const DIETARY_PREFERENCES = [
  { value: 'VEG', label: 'Vegetarian' },
  { value: 'NON_VEG', label: 'Non-Vegetarian' },
  { value: 'VEGAN', label: 'Vegan' },
  { value: 'JAIN', label: 'Jain' },
  { value: 'HALAL', label: 'Halal' },
  { value: 'KOSHER', label: 'Kosher' },
] as const;

/**
 * Spice Levels
 */
export const SPICE_LEVELS = [
  { value: 'MILD', label: 'Mild', icon: '🌶️' },
  { value: 'MEDIUM', label: 'Medium', icon: '🌶️🌶️' },
  { value: 'HOT', label: 'Hot', icon: '🌶️🌶️🌶️' },
  { value: 'EXTRA_HOT', label: 'Extra Hot', icon: '🌶️🌶️🌶️🌶️' },
] as const;

/**
 * Order Status
 */
export const ORDER_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PREPARING: 'PREPARING',
  READY: 'READY',
  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
} as const;

/**
 * Payment Status
 */
export const PAYMENT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
} as const;

/**
 * Bid Request Status
 */
export const BID_REQUEST_STATUS = {
  OPEN: 'OPEN',
  COOLING: 'COOLING',
  ACCEPTED: 'ACCEPTED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;

// Re-export API configuration
export { API_CONFIG, API_ENDPOINTS } from './api';
