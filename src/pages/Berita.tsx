import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  ArrowUpRight,
  User,
  Filter,
  Eye,
  X
} from "lucide-react";
import { useCMS } from "../hooks/useCMS";
import { NewsPost } from "../types";
import Breadcrumb from "../components/Breadcrumb";
import SectionTitle from "../components/SectionTitle";
import ScrollReveal from "../components/ScrollReveal";
import SpotlightCard from "../components/SpotlightCard";
import InteractiveButton from "../components/InteractiveButton";
import ImageWithFallback from "../components/ImageWithFallback";

export default function Berita() {
  const { news } = useCMS();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  // Simulated article detail modal
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);

  const categories = ["Semua", "Teknologi & Lingkungan", "Pendidikan & Sosial", "Internal & Kerelawanan"];

  // Filter & Search Logic
  const filteredArticles = useMemo(() => {
    return news.filter((post) => {
      const matchesCategory = selectedCategory === "Semua" || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [news, searchQuery, selectedCategory]);

  // Featured Article (We'll use the featured flagged item, fallback to first)
  const featuredArticle = useMemo(() => {
    return news.find((p: any) => p.featured) || news[0];
  }, [news]);

  // Items per page
  const itemsPerPage = 2;
  
  // Reset page when filters change
  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage) || 1;
  const paginatedArticles = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredArticles.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredArticles, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  return (
    <div className="pt-24 pb-20">
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-900 transition-colors">
        <div className="absolute top-10 right-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Breadcrumb items={[{ label: "Portal Warta" }]} />
          
          <div className="max-w-3xl mt-6">
            <ScrollReveal variant="blur">
              <p className="text-xs font-mono font-bold tracking-widest text-sky-500 uppercase mb-3">
                INFORMASI & PERS
              </p>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Warta & Kabar Terkini <span className="text-gradient bg-gradient-to-r from-sky-500 to-indigo-500">Kesenden</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="blur" delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Baca rilis berita resmi, opini sosial, laporan rekapitulasi, dan liputan dokumentasi tentang karya nyata relawan kami di seluruh tanah air.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ARTICLE SECTION */}
      {featuredArticle && selectedCategory === "Semua" && searchQuery === "" && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            kicker="SOROTAN UTAMA"
            title="Artikel Unggulan Terkini"
            className="mb-8!"
          />

          <ScrollReveal variant="fade-up">
            <SpotlightCard
              glowColor="rgba(14, 165, 233, 0.08)"
              borderColor="rgba(14, 165, 233, 0.2)"
              onClick={() => setSelectedArticle(featuredArticle)}
              className="group cursor-pointer bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              contentClassName="grid grid-cols-1 lg:grid-cols-12 gap-0 h-full w-full"
            >
              <div className="lg:col-span-7 relative aspect-video lg:aspect-auto min-h-[300px] overflow-hidden rounded-l-[23px]">
                <span className="absolute top-4 left-4 z-10 bg-sky-500 text-white font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  SOROTAN UTAMA
                </span>
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  type="news"
                  className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500"
                />
              </div>

              <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredArticle.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl md:text-2xl text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors leading-snug">
                    {featuredArticle.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                      Oleh {featuredArticle.author}
                    </span>
                  </div>

                  <InteractiveButton variant="secondary" className="text-xs">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </InteractiveButton>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </section>
      )}

      {/* 3. SEARCH & FILTERS BAR */}
      <section className="py-8 bg-slate-50 dark:bg-slate-950/30 border-y border-slate-100 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Search box */}
          <div className="lg:col-span-5 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari artikel warta..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // reset to page 1
              }}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:text-white"
            />
          </div>

          {/* Filters column */}
          <div className="lg:col-span-7 flex flex-wrap items-center justify-end gap-2">
            <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1); // reset to page 1
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm"
                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800/60"
                  }`}
                >
                  {cat.split("&")[0].trim()}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LATEST NEWS LIST */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {searchQuery || selectedCategory !== "Semua" ? (
          <p className="text-xs font-mono text-slate-400 mb-8">
            Ditemukan {filteredArticles.length} artikel pencarian
          </p>
        ) : (
          <h2 className="font-display font-bold text-slate-900 dark:text-white text-xl md:text-2xl mb-8">
            Seluruh Berita & Rilis Resmi
          </h2>
        )}

        {paginatedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {paginatedArticles.map((post, index) => (
              <ScrollReveal
                variant="fade-up"
                delay={index * 0.05}
                key={post.id}
                className="h-full"
              >
                <SpotlightCard
                  glowColor="rgba(14, 165, 233, 0.05)"
                  borderColor="rgba(14, 165, 233, 0.15)"
                  onClick={() => setSelectedArticle(post)}
                  className="group cursor-pointer bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden rounded-t-[23px]">
                      <span className="absolute top-3 left-3 z-10 bg-slate-900/80 backdrop-blur-sm text-white font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                        {post.category}
                      </span>
                      <ImageWithFallback
                        src={post.image}
                        alt={post.title}
                        type="news"
                        className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-300"
                      />
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 mt-4 flex items-center justify-between border-t border-slate-50 dark:border-slate-800/50 pt-4">
                    <span className="text-xs text-slate-400 font-mono font-semibold">
                      Penulis: {post.author}
                    </span>
                    <InteractiveButton variant="secondary" className="text-xs">
                      <span>Baca Selengkapnya</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </InteractiveButton>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/30 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans">
              Tidak ada artikel berita yang cocok dengan kata kunci atau kategori tersebut.
            </p>
          </div>
        )}

        {/* 5. ACTIVE PAGINATION ROW */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => {
              const pageNum = i + 1;
              const isSelected = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`w-10 h-10 rounded-xl text-xs font-bold font-mono transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs"
                      : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
              aria-label="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* 6. IMMERSIVE ARTICLE DETAIL MODAL */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-950 max-w-3xl w-full rounded-3xl border border-slate-100 dark:border-slate-900 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Modal Banner Image */}
              <div className="relative aspect-16/9 overflow-hidden">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 backdrop-blur-md text-white hover:bg-slate-950 cursor-pointer border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="absolute bottom-4 left-4 z-10 px-3 py-1 bg-sky-500 text-white font-mono text-[10px] font-bold uppercase rounded-full">
                  {selectedArticle.category}
                </span>
                <ImageWithFallback
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  type="news"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Scrollable Content */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                  <span>Ditulis oleh: {selectedArticle.author}</span>
                  <span>•</span>
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>

                <h2 className="text-2xl md:text-3xl font-display font-black text-slate-900 dark:text-white leading-tight">
                  {selectedArticle.title}
                </h2>

                <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-sans font-medium italic border-l-2 border-sky-500 pl-3 leading-relaxed">
                  "{selectedArticle.excerpt}"
                </p>

                <div className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-sans space-y-4 pt-2">
                  <p>{selectedArticle.content}</p>
                  <p>Inisiatif ini membuktikan bahwa dedikasi anak muda di bidang teknologi dan sosial dapat saling melengkapi deim menghadirkan solusi konkret yang berakar pada pemahaman empati terhadap ekosistem setempat.</p>
                </div>
              </div>

              {/* Footer controls */}
              <div className="p-6 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between bg-slate-50 dark:bg-slate-900/40">
                <div className="flex items-center gap-1 text-slate-400 text-xs">
                  <Eye className="w-4 h-4 text-sky-500" />
                  <span>Dibaca 240+ kali pekan ini</span>
                </div>
                <InteractiveButton
                  onClick={() => setSelectedArticle(null)}
                  variant="secondary"
                  className="px-6 py-2.5 text-xs"
                >
                  Tutup Kabar Berita
                </InteractiveButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
