// CHALLENGE 3: Fixed OrdersService
// This file should contain your fixed service code

import { createClient } from "@supabase/supabase-js";
import { Order } from "./types";

// TODO: Fix the OrdersService here
// You need to:
// 1. Handle undefined data properly
// 2. Add proper error handling
// 3. Add data validation
// 4. Add TypeScript types
// 5. Add logging for debugging

export class OrdersService {
  private readonly supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async getOrders(): Promise<Order[]> {
    const { data, error } = await this.supabase.from("orders").select("*");

    if (error) {
      throw new Error(`Failed to fetch orders: ${error.message}`);
    }

    return data ?? [];
  }

  async getOrderById(id: string): Promise<Order | null> {
    if (id.trim() === "") {
      throw new Error("Order ID is required");
    }

    const { data, error } = await this.supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      // single() returns error when not found - this is normal
      if (error.code === "PGRST116") {
        return null;
      }

      throw new Error(`Failed to fetch order: ${error.message}`);
    }

    return data ?? null;
  }
}
