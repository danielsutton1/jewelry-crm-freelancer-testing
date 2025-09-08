// CHALLENGE 5: Fixed OrderAnalyticsService
// This file contains the fixed service code with proper data handling

import { Order, OrderItem, OrderTotals, OrderStatistics, ValidationResult } from './types'

export class OrderAnalyticsService {
  async calculateOrderTotals(orders: Order[]): Promise<OrderTotals> {
    try {
      console.log('OrderAnalyticsService: Calculating order totals...')
      
      // Validate input data
      const validation = this.validateOrders(orders)
      if (!validation.isValid) {
        console.error('OrderAnalyticsService: Invalid orders data:', validation.errors)
        throw new Error(`Invalid orders data: ${validation.errors.join(', ')}`)
      }
      
      // Handle empty orders array
      if (!orders || orders.length === 0) {
        console.log('OrderAnalyticsService: No orders provided, returning zero values')
        return {
          totalRevenue: 0,
          averageOrderValue: 0,
          totalItems: 0
        }
      }
      
      // Calculate total revenue with safe data access
      const totalRevenue = orders.reduce((sum, order) => {
        if (!order || !order.items || !Array.isArray(order.items)) {
          console.warn('OrderAnalyticsService: Skipping order with invalid items:', order?.id)
          return sum
        }
        
        const orderTotal = order.items.reduce((itemSum, item) => {
          if (!item || typeof item.price !== 'number' || typeof item.quantity !== 'number') {
            console.warn('OrderAnalyticsService: Skipping invalid item:', item)
            return itemSum
          }
          return itemSum + (item.price * item.quantity)
        }, 0)
        
        return sum + orderTotal
      }, 0)
      
      // Calculate average order value safely
      const averageOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0
      
      // Calculate total items safely
      const totalItems = orders.reduce((sum, order) => {
        if (!order || !order.items || !Array.isArray(order.items)) {
          return sum
        }
        return sum + order.items.length
      }, 0)
      
      console.log(`OrderAnalyticsService: Calculated totals - Revenue: ${totalRevenue}, Avg: ${averageOrderValue}, Items: ${totalItems}`)
      
      return {
        totalRevenue,
        averageOrderValue,
        totalItems
      }
    } catch (error) {
      console.error('OrderAnalyticsService: Error calculating order totals:', error)
      // Return zero values instead of throwing to prevent crashes
      return {
        totalRevenue: 0,
        averageOrderValue: 0,
        totalItems: 0
      }
    }
  }
  
  async getOrderStatistics(orders: Order[]): Promise<OrderStatistics> {
    try {
      console.log('OrderAnalyticsService: Calculating order statistics...')
      
      // Validate input data
      const validation = this.validateOrders(orders)
      if (!validation.isValid) {
        console.error('OrderAnalyticsService: Invalid orders data:', validation.errors)
        throw new Error(`Invalid orders data: ${validation.errors.join(', ')}`)
      }
      
      // Handle empty or undefined orders
      if (!orders || orders.length === 0) {
        console.log('OrderAnalyticsService: No orders provided, returning empty statistics')
        return {
          totalOrders: 0,
          statusCounts: {}
        }
      }
      
      const totalOrders = orders.length
      
      // Calculate status counts safely
      const statusCounts = orders.reduce((counts, order) => {
        if (!order || typeof order.status !== 'string') {
          console.warn('OrderAnalyticsService: Skipping order with invalid status:', order?.id)
          return counts
        }
        
        counts[order.status] = (counts[order.status] || 0) + 1
        return counts
      }, {} as Record<string, number>)
      
      console.log(`OrderAnalyticsService: Calculated statistics - Total: ${totalOrders}, Statuses:`, statusCounts)
      
      return {
        totalOrders,
        statusCounts
      }
    } catch (error) {
      console.error('OrderAnalyticsService: Error calculating order statistics:', error)
      // Return empty statistics instead of throwing
      return {
        totalOrders: 0,
        statusCounts: {}
      }
    }
  }

  // Helper method to validate orders data
  private validateOrders(orders: any): ValidationResult {
    const errors: string[] = []
    
    if (orders === undefined || orders === null) {
      errors.push('Orders data is undefined or null')
      return { isValid: false, errors }
    }
    
    if (!Array.isArray(orders)) {
      errors.push('Orders data is not an array')
      return { isValid: false, errors }
    }
    
    // Validate each order
    orders.forEach((order, index) => {
      if (!order || typeof order !== 'object') {
        errors.push(`Order at index ${index} is invalid`)
        return
      }
      
      if (!order.id || typeof order.id !== 'string') {
        errors.push(`Order at index ${index} has invalid id`)
      }
      
      if (!order.status || typeof order.status !== 'string') {
        errors.push(`Order at index ${index} has invalid status`)
      }
      
      if (order.items && !Array.isArray(order.items)) {
        errors.push(`Order at index ${index} has invalid items array`)
      }
    })
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Helper method to validate order items
  private validateOrderItems(items: any): ValidationResult {
    const errors: string[] = []
    
    if (!Array.isArray(items)) {
      errors.push('Items is not an array')
      return { isValid: false, errors }
    }
    
    items.forEach((item, index) => {
      if (!item || typeof item !== 'object') {
        errors.push(`Item at index ${index} is invalid`)
        return
      }
      
      if (typeof item.price !== 'number' || item.price < 0) {
        errors.push(`Item at index ${index} has invalid price`)
      }
      
      if (typeof item.quantity !== 'number' || item.quantity < 0) {
        errors.push(`Item at index ${index} has invalid quantity`)
      }
    })
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Additional method for comprehensive analytics
  async getComprehensiveAnalytics(orders: Order[]): Promise<{
    totals: OrderTotals
    statistics: OrderStatistics
    isValid: boolean
    errors: string[]
  }> {
    try {
      const validation = this.validateOrders(orders)
      
      const totals = await this.calculateOrderTotals(orders)
      const statistics = await this.getOrderStatistics(orders)
      
      return {
        totals,
        statistics,
        isValid: validation.isValid,
        errors: validation.errors
      }
    } catch (error) {
      console.error('OrderAnalyticsService: Error in comprehensive analytics:', error)
      return {
        totals: { totalRevenue: 0, averageOrderValue: 0, totalItems: 0 },
        statistics: { totalOrders: 0, statusCounts: {} },
        isValid: false,
        errors: [error instanceof Error ? error.message : 'Unknown error']
      }
    }
  }
}
