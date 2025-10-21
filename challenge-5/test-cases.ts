// CHALLENGE 5: Test cases for OrderAnalyticsService
// This file should contain your test cases

// TODO: Create test cases here
// You should test:
// 1. Valid data scenario
// 2. Empty array scenario
// 3. Undefined data scenario
// 4. Missing items scenario
// 5. Edge cases

import { OrderAnalyticsService } from "./order-analytics-service";
import { Order } from "./types";

describe("OrderAnalyticsService", () => {
  let service: OrderAnalyticsService;

  beforeEach(() => {
    service = new OrderAnalyticsService();
  });

  test("should calculate totals for valid data", async () => {
    const orders: Order[] = [
      {
        id: "1",
        customer_id: "c1",
        total_amount: 250,
        status: "completed",
        items: [
          { id: "1", order_id: "1", product_id: "p1", price: 100, quantity: 2 },
          { id: "2", order_id: "1", product_id: "p2", price: 50, quantity: 1 },
        ],
      },
    ];

    const totals = await service.calculateOrderTotals(orders);

    expect(totals.totalRevenue).toBe(250);
    expect(totals.averageOrderValue).toBe(250);
    expect(totals.totalItems).toBe(2);
  });

  test("should handle empty array", async () => {
    const totals = await service.calculateOrderTotals([]);

    expect(totals.totalRevenue).toBe(0);
    expect(totals.averageOrderValue).toBe(0);
    expect(totals.totalItems).toBe(0);
  });

  test("should handle undefined data", async () => {
    const totals = await service.calculateOrderTotals(undefined);

    expect(totals.totalRevenue).toBe(0);
    expect(totals.averageOrderValue).toBe(0);
    expect(totals.totalItems).toBe(0);
  });

  test("should handle null data", async () => {
    const totals = await service.calculateOrderTotals(null);

    expect(totals.totalRevenue).toBe(0);
    expect(totals.averageOrderValue).toBe(0);
    expect(totals.totalItems).toBe(0);
  });

  test("should handle missing items", async () => {
    const orders = [
      {
        id: "1",
        customer_id: "c1",
        total_amount: 0,
        status: "pending",
        items: undefined,
      },
    ] as any;

    const totals = await service.calculateOrderTotals(orders);

    expect(totals.totalRevenue).toBe(0);
    expect(totals.totalItems).toBe(0);
  });

  test("should handle multiple orders", async () => {
    const orders: Order[] = [
      {
        id: "1",
        customer_id: "c1",
        total_amount: 200,
        status: "completed",
        items: [
          { id: "1", order_id: "1", product_id: "p1", price: 100, quantity: 2 },
        ],
      },
      {
        id: "2",
        customer_id: "c2",
        total_amount: 150,
        status: "pending",
        items: [
          { id: "2", order_id: "2", product_id: "p2", price: 50, quantity: 3 },
        ],
      },
    ];

    const totals = await service.calculateOrderTotals(orders);

    expect(totals.totalRevenue).toBe(350);
    expect(totals.averageOrderValue).toBe(175);
    expect(totals.totalItems).toBe(2);
  });

  test("should calculate order statistics", async () => {
    const orders: Order[] = [
      {
        id: "1",
        customer_id: "c1",
        total_amount: 100,
        status: "completed",
        items: [],
      },
      {
        id: "2",
        customer_id: "c2",
        total_amount: 200,
        status: "pending",
        items: [],
      },
      {
        id: "3",
        customer_id: "c3",
        total_amount: 300,
        status: "completed",
        items: [],
      },
    ];

    const stats = await service.getOrderStatistics(orders);

    expect(stats.totalOrders).toBe(3);
    expect(stats.statusCounts.completed).toBe(2);
    expect(stats.statusCounts.pending).toBe(1);
  });

  test("should handle undefined in getOrderStatistics", async () => {
    const stats = await service.getOrderStatistics(undefined);

    expect(stats.totalOrders).toBe(0);
    expect(stats.statusCounts).toEqual({});
  });
});
