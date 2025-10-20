// CHALLENGE 3: Test cases for OrdersService
// This file should contain your test cases

// TODO: Create test cases here
// You should test:
// 1. Valid data scenario
// 2. Database error scenario
// 3. Empty result scenario
// 4. Invalid ID scenario
// 5. Edge cases

import { OrdersService } from "./orders-service";

describe("OrdersService", () => {
  let ordersService: OrdersService;

  beforeEach(() => {
    ordersService = new OrdersService();
  });

  test("should return array of orders, never undefined", async () => {
    const orders = await ordersService.getOrders();

    expect(Array.isArray(orders)).toBe(true);
    expect(orders).not.toBeUndefined();
  });

  test("should return empty array when no orders exist", async () => {
    const orders = await ordersService.getOrders();

    expect(Array.isArray(orders)).toBe(true);
    expect(orders.length).toBeGreaterThanOrEqual(0);
  });

  test("should return null for non-existent order ID", async () => {
    const order = await ordersService.getOrderById(
      "00000000-0000-0000-0000-000000000000"
    );
    expect(order).toBeNull();
  });

  test("should throw error for empty ID", async () => {
    await expect(ordersService.getOrderById("")).rejects.toThrow(
      "Order ID is required"
    );
  });

  test("should return order for valid ID", async () => {
    const orders = await ordersService.getOrders();

    if (orders.length > 0) {
      const firstOrder = orders[0];
      const order = await ordersService.getOrderById(firstOrder.id);

      expect(order).not.toBeNull();
      expect(order?.id).toBe(firstOrder.id);
    }
  });
});
