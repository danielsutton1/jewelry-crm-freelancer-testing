// CHALLENGE 5: Fixed OrderAnalyticsService
// This file should contain your fixed service code

// TODO: Fix the OrderAnalyticsService here
// You need to:
// 1. Handle undefined data properly
// 2. Add proper error handling
// 3. Add data validation
// 4. Add TypeScript types
// 5. Add logging for debugging

import { Order, OrderTotals, OrderStatistics } from "./types";

export class OrderAnalyticsService {
  async calculateOrderTotals(orders?: Order[] | null): Promise<OrderTotals> {
    if (!orders || !Array.isArray(orders) || orders.length === 0) {
      return {
        totalRevenue: 0,
        averageOrderValue: 0,
        totalItems: 0,
      };
    }

    const totalRevenue = orders.reduce((sum, order): number => {
      if (!order || !order.items || !Array.isArray(order.items)) {
        return sum;
      }

      return (
        sum +
        order.items.reduce((itemSum, item): number => {
          if (
            !item ||
            typeof item.price !== "number" ||
            typeof item.quantity !== "number"
          ) {
            return itemSum;
          }
          return itemSum + item.price * item.quantity;
        }, 0)
      );
    }, 0);

    const averageOrderValue = totalRevenue / orders.length;

    const totalItems = orders.reduce((sum, order): number => {
      if (!order || !order.items || !Array.isArray(order.items)) {
        return sum;
      }
      return sum + order.items.length;
    }, 0);

    return { totalRevenue, averageOrderValue, totalItems };
  }

  async getOrderStatistics(orders?: Order[] | null): Promise<OrderStatistics> {
    if (!orders || !Array.isArray(orders) || orders.length === 0) {
      return {
        totalOrders: 0,
        statusCounts: {},
      };
    }

    const totalOrders = orders.length;

    const statusCounts = orders.reduce(
      (counts, order): Record<string, number> => {
        if (!order || !order.status) return counts;

        return {
          ...counts,
          [order.status]: (counts[order.status] || 0) + 1,
        };
      },
      {}
    );

    return { totalOrders, statusCounts };
  }
}
