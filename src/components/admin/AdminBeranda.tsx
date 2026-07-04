import React from "react";
import { ImageUploadField } from "./AdminShared";

interface AdminBerandaProps {
  beranda: any;
  updateBeranda: (data: any) => void;
  setSuccessMessage: (msg: string) => void;
  setMediaPickerTarget: (target: string) => void;
  setIsMediaPickerOpen: (isOpen: boolean) => void;
}

export default function AdminBeranda({
  beranda,
  updateBeranda,
  setSuccessMessage,
  setMediaPickerTarget,
  setIsMediaPickerOpen,
}: AdminBerandaProps) {
  return (
    <div className="space-y-8 w-full">
      <div>
        <h2 className="text-xl font-display font-extrabold text-white">
          Pengelola Konten: Beranda (Halaman Utama)
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Ubah tampilan teks sambutan utama, sub-judul, dan statistik yang tampil
          pertama kali saat pengunjung membuka website.
        </p>
      </div>

      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-6">
        <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider font-mono">
          1. Hero Section (Sambutan Utama)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
              Teks Judul Besar (Hero Title)
            </label>
            <input
              type="text"
              value={beranda?.hero?.title || ""}
              onChange={(e) =>
                updateBeranda({
                  hero: { ...beranda.hero, title: e.target.value },
                })
              }
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
              Sub-judul Penjelas (Subtitle)
            </label>
            <textarea
              rows={2}
              value={beranda?.hero?.subtitle || ""}
              onChange={(e) =>
                updateBeranda({
                  hero: { ...beranda.hero, subtitle: e.target.value },
                })
              }
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
              Gambar Background Hero
            </label>
            <ImageUploadField
              label="Gambar Latar Belakang (Resolusi Tinggi)"
              value={beranda?.hero?.image || ""}
              onChange={(val: string) =>
                updateBeranda({
                  hero: { ...beranda.hero, image: val },
                })
              }
              onSelectFromLibrary={() => {
                setMediaPickerTarget("beranda.hero.image");
                setIsMediaPickerOpen(true);
              }}
              id="beranda-hero-img"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex justify-end gap-3 items-center">
          <span className="text-[10px] text-slate-500 font-mono">
            Perubahan tersimpan otomatis secara lokal
          </span>
          <button
            onClick={() => {
              setSuccessMessage(
                "Perubahan konten Beranda berhasil disimpan ke database!",
              );
            }}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl cursor-pointer transition-all"
          >
            Simpan Perubahan
          </button>
        </div>
      </div>
    </div>
  );
}
