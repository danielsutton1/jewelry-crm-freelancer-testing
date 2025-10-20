// CHALLENGE 1: TypeScript types for the update_customer_company function
// This file should contain your TypeScript type definitions

// TODO: Define the TypeScript types here
// You should include:
// 1. Function parameter types
// 2. Function return type
// 3. Error response types
// 4. Success response types

// Example structure (you need to complete this):
export interface UpdateCustomerCompanyParams {
  company_name: string;
  customer_id: string; // UUID as string
}

export interface UpdateCustomerCompanyData {
  customer_id: string;
  old_company: string | null;
  new_company: string;
  rows_affected: number;
}

export interface UpdateCustomerCompanySuccessResponse {
  success: true;
  message: string;
  data: UpdateCustomerCompanyData;
}

export interface UpdateCustomerCompanyErrorResponse {
  success: false;
  error: string;
  code: "INVALID_INPUT" | "CUSTOMER_NOT_FOUND" | "DATABASE_ERROR";
}

export type UpdateCustomerCompanyResponse =
  | UpdateCustomerCompanySuccessResponse
  | UpdateCustomerCompanyErrorResponse;
