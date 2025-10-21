// CHALLENGE 2: TypeScript types for communications API
// This file should contain your TypeScript type definitions

// TODO: Define the TypeScript types here
// You should include:
// 1. Communication type with user relationships
// 2. API response types
// 3. Error response types
// 4. User type for the relationships

export interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface UserRelation extends Pick<User, "id" | "name" | "email"> {}

export interface Communication {
  id: string;
  message: string;
  created_at: string;
  updated_at: string;
  sender: UserRelation | null;
  recipient: UserRelation | null;
}

export interface CommunicationsSuccessResponse {
  success: true;
  data: Communication[];
  count: number;
}

export interface CommunicationsErrorResponse {
  success: false;
  error: string;
  code: "DATABASE_ERROR" | "NO_DATA" | "INTERNAL_ERROR" | "VALIDATION_ERROR";
}

export type CommunicationsResponse =
  | CommunicationsSuccessResponse
  | CommunicationsErrorResponse;
