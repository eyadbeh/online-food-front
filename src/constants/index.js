export const ROLES = { ADMIN: 'admin', CUSTOMER: 'customer' }

export const ORDER_STATUSES = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
}

export const PAYMENT_METHODS = { COD: 'cod', PAYMOB: 'paymob' }

export const COUPON_TYPES = { FIXED: 'fixed', PERCENTAGE: 'percentage' }

export const SOCKET_EVENTS = {
  ORDER_STATUS_UPDATED: 'order_status_updated',
  NOTIFICATION_RECEIVED: 'notification_received',
  NOTIFICATION_CREATED: 'notification_created',
  NEW_ORDER: 'new_order',
  ORDER_CANCELLED: 'order_cancelled',
  PAYMENT_COMPLETED: 'payment_completed',
  PAYMENT_FAILED: 'payment_failed',
}

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'
