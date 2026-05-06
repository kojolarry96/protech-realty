import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, property_type, bedrooms, bathrooms, area_sqft, location, region, listing_type, amenities } = body;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // Return realistic mock score
      const baseScore = 70 + Math.floor(Math.random() * 25);
      const factors = [
        `${region} is a ${baseScore > 85 ? "prime" : "growing"} market area`,
        `${bedrooms}-bedroom ${property_type}s in this area average ₵${(2000 + Number(bedrooms) * 500).toLocaleString()}`,
        `Property ${baseScore > 80 ? "is well-priced relative to market" : "may be slightly above market rate"}`,
      ];
      return NextResponse.json({
        score: baseScore,
        estimated_market_price: 2000 + Number(bedrooms) * 500,
        recommendation: baseScore > 85 ? "Excellent deal — price is competitive" : baseScore > 70 ? "Fair pricing for this area" : "Consider adjusting price",
        factors,
        source: "mock",
      });
    }

    const { OpenAI } = await import("openai");
    const openai = new OpenAI({ apiKey });

    const prompt = `You are a Ghana real estate pricing expert. Analyze this property and provide a JSON price score.

Property: ${title}
Type: ${property_type}, ${bedrooms} bed, ${bathrooms} bath, ${area_sqft} sqft
Location: ${location}, ${region}, Ghana
Listing: ${listing_type}
Amenities: ${amenities?.join(", ")}

Respond ONLY with valid JSON:
{
  "score": <0-100 where 100=best deal>,
  "estimated_market_price": <number in GHS>,
  "recommendation": "<one sentence>",
  "factors": ["<factor1>", "<factor2>", "<factor3>"]
}`;

    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_tokens: 300,
    });

    const result = JSON.parse(res.choices[0].message.content ?? "{}");
    return NextResponse.json({ ...result, source: "openai" });
  } catch (err) {
    console.error("Price score error:", err);
    return NextResponse.json({ error: "Failed to generate score" }, { status: 500 });
  }
}
