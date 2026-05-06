import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { property_id, user_id, viewing_date, viewing_time, notes } = body;

    if (!property_id || !viewing_date || !viewing_time) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl) {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = createClient();
      const { data, error } = await supabase
        .from("bookings")
        .insert([{ property_id, user_id, viewing_date, viewing_time, notes, status: "pending" }])
        .select()
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ booking: data }, { status: 201 });
    }

    return NextResponse.json({
      booking: { id: "mock-" + Date.now(), property_id, viewing_date, viewing_time, status: "pending" },
      message: "Booking scheduled (mock mode)",
    }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const user_id = searchParams.get("user_id");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (supabaseUrl && user_id) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = createClient();
    const { data, error } = await supabase
      .from("bookings")
      .select("*, properties(*)")
      .eq("user_id", user_id)
      .order("viewing_date", { ascending: true });
    if (!error) return NextResponse.json({ bookings: data });
  }

  return NextResponse.json({ bookings: [], message: "Supabase not configured" });
}
