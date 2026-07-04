import { useRouter } from "../hooks/useRouter";
import {
  Compass,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Heart,
} from "lucide-react";
import { BRAND_NAME, BRAND_TAGLINE } from "../constants/data";
import { useCMS } from "../hooks/useCMS";

export default function Footer() {
  const { navigate } = useRouter();
  const { settings } = useCMS();

  // Membaca sub-object footer dari CMS settings (jika ada)
  const cmsFooter = settings?.footer;

  const handleLinkClick = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  // Validasi apakah logo berupa URL Gambar atau Teks
  const logoValue = cmsFooter?.logo || settings?.logo;
  const isLogoUrl =
    logoValue &&
    (logoValue.startsWith("http://") ||
      logoValue.startsWith("https://") ||
      logoValue.startsWith("/") ||
      logoValue.startsWith("data:"));

  // =========================================================================
  // FALLBACK SINKRON: Menyesuaikan key dengan input dari AdminFooter.tsx
  // =========================================================================
  const displayBrandName =
    cmsFooter?.copyright ||
    settings?.copyright ||
    settings?.websiteName ||
    BRAND_NAME;
  
  const displayTagline =
    cmsFooter?.tagline || settings?.tagline || BRAND_TAGLINE;

  // SINKRONISASI: Menggunakan 'mission' sesuai dengan AdminFooter.tsx
  const displayDescription =
    cmsFooter?.mission || 
    settings?.mission ||
    "Wadah pengembangan generasi muda yang kreatif, inovatif, dan berakhlak mulia demi kemajuan lingkungan masyarakat.";

  // UPDATE: Menggunakan alamat Kelurahan Kesenden, Kota Cirebon
  const displayAddress = cmsFooter?.address || settings?.address || "Jl. Kesenden No. 12, Kelurahan Kesenden, Kecamatan Kejaksan, Kota Cirebon";
  const displayPhone = cmsFooter?.phone || settings?.phone || "0000000";
  const displayEmail = cmsFooter?.email || settings?.email || "karangtarunakesenden26@gmail.com";

  // SINKRONISASI: Menggunakan properti URL yang tepat dari AdminFooter.tsx
  const instagramLink = cmsFooter?.instagramUrl || settings?.instagramUrl || "#";
  const twitterLink = cmsFooter?.twitterUrl || settings?.twitterUrl || "#";
  const linkedinLink = cmsFooter?.linkedinUrl || settings?.linkedinUrl || "#";

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 transition-colors pt-16 pb-8 relative overflow-hidden font-sans">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-sky-500/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-100 dark:border-slate-900">
          
          {/* Kolom Kiri: Identitas Organisasi */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleLinkClick("/")}>
              {isLogoUrl ? (
                <img src={logoValue} alt="Logo" className="h-8 w-auto object-contain" />
              ) : (
                <>
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-md">
                    <Compass className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-display font-black text-lg text-slate-900 dark:text-white tracking-tight">
                    {logoValue || displayBrandName}
                  </span>
                </>
              )}
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              {displayDescription}
            </p>

            {/* Media Sosial Dinamis */}
            <div className="flex items-center space-x-3 pt-2">
              <a href={instagramLink} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-sky-50 dark:bg-slate-900 dark:hover:bg-sky-950/40 border border-slate-100 dark:border-slate-800/80 text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={twitterLink} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-sky-50 dark:bg-slate-900 dark:hover:bg-sky-950/40 border border-slate-100 dark:border-slate-800/80 text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={linkedinLink} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-sky-50 dark:bg-slate-900 dark:hover:bg-sky-950/40 border border-slate-100 dark:border-slate-800/80 text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Kolom Tengah: Menu Navigasi */}
          <div className="md:col-span-3 grid grid-cols-2 gap-6 md:pl-4">
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-mono font-extrabold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
                Jelajahi
              </h4>
              <ul className="space-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <li><button onClick={() => handleLinkClick("/")} className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Beranda</button></li>
                <li><button onClick={() => handleLinkClick("/tentang")} className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Tentang Kami</button></li>
                <li><button onClick={() => handleLinkClick("/program")} className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Program Kerja</button></li>
              </ul>
            </div>
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-mono font-extrabold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
                Informasi
              </h4>
              <ul className="space-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <li><button onClick={() => handleLinkClick("/berita")} className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Artikel & Berita</button></li>
                <li><button onClick={() => handleLinkClick("/galeri")} className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Galeri Foto</button></li>
                <li><button onClick={() => handleLinkClick("/kontak")} className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Hubungi Kami</button></li>
              </ul>
            </div>
          </div>

          {/* Kolom Kanan: Kontak Informasi */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] font-mono font-extrabold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
              Sekretariat & Kontak
            </h4>
            <ul className="space-y-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{displayAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{displayPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="break-all">{displayEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Hak Cipta & Kebijakan */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-600 font-sans">
          <div className="flex flex-col gap-1 items-center md:items-start">
            <div>
              &copy; {currentYear} {displayBrandName}. Hak Cipta Dilindungi.
            </div>
            {/* WATERMARK */}
            <div className="text-[11px] text-slate-400/80 dark:text-slate-500/80 flex items-center gap-1">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500 dynamic animate-pulse" />
              <span>by</span>
              <a 
                href="https://azz-portofolio.vercel.app/" 
                target="_blank" 
                rel="noreferrer" 
                className="text-sky-500 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 underline underline-offset-2 transition-colors font-medium"
              >
                AZZ Portofolio
              </a>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <button onClick={() => handleLinkClick("/regulasi#privacy")} className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              Kebijakan Privasi
            </button>
            <button onClick={() => handleLinkClick("/regulasi#terms")} className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              Syarat & Ketentuan
            </button>
          </div>
          <div className="text-[10px] font-mono text-slate-400/60 dark:text-slate-700">
            {displayTagline}
          </div>
        </div>
      </div>
    </footer>
  );
}