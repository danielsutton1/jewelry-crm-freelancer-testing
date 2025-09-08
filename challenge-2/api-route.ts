// CHALLENGE 2: Fixed API route for communications
// This file contains the fixed API route code with proper relationships

import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'

// Import types
import { CommunicationsResponse, CommunicationsError } from './types'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient()
    
    // Fixed query with proper relationship syntax
    const { data, error } = await supabase
      .from('communications')
      .select(`
        *,
        sender:users!sender_id(name),
        recipient:users!recipient_id(name)
      `)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Database error:', error)
      const errorResponse: CommunicationsError = {
        error: 'Failed to fetch communications'
      }
      return NextResponse.json(errorResponse, { status: 500 })
    }
    
    // Validate data
    if (!data) {
      const errorResponse: CommunicationsError = {
        error: 'No data returned from database'
      }
      return NextResponse.json(errorResponse, { status: 500 })
    }
    
    const successResponse: CommunicationsResponse = {
      success: true,
      data: data || []
    }
    
    return NextResponse.json(successResponse)
  } catch (error) {
    console.error('Unexpected error fetching communications:', error)
    const errorResponse: CommunicationsError = {
      error: 'Internal server error'
    }
    return NextResponse.json(errorResponse, { status: 500 })
  }
}
