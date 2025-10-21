// CHALLENGE 3: TypeScript types for OrdersService
// This file should contain your TypeScript type definitions

// TODO: Define the TypeScript types here
// You should include:
// 1. Order type
// 2. Service response types
// 3. Error types
// 4. Method parameter types

export interface Order {
  id: string;
  customer_id: string;
  total_amount: number;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  created_at: string;
  updated_at: string;
}
