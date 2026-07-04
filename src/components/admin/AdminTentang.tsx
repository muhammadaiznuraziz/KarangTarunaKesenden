import React, { useState } from "react";
import { ImageUploadField } from "./AdminShared";
import { useCMS } from "../../hooks/useCMS";

interface AdminTentangProps {
  setSuccessMessage: (msg: string) => void;
  setMediaPickerTarget: (target: string) => void;
  setIsMediaPickerOpen: (isOpen: boolean) => void;
}

export default function AdminTentang({
  setSuccessMessage,
  setMediaPickerTarget,
  setIsMediaPickerOpen,
}: AdminTentangProps) {
  const { 
    tentang, updateTentang, 
    members, addMember, editMember, deleteMember 
  } = useCMS();

  // Local state for editing array items
  const [newNilai, setNewNilai] = useState({ id: "", title: "", description: "", icon: "Heart" });
  const [newTimeline, setNewTimeline] = useState({ id: "", year: "", title: "", description: "" });
  const [newPrestasi, setNewPrestasi] = useState({ id: "", title: "", organization: "", year: "", description: "", image: "" });
  
  // State lengkap untuk Tambah Member Baru sesuai interface KarangTarunaMember
  const [newMember, setNewMember] = useState({
    id: "",
    name: "",
    role: "",
    image: "",
    bio: "",
    birthInfo: "",
    education: "",
    job: "",
    address: "",
    email: "",
    socials: { whatsapp: "", instagram: "", email: "", website: "" },
    skills: "", // temporary string string untuk dipisah koma
    tasks: "",  // temporary string untuk dipisah baris
    motto: "",
    hope: "",
    accentColor: "sky"
  });

  const handleAddNilai = () => {
    if (!newNilai.title) return;
    updateTentang({ nilai: [...(tentang.nilai || []), { ...newNilai, id: "val_" + Date.now() }] });
    setNewNilai({ id: "", title: "", description: "", icon: "Heart" });
  };
  const handleDeleteNilai = (id: string) => {
    updateTentang({ nilai: (tentang.nilai || []).filter((n: any) => n.id !== id) });
  };

  const handleAddTimeline = () => {
    if (!newTimeline.year || !newTimeline.title) return;
    updateTentang({ timeline: [...(tentang.timeline || []), { ...newTimeline, id: "time_" + Date.now() }] });
    setNewTimeline({ id: "", year: "", title: "", description: "" });
  };
  const handleDeleteTimeline = (id: string) => {
    updateTentang({ timeline: (tentang.timeline || []).filter((t: any) => t.id !== id) });
  };

  const handleAddPrestasi = () => {
    if (!newPrestasi.title) return;
    updateTentang({ prestasi: [...(tentang.prestasi || []), { ...newPrestasi, id: "pres_" + Date.now() }] });
    setNewPrestasi({ id: "", title: "", organization: "", year: "", description: "", image: "" });
  };
  const handleDeletePrestasi = (id: string) => {
    updateTentang({ prestasi: (tentang.prestasi || []).filter((p: any) => p.id !== id) });
  };

  const handleAddMember = () => {
    if (!newMember.name || !newMember.role) return;
    
    const formattedMember = {
      ...newMember,
      id: "seksi_" + Date.now(),
      skills: newMember.skills.split(",").map(s => s.trim()).filter(s => s !== ""),
      tasks: newMember.tasks.split("\n").map(t => t.trim()).filter(t => t !== ""),
    };

    addMember(formattedMember);
    
    // Reset form
    setNewMember({
      id: "", name: "", role: "", image: "", bio: "", birthInfo: "", education: "", job: "", address: "", email: "",
      socials: { whatsapp: "", instagram: "", email: "", website: "" },
      skills: "", tasks: "", motto: "", hope: "", accentColor: "sky"
    });
  };

  return (
    <div className="space-y-8 w-full">
      <div>
        <h2 className="text-xl font-display font-extrabold text-white">
          Pengelola Konten: Tentang Kami
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Kelola visi, misi, sejarah, nilai, anggota, dan rekam jejak.
        </p>
      </div>

      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-6">
        {/* 1. Judul Header */}
        <h3 className="text-sm font-bold text-emerald-500 uppercase tracking-wider font-mono">
          1. Judul Header Halaman Tentang
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Judul Halaman Tentang</label>
            <input
              type="text"
              value={tentang.hero.title}
              onChange={(e) => updateTentang({ hero: { ...tentang.hero, title: e.target.value } })}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Subtitle / Label Atas</label>
            <input
              type="text"
              value={tentang.hero.subtitle}
              onChange={(e) => updateTentang({ hero: { ...tentang.hero, subtitle: e.target.value } })}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
            />
          </div>
        </div>

        {/* 2. Visi & Misi */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-sky-500 uppercase tracking-wider font-mono">
            2. Visi & Misi
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Pernyataan Visi (Vision)</label>
              <textarea
                rows={2}
                value={tentang.visi}
                onChange={(e) => updateTentang({ visi: e.target.value })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Misi Organisasi (Satu per baris)</label>
              <textarea
                rows={4}
                value={tentang.misi.join("\n")}
                onChange={(e) => updateTentang({ misi: e.target.value.split("\n").filter((l) => l.trim() !== "") })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none font-sans"
              />
            </div>
          </div>
        </div>

        {/* 3. Deskripsi Detail Organisasi */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wider font-mono">
            3. Organisasi (Siapa Kami)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Judul</label>
              <input
                type="text"
                value={tentang.organisasi.title}
                onChange={(e) => updateTentang({ organisasi: { ...tentang.organisasi, title: e.target.value } })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Deskripsi</label>
              <textarea
                rows={4}
                value={tentang.organisasi.content}
                onChange={(e) => updateTentang({ organisasi: { ...tentang.organisasi, content: e.target.value } })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <ImageUploadField
                label="Foto Ilustrasi"
                value={tentang.organisasi.image}
                onChange={(val: string) => updateTentang({ organisasi: { ...tentang.organisasi, image: val } })}
                onSelectFromLibrary={() => { setMediaPickerTarget("tentang.organisasi.image"); setIsMediaPickerOpen(true); }}
                id="tentang-org-img"
              />
            </div>
          </div>
        </div>

        {/* 4. Mengenal Perjalanan Kami (Sejarah) */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-indigo-500 uppercase tracking-wider font-mono">
            4. Sejarah / Perjalanan Kami
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Judul Sejarah</label>
              <input
                type="text"
                value={tentang.sejarah?.title || ""}
                onChange={(e) => updateTentang({ sejarah: { ...tentang.sejarah, title: e.target.value } })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Deskripsi Sejarah</label>
              <textarea
                rows={4}
                value={tentang.sejarah?.content || ""}
                onChange={(e) => updateTentang({ sejarah: { ...tentang.sejarah, content: e.target.value } })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <ImageUploadField
                label="Gambar Sejarah"
                value={tentang.sejarah?.image || ""}
                onChange={(val: string) => updateTentang({ sejarah: { ...tentang.sejarah, image: val } })}
                onSelectFromLibrary={() => { setMediaPickerTarget("tentang.sejarah.image"); setIsMediaPickerOpen(true); }}
                id="tentang-sejarah-img"
              />
            </div>
          </div>
        </div>

        {/* 5. Nilai Luhur Organisasi (Nilai) */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider font-mono">
            5. Nilai Luhur Organisasi
          </h3>
          <div className="space-y-4">
            {(tentang.nilai || []).map((val: any, idx: number) => (
              <div key={val.id || idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4 relative">
                <button onClick={() => handleDeleteNilai(val.id)} className="absolute top-4 right-4 text-xs font-mono text-rose-500 hover:text-rose-400">Hapus</button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Judul Nilai</label>
                    <input
                      type="text"
                      value={val.title}
                      onChange={(e) => {
                        const newNilai = [...tentang.nilai];
                        newNilai[idx].title = e.target.value;
                        updateTentang({ nilai: newNilai });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Ikon (Lucide icon name)</label>
                    <input
                      type="text"
                      value={val.icon}
                      onChange={(e) => {
                        const newNilai = [...tentang.nilai];
                        newNilai[idx].icon = e.target.value;
                        updateTentang({ nilai: newNilai });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Deskripsi Nilai</label>
                    <textarea
                      rows={2}
                      value={val.description}
                      onChange={(e) => {
                        const newNilai = [...tentang.nilai];
                        newNilai[idx].description = e.target.value;
                        updateTentang({ nilai: newNilai });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
            
            {/* Form Tambah Nilai */}
            <div className="p-4 bg-slate-900/50 border border-dashed border-slate-700 rounded-xl mt-4">
              <h4 className="text-xs font-bold text-sky-400 mb-3">Tambah Nilai Baru</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input type="text" placeholder="Judul" value={newNilai.title} onChange={e => setNewNilai({...newNilai, title: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Nama Icon (contoh: Heart)" value={newNilai.icon} onChange={e => setNewNilai({...newNilai, icon: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <textarea placeholder="Deskripsi" value={newNilai.description} onChange={e => setNewNilai({...newNilai, description: e.target.value})} className="md:col-span-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" rows={2} />
              </div>
              <button onClick={handleAddNilai} className="px-4 py-2 bg-sky-500/10 text-sky-500 hover:bg-sky-500/20 text-xs font-bold rounded-lg transition-colors">Tambah Nilai</button>
            </div>
          </div>
        </div>

        {/* 6. Lini Masa Perjalanan Kami (Timeline) */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-orange-500 uppercase tracking-wider font-mono">
            6. Lini Masa Perjalanan (Timeline)
          </h3>
          <div className="space-y-4">
            {(tentang.timeline || []).map((t: any, idx: number) => (
              <div key={t.id || idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4 relative">
                <button onClick={() => handleDeleteTimeline(t.id)} className="absolute top-4 right-4 text-xs font-mono text-rose-500 hover:text-rose-400">Hapus</button>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Tahun</label>
                    <input
                      type="text"
                      value={t.year}
                      onChange={(e) => {
                        const newTimeline = [...tentang.timeline];
                        newTimeline[idx].year = e.target.value;
                        updateTentang({ timeline: newTimeline });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Judul Peristiwa</label>
                    <input
                      type="text"
                      value={t.title}
                      onChange={(e) => {
                        const newTimeline = [...tentang.timeline];
                        newTimeline[idx].title = e.target.value;
                        updateTentang({ timeline: newTimeline });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Deskripsi Lini Masa</label>
                    <textarea
                      rows={2}
                      value={t.description}
                      onChange={(e) => {
                        const newTimeline = [...tentang.timeline];
                        newTimeline[idx].description = e.target.value;
                        updateTentang({ timeline: newTimeline });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Form Tambah Timeline */}
            <div className="p-4 bg-slate-900/50 border border-dashed border-slate-700 rounded-xl mt-4">
              <h4 className="text-xs font-bold text-orange-400 mb-3">Tambah Lini Masa Baru</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <input type="text" placeholder="Tahun (cth: 2026)" value={newTimeline.year} onChange={e => setNewTimeline({...newTimeline, year: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Judul Peristiwa" value={newTimeline.title} onChange={e => setNewTimeline({...newTimeline, title: e.target.value})} className="md:col-span-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <textarea placeholder="Deskripsi" value={newTimeline.description} onChange={e => setNewTimeline({...newTimeline, description: e.target.value})} className="md:col-span-3 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" rows={2} />
              </div>
              <button onClick={handleAddTimeline} className="px-4 py-2 bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 text-xs font-bold rounded-lg transition-colors">Tambah Lini Masa</button>
            </div>
          </div>
        </div>

        {/* 7. Apresiasi & Prestasi */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-yellow-500 uppercase tracking-wider font-mono">
            7. Apresiasi & Prestasi
          </h3>
          <div className="space-y-4">
            {(tentang.prestasi || []).map((p: any, idx: number) => (
              <div key={p.id || idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4 relative">
                <button onClick={() => handleDeletePrestasi(p.id)} className="absolute top-4 right-4 text-xs font-mono text-rose-500 hover:text-rose-400">Hapus</button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Judul Penghargaan</label>
                    <input
                      type="text"
                      value={p.title}
                      onChange={(e) => {
                        const newP = [...tentang.prestasi];
                        newP[idx].title = e.target.value;
                        updateTentang({ prestasi: newP });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Penyelenggara / Organisasi</label>
                    <input
                      type="text"
                      value={p.organization}
                      onChange={(e) => {
                        const newP = [...tentang.prestasi];
                        newP[idx].organization = e.target.value;
                        updateTentang({ prestasi: newP });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">Tahun</label>
                    <input
                      type="text"
                      value={p.year}
                      onChange={(e) => {
                        const newP = [...tentang.prestasi];
                        newP[idx].year = e.target.value;
                        updateTentang({ prestasi: newP });
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Form Tambah Prestasi */}
            <div className="p-4 bg-slate-900/50 border border-dashed border-slate-700 rounded-xl mt-4">
              <h4 className="text-xs font-bold text-yellow-400 mb-3">Tambah Prestasi Baru</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input type="text" placeholder="Judul Penghargaan" value={newPrestasi.title} onChange={e => setNewPrestasi({...newPrestasi, title: e.target.value})} className="md:col-span-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Organisasi Penyelenggara" value={newPrestasi.organization} onChange={e => setNewPrestasi({...newPrestasi, organization: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Tahun (cth: 2026)" value={newPrestasi.year} onChange={e => setNewPrestasi({...newPrestasi, year: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
              </div>
              <button onClick={handleAddPrestasi} className="px-4 py-2 bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 text-xs font-bold rounded-lg transition-colors">Tambah Prestasi</button>
            </div>
          </div>
        </div>

        {/* 8. Karang Taruna (Members) */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-cyan-500 uppercase tracking-wider font-mono">
            8. Pengurus (Karang Taruna)
          </h3>
          <div className="space-y-4">
            {(members || []).map((m: any, idx: number) => (
              <div key={m.id || idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4 relative">
                <button onClick={() => deleteMember(m.id)} className="absolute top-4 right-4 text-xs font-mono text-rose-500 hover:text-rose-400">Hapus</button>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Nama Pengurus</label>
                    <input
                      type="text"
                      value={m.name}
                      onChange={(e) => editMember(m.id, { name: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Jabatan (Role)</label>
                    <input
                      type="text"
                      value={m.role}
                      onChange={(e) => editMember(m.id, { role: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Tempat, Tanggal Lahir</label>
                    <input
                      type="text"
                      value={m.birthInfo || ""}
                      onChange={(e) => editMember(m.id, { birthInfo: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Pendidikan</label>
                    <input
                      type="text"
                      value={m.education || ""}
                      onChange={(e) => editMember(m.id, { education: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Pekerjaan</label>
                    <input
                      type="text"
                      value={m.job || ""}
                      onChange={(e) => editMember(m.id, { job: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Alamat Tinggal</label>
                    <input
                      type="text"
                      value={m.address || ""}
                      onChange={(e) => editMember(m.id, { address: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Bio Singkat</label>
                    <textarea
                      rows={2}
                      value={m.bio}
                      onChange={(e) => editMember(m.id, { bio: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Moto Hidup</label>
                    <input
                      type="text"
                      value={m.motto || ""}
                      onChange={(e) => editMember(m.id, { motto: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Harapan Organisasi</label>
                    <input
                      type="text"
                      value={m.hope || ""}
                      onChange={(e) => editMember(m.id, { hope: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Keahlian (Pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={(m.skills || []).join(", ")}
                      onChange={(e) => editMember(m.id, { skills: e.target.value.split(",").map(s => s.trim()).filter(s => s !== "") })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Warna Aksen Banner</label>
                    <select
                      value={m.accentColor || "sky"}
                      onChange={(e) => editMember(m.id, { accentColor: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    >
                      <option value="sky">Sky Blue</option>
                      <option value="indigo">Indigo</option>
                      <option value="rose">Rose Red</option>
                      <option value="emerald">Emerald Green</option>
                      <option value="amber">Amber Yellow</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1">Tugas Organisasi (Satu tugas per baris)</label>
                    <textarea
                      rows={3}
                      value={(m.tasks || []).join("\n")}
                      onChange={(e) => editMember(m.id, { tasks: e.target.value.split("\n").map(t => t.trim()).filter(t => t !== "") })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>

                  {/* Kontak Media Sosial */}
                  <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[9px] font-mono text-slate-400">WhatsApp Link</label>
                      <input type="text" value={m.socials?.whatsapp || ""} onChange={e => editMember(m.id, { socials: { ...m.socials, whatsapp: e.target.value } })} className="w-full px-2 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white" />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-slate-400">Instagram Link</label>
                      <input type="text" value={m.socials?.instagram || ""} onChange={e => editMember(m.id, { socials: { ...m.socials, instagram: e.target.value } })} className="w-full px-2 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white" />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-slate-400">Email Utama</label>
                      <input type="text" value={m.socials?.email || ""} onChange={e => editMember(m.id, { socials: { ...m.socials, email: e.target.value } })} className="w-full px-2 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white" />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-slate-400">Website Personal</label>
                      <input type="text" value={m.socials?.website || ""} onChange={e => editMember(m.id, { socials: { ...m.socials, website: e.target.value } })} className="w-full px-2 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white" />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <ImageUploadField
                      label={`Foto ${m.name}`}
                      value={m.image}
                      onChange={(val: string) => editMember(m.id, { image: val })}
                      onSelectFromLibrary={() => { setMediaPickerTarget(`members.${m.id}.image`); setIsMediaPickerOpen(true); }}
                      id={`member-${m.id}-img`}
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Form Tambah Pengurus Baru yang Komplit */}
            <div className="p-4 bg-slate-900/50 border border-dashed border-slate-700 rounded-xl mt-4 space-y-4">
              <h4 className="text-xs font-bold text-cyan-400">Tambah Pengurus Baru</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input type="text" placeholder="Nama Lengkap" value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Jabatan" value={newMember.role} onChange={e => setNewMember({...newMember, role: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                
                <input type="text" placeholder="Tempat, Tanggal Lahir" value={newMember.birthInfo} onChange={e => setNewMember({...newMember, birthInfo: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Pendidikan Terakhir" value={newMember.education} onChange={e => setNewMember({...newMember, education: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Pekerjaan saat ini" value={newMember.job} onChange={e => setNewMember({...newMember, job: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Alamat Domisili" value={newMember.address} onChange={e => setNewMember({...newMember, address: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />

                <textarea placeholder="Bio Singkat" value={newMember.bio} onChange={e => setNewMember({...newMember, bio: e.target.value})} className="md:col-span-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" rows={2} />
                
                <input type="text" placeholder="Moto Hidup" value={newMember.motto} onChange={e => setNewMember({...newMember, motto: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <input type="text" placeholder="Harapan untuk Organisasi" value={newMember.hope} onChange={e => setNewMember({...newMember, hope: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />

                <input type="text" placeholder="Keahlian (Pisahkan dengan koma)" value={newMember.skills} onChange={e => setNewMember({...newMember, skills: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" />
                <select value={newMember.accentColor} onChange={e => setNewMember({...newMember, accentColor: e.target.value})} className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white">
                  <option value="sky">Sky Blue</option>
                  <option value="indigo">Indigo</option>
                  <option value="rose">Rose Red</option>
                  <option value="emerald">Emerald Green</option>
                  <option value="amber">Amber Yellow</option>
                </select>

                <textarea placeholder="Tugas Struktur (Satu baris per tugas)" value={newMember.tasks} onChange={e => setNewMember({...newMember, tasks: e.target.value})} className="md:col-span-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white" rows={2} />

                <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-2">
                  <input type="text" placeholder="WhatsApp URL" value={newMember.socials.whatsapp} onChange={e => setNewMember({...newMember, socials: {...newMember.socials, whatsapp: e.target.value}})} className="px-2 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-white" />
                  <input type="text" placeholder="Instagram URL" value={newMember.socials.instagram} onChange={e => setNewMember({...newMember, socials: {...newMember.socials, instagram: e.target.value}})} className="px-2 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-white" />
                  <input type="text" placeholder="Email Contact" value={newMember.socials.email} onChange={e => setNewMember({...newMember, socials: {...newMember.socials, email: e.target.value}})} className="px-2 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-white" />
                  <input type="text" placeholder="Website URL" value={newMember.socials.website} onChange={e => setNewMember({...newMember, socials: {...newMember.socials, website: e.target.value}})} className="px-2 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-white" />
                </div>
              </div>
              <button onClick={handleAddMember} className="px-4 py-2 bg-cyan-500/10 text-cyan-500 hover:bg-cyan-500/20 text-xs font-bold rounded-lg transition-colors">Tambah Pengurus</button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex justify-end gap-3 items-center">
          <span className="text-[10px] text-slate-500 font-mono">
            Perubahan tersimpan otomatis secara lokal
          </span>
          <button
            onClick={() => setSuccessMessage("Perubahan konten Tentang Kami berhasil disimpan ke database!")}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl cursor-pointer transition-all"
          >
            Simpan Perubahan
          </button>
        </div>
      </div>
    </div>
  );
}