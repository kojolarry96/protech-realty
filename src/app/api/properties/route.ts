import { NextRequest, NextResponse } from "next/server";
import { MOCK_PROPERTIES } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const listing_type = searchParams.get("listing_type");
  const property_type = searchParams.get("property_type");
  const region = searchParams.get("region");
  const min_price = searchParams.get("min_price");
  const max_price = searchParams.get("max_price");
  const verified_only = searchParams.get("verified_only") === "true";

  // Try Supabase first
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (supabaseUrl) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = createClient();
      let query = supabase.from("properties").select("*, property_images(*)").eq("status", "active");
      if (listing_type) query = query.eq("listing_type", listing_type);
      if (property_type) query = query.eq("property_type", property_type);
      if (region) query = query.eq("region", region);
      if (min_price) query = query.gte("price", Number(min_price));
      if (max_price) query = query.lte("price", Number(max_price));
      if (verified_only) query = query.eq("verification_status", "verified");
      const { data, error } = await query.order("created_at", { ascending: false });
      if (!error) return NextResponse.json({ properties: data, source: "supabase" });
    } catch { /* fall through to mock */ }
  }

  // Fall back to mock data
  let props = MOCK_PROPERTIES;
  if (listing_type) props = props.filter(p => p.listing_type === listing_type);
  if (property_type) props = props.filter(p => p.property_type === property_type);
  if (region) props = props.filter(p => p.region === region);
  if (min_price) props = props.filter(p => p.price >= Number(min_price));
  if (max_price) props = props.filter(p => p.price <= Number(max_price));
  if (verified_only) props = props.filter(p => p.verification_status === "verified");

  return NextResponse.json({ properties: props, source: "mock" });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const required = ["title", "price", "listing_type", "property_type", "location", "region"];
    for (const field of required) {
      if (!body[field]) return NextResponse.json({ error: `Missing field: ${field}` }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl) {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = createClient();
      const { data, error } = await supabase.from("properties").insert([{ ...body, status: "active", verification_status: "pending" }]).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ property: data }, { status: 201 });
    }

    return NextResponse.json({ property: { id: "mock-" + Date.now(), ...body }, message: "Mock: Supabase not configured" }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
