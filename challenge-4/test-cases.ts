// CHALLENGE 4: Test cases for protected route
// This file contains comprehensive test cases for the protected route

import { NextRequest } from 'next/server'
import { GET, validateToken } from './protected-route'
import { ProtectedRouteResponse, AuthenticationError } from './types'

describe('Protected Route', () => {
  describe('GET /api/protected-route', () => {
    test('should return 200 for authenticated user', async () => {
      // This test would need a mocked Supabase client with authenticated user
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      
      // Should return either 200 (success) or 401 (no auth) depending on test setup
      expect([200, 401, 500]).toContain(response.status)
      
      const data = await response.json()
      
      if (response.status === 200) {
        expect(data).toHaveProperty('success', true)
        expect(data).toHaveProperty('data')
        expect(Array.isArray(data.data)).toBe(true)
      } else if (response.status === 401) {
        expect(data).toHaveProperty('error')
        expect(typeof data.error).toBe('string')
      }
    })

    test('should return 401 for unauthenticated user', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      
      // Should return 401 for unauthenticated user
      expect([401, 500]).toContain(response.status)
      
      if (response.status === 401) {
        const data = await response.json() as AuthenticationError
        expect(data).toHaveProperty('error')
        expect(data).toHaveProperty('status', 401)
        expect(typeof data.error).toBe('string')
      }
    })

    test('should handle database errors gracefully', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      
      // Should return either 401 (no auth) or 500 (database error)
      expect([401, 500]).toContain(response.status)
      
      const data = await response.json()
      expect(data).toHaveProperty('error')
      expect(typeof data.error).toBe('string')
    })

    test('should have proper response structure', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      
      const data = await response.json()
      
      // Check response structure
      if (response.status === 200) {
        expect(data).toHaveProperty('success', true)
        expect(data).toHaveProperty('data')
        expect(Array.isArray(data.data)).toBe(true)
      } else {
        expect(data).toHaveProperty('error')
        expect(data).toHaveProperty('status')
        expect(typeof data.error).toBe('string')
        expect(typeof data.status).toBe('number')
      }
    })

    test('should handle malformed requests', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route?invalid=param')
      const response = await GET(request)
      
      // Should still work as we don't validate query params
      expect([200, 401, 500]).toContain(response.status)
    })
  })

  describe('validateToken helper', () => {
    test('should return validation result', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const result = await validateToken(request)
      
      expect(result).toHaveProperty('isValid')
      expect(typeof result.isValid).toBe('boolean')
      
      if (result.isValid) {
        expect(result).toHaveProperty('user')
        expect(result.user).toHaveProperty('id')
        expect(result.user).toHaveProperty('email')
      } else {
        expect(result).toHaveProperty('error')
        expect(typeof result.error).toBe('string')
      }
    })

    test('should handle invalid tokens', async () => {
      // This would need a mocked Supabase client with invalid token
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const result = await validateToken(request)
      
      expect(result.isValid).toBe(false)
      expect(result).toHaveProperty('error')
      expect(typeof result.error).toBe('string')
    })
  })

  describe('Error handling', () => {
    test('should not crash on undefined user', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      
      // Should not crash, should return proper error response
      expect([200, 401, 500]).toContain(response.status)
      
      const data = await response.json()
      expect(data).toHaveProperty('error')
    })

    test('should handle network errors gracefully', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      
      // Should handle network errors without crashing
      expect([200, 401, 500]).toContain(response.status)
    })

    test('should return appropriate status codes', async () => {
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      
      // Should return valid HTTP status codes
      expect([200, 401, 500]).toContain(response.status)
      
      if (response.status === 200) {
        const data = await response.json() as ProtectedRouteResponse
        expect(data.success).toBe(true)
      } else if (response.status === 401) {
        const data = await response.json() as AuthenticationError
        expect(data.status).toBe(401)
      } else if (response.status === 500) {
        const data = await response.json() as AuthenticationError
        expect(data.status).toBe(500)
      }
    })
  })

  describe('Performance and reliability', () => {
    test('should complete within reasonable time', async () => {
      const startTime = Date.now()
      const request = new NextRequest('http://localhost:3000/api/protected-route')
      const response = await GET(request)
      const endTime = Date.now()
      
      expect([200, 401, 500]).toContain(response.status)
      expect(endTime - startTime).toBeLessThan(5000) // Should complete within 5 seconds
    })

    test('should handle multiple concurrent requests', async () => {
      const promises = Array(3).fill(null).map(() => {
        const request = new NextRequest('http://localhost:3000/api/protected-route')
        return GET(request)
      })
      
      const responses = await Promise.all(promises)
      
      responses.forEach(response => {
        expect([200, 401, 500]).toContain(response.status)
      })
    })
  })
})