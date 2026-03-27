import { NextRequest, NextResponse } from "next/server";
import { fal } from "@fal-ai/client";

fal.config({ credentials: process.env.FAL_KEY });

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 });
    }

    // fal.ai storage'a yükle — kalıcı URL alırız
    const uploaded = await fal.storage.upload(file);

    return NextResponse.json({ url: uploaded });
  } catch (err: unknown) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Yükleme başarısız" },
      { status: 500 }
    );
  }
}
