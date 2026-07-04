import { useState, useEffect } from "react";
import { useRouter } from "../hooks/useRouter";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, ArrowRight, Compass } from "lucide-react";
import { BRAND_NAME } from "../constants/data";
import { useCMS } from "../hooks/useCMS";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: "Beranda", path: "/" },
  { label: "Tentang", path: "/tentang" },
  { label: "Program", path: "/program" },
  { label: "Kegiatan", path: "/kegiatan" },
  { label: "Galeri", path: "/galeri" },
  { label: "Berita", path: "/berita" },
  { label: "Kontak", path: "/kontak" },
];

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const { currentPath, navigate } = useRouter();
  const { settings, navbar } = useCMS();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page navigate
  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const logoValue = navbar?.logo || settings?.logo || BRAND_NAME;
  const isLogoUrl = logoValue && (
    logoValue.startsWith("http://") || 
    logoValue.startsWith("https://") || 
    logoValue.startsWith("/") || 
    logoValue.startsWith("data:")
  );

  const itemsToRender = navbar?.navItems || NAV_ITEMS;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm border-b border-slate-100 dark:border-slate-900 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("/")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            {isLogoUrl ? (
              <img
                src={logoValue}
                alt={navbar?.websiteName || settings?.websiteName}
                className="h-9 w-auto object-contain max-w-[150px] transition-all"
                referrerPolicy="no-referrer"
              />
            ) : (
              <>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 transform group-hover:rotate-6 transition-all duration-300">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors duration-200">
                  {logoValue}
                </span>
              </>
            )}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {itemsToRender.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-indicator"
                      className="absolute inset-0 bg-slate-100 dark:bg-slate-900 rounded-lg -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-500 animate-pulse-slow" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-500" />
              )}
            </button>

            {/* CTA Button */}
            <button
              onClick={() => handleNavClick("/kontak")}
              className="relative overflow-hidden group px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-sm font-semibold shadow-md transition-all duration-300 hover:shadow-sky-500/10 cursor-pointer flex items-center gap-2 border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
            >
              <span>Gabung Sekarang</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          {/* Mobile Menu & Theme Controls */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4.5 h-4.5 text-amber-400" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-indigo-500" />
              )}
            </button>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden border-b border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {itemsToRender.map((item, index) => {
                const isActive = currentPath === item.path;
                return (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: itemsToRender.length * 0.05 }}
                className="pt-4 border-t border-slate-100 dark:border-slate-900 px-4"
              >
                <button
                  onClick={() => handleNavClick("/kontak")}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold rounded-xl shadow-lg"
                >
                  <span>Gabung Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
