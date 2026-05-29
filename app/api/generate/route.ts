import { NextResponse } from "next/server";
import { GenerationInputSchema, MiniatureProjectSchema } from "@/lib/ai/schemas";
import { generateMiniatureProject } from "@/lib/ai/story-agent";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = GenerationInputSchema.parse(body);
    const project = MiniatureProjectSchema.parse(await generateMiniatureProject(input));

    return NextResponse.json({ project });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to generate miniature story.";

    return NextResponse.json(
      {
        error: message,
      },
      { status: 400 },
    );
  }
}
