import { NextRequest, NextResponse } from "next/server";
import { fal } from "@fal-ai/client";
import { buildScenePrompt } from "@/lib/prompts";

fal.config({ credentials: process.env.FAL_KEY });

const SCENE_MODEL = "fal-ai/flux-pro/kontext";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { imageUrl, scene, style, heightCm, colorName } = body;

    if (!imageUrl || !scene || !style) {
      return NextResponse.json(
        { error: "imageUrl, scene ve style gerekli" },
        { status: 400 }
      );
    }

    const prompt = buildScenePrompt(
      scene,
      style,
      heightCm ?? 15,
      colorName ?? "doğal ahşap"
    );

    const result = await fal.subscribe(SCENE_MODEL, {
      input: {
        prompt,
        image_url: imageUrl,
        guidance_scale: 3.5,
        num_images: 1,
        output_format: "jpeg",
        safety_tolerance: "2",
      },
    }) as { data: { images: Array<{ url: string }> } };

    const outputUrl = result?.data?.images?.[0]?.url;
    if (!outputUrl) {
      return NextResponse.json({ error: "Görsel üretilemedi" }, { status: 500 });
    }

    return NextResponse.json({ url: outputUrl, scene, style });
  } catch (err: unknown) {
    console.error("Scene generate error:", err);
    return NextResponse.json(
      { error: "Sahne oluşturma başarısız" },
      { status: 500 }
    );
  }
}
