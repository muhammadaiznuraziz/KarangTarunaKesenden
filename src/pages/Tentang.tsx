import { useState } from "react";
import { motion } from "motion/react";
import {
  Compass,
  Users,
  Target,
  Award,
  Zap,
  Globe,
  Milestone,
  CheckCircle,
  Twitter,
  Instagram,
  Linkedin,
  Clock,
  BookOpen,
  ArrowRight,
  Shield,
  Heart,
  BarChart,
  Lightbulb,
  Calendar,
  MapPin,
  Briefcase,
  Check,
  Mail,
  Phone,
  X,
  ExternalLink,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Info
} from "lucide-react";
import { useCMS } from "../hooks/useCMS";
import Breadcrumb from "../components/Breadcrumb";
import SectionTitle from "../components/SectionTitle";
import ScrollReveal from "../components/ScrollReveal";
import SpotlightCard from "../components/SpotlightCard";
import InteractiveButton from "../components/InteractiveButton";
import ImageWithFallback from "../components/ImageWithFallback";

// Icon mapper for Values
const iconMap: Record<string, any> = {
  Lightbulb: Lightbulb,
  Users: Users,
  BarChart: BarChart,
  Heart: Heart,
};

interface MemberSocials {
  whatsapp?: string;
  instagram?: string;
  email?: string;
  website?: string;
}

interface KarangTarunaMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  birthInfo: string;
  education: string;
  job: string;
  address: string;
  email: string;
  socials: MemberSocials;
  skills: string[];
  tasks: string[];
  motto: string;
  hope: string;
  accentColor: string;
}

