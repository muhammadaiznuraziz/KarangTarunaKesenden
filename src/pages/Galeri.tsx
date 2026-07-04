import { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Maximize2,
  Compass,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Video as VideoIcon
} from "lucide-react";
import { useCMS } from "../hooks/useCMS";
import { GalleryItem } from "../types";
import Breadcrumb from "../components/Breadcrumb";
import SectionTitle from "../components/SectionTitle";
import ScrollReveal from "../components/ScrollReveal";
import SpotlightCard from "../components/SpotlightCard";
import InteractiveButton from "../components/InteractiveButton";
import ImageWithFallback from "../components/ImageWithFallback";

// Simulating some rich video album content for video category
interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  views: string;
}

const VIDEOS: VideoItem[] = [
  {
    id: "v1",
    title: "Cinematic NusaHijau: Harapan Baru di Lereng Merapi",
    description: "Dokumentasi sinematik pelestarian alam dan reboisasi presisi menggunakan drone multispektoral Kesenden.",
    thumbnail: "",
    duration: "04:32",
    views: "1.2k views"
  },
  {
    id: "v2",
    title: "Mengintip Sehari Belajar di NusaHub Sarolangun",
    description: "Keceriaan anak-anak asuh pedalaman saat berpetualang mengenal logika coding web pertama mereka.",
    thumbnail: "",
    duration: "03:15",
    views: "850 views"
  }
];

