// =============================================================
// PROMPT ŞABLONLARI — fal-ai/nano-banana-2/edit (Gemini 3.1 Flash)
// Bu model image_urls dizisi + prompt ile çalışır.
// =============================================================

/**
 * Kullanım alanı sahneleme — referans ayağı mobilya sahnesine yerleştir
 */
export function buildScenePrompt(
  scene: string,
  style: string,
  heightCm: number,
  colorName: string
): string {
  return (
    `Using the wooden furniture leg shown in the image as a reference, ` +
    `create a photorealistic image of a complete ${scene} with four identical legs matching this exact leg design. ` +
    `The leg color (${colorName}), wood grain texture, shape, and finish must match the reference exactly. ` +
    `Interior style: ${style}. ` +
    `The ${scene} body, upholstery or surface should complement the legs. ` +
    `All four legs must be fully visible. ` +
    `Soft studio lighting, neutral background, high-end furniture catalog photography.`
  );
}
