import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

// Helper to compress and resize image using canvas to prevent localStorage QuotaExceededError
export function compressImage(
  file: File,
  maxWidth = 1000,
  maxHeight = 1000,
  quality = 0.6,
): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Using "image/jpeg" to ensure compression works (PNG format does not support canvas quality argument)
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = () => {
        resolve(e.target?.result as string); // fallback to original reader output on error
      };
      img.src = e.target?.result as string;
    };
    reader.onerror = () => {
      resolve("");
    };
    reader.readAsDataURL(file);
  });
}

// REUSABLE IMAGE DIRECT UPLOAD & PREVIEW COMPONENT
export interface ImageUploadFieldProps {
  value: string;
  onChange: (val: string) => void;
  label: string;
  placeholder?: string;
  onSelectFromLibrary: () => void;
  id?: string;
}

export function ImageUploadField({
  value,
  onChange,
  label,
  placeholder = "Masukkan URL Gambar atau unggah...",
  onSelectFromLibrary,
  id,
}: ImageUploadFieldProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar!");
      return;
    }
    setError(null);
    try {
      setError("Mengompres gambar...");
      const compressedBase64 = await compressImage(file);
      onChange(compressedBase64);
      setError(null);
    } catch (err) {
      setError("Gagal memperkecil dan mengunggah gambar.");
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const inputId = `file-upload-${id || Math.random().toString(36).substring(7)}`;

  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
        {label}
      </label>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Drag & Drop Zone + Preview */}
        <div className="md:col-span-7">
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById(inputId)?.click()}
            className={`border border-dashed rounded-xl p-3 text-center cursor-pointer transition-all flex items-center gap-3 relative overflow-hidden h-[74px] ${
              dragActive
                ? "border-emerald-500 bg-emerald-500/5"
                : "border-slate-800 hover:border-slate-750 bg-slate-950/40 hover:bg-slate-950/80"
            }`}
          >
            <input
              id={inputId}
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="hidden"
            />

            {/* Image Preview */}
            <div className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex-shrink-0 flex items-center justify-center overflow-hidden">
              {value &&
              (value.startsWith("data:") ||
                value.startsWith("http") ||
                value.startsWith("/")) ? (
                <img
                  src={value}
                  alt="Pratinjau"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-5 h-5 text-slate-600" />
              )}
            </div>

            <div className="text-left flex-1 min-w-0">
              <p className="text-[11px] font-bold text-slate-200 truncate">
                {value ? "Gambar Terpilih" : "Seret & Letakkan Foto"}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2 leading-tight">
                {value
                  ? "Klik / seret foto lain untuk mengganti"
                  : "Klik untuk telusuri atau seret foto ke sini"}
              </p>
            </div>
          </div>
        </div>

        {/* URL Input & Library Select */}
        <div className="md:col-span-5 flex flex-col justify-between gap-1.5">
          <div className="flex gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 placeholder-slate-700 truncate"
            />
            <button
              type="button"
              onClick={onSelectFromLibrary}
              className="px-3 bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 font-bold rounded-xl border border-slate-750 transition-colors cursor-pointer whitespace-nowrap"
              title="Pilih dari Perpustakaan Media"
            >
              Pustaka
            </button>
          </div>

          <p className="text-[9px] text-slate-500 leading-tight">
            *Otomatis dikonversi ke Base64 & disimpan ke database publik.
          </p>
        </div>
      </div>
      {error && <p className="text-[10px] text-red-400 font-mono">{error}</p>}
    </div>
  );
}
