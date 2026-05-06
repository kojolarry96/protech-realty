import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, property_type, bedrooms, bathrooms, area_sqft, location, region, amenities } = body;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      const ams = amenities?.slice(0, 3).join(", ") || "premium facilities";
      const mock = `This stunning ${bedrooms}-bedroom ${property_type} located in ${location}, ${region} offers the perfect blend of modern comfort and Ghanaian style. Featuring ${bathrooms} bathroom${bathrooms > 1 ? "s" : ""} and ${area_sqft ? `${Number(area_sqft).toLocaleString()} sqft` : "generous"} of living space, the property is equipped with ${ams}. Ideally situated for professionals and families looking for quality living in one of Ghana's most sought-after locations. Don't miss this exceptional opportunity.`;
      return NextResponse.json({ description: mock, source: "mock" });
    }

    const { OpenAI } = await import("openai");
    const openai = new OpenAI({ apiKey });

    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{
        role: "user",
        content: `Write a compelling 2-3 sentence real estate property description for a Ghana listing. 
Property: ${title}, ${bedrooms}-bed ${property_type}, ${location}, ${region}. 
Amenities: ${amenities?.join(", ")}. Be professional, enthusiastic, and specific to the Ghanaian market.`
      }],
      max_tokens: 200,
    });

    return NextResponse.json({ description: res.choices[0].message.content, source: "openai" });
  } catch {
    return NextResponse.json({ error: "Failed to generate description" }, { status: 500 });
  }
}
