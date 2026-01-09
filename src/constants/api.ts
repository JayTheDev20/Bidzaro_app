/**
 * API Configuration
 */
// Use a safe accessor for environment variables so TypeScript doesn't require
// Node type definitions (avoids "Cannot find name 'process'" errors).
const getEnv = () => (globalThis as any).process?.env ?? {};

export const API_CONFIG = {
  BASE_URL: getEnv().API_BASE_URL || 'http://localhost:8080/api/v1',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
} as const;

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    SEND_OTP: '/auth/send-otp',
    VERIFY_OTP: '/auth/verify-otp',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    REFRESH_TOKEN: '/auth/refresh-token',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
  },
  
  // Users
  USERS: {
    PROFILE: '/users/profile',
    ADDRESSES: '/users/addresses',
    ADDRESS_BY_ID: (id: string) => `/users/addresses/${id}`,
    SET_DEFAULT_ADDRESS: (id: string) => `/users/addresses/${id}/default`,
  },
  
  // Menu
  MENU: {
    CATEGORIES: '/menu/categories',
    ITEMS: '/menu/items',
    VENDOR_ITEMS: '/menu/vendor-items',
  },
  
  // Vendors
  VENDORS: {
    LIST: '/vendors',
    BY_ID: (id: string) => `/vendors/${id}`,
    SEARCH: '/vendors/search',
  },
  
  // Cart
  CART: {
    GET: '/cart',
    GROUPED: '/cart/grouped',
    ITEMS: '/cart/items',
    ITEM_BY_ID: (id: string) => `/cart/items/${id}`,
    CLEAR: '/cart',
    COUNT: '/cart/count',
    TOTAL: '/cart/total',
  },
  
  // Wishlist
  WISHLIST: {
    GET: '/wishlist',
    ITEMS: '/wishlist/items',
    ITEM_BY_ID: (id: string) => `/wishlist/items/${id}`,
    CLEAR: '/wishlist',
    COUNT: '/wishlist/count',
    CHECK: (vendorItemId: string) => `/wishlist/check/${vendorItemId}`,
  },
  
  // Bids
  BIDS: {
    REQUESTS: '/bids/requests',
    REQUEST_BY_ID: (id: string) => `/bids/requests/${id}`,
    BIDS_FOR_REQUEST: (id: string) => `/bids/requests/${id}/bids`,
    ACCEPT_BID: (id: string) => `/bids/${id}/accept`,
  },
  
  // Orders
  ORDERS: {
    CREATE: '/orders',
    LIST: '/orders',
    BY_ID: (id: string) => `/orders/${id}`,
    UPDATE_STATUS: (id: string) => `/orders/${id}/status`,
    CANCEL: (id: string) => `/orders/${id}/cancel`,
  },
  
  // Payments
  PAYMENTS: {
    INITIATE: '/payments/initiate',
    VERIFY: '/payments/verify',
    TRANSACTIONS: '/payments/transactions',
  },
  
  // Reviews
  REVIEWS: {
    CREATE: '/reviews',
    BY_VENDOR: (vendorId: string) => `/reviews/vendor/${vendorId}`,
    BY_ID: (id: string) => `/reviews/${id}`,
  },
  
  // Notifications
  NOTIFICATIONS: {
    LIST: '/notifications',
    UNREAD: '/notifications/unread',
    COUNT: '/notifications/count',
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/read-all',
  },
  
  // Loyalty
  LOYALTY: {
    BALANCE: '/loyalty/balance',
    TRANSACTIONS: '/loyalty/transactions',
    CALCULATE: '/loyalty/calculate',
  },
  
  // Referral
  REFERRAL: {
    CODE: '/referral/code',
    STATS: '/referral/stats',
    VALIDATE: (code: string) => `/referral/validate/${code}`,
  },
  
  // Support
  SUPPORT: {
    TICKETS: '/support/tickets',
    TICKET_BY_ID: (id: string) => `/support/tickets/${id}`,
    RATE_TICKET: (id: string) => `/support/tickets/${id}/rate`,
  },
  
  // Chat
  CHAT: {
    CONVERSATIONS: '/chat/conversations',
    CONVERSATION_BY_ID: (id: string) => `/chat/conversations/${id}`,
    MESSAGES: (conversationId: string) => `/chat/conversations/${conversationId}/messages`,
    SEND_MESSAGE: '/chat/messages',
    MARK_READ: (conversationId: string) => `/chat/conversations/${conversationId}/read`,
    DELETE_MESSAGE: (id: string) => `/chat/messages/${id}`,
  },
} as const;
