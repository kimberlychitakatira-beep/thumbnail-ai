import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();
    if (!topic) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY || "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 500,
        messages: [
          {
            role: "user",
            content: `Generate exactly 5 YouTube video title options for this topic: "${topic}". Rules: Each title must be under 70 characters. Use curiosity gaps, specific numbers, or emotional hooks. Make them clickable but not misleading. Respond with ONLY a JSON array of 5 strings. No explanation. No markdown. Just the array.`,
          },
        ],
      }),
    });

    const data = await response.json();
    const text = data.content?.[0]?.text || "[]";

    let titles;
    try {
      titles = JSON.parse(text.replace(/```json|```/g, "").trim());
    } catch {
      titles = [
        `${topic} — The Complete Guide`,
        `I Tested ${topic} for 30 Days — Here's What Happened`,
        `${topic}: What Nobody Tells You`,
        `Why ${topic} Changes Everything in 2026`,
        `The Truth About ${topic}`,
      ];
    }

    return NextResponse.json({ titles: titles.slice(0, 5) });
  } catch (error) {
    console.error("Title generation error:", error);
    return NextResponse.json({
      titles: [
        "Title generation unavailable — type your own title",
      ],
    });
  }
}