// CHALLENGE 4: TypeScript types for protected route
// This file contains TypeScript type definitions for the protected route

// User type from Supabase Auth
export interface User {
  id: string
  email: string
  created_at: string
  updated_at: string
  aud: string
  role?: string
  app_metadata?: Record<string, any>
  user_metadata?: Record<string, any>
  identities?: Array<{
    id: string
    user_id: string
    identity_data: Record<string, any>
    provider: string
    created_at: string
    updated_at: string
  }>
}

// User data from the database
export interface UserData {
  id: string
  user_id: string
  data: Record<string, any>
  created_at: string
  updated_at: string
}

// Success response type
export interface ProtectedRouteResponse {
  success: true
  data: UserData[]
}

// Error response type
export interface AuthenticationError {
  error: string
  status: number
}

// Union type for all possible responses
export type ProtectedRouteApiResponse = ProtectedRouteResponse | AuthenticationError

// HTTP status codes enum
export enum ProtectedRouteStatus {
  OK = 200,
  UNAUTHORIZED = 401,
  INTERNAL_SERVER_ERROR = 500
}

// Token validation result
export interface TokenValidationResult {
  isValid: boolean
  user?: User
  error?: string
}

// Authentication error codes
export enum AuthenticationErrorCode {
  NO_USER = 'NO_USER',
  AUTH_FAILED = 'AUTH_FAILED',
  DATABASE_ERROR = 'DATABASE_ERROR',
  INTERNAL_ERROR = 'INTERNAL_ERROR'
}

// Extended error response with error codes
export interface DetailedAuthenticationError extends AuthenticationError {
  code: AuthenticationErrorCode
  details?: any
}
