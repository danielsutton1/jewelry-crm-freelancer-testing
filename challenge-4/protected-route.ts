// CHALLENGE 4: Fixed protected API route
// This file contains the fixed API route code with proper authentication handling

import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { ProtectedRouteResponse, AuthenticationError, UserData } from './types'

export async function GET(request: NextRequest) {
  try {
    console.log('ProtectedRoute: Starting authentication check...')
    
    const supabase = await createSupabaseServerClient()
    
    // Fixed authentication check with proper error handling
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    // Check for authentication errors first
    if (authError) {
      console.error('ProtectedRoute: Authentication error:', authError)
      const errorResponse: AuthenticationError = {
        error: 'Authentication failed',
        status: 401
      }
      return NextResponse.json(errorResponse, { status: 401 })
    }
    
    // Check if user exists (this was the main issue)
    if (!user) {
      console.warn('ProtectedRoute: No authenticated user found')
      const errorResponse: AuthenticationError = {
        error: 'Unauthorized - No user found',
        status: 401
      }
      return NextResponse.json(errorResponse, { status: 401 })
    }
    
    console.log(`ProtectedRoute: User authenticated: ${user.id}`)
    
    // Now safely access user.id
    const userId = user.id
    
    // Rest of the protected logic
    console.log(`ProtectedRoute: Fetching user data for user: ${userId}`)
    
    const { data, error: dbError } = await supabase
      .from('user_data')
      .select('*')
      .eq('user_id', userId)
    
    if (dbError) {
      console.error('ProtectedRoute: Database error:', dbError)
      const errorResponse: AuthenticationError = {
        error: 'Database error occurred',
        status: 500
      }
      return NextResponse.json(errorResponse, { status: 500 })
    }
    
    // Validate data before returning
    const userData = data || []
    console.log(`ProtectedRoute: Successfully fetched ${userData.length} user data records`)
    
    const successResponse: ProtectedRouteResponse = {
      success: true,
      data: userData
    }
    
    return NextResponse.json(successResponse)
  } catch (error) {
    console.error('ProtectedRoute: Unexpected error:', error)
    const errorResponse: AuthenticationError = {
      error: 'Internal server error',
      status: 500
    }
    return NextResponse.json(errorResponse, { status: 500 })
  }
}

// Additional helper method for token validation
export async function validateToken(request: NextRequest): Promise<{ isValid: boolean; user?: any; error?: string }> {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user }, error } = await supabase.auth.getUser()
    
    if (error) {
      return { isValid: false, error: error.message }
    }
    
    if (!user) {
      return { isValid: false, error: 'No user found' }
    }
    
    return { isValid: true, user }
  } catch (error) {
    return { isValid: false, error: 'Token validation failed' }
  }
}