export default function Tentang() {
  const { tentang, members, settings } = useCMS();
  const [selectedMember, setSelectedMember] = useState<KarangTarunaMember | null>(null);

  const dynamicMembers = members as unknown as KarangTarunaMember[];
  const ketua = dynamicMembers.find(m => m.id === "ketua");
  const wakil = dynamicMembers.find(m => m.id === "wakil_ketua");
  const sekretaris = dynamicMembers.find(m => m.id === "sekretaris");
  const bendahara = dynamicMembers.find(m => m.id === "bendahara");
  const seksiList = dynamicMembers.filter(m => m.id.startsWith("seksi_") || !["ketua", "wakil_ketua", "sekretaris", "bendahara"].includes(m.id));

  const renderMemberCard = (member: KarangTarunaMember) => (
    <div
      key={member.id}
      onClick={() => setSelectedMember(member)}
      className="group relative bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800/80 hover:border-sky-500/30 transition-all duration-300 cursor-pointer transform hover:-translate-y-1.5 flex flex-col items-center text-center h-full w-full z-10"
    >
      {/* Accent strip */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl transition-colors duration-300 ${
        member.accentColor === "sky" ? "bg-sky-500" :
        member.accentColor === "indigo" ? "bg-indigo-500" :
        member.accentColor === "rose" ? "bg-rose-500" :
        member.accentColor === "emerald" ? "bg-emerald-500" :
        "bg-amber-500"
      }`} />

      {/* Round Photo */}
      <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-md group-hover:scale-105 transition-transform duration-300 mb-4 mt-2">
        <ImageWithFallback
          src={member.image}
          alt={member.name}
          type="person"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Role tag */}
      <span className={`inline-block text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2 ${
        member.accentColor === "sky" ? "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400" :
        member.accentColor === "indigo" ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400" :
        member.accentColor === "rose" ? "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400" :
        member.accentColor === "emerald" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" :
        "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
      }`}>
        {member.role}
      </span>

      {/* Name */}
      <h4 className="font-display font-extrabold text-base text-slate-800 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors mb-1">
        {member.name}
      </h4>

      {/* Bio */}
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans line-clamp-2 px-1 mb-4">
        {member.bio}
      </p>

      {/* Detail button */}
      <div className="mt-auto flex items-center text-xs font-mono font-bold text-sky-500 group-hover:text-sky-600 dark:text-sky-400 transition-colors">
        <span>Lihat Profil</span>
        <ChevronRight className="w-3.5 h-3.5 ml-0.5 transform group-hover:translate-x-0.5 transition-transform" />
      </div>
    </div>
  );

  return (
    <div className="pt-24 pb-20">
      {/* Hero Header */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-900 transition-colors">
        <div className="absolute top-10 right-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Breadcrumb items={[{ label: "Tentang Kami" }]} />
          
          <div className="max-w-3xl mt-6">
            <ScrollReveal variant="blur">
              <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase mb-3">
                PROFIL YAYASAN
              </p>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                {tentang.hero.title || `Mengenal Dekat Gerakan ${settings?.websiteName || 'Kesenden'}`}
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                {tentang.hero.subtitle || `Kesenden adalah motor penggerak transformasi sosial dan lingkungan terintegrasi. Bersama relawan, kami mengubah tantangan kompleks menjadi aksi nyata terukur berbasis teknologi.`}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. TENTANG ORGANISASI DETAILS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal variant="fade-up">
              <SectionTitle
                kicker="SIAPA KAMI"
                title={tentang.organisasi.title || "Membuka Jalan Kolaborasi Multipihak"}
                className="mb-6!"
              />
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4 whitespace-pre-wrap">
                {tentang.organisasi.content || `Didirikan oleh gabungan pemuda berbakat di bidang sains data, kebijakan sosial, dan konservasi hayati, ${settings?.websiteName || 'Kesenden'} berkomitmen mengatasi masalah sosial langsung ke akar akarnya. Kami meyakini bahwa menyembuhkan lingkungan dan mencerdaskan manusia adalah dua mata uang yang tidak terpisahkan.`}
              </p>
              
              
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal variant="scale" className="relative aspect-16/10 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
              <ImageWithFallback
                src={tentang.organisasi.image}
                alt="Kolaborasi Tim Kesenden"
                type="general"
                className="object-cover w-full h-full"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. VISI & MISI */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
            
            {/* Visi */}
            <ScrollReveal variant="fade-up" className="flex">
              <div className="p-8 md:p-10 rounded-3xl bg-slate-900 text-white flex flex-col justify-between relative overflow-hidden border border-white/10 shadow-xl w-full">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-[80px]" />
                <div className="relative z-10">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase mb-3">
                    VISI UTAMA
                  </h3>
                  <p className="text-xl md:text-2xl font-display font-medium leading-relaxed">
                    "{tentang.visi}"
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 text-xs font-mono text-slate-400">
                  Akselerasi Impak Nasional 2026-2030
                </div>
              </div>
            </ScrollReveal>

            {/* Misi */}
            <ScrollReveal variant="fade-up" delay={0.1} className="flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase mb-2">
                  MISI STRATEGIS
                </p>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 dark:text-white">
                  Langkah Strategis Pencapaian Dampak
                </h3>
              </div>

              <div className="space-y-4">
                {tentang.misi.map((misi, i) => (
                  <div key={i} className="flex gap-3.5 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-1">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {misi}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. NILAI ORGANISASI */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          kicker="PRINSIP & ETOS"
          title="Nilai Luhur Organisasi"
          subtitle="Pilar fundamental yang memandu setiap relawan dan pengurus Kesenden dalam merancang maupun melahirkan inovasi sosial."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(tentang.nilai || []).map((val, i) => {
            const IconComponent = iconMap[val.icon] || Compass;
            return (
              <ScrollReveal
                variant="blur"
                delay={i * 0.1}
                key={i}
                className="h-full"
              >
                <SpotlightCard
                  glowColor="rgba(14, 165, 233, 0.07)"
                  borderColor="rgba(14, 165, 233, 0.2)"
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 flex flex-col h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3">
                    {val.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                    {val.description}
                  </p>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 5. STRUKTUR ORGANISASI (MEMBERS) */}
      <section className="py-24 bg-slate-50/70 dark:bg-slate-950/20 border-y border-slate-100 dark:border-slate-900/60 transition-colors relative overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            kicker="STRUKTUR KEPENGURUSAN"
            title="Karang Taruna Tunas Bhakti"
            subtitle="Struktur organisasi kepengurusan masa bakti periode 2025 - 2028. Silakan klik pada masing-masing pengurus untuk melihat biodata lengkap, keahlian, tugas, dan harapan secara interaktif."
            align="center"
          />

          {/* Tree Structure Container */}
          <div className="mt-16 space-y-16">
            
            {/* LEVEL 1: KETUA */}
            <div className="relative flex flex-col items-center">
              {/* Connection Line from Ketua down to Level 2 (Desktop only) */}
              <div className="hidden md:block absolute bottom-[-64px] left-1/2 -translate-x-1/2 w-0.5 h-16 bg-sky-500/20 dark:bg-sky-500/10" />
              
              <div className="w-full max-w-sm">
                <ScrollReveal variant="fade-up">
                  <div className="text-center mb-3 md:hidden">
                    <span className="text-[10px] font-mono font-extrabold text-sky-600 dark:text-sky-400 uppercase tracking-widest bg-sky-500/10 px-3 py-1 rounded-full">
                      Pimpinan Utama
                    </span>
                  </div>
                  {ketua && renderMemberCard(ketua)}
                </ScrollReveal>
              </div>
            </div>

            {/* LEVEL 2: PENGURUS HARIAN */}
            <div className="relative pt-8">
              {/* Horizontal & Vertical Connections for Level 2 (Desktop only) */}
              <div className="hidden md:block absolute top-0 left-[16.67%] right-[16.67%] h-0.5 bg-sky-500/20 dark:bg-sky-500/10" />
              {/* Central Vertical Connector line from Level 1 */}
              <div className="hidden md:block absolute top-[-32px] left-1/2 -translate-x-1/2 w-0.5 h-8 bg-sky-500/20 dark:bg-sky-500/10" />
              
              {/* Stem down to Level 3 */}
              <div className="hidden md:block absolute bottom-[-64px] left-1/2 -translate-x-1/2 w-0.5 h-16 bg-sky-500/20 dark:bg-sky-500/10" />

              <div className="text-center mb-8 md:hidden">
                <span className="text-[10px] font-mono font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full">
                  Pengurus Harian
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {[wakil, sekretaris, bendahara].map((member, i) => (
                  <div key={member?.id || i} className="relative">
                    {/* Individual vertical stem from horizontal line to card */}
                    <div className="hidden md:block absolute top-[-32px] left-1/2 -translate-x-1/2 w-0.5 h-8 bg-sky-500/20 dark:bg-sky-500/10" />
                    <ScrollReveal variant="fade-up" delay={i * 0.1}>
                      {member && renderMemberCard(member)}
                    </ScrollReveal>
                  </div>
                ))}
              </div>
            </div>

            {/* LEVEL 3: SEKSI-SEKSI */}
            <div className="relative pt-12">
              {/* Horizontal connection for 5 columns on desktop */}
              <div className="hidden lg:block absolute top-0 left-[10%] right-[10%] h-0.5 bg-sky-500/20 dark:bg-sky-500/10" />
              {/* Central vertical connector line from Level 2 */}
              <div className="hidden lg:block absolute top-[-48px] left-1/2 -translate-x-1/2 w-0.5 h-12 bg-sky-500/20 dark:bg-sky-500/10" />

              {/* Horizontal connection on tablet (3 columns or 2 columns helper) */}
              <div className="hidden md:block lg:hidden absolute top-0 left-[25%] right-[25%] h-0.5 bg-sky-500/20 dark:bg-sky-500/10" />
              <div className="hidden md:block lg:hidden absolute top-[-48px] left-1/2 -translate-x-1/2 w-0.5 h-12 bg-sky-500/20 dark:bg-sky-500/10" />

              <div className="text-center mb-8 lg:hidden">
                <span className="text-[10px] font-mono font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">
                  Divisi & Seksi Bidang
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
                {seksiList.map((member, i) => (
                  <div key={member.id} className="relative">
                    {/* Individual vertical stems for desktop (5 columns) */}
                    <div className="hidden lg:block absolute top-[-48px] left-1/2 -translate-x-1/2 w-0.5 h-12 bg-sky-500/20 dark:bg-sky-500/10" />
                    {/* Individual vertical stems for tablet */}
                    <div className="hidden md:block lg:hidden absolute top-[-48px] left-1/2 -translate-x-1/2 w-0.5 h-12 bg-sky-500/20 dark:bg-sky-500/10" />
                    <ScrollReveal variant="fade-up" delay={i * 0.08}>
                      {renderMemberCard(member)}
                    </ScrollReveal>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* MODAL POPUP FOR DETAILED MEMBER INFO */}
        {selectedMember && (
          <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800/80 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative outline-none"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-8">
                {/* LEFT COLUMN: Photo, name, socials */}
                <div className="md:col-span-5 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800/80 pb-6 md:pb-0 md:pr-8">
                  <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-md mb-4 mt-4">
                    <ImageWithFallback
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      type="person"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 dark:text-white mb-1 leading-tight">
                    {selectedMember.name}
                  </h3>

                  <span className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 ${
                    selectedMember.accentColor === "sky" ? "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400" :
                    selectedMember.accentColor === "indigo" ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400" :
                    selectedMember.accentColor === "rose" ? "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400" :
                    selectedMember.accentColor === "emerald" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" :
                    "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
                  }`}>
                    {selectedMember.role}
                  </span>

                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans px-2 mb-6 italic">
                    "{selectedMember.bio}"
                  </p>

                  {/* Socials & Contact Actions */}
                  <div className="w-full space-y-2.5 px-2">
                    {selectedMember.socials.whatsapp && (
                      <a
                        href={selectedMember.socials.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-mono font-bold text-xs transition-colors shadow-sm"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    {selectedMember.socials.instagram && (
                      <a
                        href={selectedMember.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:opacity-95 text-white font-mono font-bold text-xs transition-opacity shadow-sm"
                      >
                        <Instagram className="w-4 h-4" />
                        <span>Instagram</span>
                      </a>
                    )}
                    {selectedMember.socials.email && (
                      <a
                        href={selectedMember.socials.email}
                        className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono font-bold text-xs transition-colors border border-slate-200 dark:border-slate-700/50"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Email Anggota</span>
                      </a>
                    )}
                    {selectedMember.socials.website && (
                      <a
                        href={selectedMember.socials.website}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 font-mono font-bold text-xs transition-colors border border-sky-500/20"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Website Personal</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* RIGHT COLUMN: Biodata, details */}
                <div className="md:col-span-7 space-y-5">
                  {/* Sub-card: Biodata Ringkas */}
                  <div className="bg-slate-50/60 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                    <h4 className="font-display font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider mb-3.5 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
                      <Info className="w-4 h-4 text-sky-500" />
                      <span>Biodata Pengurus</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                      <div className="flex gap-2.5 items-start">
                        <Calendar className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-slate-400 font-medium text-[10px]">Tempat, Tanggal Lahir</p>
                          <p className="text-slate-700 dark:text-slate-300 font-semibold mt-0.5">{selectedMember.birthInfo}</p>
                        </div>
                      </div>
                      <div className="flex gap-2.5 items-start">
                        <BookOpen className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-slate-400 font-medium text-[10px]">Pendidikan</p>
                          <p className="text-slate-700 dark:text-slate-300 font-semibold mt-0.5">{selectedMember.education}</p>
                        </div>
                      </div>
                      <div className="flex gap-2.5 items-start">
                        <Briefcase className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-slate-400 font-medium text-[10px]">Pekerjaan</p>
                          <p className="text-slate-700 dark:text-slate-300 font-semibold mt-0.5">{selectedMember.job}</p>
                        </div>
                      </div>
                      <div className="flex gap-2.5 items-start">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-slate-400 font-medium text-[10px]">Alamat Tinggal</p>
                          <p className="text-slate-700 dark:text-slate-300 font-semibold mt-0.5">{selectedMember.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sub-card: Tugas & Tanggung Jawab */}
<div className="bg-slate-50/60 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
  <h4 className="font-display font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
    <Check className="w-4 h-4 text-emerald-500" />
    <span>Tugas di Organisasi</span>
  </h4>
  <ul className="space-y-2">
    {(selectedMember.tasks || []).map((task, idx) => (
      <li key={idx} className="flex gap-2 items-start text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
        <div className="w-4 h-4 rounded-full bg-sky-500/10 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
          <Check className="w-3 h-3" />
        </div>
        <span>{task}</span>
      </li>
    ))}
  </ul>
</div>

{/* Sub-card: Keahlian */}
<div>
  <h4 className="font-display font-bold text-[10px] text-slate-400 uppercase tracking-widest mb-2">Keahlian</h4>
  <div className="flex flex-wrap gap-1.5">
    {(selectedMember.skills || []).map((skill, idx) => (
      <span
        key={idx}
        className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50 font-sans"
      >
        {skill}
      </span>
    ))}
  </div>
</div>

                  {/* Sub-card: Moto Hidup */}
                  <div className="p-3.5 border-l-4 border-sky-500 bg-sky-500/5 dark:bg-sky-500/10 rounded-r-2xl">
                    <p className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Moto Hidup</span>
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans italic leading-relaxed">
                      "{selectedMember.motto}"
                    </p>
                  </div>

                  {/* Sub-card: Harapan untuk Karang Taruna */}
                  <div className="bg-sky-500/5 dark:bg-sky-500/10 p-4 rounded-2xl border border-sky-500/10">
                    <h4 className="font-display font-bold text-xs text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Target className="w-4 h-4" />
                      <span>Harapan untuk Karang Taruna</span>
                    </h4>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                      {selectedMember.hope}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </section>

      {/* 6. PRESTASI */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-4 space-y-4">
            <ScrollReveal variant="fade-up">
              <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase">
                APRESIASI DUNIA
              </p>
              <h3 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
                Apresiasi & Prestasi Kesenden
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Dedikasi kolaboratif kami berhasil mengukir beberapa tonggak penghargaan prestisius, memacu tim untuk melipatgandakan energi kebaikan secara luas.
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {(tentang.prestasi || []).map((ach, i) => (
              <ScrollReveal
                variant="blur"
                delay={i * 0.1}
                key={i}
                className="h-full"
              >
                <SpotlightCard
                  glowColor="rgba(245, 158, 11, 0.05)"
                  borderColor="rgba(245, 158, 11, 0.15)"
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 flex gap-4 h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest">
                      TAHUN {ach.year}
                    </span>
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mt-1 leading-snug">
                      {ach.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-sans">
                      {ach.description}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6.5. SEJARAH / MENGENAL PERJALANAN KAMI */}
      {tentang.sejarah && (
        <section className="py-20 bg-slate-50/50 dark:bg-slate-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-6">
                <ScrollReveal variant="fade-up">
                  <SectionTitle
                    kicker="JEJAK LANGKAH"
                    title={tentang.sejarah.title || "Mengenal Perjalanan Kami"}
                    className="mb-6!"
                  />
                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4 whitespace-pre-wrap">
                    {tentang.sejarah.content}
                  </p>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-6 lg:order-1">
                <ScrollReveal variant="scale" className="relative aspect-square md:aspect-16/10 rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
                  <ImageWithFallback
                    src={tentang.sejarah.image}
                    alt="Sejarah Kesenden"
                    type="general"
                    className="object-cover w-full h-full"
                  />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. TIMELINE PERJALANAN (MILESTONES) */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-4xl mx-auto px-4">
          <SectionTitle
            kicker="HISTORI GERAKAN"
            title="Lini Masa Perjalanan Kami"
            subtitle="Dari sebuah gagasan kecil beranggotakan 12 orang di garasi rumah, hingga berkembang menjadi gerakan berdampak nasional."
            align="center"
          />

          {/* Vertical Timeline */}
          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-12 py-4">
            {(tentang.timeline || []).map((time, i) => (
              <ScrollReveal
                variant="fade-up"
                delay={i * 0.1}
                key={i}
                className="relative pl-8 group"
              >
                {/* Year tag left aligned on desktop */}
                <div className="absolute top-0.5 left-[-16px] md:left-[-148px] w-8 h-8 rounded-full bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/20 flex items-center justify-center font-display font-black text-xs md:text-sm shadow-sm md:w-28 md:h-10 md:rounded-xl">
                  {time.year}
                </div>

                {/* Bullet point on the vertical line */}
                <div className="absolute top-3 md:top-5 left-[-4.5px] w-2.5 h-2.5 rounded-full bg-sky-500 ring-4 ring-sky-500/20 dark:ring-sky-500/10 group-hover:scale-125 transition-transform" />

                {/* Card block */}
                <SpotlightCard
                  glowColor="rgba(14, 165, 233, 0.05)"
                  borderColor="rgba(14, 165, 233, 0.1)"
                  className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xs"
                >
                  <h4 className="font-display font-extrabold text-base md:text-lg text-slate-900 dark:text-white leading-snug">
                    {time.title}
                  </h4>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-sans">
                    {time.description}
                  </p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
