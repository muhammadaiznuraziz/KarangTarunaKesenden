import React from "react";

interface AdminFooterProps {
  footer: any;
  updateFooter: (data: any) => void;
  setSuccessMessage: (msg: string) => void;
}

export default function AdminFooter({
  footer,
  updateFooter,
  setSuccessMessage,
}: AdminFooterProps) {
  return (
    <div className="space-y-8 w-full">
      <div>
        <h2 className="text-xl font-display font-extrabold text-white">
          Pengelola Konten: Footer & Aturan Regulasi
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Ubah informasi kontak, media sosial, deskripsi, hak cipta, serta aturan regulasi organisasi.
        </p>
      </div>

      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-6">
        {/* SECTION 1: Identitas & Slogan */}
        <div>
          <h3 className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
            1. Identitas & Slogan
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Logo / Nama Website (Teks atau URL Gambar)
              </label>
              <input
                type="text"
                value={footer?.logo || ""}
                onChange={(e) => updateFooter({ logo: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="Karang Taruna"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Slogan / Tagline Pendek (Kanan Bawah)
              </label>
              <input
                type="text"
                value={footer?.tagline || ""}
                onChange={(e) => updateFooter({ tagline: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="Muda, Kreatif, Berbakti"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Deskripsi Singkat Organisasi
              </label>
              <textarea
                rows={3}
                value={footer?.description || ""}
                onChange={(e) => updateFooter({ description: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="Tulis penjelasan singkat tentang visi/misi organisasi..."
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: Hubungi Kami & Alamat */}
        <div>
          <h3 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
            2. Informasi Kontak & Sekretariat
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-3">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Alamat Lengkap Sekretariat
              </label>
              <input
                type="text"
                value={footer?.address || ""}
                onChange={(e) => updateFooter({ address: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="Jl. Raya No. 123..."
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Nomor Telepon / WhatsApp
              </label>
              <input
                type="text"
                value={footer?.phone || ""}
                onChange={(e) => updateFooter({ phone: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="+62 812..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Email Resmi Organisasi
              </label>
              <input
                type="email"
                value={footer?.email || ""}
                onChange={(e) => updateFooter({ email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="admin@domain.com"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: Tautan Sosial Media */}
        <div>
          <h3 className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
            3. Tautan Sosial Media
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Link Instagram</label>
              <input
                type="text"
                value={footer?.instagram || ""}
                onChange={(e) => updateFooter({ instagram: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="https://instagram.com/username"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Link Twitter / X</label>
              <input
                type="text"
                value={footer?.twitter || ""}
                onChange={(e) => updateFooter({ twitter: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="https://x.com/username"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Link Linkedin</label>
              <input
                type="text"
                value={footer?.linkedin || ""}
                onChange={(e) => updateFooter({ linkedin: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="https://linkedin.com/in/username"
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: Legalitas & Aturan (Markdown) */}
        <div>
          <h3 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
            4. Teks Hak Cipta & Aturan Hukum (Legalitas)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Nama Pemegang Hak Cipta (Copyright)
              </label>
              <input
                type="text"
                value={footer?.copyright || ""}
                onChange={(e) => updateFooter({ copyright: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                placeholder="Karang Taruna Tunas Bhakti"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Kebijakan Privasi (Markdown)
              </label>
              <textarea
                rows={5}
                value={footer?.privacy || ""}
                onChange={(e) => updateFooter({ privacy: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                Syarat & Ketentuan (Markdown)
              </label>
              <textarea
                rows={5}
                value={footer?.terms || ""}
                onChange={(e) => updateFooter({ terms: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-6 border-t border-slate-800 flex justify-end gap-3 items-center">
          <span className="text-[10px] text-slate-500 font-mono">
            Perubahan tersimpan otomatis secara lokal
          </span>
          <button
            onClick={() => {
              setSuccessMessage("Perubahan data Footer berhasil disimpan ke database!");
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