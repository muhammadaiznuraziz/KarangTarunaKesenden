import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  MapPin,
  Clock,
  Compass,
  ArrowRight,
  ChevronRight,
  ListOrdered,
  Plus,
  CheckCircle,
  ArrowUpRight,
  Image as ImageIcon
} from "lucide-react";
import { useCMS } from "../hooks/useCMS";
import Breadcrumb from "../components/Breadcrumb";
import SectionTitle from "../components/SectionTitle";
import ScrollReveal from "../components/ScrollReveal";
import SpotlightCard from "../components/SpotlightCard";
import InteractiveButton from "../components/InteractiveButton";
import ImageWithFallback from "../components/ImageWithFallback";

export default function Kegiatan() {
  const { activities } = useCMS();
  const [selectedActivityState, setSelectedActivity] = useState<any | null>(null);

  const currentActivity = selectedActivityState || activities[0] || {
    id: "empty",
    title: "Belum Ada Kegiatan",
    description: "Belum ada kegiatan terdaftar di CMS.",
    fullDescription: "Silakan tambahkan data melalui Admin Panel.",
    image: "",
    date: "1 Januari 2026",
    time: "00:00 - 23:59 WIB",
    location: "Online / Offline",
    status: "Rencana",
    agenda: ["Membuat kegiatan baru di Admin Panel"]
  };

  // Sort activities chronologically (for the timeline view) or default to reversing for latest
  const sortedTimelineActivities = [...activities].reverse();

  return (
    <div className="pt-24 pb-20">
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-900 transition-colors">
        <div className="absolute top-10 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Breadcrumb items={[{ label: "Kegiatan & Agenda" }]} />
          
          <div className="max-w-3xl mt-6">
            <ScrollReveal variant="blur">
              <p className="text-xs font-mono font-bold tracking-widest text-indigo-500 uppercase mb-3">
                AKSI LAPANGAN
              </p>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Agenda & Aksi Nyata <span className="text-gradient bg-gradient-to-r from-indigo-500 to-purple-500">Kesenden</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Kami menyalurkan sumbangsih tenaga, waktu, dan pikiran langsung ke lapangan. Lihat agenda kegiatan kami yang sedang berjalan maupun yang akan datang.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. KEGIATAN TERBARU GRID */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          kicker="AGENDA AKTIF"
          title="Daftar Aksi & Kegiatan Utama"
          subtitle="Guna merawat keterbukaan informasi, di bawah ini adalah seluruh rangkuman aksi yang sedang kami koordinasikan di lapangan."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((act, index) => {
            const isSelected = currentActivity.id === act.id;
            return (
              <ScrollReveal
                variant="fade-up"
                delay={index * 0.05}
                key={act.id}
                className="h-full"
              >
                <SpotlightCard
                  glowColor={isSelected ? "rgba(99, 102, 241, 0.15)" : "rgba(14, 165, 233, 0.07)"}
                  borderColor={isSelected ? "rgba(99, 102, 241, 0.4)" : "rgba(14, 165, 233, 0.2)"}
                  onClick={() => setSelectedActivity(act)}
                  className={`group cursor-pointer rounded-2xl p-5 border shadow-xs transition-all duration-300 flex flex-col justify-between h-full ${
                    isSelected
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white scale-102"
                      : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-100 dark:border-slate-800/80 hover:shadow-md"
                  }`}
                >
                  <div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border ${
                      isSelected
                        ? "bg-white/10 dark:bg-slate-950/10 border-white/20 dark:border-slate-950/20 text-white dark:text-slate-950"
                        : act.status === "Selesai"
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                        : act.status === "Sedang Berjalan"
                        ? "bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400"
                        : "bg-sky-500/10 border-sky-500/20 text-sky-600 dark:text-sky-400"
                    }`}>
                      {act.status}
                    </span>

                    <h3 className="font-display font-bold text-base mt-4 line-clamp-2 leading-snug group-hover:text-sky-500 dark:group-hover:text-sky-400">
                      {act.title}
                    </h3>
                    <p className={`text-xs mt-2 line-clamp-3 leading-relaxed font-sans ${
                      isSelected ? "text-slate-300 dark:text-slate-600" : "text-slate-500 dark:text-slate-400"
                    }`}>
                      {act.description}
                    </p>
                  </div>

                  <div className={`mt-5 pt-4 border-t flex items-center justify-between text-[11px] font-mono ${
                    isSelected ? "border-white/15 text-slate-300 dark:text-slate-600" : "border-slate-100 dark:border-slate-800 text-slate-400"
                  }`}>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {act.date ? (act.date.split(" ")[0] + " " + (act.date.split(" ")[1] || "")) : ""}
                    </span>
                    <span className="flex items-center gap-0.5">
                      Detail Agenda
                      <ChevronRight className="w-3 h-3 text-sky-500" />
                    </span>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 3. INTERACTIVE AGENDA SECTION */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Col: Photo & Metadata */}
            <motion.div
              key={currentActivity.id + "-left"}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <span className="text-xs font-mono font-bold text-sky-500 uppercase tracking-widest block">
                  RINCIAN AGENDA PILIHAN
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
                  {currentActivity.title}
                </h3>
                
                <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
                  <ImageWithFallback
                    src={currentActivity.image}
                    alt={currentActivity.title}
                    type="activity"
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                  {currentActivity.fullDescription}
                </p>
              </div>

              {/* Event detail panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-900">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <Clock className="w-5 h-5 text-sky-500 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">WAKTU</span>
                    <span className="text-xs sm:text-sm font-semibold">{currentActivity.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <MapPin className="w-5 h-5 text-sky-500 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">LOKASI</span>
                    <span className="text-xs sm:text-sm font-semibold line-clamp-1">{currentActivity.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Col: Timeline/Agenda list */}
            <motion.div
              key={currentActivity.id + "-right"}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <ListOrdered className="w-5 h-5 text-sky-500" />
                  <h4 className="font-display font-bold text-slate-900 dark:text-white text-lg">
                    Rencana Perjalanan (Itinerary) Sesi
                  </h4>
                </div>

                <div className="space-y-4">
                  {currentActivity.agenda?.map((item: string, i: number) => (
                    <div key={i} className="flex gap-4">
                      {/* Badge counter */}
                      <div className="w-7 h-7 rounded-full bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 text-xs font-mono font-bold border border-slate-100 dark:border-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                        0{i + 1}
                      </div>
                      <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 font-sans leading-relaxed pt-0.5">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 p-4 rounded-xl bg-sky-500/5 dark:bg-sky-500/10 border border-sky-500/10 dark:border-sky-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                    Tertarik mengikuti aksi selanjutnya?
                  </span>
                </div>
                <InteractiveButton
                  variant="secondary"
                  className="text-xs font-bold py-1.5 px-3"
                  onClick={() => {
                    // Navigate to Contact or form page
                    const el = document.getElementById("form-kontak");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span>Daftar Lewat Form Kontak</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </InteractiveButton>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. TIMELINE KEGIATAN CHRONOLOGICAL */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <SectionTitle
          kicker="KRONIK AKSIONER"
          title="Lini Masa Kegiatan Berjalan"
          subtitle="Bagan horizontal dan vertikal kronologis dari setiap inisiatif lapangan Kesenden."
          align="center"
        />

        <div className="relative border-l-2 border-slate-100 dark:border-slate-800/80 ml-4 space-y-12">
          {sortedTimelineActivities.map((act, i) => (
            <ScrollReveal
              variant="fade-up"
              delay={i * 0.05}
              key={act.id}
              className="relative pl-8 group cursor-pointer"
              onClick={() => {
                setSelectedActivity(act);
                window.scrollTo({ top: 500, behavior: "smooth" });
              }}
            >
              {/* Dot indicator */}
              <div className={`absolute top-1.5 left-[-7px] w-3.5 h-3.5 rounded-full ring-4 transition-all group-hover:scale-125 ${
                act.status === "Selesai"
                  ? "bg-emerald-500 ring-emerald-500/20"
                  : act.status === "Sedang Berjalan"
                  ? "bg-amber-500 ring-amber-500/20 animate-pulse"
                  : "bg-sky-500 ring-sky-500/20"
              }`} />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase">
                  {act.date}
                </span>
                <span className={`self-start sm:self-auto px-2 py-0.5 rounded-full text-[9px] font-mono font-black uppercase tracking-wider border ${
                  act.status === "Selesai"
                    ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
                    : act.status === "Sedang Berjalan"
                    ? "bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-400"
                    : "bg-sky-500/10 border-sky-500/25 text-sky-600 dark:text-sky-400"
                }`}>
                  {act.status}
                </span>
              </div>

              <SpotlightCard
                glowColor="rgba(14, 165, 233, 0.05)"
                borderColor="rgba(14, 165, 233, 0.15)"
                className="mt-2.5 p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl group-hover:border-sky-500 dark:group-hover:border-sky-500 transition-colors"
              >
                <h4 className="font-display font-bold text-slate-900 dark:text-white leading-snug group-hover:text-sky-500 transition-colors">
                  {act.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-sans">
                  {act.description}
                </p>
                <div className="mt-3.5 flex items-center gap-1.5 text-xs font-bold text-sky-500">
                  <span>Klik untuk Lihat Itinerary Lengkap</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. DOKUMENTASI VISUAL (PHOTOS FEED) */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-10">
            <ImageIcon className="w-5 h-5 text-sky-500" />
            <h3 className="font-display font-extrabold text-xl md:text-2xl text-slate-900 dark:text-white">
              Sorotan Dokumentasi Lapangan
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {activities.map((act, i) => (
              <ScrollReveal
                variant="scale"
                delay={i * 0.05}
                key={i}
              >
                <div
                  className="group relative rounded-2xl overflow-hidden aspect-video border border-slate-200 dark:border-slate-800 shadow-xs cursor-pointer"
                  onClick={() => {
                    setSelectedActivity(act);
                    window.scrollTo({ top: 500, behavior: "smooth" });
                  }}
                >
                  <ImageWithFallback
                    src={act.image}
                    alt={act.title}
                    type="activity"
                    className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-mono font-bold uppercase gap-1">
                    <span>Lihat Agenda</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
