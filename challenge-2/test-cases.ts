// CHALLENGE 2: Test cases for communications API
// This file should contain your test cases

// TODO: Create test cases here
// You should test:
// 1. Valid API request
// 2. Database connection error
// 3. Empty result set
// 4. Invalid query parameters
// 5. Edge cases

import { NextRequest } from "next/server";
import { GET } from "./api-route";
import type { CommunicationsResponse } from "./types";

describe("Communications API", () => {
  // Test 1: Valid request returns communications with user data
  test("should return communications with sender and recipient names", async () => {
    const request = new NextRequest("http://localhost:3000/api/communications");
    const response = await GET(request);

    expect(response.status).toBe(200);

    const data: CommunicationsResponse = await response.json();

    expect(data.success).toBe(true);
    if (data.success) {
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.count).toBeGreaterThanOrEqual(0);

      // Verify structure if data exists
      if (data.data.length > 0) {
        const firstComm = data.data[0];
        expect(firstComm).toHaveProperty("id");
        expect(firstComm).toHaveProperty("message");
        expect(firstComm).toHaveProperty("sender");
        expect(firstComm).toHaveProperty("recipient");

        // Verify user relationships are populated
        if (firstComm.sender) {
          expect(firstComm.sender).toHaveProperty("id");
          expect(firstComm.sender).toHaveProperty("name");
          expect(firstComm.sender).toHaveProperty("email");
        }
        if (firstComm.recipient) {
          expect(firstComm.recipient).toHaveProperty("id");
          expect(firstComm.recipient).toHaveProperty("name");
          expect(firstComm.recipient).toHaveProperty("email");
        }
      }
    }
  });

  // Test 2: Empty result set returns empty array (not error)
  test("should return 200 with empty array when no communications exist", async () => {
    // This test assumes a clean database state
    const request = new NextRequest("http://localhost:3000/api/communications");
    const response = await GET(request);

    expect(response.status).toBe(200);

    const data: CommunicationsResponse = await response.json();

    expect(data.success).toBe(true);
    if (data.success) {
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.count).toBe(0);
    }
  });

  // Test 3: Verify data ordering (newest first)
  test("should return communications ordered by created_at desc", async () => {
    const request = new NextRequest("http://localhost:3000/api/communications");
    const response = await GET(request);

    const data: CommunicationsResponse = await response.json();

    if (data.success && data.data.length > 1) {
      const dates = data.data.map((c) => new Date(c.created_at).getTime());

      // Check if sorted descending (newest first)
      for (let i = 0; i < dates.length - 1; i++) {
        expect(dates[i]).toBeGreaterThanOrEqual(dates[i + 1]);
      }
    }
  });

  // Test 4: Verify TypeScript types
  test("should match TypeScript interface structure", async () => {
    const request = new NextRequest("http://localhost:3000/api/communications");
    const response = await GET(request);

    const data: CommunicationsResponse = await response.json();

    // Type checking is done at compile time, but we can verify runtime structure
    expect(data).toHaveProperty("success");

    if (data.success) {
      expect(data).toHaveProperty("data");
      expect(data).toHaveProperty("count");
    } else {
      expect(data).toHaveProperty("error");
      expect(data).toHaveProperty("code");
    }
  });
});
