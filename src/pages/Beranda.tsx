import { useState } from "react";
import { useRouter } from "../hooks/useRouter";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Compass,
  Users,
  Target,
  Trees,
  Cpu,
  GraduationCap,
  Calendar,
  MapPin,
  Clock,
  ArrowUpRight,
  Plus,
  Minus,
  CheckCircle,
  Award,
  ChevronRight,
  X,
  Maximize2
} from "lucide-react";
import { useCMS } from "../hooks/useCMS";
import ImageWithFallback from "../components/ImageWithFallback";

// Premium 21st.dev inspired components
import AnimatedBackground from "../components/AnimatedBackground";
import BlurRevealText from "../components/BlurRevealText";
import SpotlightCard from "../components/SpotlightCard";
import ScrollReveal from "../components/ScrollReveal";
import NumberTicker from "../components/NumberTicker";
import InteractiveButton from "../components/InteractiveButton";

export default function Beranda() {
  const { navigate } = useRouter();
  const {
    beranda,
    programs,
    activities,
    gallery,
    news,
    faqs,
    settings
  } = useCMS();
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  
  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  // Select 3 programs, 3 activities, 6 gallery items, 3 news posts, and 3 FAQs from CMS state
  const featuredPrograms = programs.slice(0, 3);
  const recentActivities = activities.slice(0, 3);
  const galleryPreview = gallery.slice(0, 6);
  const latestNews = news.slice(0, 3);
  const briefFaqs = faqs.slice(0, 3);

  return (
    <div className="pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-white dark:bg-slate-950 px-4 transition-colors">
        {/* Animated fluid mesh and stardust particles */}
        <AnimatedBackground />

        {/* Dynamic background hero image if specified */}
        {beranda.hero.bgImage && (
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Gambar utama dibuat terlihat jelas dengan opacity seimbang */}
            <img
              src={beranda.hero.bgImage}
              alt="Hero Background"
              className="w-full h-full object-cover opacity-60 dark:opacity-40 transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Overlay gradasi transparan agar teks di depan tetap kontras & mudah dibaca */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/40 to-white dark:from-slate-950/80 dark:via-slate-950/50 dark:to-slate-950" />
          </div>
        )}

        <div className="max-w-7xl mx-auto w-full text-center relative z-10 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-6"
          >
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-none max-w-5xl mx-auto">
            <BlurRevealText text={beranda.hero.title} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-sans"
          >
            {beranda.hero.subtitle || `Bersama ${settings?.websiteName || 'Kesenden'}, Nyalakan Energi Perubahan`}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <InteractiveButton
              onClick={() => navigate("/kontak")}
              variant="glowing"
              className="w-full sm:w-auto px-8 py-4 text-base"
            >
              <span>{beranda.hero.ctaText}</span>
              <ArrowRight className="w-5 h-5" />
            </InteractiveButton>
            <InteractiveButton
              onClick={() => navigate("/tentang")}
              variant="secondary"
              className="w-full sm:w-auto px-8 py-4 text-base"
            >
              <span>Pelajari Kami</span>
              <ArrowUpRight className="w-4.5 h-4.5 text-slate-400" />
            </InteractiveButton>
          </motion.div>
        </div>
      </section>

      {/* 2. TENTANG SINGKAT */}
      <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-100 dark:border-slate-900 transition-colors overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Image side */}
            <ScrollReveal
              variant="fade-right"
              className="lg:col-span-5 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-500 rounded-3xl rotate-3 scale-102 opacity-10 dark:opacity-20 blur-xl animate-pulse-slow" />
              <div className="relative rounded-3xl overflow-hidden w-full aspect-4/3 shadow-xl border border-slate-200/50 dark:border-slate-800/50 cursor-pointer">
                <ImageWithFallback
                  src={beranda.tentangSingkat.image}
                  alt={`Yayasan ${settings?.websiteName || 'Kesenden'} lahir dari kepedulian terhadap kesenjangan akses teknologi dan kerusakan lingkungan di pedesaan. Kami bukan sekadar menyalurkan bantuan sesaat, melainkan merancang solusi modular, mandiri, dan berorientasi teknologi masa depan.`}
                  type="general"
                  className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>

            {/* Content side */}
            <ScrollReveal variant="fade-left" className="lg:col-span-7 space-y-6">
              <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase">
                {beranda.tentangSingkat.subtitle}
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                {beranda.tentangSingkat.title}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                {beranda.tentangSingkat.content}
              </p>

              {/* Bullet features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex gap-3 items-start">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5 text-sky-500" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">Dampak Terukur</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Metodologi audit dampak sosial transparan.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">Kolaborasi Lintas Sektor</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Mitra komunitas akademis & korporasi.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <InteractiveButton
                  onClick={() => navigate("/tentang")}
                  variant="primary"
                  className="px-6 py-3.5"
                >
                  <span>Selengkapnya Tentang Kami</span>
                  <ChevronRight className="w-4 h-4" />
                </InteractiveButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. PROGRAM UNGGULAN */}
      <section className="py-20 md:py-28 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase mb-3">
              KARYA & PROGRAM KERJA
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
              Program Unggulan 
            </h2>
          </div>
          <InteractiveButton
            onClick={() => navigate("/program")}
            variant="secondary"
            className="mt-4 md:mt-0 px-5 py-3 text-sm"
          >
            <span>Semua Program</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </InteractiveButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPrograms.map((prog, index) => (
            <ScrollReveal
              variant="blur"
              delay={index * 0.1}
              key={prog.id}
              className="h-full"
            >
              <SpotlightCard
                glowColor="rgba(14, 165, 233, 0.08)"
                borderColor="rgba(14, 165, 233, 0.2)"
                className="h-full group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden rounded-t-[23px]">
                    <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-full text-[10px] font-mono font-bold uppercase text-white tracking-widest border border-white/10">
                      {prog.category}
                    </div>
                    <ImageWithFallback
                      src={prog.image}
                      alt={prog.title}
                      type="program"
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
                      {prog.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                      {prog.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 mb-5">
                    <div className="text-xl font-display font-extrabold text-sky-500 dark:text-sky-400">
                      {prog.impactMetric}
                    </div>
                    <div className="text-xs font-medium text-slate-400 mt-0.5 font-sans">
                      {prog.impactLabel}
                    </div>
                  </div>

                  <InteractiveButton
                    onClick={() => navigate("/program")}
                    variant="secondary"
                    className="w-full py-3 text-xs"
                  >
                    <span>Lihat Detail Program</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </InteractiveButton>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. STATISTIK */}
      <section className="py-16 md:py-24 bg-slate-900 dark:bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/40 via-transparent to-sky-950/40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <p className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase mb-3">
            REKAPITULASI DAMPAK NYATA
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight max-w-2xl mx-auto mb-16">
            Menghadirkan Dampak Nyata, Bukan Sekadar Rencana Kerja
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { val: 0, suffix: "+", label: "Pohon Terlacak" },
              { val: 0, suffix: "+", label: "Siswa Terbantu" },
              { val: 0, suffix: "+", label: "UMKM Terdigitalisasi" },
              { val: 0, suffix: "+", label: "Aksi Kerelawanan" },
            ].map((stat, i) => (
              <ScrollReveal
                variant="scale"
                delay={i * 0.1}
                key={i}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group cursor-pointer"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-sky-400 group-hover:scale-103 transition-transform duration-300">
                  <NumberTicker value={stat.val} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-400 mt-2 font-mono uppercase tracking-wider">
                  {stat.label}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KEGIATAN TERBARU */}
      <section className="py-20 md:py-28 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase mb-3">
              AGENDA KOMUNITAS
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
              Aksi & Kegiatan Terkini
            </h2>
          </div>
          <InteractiveButton
            onClick={() => navigate("/kegiatan")}
            variant="secondary"
            className="mt-4 md:mt-0 px-5 py-3 text-sm"
          >
            <span>Semua Kegiatan</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </InteractiveButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentActivities.map((act, index) => (
            <ScrollReveal
              variant="blur"
              delay={index * 0.1}
              key={act.id}
              className="h-full"
            >
              <SpotlightCard
                glowColor="rgba(245, 158, 11, 0.07)"
                borderColor="rgba(245, 158, 11, 0.2)"
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden rounded-t-[23px]">
                    <div className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border text-white ${
                      act.status === "Selesai"
                        ? "bg-emerald-500/80 border-emerald-500/20"
                        : act.status === "Sedang Berjalan"
                        ? "bg-amber-500/80 border-amber-500/20"
                        : "bg-sky-500/80 border-sky-500/20"
                    }`}>
                      {act.status}
                    </div>
                    <ImageWithFallback
                      src={act.image}
                      alt={act.title}
                      type="activity"
                      className="object-cover w-full h-full transform group-hover:scale-104 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 dark:text-slate-500 mb-3 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {act.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {act.location.split(",")[1] || act.location}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                      {act.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 font-sans">
                      {act.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <InteractiveButton
                    onClick={() => navigate("/kegiatan")}
                    variant="secondary"
                    className="w-full py-2.5 text-xs"
                  >
                    <span>Lihat Selengkapnya</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </InteractiveButton>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. GALERI PREVIEW */}
      <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase mb-3">
                GALERI AKSI NYATA
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Dokumentasi Dampak Visual
              </h2>
            </div>
            <InteractiveButton
              onClick={() => navigate("/galeri")}
              variant="secondary"
              className="mt-4 md:mt-0 px-5 py-3 text-sm"
            >
              <span>Kunjungi Galeri</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </InteractiveButton>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryPreview.map((pic, idx) => (
              <ScrollReveal
                variant="scale"
                delay={idx * 0.05}
                key={pic.id}
              >
                <div
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative rounded-2xl overflow-hidden aspect-4/3 border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer"
                >
                  <ImageWithFallback
                    src={pic.thumbnail}
                    alt={pic.title}
                    type="gallery"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-mono font-bold uppercase bg-sky-500 text-white px-2 py-0.5 rounded-full">
                          {pic.category}
                        </span>
                        <h4 className="font-display font-bold text-white text-xs sm:text-sm mt-1.5 leading-snug">
                          {pic.title}
                        </h4>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BERITA TERBARU */}
      <section className="py-20 md:py-28 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase mb-3">
              KABAR & PERS
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
              Warta & Berita Terbaru
            </h2>
          </div>
          <InteractiveButton
            onClick={() => navigate("/berita")}
            variant="secondary"
            className="mt-4 md:mt-0 px-5 py-3 text-sm"
          >
            <span>Portal Berita</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </InteractiveButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestNews.map((news, index) => (
            <ScrollReveal
              variant="fade-up"
              delay={index * 0.1}
              key={news.id}
              className="h-full"
            >
              <SpotlightCard
                glowColor="rgba(14, 165, 233, 0.08)"
                borderColor="rgba(14, 165, 233, 0.2)"
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden flex flex-col justify-between h-full cursor-pointer"
              >
                <div onClick={() => navigate("/berita")}>
                  <div className="relative aspect-video overflow-hidden rounded-t-[23px]">
                    <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-mono bg-sky-500 text-white font-bold uppercase tracking-wider">
                      {news.category.split("&")[0].trim()}
                    </span>
                    <ImageWithFallback
                      src={news.image}
                      alt={news.title}
                      type="news"
                      className="object-cover w-full h-full group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-slate-400 font-mono mb-2">
                      <span>{news.date}</span>
                      <span>•</span>
                      <span>{news.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-base md:text-lg text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors line-clamp-2 leading-snug">
                      {news.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-3 font-sans">
                      {news.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-auto" onClick={() => navigate("/berita")}>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-500 hover:text-sky-600 transition-colors">
                    <span>Baca Selengkapnya</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 8. FAQ SINGKAT */}
      <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-900 transition-colors">
        <ScrollReveal variant="fade-up" className="max-w-4xl mx-auto px-4">
          <p className="text-xs font-mono font-bold tracking-widest text-sky-500 text-center uppercase mb-3">
            TANYA JAWAB UMUM
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-center text-slate-900 dark:text-white mb-12">
            Paling Sering Ditanyakan
          </h2>
 
          <div className="space-y-4">
            {briefFaqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm md:text-base text-slate-800 dark:text-slate-100 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500">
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
                        <div className="p-5 pt-0 text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans border-t border-slate-50 dark:border-slate-800/50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
 
          <div className="mt-8 text-center flex justify-center">
            <InteractiveButton
              onClick={() => navigate("/kontak")}
              variant="secondary"
              className="px-6 py-3"
            >
              <span>Lihat Pertanyaan Lainnya di Halaman Kontak</span>
              <ArrowRight className="w-4 h-4" />
            </InteractiveButton>
          </div>
        </ScrollReveal>
      </section>      {/* 9. CTA GABUNG */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto w-full px-4">
        <ScrollReveal variant="scale">
          <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white p-8 md:p-16 text-center border border-white/10 shadow-2xl">
            {/* Subtle gradient background overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/30 via-indigo-950/30 to-emerald-900/30 pointer-events-none" />
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-sky-500/10 rounded-full blur-[80px]" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />
 
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <p className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">
                MARI KOLABORASI
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
                {beranda.cta.title}
              </h2>
              <p className="text-sm md:text-base text-slate-400 font-sans leading-relaxed">
                {beranda.cta.description}
              </p>
 
              <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                <InteractiveButton
                  onClick={() => navigate("/kontak")}
                  variant="glowing"
                  className="w-full sm:w-auto px-8 py-4"
                >
                  <span>Gabung Sebagai Relawan</span>
                  <ArrowRight className="w-4.5 h-4.5" />
                </InteractiveButton>
                <InteractiveButton
                  onClick={() => navigate("/kontak")}
                  variant="secondary"
                  className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/15 text-white border-white/10 hover:text-white"
                >
                  <span>Ajukan Kemitraan</span>
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </InteractiveButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
 
      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
 
            <div className="max-w-4xl w-full flex flex-col items-center">
              <ImageWithFallback
                src={galleryPreview[lightboxIndex].image}
                alt={galleryPreview[lightboxIndex].title}
                type="gallery"
                className="max-h-[70vh] rounded-2xl object-contain shadow-2xl border border-white/10"
              />
              <div className="mt-5 text-center text-white max-w-xl">
                <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase bg-sky-500/10 px-2.5 py-0.5 rounded-full">
                  {galleryPreview[lightboxIndex].category}
                </span>
                <h3 className="font-display font-bold text-lg md:text-xl mt-3">
                  {galleryPreview[lightboxIndex].title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  {galleryPreview[lightboxIndex].description}
                </p>
              </div>

              {/* Navigation circles */}
              <div className="flex space-x-2 mt-6">
                {galleryPreview.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setLightboxIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                      i === lightboxIndex ? "bg-sky-500 w-6" : "bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
