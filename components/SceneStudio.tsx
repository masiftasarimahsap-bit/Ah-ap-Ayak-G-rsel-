"use client";

import { useState } from "react";
import { Sofa, Wand2, Loader2, Download, Shuffle, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { fal, MODEL, type FalResult } from "@/lib/fal";
import { buildScenePrompt } from "@/lib/prompts";

const SCENES = [
  { id: "kanepe",       label: "Kanepe",           icon: "🛋️", desc: "Modern veya klasik kanepe" },
  { id: "koltuk",       label: "Koltuk / Berjer",   icon: "🪑", desc: "Tekli koltuk sahnesi" },
  { id: "yemek_masasi", label: "Yemek Masası",      icon: "🍽️", desc: "4 ayak, üstten açı" },
  { id: "sehpa",        label: "Sehpa / Orta Sehpa",icon: "☕", desc: "Salon ortası sehpa" },
  { id: "dresuar",      label: "Dresuar",            icon: "🪞", desc: "Yatak odası dresuar" },
  { id: "konsol",       label: "Konsol",             icon: "🚪", desc: "Koridor / giriş konsolu" },
];

const STYLES = [
  { id: "modern",       label: "Modern / Minimalist" },
  { id: "klasik",       label: "Klasik / Geleneksel" },
  { id: "skandinav",    label: "Skandinav" },
  { id: "endustriyel",  label: "Endüstriyel" },
  { id: "art_deco",     label: "Art Deco" },
];


interface GeneratedItem {
  id: string;
  sceneLabel: string;
  styleLabel: string;
  url: string;
  status: "loading" | "done" | "error";
}

interface SceneStudioProps {
  legImageUrl: string;
}

function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function downloadBlob(url: string, filename: string) {
  const res = await fetch(url);
  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(blobUrl);
}

export default function SceneStudio({ legImageUrl }: SceneStudioProps) {
  const [selectedScene, setSelectedScene] = useState<string>("random");
  const [selectedStyle, setSelectedStyle] = useState<string>("random");
  const [count, setCount] = useState<number>(1);
  const [items, setItems] = useState<GeneratedItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const generate = async () => {
    if (!legImageUrl) {
      toast.error("Önce ahşap ayak fotoğrafı yükleyin");
      return;
    }

    setIsGenerating(true);
    setProgress(0);

    // Her slot için sahne/stil belirle
    const slots = Array.from({ length: count }, (_, i) => {
      const scene = selectedScene === "random" ? randomPick(SCENES) : SCENES.find(s => s.id === selectedScene)!;
      const style = selectedStyle === "random" ? randomPick(STYLES) : STYLES.find(s => s.id === selectedStyle)!;
      return { id: String(Date.now() + i), sceneLabel: scene.label, styleLabel: style.label };
    });

    setItems(slots.map(s => ({ ...s, url: "", status: "loading" })));

    let done = 0;
    for (const slot of slots) {
      try {
        const result = await fal.subscribe(MODEL, {
          input: {
            prompt: buildScenePrompt(slot.sceneLabel, slot.styleLabel, 15, "doğal ahşap"),
            image_urls: [legImageUrl],
            num_images: 1,
            output_format: "jpeg",
            safety_tolerance: "2",
            aspect_ratio: "4:3",
            resolution: "2K",
            limit_generations: true,
          },
        }) as FalResult;

        const url = result?.data?.images?.[0]?.url;
        if (!url) throw new Error("URL alınamadı");

        setItems(prev => prev.map(it => it.id === slot.id ? { ...it, url, status: "done" } : it));
        toast.success(`${slot.sceneLabel} tamamlandı`);
      } catch {
        setItems(prev => prev.map(it => it.id === slot.id ? { ...it, status: "error" } : it));
        toast.error(`${slot.sceneLabel} başarısız`);
      }
      done++;
      setProgress(Math.round((done / count) * 100));
    }

    setIsGenerating(false);
  };

  const downloadAll = async () => {
    const done = items.filter(it => it.status === "done");
    for (let i = 0; i < done.length; i++) {
      const item = done[i];
      await downloadBlob(
        item.url,
        `ahsap-ayak-${item.sceneLabel}-${item.styleLabel}-${i + 1}.jpeg`.replace(/\s+\/+/g, "-").toLowerCase()
      );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Sofa size={18} className="text-[#D4892A]" />
          <h2 className="font-display text-2xl text-[#F5F0E8] font-medium">Kullanım Alanı Sahneleme</h2>
        </div>
        <div className="wood-line" />
        <p className="text-sm text-[#5A4E3C] mt-2">Ahşap ayağı gerçekçi mobilya sahnelerinde görselleştirin</p>
      </div>

      {/* Kontroller */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Sahne seçimi */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-[#A09070] uppercase tracking-wider">Sahne</label>
          <div className="space-y-1.5">
            {/* Rastgele seçenek */}
            <button
              onClick={() => setSelectedScene("random")}
              className={`w-full flex items-center gap-3 p-2.5 rounded-lg border text-left transition-all
                          ${selectedScene === "random"
                            ? "border-[#D4892A] bg-[#D4892A]/10"
                            : "border-[#2E2720] bg-[#1C1814] hover:border-[#4A3A28]"}`}
            >
              <Shuffle size={15} className={selectedScene === "random" ? "text-[#D4892A]" : "text-[#5A4E3C]"} />
              <span className={`text-sm font-medium ${selectedScene === "random" ? "text-[#D4892A]" : "text-[#A09070]"}`}>
                Rastgele
              </span>
            </button>
            {SCENES.map(scene => (
              <button
                key={scene.id}
                onClick={() => setSelectedScene(scene.id)}
                className={`w-full flex items-center gap-3 p-2.5 rounded-lg border text-left transition-all
                            ${selectedScene === scene.id
                              ? "border-[#D4892A] bg-[#D4892A]/10"
                              : "border-[#2E2720] bg-[#1C1814] hover:border-[#4A3A28]"}`}
              >
                <span className="text-base leading-none">{scene.icon}</span>
                <span className={`text-sm font-medium ${selectedScene === scene.id ? "text-[#D4892A]" : "text-[#F5F0E8]"}`}>
                  {scene.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Stil seçimi */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-[#A09070] uppercase tracking-wider">Stil</label>
          <div className="space-y-1.5">
            <button
              onClick={() => setSelectedStyle("random")}
              className={`w-full flex items-center gap-3 p-2.5 rounded-lg border text-left transition-all
                          ${selectedStyle === "random"
                            ? "border-[#D4892A] bg-[#D4892A]/10"
                            : "border-[#2E2720] bg-[#1C1814] hover:border-[#4A3A28]"}`}
            >
              <Shuffle size={15} className={selectedStyle === "random" ? "text-[#D4892A]" : "text-[#5A4E3C]"} />
              <span className={`text-sm font-medium ${selectedStyle === "random" ? "text-[#D4892A]" : "text-[#A09070]"}`}>
                Rastgele
              </span>
            </button>
            {STYLES.map(style => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`w-full flex items-center gap-3 p-2.5 rounded-lg border text-left transition-all
                            ${selectedStyle === style.id
                              ? "border-[#D4892A] bg-[#D4892A]/10"
                              : "border-[#2E2720] bg-[#1C1814] hover:border-[#4A3A28]"}`}
              >
                <span className={`text-sm font-medium ${selectedStyle === style.id ? "text-[#D4892A]" : "text-[#F5F0E8]"}`}>
                  {style.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Fotoğraf sayısı + Oluştur */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[#A09070] uppercase tracking-wider">
              Fotoğraf Sayısı
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCount(c => Math.max(1, c - 1))}
                disabled={count <= 1}
                className="w-10 h-10 rounded-lg border border-[#2E2720] bg-[#1C1814]
                           flex items-center justify-center text-[#A09070]
                           hover:border-[#4A3A28] hover:text-[#F5F0E8]
                           disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <Minus size={14} />
              </button>
              <input
                type="number"
                min={1}
                max={50}
                value={count}
                onChange={e => {
                  const val = parseInt(e.target.value) || 1;
                  setCount(Math.min(50, Math.max(1, val)));
                }}
                className="flex-1 h-10 bg-[#1C1814] border border-[#2E2720] rounded-lg
                           text-center text-[#F5F0E8] font-bold text-lg outline-none
                           focus:border-[#D4892A] transition-colors
                           [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none
                           [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                onClick={() => setCount(c => Math.min(50, c + 1))}
                disabled={count >= 50}
                className="w-10 h-10 rounded-lg border border-[#2E2720] bg-[#1C1814]
                           flex items-center justify-center text-[#A09070]
                           hover:border-[#4A3A28] hover:text-[#F5F0E8]
                           disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <Plus size={14} />
              </button>
            </div>
            <p className="text-xs text-[#5A4E3C]">Maksimum 50 fotoğraf</p>
          </div>

          {/* Özet */}
          <div className="bg-[#141210] border border-[#2E2720] rounded-lg px-4 py-3 space-y-1">
            <p className="text-xs text-[#5A4E3C]">Oluşturulacak</p>
            <p className="text-sm text-[#F5F0E8] font-medium">
              {count} fotoğraf
            </p>
            <p className="text-xs text-[#5A4E3C]">
              {selectedScene === "random" ? "Rastgele sahne" : SCENES.find(s => s.id === selectedScene)?.label}
              {" · "}
              {selectedStyle === "random" ? "Rastgele stil" : STYLES.find(s => s.id === selectedStyle)?.label}
            </p>
          </div>

          {/* Progress */}
          {isGenerating && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-[#A09070]">
                <span>Üretiliyor...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 bg-[#1C1814] rounded-full overflow-hidden">
                <div className="h-full progress-bar rounded-full" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          <button
            onClick={generate}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg
                       font-body font-medium text-sm transition-all
                       bg-[#D4892A] hover:bg-[#C07820] text-[#0C0A08]
                       disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
            {isGenerating ? `Üretiliyor... (${progress}%)` : `${count} Fotoğraf Oluştur`}
          </button>

          {items.some(it => it.status === "done") && !isGenerating && (
            <button
              onClick={downloadAll}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg
                         border border-[#2E2720] hover:border-[#4A3A28] text-[#A09070]
                         hover:text-[#F5F0E8] text-sm transition-all"
            >
              <Download size={14} />
              Tümünü İndir
            </button>
          )}
        </div>
      </div>

      {/* Sonuçlar grid */}
      {items.length > 0 && (
        <div>
          <label className="block text-xs font-medium text-[#A09070] uppercase tracking-wider mb-3">
            Oluşturulan Görseller ({items.filter(it => it.status === "done").length}/{items.length})
          </label>
          <div className={`grid gap-4 ${items.length === 1 ? "grid-cols-1 max-w-lg" : items.length <= 2 ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-3"}`}>
            {items.map((item, i) => (
              <div key={item.id} className="result-card bg-[#1C1814] border border-[#2E2720] rounded-lg overflow-hidden">
                {item.status === "loading" ? (
                  <div className="w-full aspect-video skeleton" />
                ) : item.status === "error" ? (
                  <div className="w-full aspect-video bg-[#1C1814] flex items-center justify-center text-red-400 text-xs">
                    Oluşturulamadı
                  </div>
                ) : (
                  <img src={item.url} alt={item.sceneLabel} className="w-full aspect-video object-cover" />
                )}
                <div className="px-3 py-2 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#F5F0E8]">{item.sceneLabel}</p>
                    <p className="text-xs text-[#5A4E3C]">{item.styleLabel}</p>
                  </div>
                  {item.status === "done" && (
                    <button
                      onClick={() => downloadBlob(
                        item.url,
                        `ahsap-ayak-${item.sceneLabel}-${i + 1}.jpeg`.replace(/[\s/]+/g, "-").toLowerCase()
                      )}
                      className="text-xs text-[#D4892A] hover:text-[#F5A840] border border-[#2E2720]
                                 hover:border-[#D4892A] rounded px-2 py-1 transition-all"
                    >
                      İndir
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
