// CHALLENGE 4: Fixed protected API route
// This file should contain your fixed API route code

import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ProtectedRouteResponse } from "./types";

// TODO: Fix the protected route here
// You need to:
// 1. Handle undefined user properly
// 2. Add proper error handling
// 3. Return appropriate HTTP status codes
// 4. Add TypeScript types
// 5. Add logging for debugging

export async function GET(
  request: NextRequest
): Promise<NextResponse<ProtectedRouteResponse>> {
  try {
    const supabase = await createSupabaseServerClient();

    const userResponse = await supabase.auth.getUser();

    if (userResponse.error) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid token",
        },
        { status: 401 }
      );
    }

    if (!userResponse.data.user) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const userDataResponse = await supabase
      .from("user_data")
      .select("*")
      .eq("user_id", userResponse.data.user.id);

    if (userDataResponse.error) {
      return NextResponse.json(
        {
          success: false,
          error: `Database error: ${userDataResponse.error.message}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: (userDataResponse.data ?? []).map((i) => ({
          ...i,
          data: typeof i.data === "string" ? JSON.parse(i.data) : i.data,
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}
