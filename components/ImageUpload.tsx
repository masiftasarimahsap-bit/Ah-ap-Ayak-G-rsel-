"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface ImageUploadProps {
  label: string;
  sublabel?: string;
  onUpload: (dataUrl: string, file: File) => void;
  currentUrl?: string;
  onRemove?: () => void;
  accept?: Record<string, string[]>;
  small?: boolean;
}

export default function ImageUpload({
  label,
  sublabel,
  onUpload,
  currentUrl,
  onRemove,
  accept = { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
  small = false,
}: ImageUploadProps) {
  const [processing, setProcessing] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setProcessing(true);
      try {
        // FileReader ile base64 data URI'ye çevir — herhangi bir format çalışır
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        onUpload(dataUrl, file);
        toast.success("Görsel hazır");
      } catch {
        toast.error("Görsel okunamadı");
      } finally {
        setProcessing(false);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxFiles: 1,
    disabled: processing,
  });

  if (currentUrl) {
    return (
      <div className="relative group">
        <img
          src={currentUrl}
          alt={label}
          className={`w-full object-contain rounded-lg border border-[#2E2720] bg-[#141210] ${
            small ? "max-h-32" : "max-h-64"
          }`}
        />
        {onRemove && (
          <button
            onClick={onRemove}
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity
                       bg-[#1C1814] border border-[#2E2720] rounded-full p-1
                       hover:border-red-500 hover:text-red-400 text-[#A09070]"
          >
            <X size={14} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`border border-dashed rounded-lg cursor-pointer transition-all
                  ${isDragActive ? "drop-zone-active" : "border-[#2E2720] hover:border-[#4A3A28]"}
                  ${small ? "p-4" : "p-8"}
                  ${processing ? "opacity-50 cursor-wait" : ""}
                  bg-[#141210] text-center`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3">
        {processing ? (
          <div className="w-8 h-8 border-2 border-[#D4892A] border-t-transparent rounded-full animate-spin" />
        ) : (
          <div
            className={`rounded-full bg-[#1C1814] border border-[#2E2720] flex items-center justify-center
                        ${small ? "w-10 h-10" : "w-14 h-14"}`}
          >
            {isDragActive ? (
              <ImageIcon size={small ? 18 : 22} className="text-[#D4892A]" />
            ) : (
              <Upload size={small ? 18 : 22} className="text-[#A09070]" />
            )}
          </div>
        )}
        <div>
          <p className={`font-body font-medium text-[#F5F0E8] ${small ? "text-sm" : "text-base"}`}>
            {processing ? "Okunuyor..." : isDragActive ? "Bırakın" : label}
          </p>
          {sublabel && !processing && (
            <p className="text-xs text-[#5A4E3C] mt-1">{sublabel}</p>
          )}
        </div>
      </div>
    </div>
  );
}
