import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Compass,
  GraduationCap,
  Trees,
  Cpu,
  Heart,
  Calendar,
  Clock,
  ArrowRight,
  TrendingUp,
  X,
  Sparkles,
  Award,
  BookOpen
} from "lucide-react";
import { BRAND_NAME } from "../constants/data";
import { useCMS } from "../hooks/useCMS";
import { ProgramItem } from "../types";
import Breadcrumb from "../components/Breadcrumb";
import SectionTitle from "../components/SectionTitle";
import ScrollReveal from "../components/ScrollReveal";
import SpotlightCard from "../components/SpotlightCard";
import InteractiveButton from "../components/InteractiveButton";
import ImageWithFallback from "../components/ImageWithFallback";

// Icon mapping for categories
const categoryIconMap: Record<string, any> = {
  Pendidikan: GraduationCap,
  Lingkungan: Trees,
  Teknologi: Cpu,
  Sosial: Heart,
};

export default function Program() {
  const { programs } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedProgram, setSelectedProgram] = useState<any | null>(null);

  const categories = ["Semua", "Pendidikan", "Lingkungan", "Teknologi", "Sosial"];

  // Filter programs by category
  const filteredPrograms = selectedCategory === "Semua"
    ? programs
    : programs.filter(p => p.category === selectedCategory);

  // Split programs by status for specialized groups
  const activePrograms = programs.filter(p => p.status === "Aktif");
  const annualPrograms = programs.filter(p => p.status === "Tahunan");
  const upcomingPrograms = programs.filter(p => p.status === "Mendatang");

  return (
    <div className="pt-24 pb-20">
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-900 transition-colors">
        <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Breadcrumb items={[{ label: "Program Kerja" }]} />
          
          <div className="max-w-3xl mt-6">
            <ScrollReveal variant="blur">
              <p className="text-xs font-mono font-bold tracking-widest text-emerald-500 uppercase mb-3">
                KARYA & INOVASI
              </p>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Portofolio Program <span className="text-gradient bg-gradient-to-r from-emerald-500 to-sky-500">Kesenden</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Kami menyusun agenda kerja berdasarkan riset kebutuhan sosial riil, menggabungkan metode konvensional dengan teknologi rekayasa demi dampak yang berlipat ganda.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES FILTER BAR */}
      <section className="py-8 border-b border-slate-100 dark:border-slate-900/80 bg-white dark:bg-slate-950 sticky top-[72px] z-30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-mono font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase">
            Saring Kategori:
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm scale-102"
                      : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC PROGRAMS VIEW */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((prog, index) => {
            const IconComp = categoryIconMap[prog.category] || Compass;
            return (
              <ScrollReveal
                variant="fade-up"
                delay={index * 0.05}
                key={prog.id}
                className="h-full"
              >
                <SpotlightCard
                  glowColor="rgba(16, 185, 129, 0.07)"
                  borderColor="rgba(16, 185, 129, 0.2)"
                  onClick={() => setSelectedProgram(prog)}
                  className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden rounded-t-[23px]">
                      {/* Status Badge */}
                      <div className="absolute top-3 left-3 z-10 flex gap-2">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border border-white/10 text-white ${
                          prog.status === "Aktif"
                            ? "bg-emerald-500/85"
                            : prog.status === "Tahunan"
                            ? "bg-indigo-500/85"
                            : "bg-sky-500/85"
                        }`}>
                          {prog.status}
                        </span>
                      </div>

                      <ImageWithFallback
                        src={prog.image}
                        alt={prog.title}
                        type="program"
                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-sky-500">
                        <IconComp className="w-4 h-4" />
                        <span>{prog.category}</span>
                      </div>

                      <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors leading-snug">
                        {prog.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 font-sans">
                        {prog.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 mt-4">
                    {prog.impactMetric && (
                      <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 mb-4 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-400">{prog.impactLabel}</span>
                        <span className="font-display font-extrabold text-sm text-emerald-500">{prog.impactMetric}</span>
                      </div>
                    )}

                    <InteractiveButton variant="secondary" className="w-full py-2.5 text-xs">
                      <span>Lihat Detail & Dampak</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </InteractiveButton>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 4. CHRONOLOGICAL CLASSIFICATIONS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            kicker="STRUKTUR PROGRAM"
            title="Klasifikasi Agenda Kesenden"
            subtitle="Memilah program berdasarkan prioritas rentang waktu eksekusi demi efisiensi dan akuntabilitas publik yang maksimal."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Column Active */}
            <ScrollReveal variant="fade-up" className="space-y-6">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
                <span className="font-display font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                  🟢 Program Aktif (Sirkuler)
                </span>
                <span className="text-xs font-mono font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full">
                  {activePrograms.length}
                </span>
              </div>
              <div className="space-y-4">
                {activePrograms.map((p) => (
                  <SpotlightCard
                    key={p.id}
                    glowColor="rgba(16, 185, 129, 0.05)"
                    borderColor="rgba(16, 185, 129, 0.1)"
                    onClick={() => setSelectedProgram(p)}
                    className="p-5 bg-white dark:bg-slate-900 rounded-xl cursor-pointer"
                  >
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 font-sans">
                      {p.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </ScrollReveal>

            {/* Column Annual */}
            <ScrollReveal variant="fade-up" delay={0.1} className="space-y-6">
              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between">
                <span className="font-display font-bold text-indigo-700 dark:text-indigo-400 text-sm">
                  🔄 Program Tahunan (Siklik)
                </span>
                <span className="text-xs font-mono font-bold bg-indigo-500 text-white px-2 py-0.5 rounded-full">
                  {annualPrograms.length}
                </span>
              </div>
              <div className="space-y-4">
                {annualPrograms.map((p) => (
                  <SpotlightCard
                    key={p.id}
                    glowColor="rgba(99, 102, 241, 0.05)"
                    borderColor="rgba(99, 102, 241, 0.1)"
                    onClick={() => setSelectedProgram(p)}
                    className="p-5 bg-white dark:bg-slate-900 rounded-xl cursor-pointer"
                  >
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 font-sans">
                      {p.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </ScrollReveal>

            {/* Column Upcoming */}
            <ScrollReveal variant="fade-up" delay={0.2} className="space-y-6">
              <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-between">
                <span className="font-display font-bold text-sky-700 dark:text-sky-400 text-sm">
                  🚀 Program Mendatang (Eksplorasi)
                </span>
                <span className="text-xs font-mono font-bold bg-sky-500 text-white px-2 py-0.5 rounded-full">
                  {upcomingPrograms.length}
                </span>
              </div>
              <div className="space-y-4">
                {upcomingPrograms.map((p) => (
                  <SpotlightCard
                    key={p.id}
                    glowColor="rgba(14, 165, 233, 0.05)"
                    borderColor="rgba(14, 165, 233, 0.1)"
                    onClick={() => setSelectedProgram(p)}
                    className="p-5 bg-white dark:bg-slate-900 rounded-xl cursor-pointer"
                  >
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 font-sans">
                      {p.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE DETAILED DRAWER MODAL */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end"
          >
            {/* Click outside container */}
            <div className="flex-1" onClick={() => setSelectedProgram(null)} />

            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="w-full max-w-2xl bg-white dark:bg-slate-950 shadow-2xl border-l border-slate-100 dark:border-slate-900 p-6 md:p-8 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                {/* Header controls */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-900">
                  <span className="text-xs font-mono font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 px-3 py-1 rounded-full uppercase tracking-widest">
                    PROGRAM {selectedProgram.category}
                  </span>
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cover photo */}
                <div className="mt-6 aspect-video rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800">
                  <ImageWithFallback
                    src={selectedProgram.image}
                    alt={selectedProgram.title}
                    type="program"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="mt-6 space-y-4">
                  <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
                    {selectedProgram.title}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic border-l-2 border-sky-500 pl-3">
                    {selectedProgram.description}
                  </p>
                  
                  <div className="pt-2">
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">
                      Latar Belakang & Detail Gerakan
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2 font-sans">
                      {selectedProgram.longDescription || selectedProgram.fullDescription}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom specifications */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-900 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60">
                    <span className="text-xs text-slate-400 block mb-1">Tanggal Mulai Program:</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-sky-500" />
                      {selectedProgram.startDate || "TBA"}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60">
                    <span className="text-xs text-slate-400 block mb-1">Status Proyek:</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-500" />
                      {selectedProgram.status}
                    </span>
                  </div>
                </div>

                {selectedProgram.impactMetric && (
                  <div className="p-4 rounded-xl bg-sky-500/5 border border-sky-500/10 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">Indikator Impak Terkini:</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1 block">
                        {selectedProgram.impactLabel}
                      </span>
                    </div>
                    <div className="text-2xl font-display font-black text-sky-500">
                      {selectedProgram.impactMetric}
                    </div>
                  </div>
                )}

                <InteractiveButton
                  onClick={() => setSelectedProgram(null)}
                  variant="secondary"
                  className="w-full py-3 text-xs justify-center"
                >
                  Tutup Rincian
                </InteractiveButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
