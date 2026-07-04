import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldAlert,
  Send,
  CheckCircle,
  HelpCircle,
  MessageSquare,
  Sparkles,
  Camera,
  Info,
  ChevronRight
} from "lucide-react";
import { useCMS } from "../hooks/useCMS";
import Breadcrumb from "../components/Breadcrumb";
import SpotlightCard from "../components/SpotlightCard";
import ScrollReveal from "../components/ScrollReveal";
import InteractiveButton from "../components/InteractiveButton";

interface ComplaintFormInputs {
  name: string;
  email: string;
  phone: string;
  category: "Pelayanan" | "Logistik" | "Edukasi" | "Lingkungan" | "Lainnya";
  title: string;
  content: string;
  attachment?: string;
}

export default function Aduan() {
  const { addComplaint, settings } = useCMS();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string>("");
  const [attachmentPreview, setAttachmentPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<ComplaintFormInputs>();

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setAttachmentPreview(base64);
        setValue("attachment", base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit: SubmitHandler<ComplaintFormInputs> = async (data) => {
    const ticketId = "ADU-" + Math.floor(100000 + Math.random() * 900000);
    
    // Save to CMS complaints state
    addComplaint({
      name: data.name,
      email: data.email,
      phone: data.phone,
      category: data.category,
      title: data.title,
      content: data.content,
      attachment: attachmentPreview || undefined,
    });

    setSubmittedTicket(ticketId);
    setIsSubmitted(true);
    reset();
    setAttachmentPreview(null);
  };

  return (
    <div className="pt-24 pb-20">
      {/* Hero Header */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-900 transition-colors">
        <div className="absolute top-10 right-10 w-96 h-96 bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Breadcrumb items={[{ label: "Aduan Pelayanan" }]} />
          
          <div className="max-w-3xl mt-6">
            <ScrollReveal variant="blur">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-3">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Saluran Pengaduan Masyarakat</span>
              </span>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Kotak Aduan <span className="text-gradient bg-gradient-to-r from-red-500 to-amber-500">Transparan</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Laporkan ketidaksesuaian pelaksanaan program kerja, keterlambatan bantuan posko bencana, atau ajukan aspirasi perbaikan layanan secara tertutup dan aman. Setiap laporan Anda kami tangani langsung secara profesional.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Main Content Form */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel instructions */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 space-y-4">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">Alur Aduan</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Setiap aduan yang masuk otomatis berstatus <strong>"Baru"</strong>, memicu notifikasi visual ke Administrator, dan akan ditindaklanjuti dalam waktu maksimal 1x24 jam kerja.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">Privasi Dijamin</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Informasi identitas Anda (Nama, Email, WhatsApp) hanya digunakan untuk keperluan klarifikasi internal dan pengiriman tanggapan resmi dari yayasan.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900 text-slate-100 rounded-3xl border border-slate-800 space-y-3">
              <h4 className="font-display font-bold text-sm text-amber-400">Hubungi Langsung Lapangan?</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Jika laporan Anda bersifat sangat darurat (misal: evakuasi bencana atau kecelakaan), mohon hubungi call center darurat kami via WhatsApp:
              </p>
              <p className="font-mono font-bold text-sm text-white">{settings.whatsappNumber}</p>
            </div>
          </div>

          {/* Form wrapper */}
          <div className="lg:col-span-8">
            <ScrollReveal variant="fade-up">
              <SpotlightCard
                glowColor="rgba(239, 68, 68, 0.04)"
                borderColor="rgba(239, 68, 68, 0.15)"
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/5 rounded-full blur-[50px] pointer-events-none" />
                
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.div
                      key="form-container"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                          Isi Formulir Aduan Pelayanan
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
                          Mohon isikan data yang valid agar kami dapat mengirimkan tanggapan balik atau memverifikasi fakta lapangan.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {/* Name */}
                          <div>
                            <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                              Nama Lengkap / Anonim *
                            </label>
                            <input
                              type="text"
                              placeholder="Rian Mahendra"
                              {...register("name", { required: "Nama lengkap wajib diisi" })}
                              className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white ${
                                errors.name ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                              }`}
                            />
                            {errors.name && (
                              <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.name.message}</p>
                            )}
                          </div>

                          {/* Email */}
                          <div>
                            <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                              Alamat Email Anda *
                            </label>
                            <input
                              type="email"
                              placeholder="rian@mail.com"
                              {...register("email", {
                                required: "Email wajib diisi untuk tanggapan",
                                pattern: {
                                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                  message: "Format email tidak valid"
                                }
                              })}
                              className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white ${
                                errors.email ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                              }`}
                            />
                            {errors.email && (
                              <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.email.message}</p>
                            )}
                          </div>

                          {/* WhatsApp */}
                          <div>
                            <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                              No. WhatsApp HP *
                            </label>
                            <input
                              type="text"
                              placeholder="+62 8XX-XXXX-XXXX"
                              {...register("phone", { required: "No WhatsApp diperlukan untuk konfirmasi lapangan" })}
                              className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white ${
                                errors.phone ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                              }`}
                            />
                            {errors.phone && (
                              <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.phone.message}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Category */}
                          <div>
                            <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                              Kategori Aduan *
                            </label>
                            <select
                              {...register("category", { required: true })}
                              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white cursor-pointer"
                            >
                              <option value="Pelayanan">Pelayanan Relawan / Staff</option>
                              <option value="Logistik">Keterlambatan / Masalah Logistik</option>
                              <option value="Edukasi">Pusat Belajar KesendenHub</option>
                              <option value="Lingkungan">Program Aksi Lingkungan</option>
                              <option value="Lainnya">Lainnya / Umum</option>
                            </select>
                          </div>

                          {/* Title */}
                          <div>
                            <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                              Judul Laporan Aduan *
                            </label>
                            <input
                              type="text"
                              placeholder="Misal: Keterlambatan sembako posko Kemang"
                              {...register("title", { required: "Judul aduan wajib diisi" })}
                              className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white ${
                                errors.title ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                              }`}
                            />
                            {errors.title && (
                              <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.title.message}</p>
                            )}
                          </div>
                        </div>

                        {/* Complaint Content */}
                        <div>
                          <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                            Isi Detail Aduan *
                          </label>
                          <textarea
                            rows={5}
                            placeholder="Deskripsikan secara lengkap kejadian, lokasi spesifik, jam kejadian, atau usulan perbaikan layanan Anda..."
                            {...register("content", {
                              required: "Detail aduan wajib ditulis",
                              minLength: { value: 20, message: "Mohon ketik detail aduan minimal 20 karakter" }
                            })}
                            className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white ${
                              errors.content ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                            }`}
                          />
                          {errors.content && (
                            <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.content.message}</p>
                          )}
                        </div>

                        {/* Photo Attachment (Optional) */}
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850/80">
                          <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                            Lampiran Foto Bukti (Opsional)
                          </label>
                          <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="relative">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoUpload}
                                className="hidden"
                                id="photo-upload-input"
                              />
                              <button
                                type="button"
                                onClick={() => document.getElementById("photo-upload-input")?.click()}
                                className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs rounded-xl font-semibold transition-colors cursor-pointer"
                              >
                                <Camera className="w-4 h-4 text-slate-400" />
                                <span>Pilih Gambar</span>
                              </button>
                            </div>
                            {attachmentPreview ? (
                              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                                <img
                                  src={attachmentPreview}
                                  alt="Bukti"
                                  referrerPolicy="no-referrer"
                                  className="w-10 h-10 object-cover rounded"
                                />
                                <div className="text-left">
                                  <p className="text-[10px] text-emerald-500 font-bold">Terlampir</p>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAttachmentPreview(null);
                                      setValue("attachment", undefined);
                                    }}
                                    className="text-[9px] text-red-500 font-mono underline hover:text-red-400"
                                  >
                                    Hapus
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <span className="text-[10px] text-slate-500">Maksimum ukuran file gambar 5MB (PNG/JPG)</span>
                            )}
                          </div>
                        </div>

                        <InteractiveButton
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 mt-2"
                        >
                          {isSubmitting ? (
                            <>
                              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                              <span>Menyimpan Laporan...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              <span>Kirimkan Pengaduan Resmi</span>
                            </>
                          )}
                        </InteractiveButton>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success-container"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 px-4 space-y-6 flex flex-col items-center justify-center h-full"
                    >
                      <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center animate-bounce">
                        <CheckCircle className="w-10 h-10" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
                          Aduan Berhasil Tersimpan!
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed font-sans">
                          Aduan Pelayanan Anda telah masuk ke basis data CMS administrator dan status otomatis diset <strong>"Baru"</strong>. Tim respons pengaduan akan segera memproses.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 w-full text-left text-xs font-mono space-y-1.5 text-slate-500 max-w-sm">
                        <div><span className="text-slate-400">Kode Tiket:</span> {submittedTicket}</div>
                        <div><span className="text-slate-400">Status Awal:</span> <span className="text-red-500 font-bold">Baru</span></div>
                        <div><span className="text-slate-400">Tanggapan:</span> Akan dikirim ke email Anda</div>
                      </div>

                      <InteractiveButton
                        onClick={() => {
                          setIsSubmitted(false);
                        }}
                        variant="secondary"
                        className="px-6 py-2.5 text-xs font-bold"
                      >
                        Kirim Aduan Lain
                      </InteractiveButton>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </ScrollReveal>
          </div>

        </div>
      </section>
    </div>
  );
}
