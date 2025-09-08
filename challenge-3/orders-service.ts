// CHALLENGE 3: Fixed OrdersService
// This file contains the fixed service code with proper error handling

import { createClient } from '@supabase/supabase-js'
import { Order, ServiceError } from './types'

export class OrdersService {
  private supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  async getOrders(): Promise<Order[]> {
    try {
      console.log('OrdersService: Fetching all orders...')
      
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('OrdersService: Database error fetching orders:', error)
        throw new Error(`Failed to fetch orders: ${error.message}`)
      }
      
      // Always return an array, never undefined
      const orders = data || []
      console.log(`OrdersService: Successfully fetched ${orders.length} orders`)
      
      return orders
    } catch (error) {
      console.error('OrdersService: Unexpected error in getOrders:', error)
      // Return empty array instead of throwing to prevent frontend crashes
      return []
    }
  }
  
  async getOrderById(id: string): Promise<Order | null> {
    try {
      // Validate input
      if (!id || typeof id !== 'string') {
        console.warn('OrdersService: Invalid order ID provided:', id)
        return null
      }
      
      console.log(`OrdersService: Fetching order by ID: ${id}`)
      
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) {
        // Handle "not found" case specifically
        if (error.code === 'PGRST116') {
          console.log(`OrdersService: Order not found with ID: ${id}`)
          return null
        }
        
        console.error('OrdersService: Database error fetching order:', error)
        throw new Error(`Failed to fetch order: ${error.message}`)
      }
      
      // Return null if no data, never undefined
      const order = data || null
      console.log(`OrdersService: Successfully fetched order: ${order ? order.id : 'null'}`)
      
      return order
    } catch (error) {
      console.error('OrdersService: Unexpected error in getOrderById:', error)
      // Return null instead of throwing to prevent frontend crashes
      return null
    }
  }

  // Additional helper method for data validation
  private validateOrder(order: any): order is Order {
    return (
      order &&
      typeof order.id === 'string' &&
      typeof order.customer_id === 'string' &&
      typeof order.total_amount === 'number' &&
      typeof order.status === 'string' &&
      typeof order.created_at === 'string' &&
      typeof order.updated_at === 'string'
    )
  }

  // Method to get orders with validation
  async getValidatedOrders(): Promise<Order[]> {
    try {
      const orders = await this.getOrders()
      
      // Filter out invalid orders
      const validOrders = orders.filter(order => this.validateOrder(order))
      
      if (validOrders.length !== orders.length) {
        console.warn(`OrdersService: Filtered out ${orders.length - validOrders.length} invalid orders`)
      }
      
      return validOrders
    } catch (error) {
      console.error('OrdersService: Error in getValidatedOrders:', error)
      return []
    }
  }
}
