import { useState, useEffect } from "react";
import { RouterProvider, useRouter } from "./hooks/useRouter";
import { CMSProvider } from "./hooks/useCMS";
import { motion, AnimatePresence } from "motion/react";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Beranda from "./pages/Beranda";
import Tentang from "./pages/Tentang";
import Program from "./pages/Program";
import Kegiatan from "./pages/Kegiatan";
import Galeri from "./pages/Galeri";
import Berita from "./pages/Berita";
import Kontak from "./pages/Kontak";
import Aduan from "./pages/Aduan";
import Admin from "./pages/Admin";

function AppContent() {
  const { currentPath } = useRouter();

  useEffect(() => {
    document.title = "KarangTarunaKesenden";
  }, []);

  // Dark mode vs Light mode state (default to dark for that premium, sleek aesthetic)

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
    return "dark";
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const isAdminPage = currentPath.startsWith("/admin");

  // Map path to page components
  const renderPage = () => {
    switch (currentPath) {
      case "/":
        return <Beranda key="home" />;
      case "/tentang":
        return <Tentang key="about" />;
      case "/program":
        return <Program key="program" />;
      case "/kegiatan":
        return <Kegiatan key="activities" />;
      case "/galeri":
        return <Galeri key="gallery" />;
      case "/berita":
        return <Berita key="news" />;
      case "/kontak":
        return <Kontak key="contact" />;
      case "/aduan":
        return <Aduan key="aduan" />;
      case "/admin":
        return <Admin key="admin" />;
      default:
        if (currentPath.startsWith("/admin")) {
          return <Admin key="admin" />;
        }
        return <Beranda key="fallback" />;
    }
  };

  if (isAdminPage) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between transition-colors duration-300">
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col justify-between transition-colors duration-300">
      {/* Top sticky Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main body with page-switching fade transition */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CMSProvider>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </CMSProvider>
  );
}
