import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, property_id, buyer_email, listing_type } = body;

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json({
        session_id: "mock_session_" + Date.now(),
        url: "/properties?payment=success",
        message: "Stripe not configured — returning mock session",
      });
    }

    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(stripeKey, { apiVersion: "2024-04-10" as any });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [{
        price_data: {
          currency: "ghs",
          product_data: {
            name: `ProTech Realty — ${listing_type === "rent" ? "Rent Payment" : "Property Purchase"}`,
            description: `Property ID: ${property_id}`,
          },
          unit_amount: Math.round(amount * 100),
        },
        quantity: 1,
      }],
      mode: "payment",
      customer_email: buyer_email,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/properties/${property_id}`,
      metadata: { property_id, listing_type },
    });

    return NextResponse.json({ session_id: session.id, url: session.url });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
