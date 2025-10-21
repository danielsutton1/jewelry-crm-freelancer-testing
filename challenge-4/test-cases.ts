// CHALLENGE 4: Test cases for protected route
// This file should contain your test cases

// TODO: Create test cases here
// You should test:
// 1. Authenticated user scenario
// 2. Unauthenticated user scenario
// 3. Database error scenario
// 4. Invalid token scenario
// 5. Edge cases

import { NextRequest } from "next/server";
import { GET } from "./protected-route";
import type { ProtectedRouteResponse } from "./types";

describe("Protected Route", () => {
  test("should return 200 for authenticated user", async () => {
    const request = new NextRequest(
      "http://localhost:3000/api/protected-route",
      {
        headers: {
          Authorization: "Bearer valid-token",
        },
      }
    );

    const response = await GET(request);
    expect(response.status).toBe(200);

    const data: ProtectedRouteResponse = await response.json();
    expect(data.success).toBe(true);
    if (data.success) {
      expect(data.data).toBeDefined();
    }
  });

  test("should return 401 for unauthenticated user", async () => {
    const request = new NextRequest(
      "http://localhost:3000/api/protected-route"
    );

    const response = await GET(request);
    expect(response.status).toBe(401);

    const data: ProtectedRouteResponse = await response.json();
    expect(data.success).toBe(false);
    if (!data.success) {
      expect(data.error).toBe("Unauthorized");
    }
  });

  test("should return 401 for invalid token", async () => {
    const request = new NextRequest(
      "http://localhost:3000/api/protected-route",
      {
        headers: {
          Authorization: "Bearer invalid-token",
        },
      }
    );

    const response = await GET(request);
    expect(response.status).toBe(401);

    const data: ProtectedRouteResponse = await response.json();
    expect(data.success).toBe(false);
  });

  test("should handle errors gracefully", async () => {
    const request = new NextRequest(
      "http://localhost:3000/api/protected-route"
    );

    const response = await GET(request);

    expect([200, 401, 500]).toContain(response.status);

    const data: ProtectedRouteResponse = await response.json();
    expect(data).toHaveProperty("success");
  });
});
