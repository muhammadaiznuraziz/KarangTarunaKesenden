import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  MessageCircle,
  HelpCircle,
  Plus,
  Minus,
  CheckCircle,
  Compass,
  Map,
  X
} from "lucide-react";
import { useCMS } from "../hooks/useCMS";
import Breadcrumb from "../components/Breadcrumb";
import SectionTitle from "../components/SectionTitle";
import ScrollReveal from "../components/ScrollReveal";
import SpotlightCard from "../components/SpotlightCard";
import InteractiveButton from "../components/InteractiveButton";

interface ContactFormInputs {
  name: string;
  email: string;
  phone: string;
  subject: string;
  category: "Relawan" | "Kemitraan" | "Donasi" | "Pertanyaan";
  message: string;
}

export default function Kontak() {
  const { faqs, settings, addInboxMessage } = useCMS();
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormInputs | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormInputs>();

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const onSubmit: SubmitHandler<ContactFormInputs> = async (data) => {
    // Delivery to CMS State Store
    addInboxMessage({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: `[Kategori: ${data.category}] ${data.message}`,
    });
    setSubmittedData(data);
    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="pt-24 pb-20">
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-900 transition-colors">
        <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Breadcrumb items={[{ label: "Hubungi Kami" }]} />
          
          <div className="max-w-3xl mt-6">
            <ScrollReveal variant="blur">
              <p className="text-xs font-mono font-bold tracking-widest text-emerald-500 uppercase mb-3">
                KONTAK & BANTUAN
              </p>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Mari Menghubungkan <span className="text-gradient bg-gradient-to-r from-emerald-500 to-indigo-500">Kebaikan</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Punya ide kolaborasi? Tertarik menguji sirkular sampah di wilayah Anda? Ingin mendaftar relawan atau sekadar menyapa? Pintu kami selalu terbuka lebar.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. CONTACT CARDS GRID */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Alamat */}
          <ScrollReveal variant="fade-up" delay={0.05} className="h-full">
            <SpotlightCard
              glowColor="rgba(16, 185, 129, 0.05)"
              borderColor="rgba(16, 185, 129, 0.15)"
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full"
            >
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  ALAMAT KANTOR
                </span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white mt-1">
                  Markas Pusat {settings.websiteName}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-sans">
                  Sinergi Hub Kemang, Jakarta Selatan
                </p>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Card 2: WhatsApp */}
          <ScrollReveal variant="fade-up" delay={0.1} className="h-full">
            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="block h-full"
            >
              <SpotlightCard
                glowColor="rgba(16, 185, 129, 0.08)"
                borderColor="rgba(16, 185, 129, 0.2)"
                className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-xs hover:shadow-md hover:border-emerald-500/30 transition-all flex flex-col justify-between h-full cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    WHATSAPP CHAT
                  </span>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mt-1 group-hover:text-emerald-500 transition-colors">
                    {settings.whatsappNumber}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-sans">
                    Respons cepat operasional lapangan, kemitraan kilat, dan koordinasi darurat logistik relawan.
                  </p>
                </div>
              </SpotlightCard>
            </a>
          </ScrollReveal>

          {/* Card 3: Email */}
          <ScrollReveal variant="fade-up" delay={0.15} className="h-full">
            <a
              href={`mailto:${settings.smtpEmail}`}
              className="block h-full"
            >
              <SpotlightCard
                glowColor="rgba(14, 165, 233, 0.08)"
                borderColor="rgba(14, 165, 233, 0.2)"
                className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-xs hover:shadow-md hover:border-sky-500/30 transition-all flex flex-col justify-between h-full cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    SURAT ELEKTRONIK
                  </span>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mt-1 group-hover:text-sky-500 transition-colors">
                    {settings.smtpEmail}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-sans">
                    Kirim proposal penawaran formal kerja sama CSR, kemitraan strategis, maupun administrasi media.
                  </p>
                </div>
              </SpotlightCard>
            </a>
          </ScrollReveal>

          {/* Card 4: Jam Operasional */}
          <ScrollReveal variant="fade-up" delay={0.2} className="h-full">
            <SpotlightCard
              glowColor="rgba(245, 158, 11, 0.05)"
              borderColor="rgba(245, 158, 11, 0.15)"
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  JAM OPERASIONAL
                </span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white mt-1">
                  Senin - Jumat
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-sans">
                  09:00 - 17:00 WIB (Kecuali aksi tanggap bencana dan mitigasi darurat beroperasi 24 jam).
                </p>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. MAPS & FORM CONTAINER */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-100 dark:border-slate-900 transition-colors" id="form-kontak">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Map */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <div className="flex items-center gap-2">
                <Map className="w-5 h-5 text-sky-500" />
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
                  Lokasi Markas Kesenden
                </h3>
              </div>

              {/* Real Google Maps Iframe styled elegantly */}
              <ScrollReveal variant="fade-up" className="flex-1 min-h-[300px] h-full">
                <div className="h-full min-h-[300px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800/80 shadow-md relative bg-slate-100">
                  <iframe
                    title="Peta Lokasi Kesenden Kemang"
                    src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d3966.1953257850226!2d106.81577931476918!3d-6.237699995484733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1618bfcf413%3A0xe9f79cd2005a81bd!2sKemang%20Raya!5e0!3m2!1sid!2sid!4v1625000000000!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "contrast(1.1) grayscale(0.25)" }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                  <div className="absolute bottom-3 left-3 bg-slate-900/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 text-white text-[11px] font-sans">
                    <span className="font-bold">Kesenden Headquarters</span>
                    <p className="text-slate-400 mt-0.5">Sinergi Hub Lt 3, Kemang Raya</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Contact form with React Hook Form */}
            <div className="lg:col-span-7">
              <ScrollReveal variant="fade-up" delay={0.1}>
                <SpotlightCard
                  glowColor="rgba(16, 185, 129, 0.04)"
                  borderColor="rgba(16, 185, 129, 0.15)"
                  className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-[50px] pointer-events-none" />
                  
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
                            Kirim Pesan Ke Tim Kami
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
                            Pesan Anda akan diteruskan secara otomatis ke divisi yang sesuai dalam 24 jam.
                          </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {/* Name */}
                            <div>
                              <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                                Nama Lengkap *
                              </label>
                              <input
                                type="text"
                                placeholder="Ahmad Pratama"
                                {...register("name", { required: "Nama lengkap wajib diisi" })}
                                className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:text-white ${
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
                                Alamat Email *
                              </label>
                              <input
                                type="email"
                                placeholder="ahmad@email.com"
                                {...register("email", {
                                  required: "Alamat email wajib diisi",
                                  pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Format email tidak valid"
                                  }
                                })}
                                className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:text-white ${
                                  errors.email ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                                }`}
                              />
                              {errors.email && (
                                <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.email.message}</p>
                              )}
                            </div>

                            {/* Phone */}
                            <div>
                              <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                                No. WhatsApp HP *
                              </label>
                              <input
                                type="text"
                                placeholder="+62 812-3456-7890"
                                {...register("phone", { required: "Nomor WhatsApp wajib diisi" })}
                                className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:text-white ${
                                  errors.phone ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                                }`}
                              />
                              {errors.phone && (
                                <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.phone.message}</p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Subject */}
                            <div>
                              <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                                Subjek Pesan *
                              </label>
                              <input
                                type="text"
                                placeholder="Kolaborasi Inisiatif Baru"
                                {...register("subject", { required: "Subjek pesan wajib diisi" })}
                                className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:text-white ${
                                  errors.subject ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                                }`}
                              />
                              {errors.subject && (
                                <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.subject.message}</p>
                              )}
                            </div>

                            {/* Category dropdown */}
                            <div>
                              <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                                Kategori Kepentingan *
                              </label>
                              <select
                                {...register("category", { required: true })}
                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:text-white cursor-pointer"
                              >
                                <option value="Relawan">Bergabung Relawan</option>
                                <option value="Kemitraan">Pengajuan Kemitraan CSR</option>
                                <option value="Donasi">Pertanyaan Donasi</option>
                                <option value="Pertanyaan">Pertanyaan Umum</option>
                              </select>
                            </div>
                          </div>

                          {/* Message */}
                          <div>
                            <label className="block text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                              Isi Pesan / Keterangan *
                            </label>
                            <textarea
                              rows={4}
                              placeholder="Tuliskan detail perihal kolaborasi atau pertanyaan Anda secara rinci di sini..."
                              {...register("message", {
                                required: "Pesan wajib ditulis",
                                minLength: { value: 15, message: "Pesan minimal 15 karakter" }
                              })}
                              className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:text-white ${
                                errors.message ? "border-red-500 focus:ring-red-500/20" : "border-slate-100 dark:border-slate-800"
                              }`}
                            />
                            {errors.message && (
                              <p className="text-[10px] text-red-500 mt-1 font-mono">{errors.message.message}</p>
                            )}
                          </div>

                          <InteractiveButton
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3.5 shadow-md flex items-center justify-center gap-2 mt-2"
                          >
                            {isSubmitting ? (
                              <>
                                <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                <span>Mengirimkan Pesan...</span>
                              </>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                <span>Kirimkan Pesan Sekarang</span>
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
                        <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center animate-bounce">
                          <CheckCircle className="w-10 h-10" />
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
                            Pesan Berhasil Terkirim!
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed font-sans">
                            Terima kasih <span className="font-bold text-slate-700 dark:text-slate-200">{submittedData?.name}</span>. Pesan Anda tentang <span className="font-bold text-slate-700 dark:text-slate-200">"{submittedData?.subject}"</span> telah masuk ke kotak surat divisi kemitraan Kesenden.
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 w-full text-left text-xs font-mono space-y-1.5 text-slate-500 max-w-sm">
                          <div><span className="text-slate-400">Kategori:</span> {submittedData?.category}</div>
                          <div><span className="text-slate-400">Penerima:</span> mitra@Kesenden.org</div>
                          <div><span className="text-slate-400">Nomor Tiket:</span> NK-{Math.floor(1000 + Math.random() * 9000)}</div>
                        </div>

                        <InteractiveButton
                          onClick={() => {
                            setIsSubmitted(false);
                            setSubmittedData(null);
                          }}
                          variant="secondary"
                          className="px-6 py-2.5 text-xs font-bold"
                        >
                          Kirim Pesan Baru
                        </InteractiveButton>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </SpotlightCard>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FULL FAQ ACCORDION */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <ScrollReveal variant="blur" className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-sky-500" />
            <span className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase">
              INFORMASI LENGKAP
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-12">
            Pusat FAQ & Bantuan Komunitas
          </h2>
        </ScrollReveal>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === faq.id;
            return (
              <ScrollReveal
                variant="fade-up"
                delay={idx * 0.05}
                key={faq.id}
              >
                <div
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm md:text-base text-slate-800 dark:text-slate-100 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="p-1 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-5 pt-0 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans border-t border-slate-50 dark:border-slate-800/40">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
