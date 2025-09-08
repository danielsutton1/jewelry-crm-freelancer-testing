// CHALLENGE 2: TypeScript types for communications API
// This file contains TypeScript type definitions for the communications API

// User type for relationships
export interface User {
  id: string
  name: string
  email: string
  created_at: string
  updated_at: string
}

// Communication type with user relationships
export interface Communication {
  id: string
  message: string
  sender_id: string | null
  recipient_id: string | null
  created_at: string
  updated_at: string
  sender?: User | null
  recipient?: User | null
}

// Success response type
export interface CommunicationsResponse {
  success: true
  data: Communication[]
}

// Error response type
export interface CommunicationsError {
  error: string
}

// Union type for all possible responses
export type CommunicationsApiResponse = CommunicationsResponse | CommunicationsError

// HTTP status codes enum for better type safety
export enum CommunicationsStatus {
  OK = 200,
  BAD_REQUEST = 400,
  INTERNAL_SERVER_ERROR = 500
}

// Query parameters type (for future use)
export interface CommunicationsQueryParams {
  limit?: number
  offset?: number
  sender_id?: string
  recipient_id?: string
}
