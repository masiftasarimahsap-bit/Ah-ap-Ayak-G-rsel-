"use client";

import { fal } from "@fal-ai/client";

fal.config({ proxyUrl: "/api/fal" });

export { fal };

export const MODEL = "fal-ai/nano-banana-2/edit";

export interface FalResult {
  data: {
    images: Array<{ url: string; width?: number; height?: number }>;
    description?: string;
  };
}
