import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    // Try pinging the database
    const { error } = await supabase.from("inquiries").select("count", { count: "exact", head: true });

    // Note: If the table doesn't exist yet, Supabase returns error.code 'PGRST205' or 404,
    // which still proves the connection and API keys are valid!
    const isConnected = !error || error.code === "PGRST205" || error.code === "42P01";

    return NextResponse.json({
      status: "ok",
      backend: "healthy",
      database: isConnected ? "connected" : "error",
      dbMessage: error ? error.message : "Table ready",
      timestamp: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        status: "error",
        backend: "healthy",
        database: "unreachable",
        error: message,
      },
      { status: 500 }
    );
  }
}
