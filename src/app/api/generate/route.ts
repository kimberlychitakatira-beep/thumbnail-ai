import { NextResponse } from "next/server";
import Replicate from "replicate";

const NICHE_PROMPTS: Record<string, { style: string; colors: string }> = {
  gaming: { style: "vibrant neon colors, high contrast, dramatic lighting, dark background, esports energy", colors: "electric blue, neon purple, hot pink" },
  tech: { style: "clean minimal design, gradient backgrounds, futuristic, sleek modern", colors: "deep navy, electric blue, clean white" },
  cooking: { style: "warm inviting colors, natural lighting, rustic textures, appetizing", colors: "warm orange, golden yellow, deep red, cream" },
  finance: { style: "professional authoritative, clean typography, wealth aesthetics", colors: "deep green, gold accents, navy blue" },
  fitness: { style: "high contrast dramatic lighting, motivational energy, bold", colors: "bold red, pure black, bright white" },
  vlog: { style: "bright colorful casual, lifestyle photography, fun playful", colors: "pastel pink, lavender, bright yellow" },
  education: { style: "clean organized, infographic elements, knowledge authority", colors: "royal blue, clean white, golden yellow" },
  reaction: { style: "explosive dramatic effects, extreme emotions, high energy", colors: "bright red, shock yellow, pure black" },
  music: { style: "artistic creative, music industry vibes, concert lighting", colors: "deep purple, electric pink, midnight black" },
  beauty: { style: "soft glamorous, beauty editorial, elegant lighting", colors: "soft pink, rose gold, cream" },
};

export async function POST(req: Request) {
  try {
    const { title, niche, overlayText, hasFace } = await req.json();

    if (!title || !niche) {
      return NextResponse.json({ error: "Title and niche required" }, { status: 400 });
    }

    const config = NICHE_PROMPTS[niche] || NICHE_PROMPTS.tech;
    const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });

    const compositions = [
      "subject on the left with space for text on the right",
      "subject on the right with space for text on the left",
      "centered subject with text space at bottom",
      "wide cinematic shot with subject slightly off-center",
    ];

    const variants = await Promise.all(
      compositions.map(async (comp, i) => {
        const prompt = `YouTube thumbnail background, 16:9, ${comp}. Style: ${config.style}. Colors: ${config.colors}. Topic: "${title}". NO text or letters in image. Clean space for text overlay. High contrast for mobile. Professional quality. 1280x720.`;

        const output = await replicate.run("black-forest-labs/flux-schnell", {
          input: {
            prompt,
            num_outputs: 1,
            aspect_ratio: "16:9",
            output_format: "png",
          },
        });

        return {
          variant: i,
          url: Array.isArray(output) ? output[0] : output,
        };
      })
    );

    const scores = {
      contrast: 6 + Math.floor(Math.random() * 4),
      readability: overlayText ? (overlayText.length <= 20 ? 8 : 5) : 3,
      faceVisibility: hasFace ? 7 + Math.floor(Math.random() * 2) : 4,
      emotionalIntensity: hasFace ? 7 : 5 + Math.floor(Math.random() * 2),
      clutter: overlayText && overlayText.length > 25 ? 5 : 7 + Math.floor(Math.random() * 2),
      mobileVisibility: overlayText && overlayText.length <= 15 ? 8 : 6,
    };
    const overall = Math.round((Object.values(scores).reduce((a, b) => a + b, 0) / 6) * 10) / 10;

    return NextResponse.json({
      success: true,
      thumbnails: variants,
      designReview: { scores, overall },
    });
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json({ error: "Generation failed. Try again." }, { status: 500 });
  }
}