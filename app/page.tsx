"use client";

import { useState } from "react";
import { Sofa, Upload } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";
import SceneStudio from "@/components/SceneStudio";

export default function Home() {
  const [legImageUrl, setLegImageUrl] = useState<string>("");

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg-base)" }}>
      {/* ── Sidebar ── */}
      <aside
        className="w-72 flex-shrink-0 flex flex-col border-r sticky top-0 h-screen"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
      >
        {/* Logo */}
        <div className="px-6 pt-8 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-7 h-7 rounded flex items-center justify-center text-sm"
              style={{ background: "linear-gradient(135deg, #D4892A, #7A4A12)" }}
            >
              ◈
            </div>
            <span className="font-display text-lg font-medium" style={{ color: "var(--text-primary)" }}>
              Ahşap Ayak
            </span>
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Görsel Pazarlama Aracı
          </p>
        </div>

        {/* Ürün Fotoğrafı */}
        <div className="px-6 py-5 border-b" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2 mb-3">
            <Upload size={13} style={{ color: "var(--wood-light)" }} />
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
              Ürün Fotoğrafı
            </label>
          </div>

          <ImageUpload
            label="Ahşap ayak fotoğrafını yükleyin"
            sublabel="PNG · JPG · WEBP"
            onUpload={(url) => setLegImageUrl(url)}
            currentUrl={legImageUrl}
            onRemove={() => setLegImageUrl("")}
            small
          />

          {legImageUrl && (
            <div className="mt-2 flex items-center gap-1.5 text-xs" style={{ color: "#4CAF50" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              Fotoğraf hazır
            </div>
          )}
        </div>

        {/* Sahne info */}
        <div className="px-6 py-5 flex-1">
          <div
            className="flex items-center gap-3 p-3 rounded-lg"
            style={{ background: "rgba(212,137,42,0.08)", border: "1px solid rgba(212,137,42,0.2)" }}
          >
            <Sofa size={18} style={{ color: "var(--wood-light)" }} />
            <div>
              <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Sahne Oluştur</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Gemini 3.1 Flash Image
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t" style={{ borderColor: "var(--border)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Powered by fal.ai</p>
        </div>
      </aside>

      {/* ── Ana İçerik ── */}
      <main className="flex-1 overflow-y-auto">
        {!legImageUrl ? (
          <div className="flex flex-col items-center justify-center min-h-screen px-8 gap-8">
            <div className="text-center max-w-md">
              <div
                className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl"
                style={{ background: "linear-gradient(135deg, #D4892A20, #7A4A1220)", border: "1px solid #2E2720" }}
              >
                ◈
              </div>
              <h1 className="font-display text-4xl font-light mb-3" style={{ color: "var(--text-primary)" }}>
                Ahşap Ayak<br /><em>Görsel Aracı</em>
              </h1>
              <div className="wood-line mx-auto my-4" />
              <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                Başlamak için soldaki alandan ürün fotoğrafını yükleyin.
              </p>
              <div
                className="rounded-xl p-4 border text-left"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
              >
                <Sofa size={20} className="text-[#D4892A] mb-2" />
                <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Sahne Oluşturma</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                  Ahşap ayağı kanepe, koltuk, yemek masası ve daha fazla sahnede görselleştirin
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 max-w-5xl mx-auto">
            <SceneStudio legImageUrl={legImageUrl} />
          </div>
        )}
      </main>
    </div>
  );
}
