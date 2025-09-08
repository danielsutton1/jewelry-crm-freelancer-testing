// CHALLENGE 5: TypeScript types for OrderAnalyticsService
// This file contains TypeScript type definitions for the OrderAnalyticsService

// Order item type
export interface OrderItem {
  id: string
  product_id: string
  quantity: number
  price: number
  created_at: string
}

// Order type with items
export interface Order {
  id: string
  customer_id: string
  total_amount: number
  status: string
  items: OrderItem[]
  created_at: string
  updated_at: string
}

// Order totals calculation result
export interface OrderTotals {
  totalRevenue: number
  averageOrderValue: number
  totalItems: number
}

// Order statistics calculation result
export interface OrderStatistics {
  totalOrders: number
  statusCounts: Record<string, number>
}

// Validation result type
export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

// Service response types
export interface ServiceResponse<T> {
  success: boolean
  data: T
  error?: string
}

// Error types
export interface ServiceError {
  message: string
  code?: string
  details?: any
}

// Order status enum for type safety
export enum OrderStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded'
}

// Analytics calculation options
export interface AnalyticsOptions {
  includeInvalidOrders?: boolean
  filterByStatus?: OrderStatus[]
  dateRange?: {
    start: string
    end: string
  }
}

// Comprehensive analytics result
export interface ComprehensiveAnalytics {
  totals: OrderTotals
  statistics: OrderStatistics
  isValid: boolean
  errors: string[]
  processedOrders: number
  skippedOrders: number
}

// Order item validation result
export interface OrderItemValidation {
  isValid: boolean
  errors: string[]
  item?: OrderItem
}

// Order validation result
export interface OrderValidation {
  isValid: boolean
  errors: string[]
  order?: Order
}

// Analytics calculation result with metadata
export interface AnalyticsResult<T> {
  data: T
  metadata: {
    processedAt: string
    totalOrders: number
    validOrders: number
    invalidOrders: number
    processingTimeMs: number
  }
  errors: string[]
}
