import { NextRequest } from "next/server";

const FAL_KEY = process.env.FAL_KEY!;

async function handler(req: NextRequest) {
  try {
    const FAL_KEY = process.env.FAL_KEY;
    console.log("[fal proxy] FAL_KEY mevcut:", !!FAL_KEY, "| uzunluk:", FAL_KEY?.length);

    const targetUrl = req.headers.get("x-fal-target-url");
    console.log("[fal proxy] targetUrl:", targetUrl);
    if (!targetUrl) {
      return new Response("Missing x-fal-target-url header", { status: 400 });
    }
    if (!FAL_KEY) {
      return new Response("FAL_KEY eksik — .env.local kontrol edin", { status: 500 });
    }

    // Body'yi buffer olarak oku — streaming yerine daha güvenilir
    const bodyBuffer =
      req.method !== "GET" && req.method !== "HEAD"
        ? await req.arrayBuffer()
        : undefined;

    const headers: Record<string, string> = {
      Authorization: `Key ${FAL_KEY}`,
    };
    console.log("[fal proxy] fal.ai'ye istek gönderiliyor:", req.method, targetUrl);

    // Content-Type'ı koru (multipart boundary dahil)
    const contentType = req.headers.get("content-type");
    if (contentType) headers["Content-Type"] = contentType;

    const response = await fetch(targetUrl, {
      method: req.method,
      headers,
      body: bodyBuffer ? Buffer.from(bodyBuffer) : undefined,
    });

    const resHeaders = new Headers();
    response.headers.forEach((value, key) => {
      if (key !== "content-encoding" && key !== "transfer-encoding") {
        resHeaders.set(key, value);
      }
    });

    console.log("[fal proxy] fal.ai yanıtı:", response.status, response.statusText);
    const responseBody = await response.arrayBuffer();
    return new Response(responseBody, {
      status: response.status,
      headers: resHeaders,
    });
  } catch (err) {
    console.error("[fal proxy error]", err);
    return new Response(
      JSON.stringify({ error: String(err) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export const GET  = handler;
export const POST = handler;
export const PUT  = handler;
