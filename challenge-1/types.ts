// CHALLENGE 1: TypeScript types for the update_customer_company function
// This file contains TypeScript type definitions for the database function

// Function parameter types
export interface UpdateCustomerCompanyParams {
  company_name: string;
  customer_id: string;
}

// Base response structure
interface BaseResponse {
  success: boolean;
  message?: string;
  error?: string;
  code?: string;
}

// Success response data
export interface UpdateCustomerCompanyData {
  customer_id: string;
  company: string;
  updated: boolean;
  previous_company?: string | null;
}

// Success response
export interface UpdateCustomerCompanySuccessResponse extends BaseResponse {
  success: true;
  message: string;
  data: UpdateCustomerCompanyData;
}

// Error response
export interface UpdateCustomerCompanyErrorResponse extends BaseResponse {
  success: false;
  error: string;
  code: string;
}

// Union type for all possible responses
export type UpdateCustomerCompanyResponse = 
  | UpdateCustomerCompanySuccessResponse 
  | UpdateCustomerCompanyErrorResponse;

// Error codes enum for better type safety
export enum UpdateCustomerCompanyErrorCode {
  INVALID_INPUT = 'INVALID_INPUT',
  CUSTOMER_NOT_FOUND = 'CUSTOMER_NOT_FOUND',
  UPDATE_FAILED = 'UPDATE_FAILED',
  DATABASE_ERROR = 'DATABASE_ERROR'
}

// API route types for Next.js
export interface UpdateCustomerCompanyApiRequest {
  company: string;
}

export interface UpdateCustomerCompanyApiResponse {
  success: boolean;
  data?: UpdateCustomerCompanyData;
  error?: string;
}

// Audit log types
export interface CustomerAuditLog {
  id: string;
  customer_id: string;
  field_name: string;
  old_value: string | null;
  new_value: string | null;
  updated_by: string;
  updated_at: string;
}
