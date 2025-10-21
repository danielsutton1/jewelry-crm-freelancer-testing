// CHALLENGE 4: TypeScript types for protected route
// This file should contain your TypeScript type definitions

// TODO: Define the TypeScript types here
// You should include:
// 1. User type
// 2. API response types
// 3. Error response types
// 4. Authentication status types

export interface UserData {
  id: string;
  user_id: string;
  data: {
    preferences: {
      theme: "dark" | "light" | "auto";
    };
  };
}

export interface ProtectedRouteSuccessResponse {
  success: true;
  data: UserData[];
}

export interface ProtectedRouteErrorResponse {
  success: false;
  error: string;
}

export type ProtectedRouteResponse =
  | ProtectedRouteSuccessResponse
  | ProtectedRouteErrorResponse;
