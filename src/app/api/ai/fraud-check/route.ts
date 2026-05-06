import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, price, listing_type, property_type, location, region, description, images_count = 0 } = body;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // Mock fraud analysis
      const flags: string[] = [];
      let risk_score = 5;
      if (price < 100 && listing_type === "sale") { flags.push("Unusually low sale price"); risk_score += 30; }
      if (!description || description.length < 50) { flags.push("Description is very short"); risk_score += 10; }
      if (images_count === 0) { flags.push("No images uploaded"); risk_score += 15; }
      if (images_count < 3) { flags.push("Very few property images"); risk_score += 5; }
      const risk_level = risk_score > 40 ? "high" : risk_score > 20 ? "medium" : "low";
      return NextResponse.json({
        risk_level,
        risk_score: Math.min(risk_score, 100),
        flags,
        recommendation: risk_level === "high" ? "Flag for manual review before publishing" : risk_level === "medium" ? "Request additional documentation" : "Safe to publish",
        source: "mock",
      });
    }

    const { OpenAI } = await import("openai");
    const openai = new OpenAI({ apiKey });

    const prompt = `You are a real estate fraud detection system for Ghana. Analyze this listing for fraud indicators and respond ONLY with JSON.

Listing: "${title}"
Price: ₵${price} (${listing_type})
Type: ${property_type} in ${location}, ${region}
Description: "${description}"
Images: ${images_count}

Respond ONLY with:
{
  "risk_level": "low" | "medium" | "high",
  "risk_score": <0-100>,
  "flags": ["<flag1>", ...],
  "recommendation": "<action>"
}`;

    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_tokens: 300,
    });

    const result = JSON.parse(res.choices[0].message.content ?? "{}");
    return NextResponse.json({ ...result, source: "openai" });
  } catch {
    return NextResponse.json({ error: "Fraud check failed" }, { status: 500 });
  }
}
