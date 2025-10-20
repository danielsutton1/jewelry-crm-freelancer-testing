// CHALLENGE 2: Fixed API route for communications
// This file should contain your fixed API route code

import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  CommunicationsSuccessResponse,
  CommunicationsErrorResponse,
} from "./types";

// TODO: Fix the API route here
// You need to:
// 1. Fix the query to work with the new relationships
// 2. Add proper error handling
// 3. Add proper TypeScript types
// 4. Add data validation

// SOLUTION:

export async function GET(
  request: NextRequest
): Promise<
  NextResponse<CommunicationsSuccessResponse | CommunicationsErrorResponse>
> {
  try {
    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("communications")
      .select(
        `
        id,
        message,
        created_at,
        updated_at,
        sender:sender_id(id, name, email),
        recipient:recipient_id(id, name, email)
      `
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        {
          success: false,
          error: error.message,
          code: "DATABASE_ERROR",
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          success: false,
          error: "No data returned from database",
          code: "NO_DATA",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data,
        count: data.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Unexpected error fetching communications:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        code: "INTERNAL_ERROR",
      },
      { status: 500 }
    );
  }
}
