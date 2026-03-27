import { fal } from "@fal-ai/client";

// fal.ai istemcisini yapılandır
fal.config({
  credentials: process.env.FAL_KEY,
});

export { fal };

// Ortak model ID'leri
export const FAL_MODELS = {
  // Görsel düzenleme (renk değiştirme) — image-to-image with instructions
  COLOR_EDIT: "fal-ai/flux-pro/kontext",

  // Outpainting / fill (boyut uzatma)
  SIZE_FILL: "fal-ai/flux-pro/v1/fill",

  // Sahne oluşturma — text-to-image with image reference
  SCENE_GEN: "fal-ai/flux-pro/v1",
} as const;

// Görsel URL'sini base64'e çevir (server-side)
export async function imageUrlToBase64(url: string): Promise<string> {
  const res = await fetch(url);
  const buffer = await res.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");
  const mimeType = res.headers.get("content-type") || "image/png";
  return `data:${mimeType};base64,${base64}`;
}
