// CHALLENGE 3: TypeScript types for OrdersService
// This file contains TypeScript type definitions for the OrdersService

// Order type matching the database schema
export interface Order {
  id: string
  customer_id: string
  total_amount: number
  status: string
  created_at: string
  updated_at: string
}

// Service response types
export interface ServiceResponse<T> {
  data: T
  error?: string
  success: boolean
}

// Error types for better error handling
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

// Method parameter types
export interface GetOrdersParams {
  limit?: number
  offset?: number
  status?: OrderStatus
  customer_id?: string
}

export interface CreateOrderParams {
  customer_id: string
  total_amount: number
  status?: OrderStatus
}

export interface UpdateOrderParams {
  id: string
  status?: OrderStatus
  total_amount?: number
}

// Validation result type
export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

// Service method return types
export type GetOrdersResult = Order[]
export type GetOrderByIdResult = Order | null
export type CreateOrderResult = Order | null
export type UpdateOrderResult = Order | null
export type DeleteOrderResult = boolean