export default function Galeri() {
  const { gallery } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoPlayId, setVideoPlayId] = useState<string | null>(null);

  const categories = ["Semua", "Aksi Sosial", "Teknologi & Inovasi", "Pendidikan", "Lingkungan", "Rapat Kerja"];

  // Filter gallery items
  const filteredGallery = selectedCategory === "Semua"
    ? gallery
    : gallery.filter(item => item.category === selectedCategory);

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredGallery.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredGallery.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <div className="pt-24 pb-20">
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-900 transition-colors">
        <div className="absolute top-10 right-10 w-96 h-96 bg-pink-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Breadcrumb items={[{ label: "Galeri Dokumentasi" }]} />
          
          <div className="max-w-3xl mt-6">
            <ScrollReveal variant="blur">
              <p className="text-xs font-mono font-bold tracking-widest text-pink-500 uppercase mb-3">
                ARSIP VISUAL
              </p>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Sorotan Galeri & Album <span className="text-gradient bg-gradient-to-r from-pink-500 to-sky-500">Kesenden</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Rekam jejak, wajah ceria, kepedulian tulus, dan rupa aksi nyata kami di lapangan yang terabadikan dalam bentuk foto dan video dokumentasi resmi.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES FILTER BAR */}
      <section className="py-8 border-b border-slate-100 dark:border-slate-900/80 bg-white dark:bg-slate-950 sticky top-[72px] z-30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-mono font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase">
            Album & Kategori:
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

      {/* 3. PHOTO GRID / MASONRY */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-10">
          <ImageIcon className="w-5 h-5 text-sky-500" />
          <h2 className="font-display font-bold text-slate-900 dark:text-white text-xl md:text-2xl">
            Arsip Foto Dokumentasi ({filteredGallery.length})
          </h2>
        </div>

        {/* Masonry-like grid using grid-rows auto */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {filteredGallery.map((item, idx) => {
            // Give specific cards different height ratios for a masonry vibe
            const isTall = idx % 3 === 1;
            return (
              <ScrollReveal
                variant="fade-up"
                delay={idx * 0.05}
                key={item.id}
                className="h-full"
              >
                <SpotlightCard
                  glowColor="rgba(244, 63, 94, 0.05)"
                  borderColor="rgba(244, 63, 94, 0.15)"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative rounded-3xl overflow-hidden shadow-xs cursor-pointer transition-transform duration-500 hover:shadow-xl ${
                    isTall ? "aspect-[4/5]" : "aspect-4/3"
                  }`}
                >
                  <ImageWithFallback
                    src={item.image || item.url}
                    alt={item.title}
                    type="gallery"
                    className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
                  />
                  
                  {/* Visual hover screen */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 md:p-6">
                    <span className="text-[9px] md:text-[10px] font-mono font-bold uppercase bg-sky-500 text-white px-2.5 py-0.5 rounded-full w-max">
                      {item.category}
                    </span>
                    <h3 className="font-display font-bold text-white text-sm md:text-base mt-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-300 text-xs mt-1.5 line-clamp-2 leading-relaxed font-sans">
                      {item.description}
                    </p>
                    
                    <div className="mt-4 flex items-center justify-between text-[11px] text-white/80 font-mono">
                      <span>Lihat Ukuran Penuh</span>
                      <Maximize2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 4. CINEMATIC VIDEO ARCHIVES */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-10">
            <VideoIcon className="w-5 h-5 text-pink-500" />
            <h2 className="font-display font-bold text-slate-900 dark:text-white text-xl md:text-2xl">
              Arsip Video & Film Pendek
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VIDEOS.map((vid, index) => (
              <ScrollReveal
                variant="fade-up"
                delay={index * 0.1}
                key={vid.id}
              >
                <SpotlightCard
                  glowColor="rgba(244, 63, 94, 0.05)"
                  borderColor="rgba(244, 63, 94, 0.1)"
                  className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between h-full"
                >
                  <div className="relative aspect-video overflow-hidden rounded-t-[23px]">
                    <ImageWithFallback
                      src={vid.thumbnail}
                      alt={vid.title}
                      type="gallery"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Glass Play button overlay */}
                    <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                      <button
                        onClick={() => setVideoPlayId(vid.id)}
                        className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/40 border border-white/20 text-white backdrop-blur-sm flex items-center justify-center transform group-hover:scale-110 transition-all cursor-pointer shadow-lg"
                      >
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      </button>
                    </div>

                    <span className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded-md font-mono text-[10px] text-white">
                      {vid.duration}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                      <span>YOUTUBE RESMI</span>
                      <span>{vid.views}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-2 leading-snug">
                      {vid.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 font-sans">
                      {vid.description}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Nav Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Nav Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white cursor-pointer transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="max-w-4xl w-full flex flex-col items-center relative px-8">
              <motion.img
                key={filteredGallery[lightboxIndex].id}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={filteredGallery[lightboxIndex].image || filteredGallery[lightboxIndex].url}
                alt={filteredGallery[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] rounded-2xl object-contain shadow-2xl border border-white/10"
              />
              
              <div className="mt-5 text-center text-white max-w-xl">
                <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase bg-sky-500/10 px-2.5 py-0.5 rounded-full">
                  {filteredGallery[lightboxIndex].category}
                </span>
                <h3 className="font-display font-bold text-lg md:text-xl mt-3">
                  {filteredGallery[lightboxIndex].title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400 font-sans">
                  {filteredGallery[lightboxIndex].description}
                </p>
              </div>

              {/* Counter status label */}
              <div className="mt-4 text-xs font-mono text-slate-500">
                {lightboxIndex + 1} dari {filteredGallery.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. CINEMATIC VIDEO MODAL PLAYER */}
      <AnimatePresence>
        {videoPlayId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <button
              onClick={() => setVideoPlayId(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Simulating a cinematic YouTube player layout */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl w-full aspect-video rounded-3xl overflow-hidden bg-black border border-white/10 relative shadow-2xl"
            >
              <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-t from-black/80 via-transparent to-black/40 text-white">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-sky-500 animate-spin-slow" />
                  <span className="text-xs font-mono tracking-wider font-bold">NUSA KARYA CINEMA HUB</span>
                </div>

                <div className="text-center py-16 space-y-4">
                  <Play className="w-16 h-16 text-sky-400 fill-sky-400 mx-auto animate-pulse" />
                  <h3 className="font-display font-extrabold text-xl md:text-2xl">
                    {VIDEOS.find(v => v.id === videoPlayId)?.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto font-sans">
                    Video ini sedang disimulasikan. Di lingkungan produksi, pemutar video interaktif YouTube/Vimeo akan dimuat secara penuh di sini.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>0:00 / {VIDEOS.find(v => v.id === videoPlayId)?.duration}</span>
                  <InteractiveButton
                    onClick={() => setVideoPlayId(null)}
                    variant="secondary"
                    className="px-4 py-1.5 text-xs font-bold"
                  >
                    Tutup Pemutar Film
                  </InteractiveButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
