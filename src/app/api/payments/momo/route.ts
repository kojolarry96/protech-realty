import { NextRequest, NextResponse } from "next/server";

/**
 * Mobile Money Payment Route
 * Supports: MTN Mobile Money, Vodafone Cash, AirtelTigo Money
 * 
 * Production integration: Replace the mock response with the actual
 * Hubtel, Korba, or Paystack Ghana SDK calls.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, phone, provider, property_id, customer_name } = body;

    if (!amount || !phone || !provider) {
      return NextResponse.json({ error: "Missing required fields: amount, phone, provider" }, { status: 400 });
    }

    // Validate phone format
    const phoneRegex = /^(0[2-5][0-9]{8}|233[2-5][0-9]{8})$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
      return NextResponse.json({ error: "Invalid Ghana mobile number" }, { status: 400 });
    }

    const providerNames: Record<string, string> = {
      mtn: "MTN Mobile Money",
      vodafone: "Vodafone Cash",
      airteltigo: "AirtelTigo Money",
    };

    // TODO: Replace with real MoMo provider SDK
    // Example Hubtel integration:
    // const hubtel = require('hubtel-payment');
    // const result = await hubtel.initPayment({ amount, phone, clientId, clientSecret });

    // Mock successful initiation
    const reference = `PTR-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    // Log transaction attempt
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl) {
      try {
        const { createClient } = await import("@/lib/supabase/server");
        const supabase = createClient();
        await supabase.from("transactions").insert([{
          property_id,
          amount,
          currency: "GHS",
          payment_method: "mobile_money",
          momo_provider: provider,
          status: "pending",
        }]);
      } catch { /* non-critical */ }
    }

    return NextResponse.json({
      success: true,
      reference,
      provider: providerNames[provider] ?? provider,
      message: `Payment prompt sent to ${phone}. Please approve on your ${providerNames[provider]} app.`,
      status: "pending",
      // In production: poll this endpoint or use webhook to confirm
      poll_url: `/api/payments/momo/status?ref=${reference}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
