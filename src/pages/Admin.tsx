import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Compass,
  Image as ImageIcon,
  Newspaper,
  HelpCircle,
  Users,
  Inbox,
  ShieldAlert,
  HardDrive,
  Settings,
  Activity,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Search,
  Check,
  Bell,
  User,
  Eye,
  EyeOff,
  ChevronRight,
  RefreshCw,
  Folder,
  Send,
  X,
  FileDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { useCMS, InboxMessage, ServiceComplaint } from "../hooks/useCMS";
import MediaManager from "../components/MediaManager";
import RichTextEditor from "../components/RichTextEditor";
import SpotlightCard from "../components/SpotlightCard";
import ScrollReveal from "../components/ScrollReveal";
import AdminBeranda from "../components/admin/AdminBeranda";
import AdminTentang from "../components/admin/AdminTentang";
import AdminFooter from "../components/admin/AdminFooter";

// Helper to compress and resize image using canvas to prevent localStorage QuotaExceededError
function compressImage(
  file: File,
  maxWidth = 1000,
  maxHeight = 1000,
  quality = 0.6,
): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Using "image/jpeg" to ensure compression works (PNG format does not support canvas quality argument)
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = () => {
        resolve(e.target?.result as string); // fallback to original reader output on error
      };
      img.src = e.target?.result as string;
    };
    reader.onerror = () => {
      resolve("");
    };
    reader.readAsDataURL(file);
  });
}

// REUSABLE IMAGE DIRECT UPLOAD & PREVIEW COMPONENT
interface ImageUploadFieldProps {
  value: string;
  onChange: (val: string) => void;
  label: string;
  placeholder?: string;
  onSelectFromLibrary: () => void;
  id?: string;
}

function ImageUploadField({
  value,
  onChange,
  label,
  placeholder = "Masukkan URL Gambar atau unggah...",
  onSelectFromLibrary,
  id,
}: ImageUploadFieldProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar!");
      return;
    }
    setError(null);
    try {
      setError("Mengompres gambar...");
      const compressedBase64 = await compressImage(file);
      onChange(compressedBase64);
      setError(null);
    } catch (err) {
      setError("Gagal memperkecil dan mengunggah gambar.");
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const inputId = `file-upload-${id || Math.random().toString(36).substring(7)}`;

  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
        {label}
      </label>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Drag & Drop Zone + Preview */}
        <div className="md:col-span-7">
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById(inputId)?.click()}
            className={`border border-dashed rounded-xl p-3 text-center cursor-pointer transition-all flex items-center gap-3 relative overflow-hidden h-[74px] ${
              dragActive
                ? "border-emerald-500 bg-emerald-500/5"
                : "border-slate-800 hover:border-slate-750 bg-slate-950/40 hover:bg-slate-950/80"
            }`}
          >
            <input
              id={inputId}
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="hidden"
            />

            {/* Image Preview */}
            <div className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex-shrink-0 flex items-center justify-center overflow-hidden">
              {value &&
              (value.startsWith("data:") ||
                value.startsWith("http") ||
                value.startsWith("/")) ? (
                <img
                  src={value}
                  alt="Pratinjau"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-5 h-5 text-slate-600" />
              )}
            </div>

            <div className="text-left flex-1 min-w-0">
              <p className="text-[11px] font-bold text-slate-200 truncate">
                {value ? "Gambar Terpilih" : "Seret & Letakkan Foto"}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2 leading-tight">
                {value
                  ? "Klik / seret foto lain untuk mengganti"
                  : "Klik untuk telusuri atau seret foto ke sini"}
              </p>
            </div>
          </div>
        </div>

        {/* URL Input & Library Select */}
        <div className="md:col-span-5 flex flex-col justify-between gap-1.5">
          <div className="flex gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 placeholder-slate-700 truncate"
            />
            <button
              type="button"
              onClick={onSelectFromLibrary}
              className="px-3 bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 font-bold rounded-xl border border-slate-750 transition-colors cursor-pointer whitespace-nowrap"
              title="Pilih dari Perpustakaan Media"
            >
              Pustaka
            </button>
          </div>

          <p className="text-[9px] text-slate-500 leading-tight">
            *Otomatis dikonversi ke Base64 & disimpan ke database publik.
          </p>
        </div>
      </div>
      {error && <p className="text-[10px] text-red-400 font-mono">{error}</p>}
    </div>
  );
}

type AdminTab =
  | "overview"
  | "pages_beranda"
  | "pages_tentang"
  | "pages_navbar"
  | "pages_footer"
  | "programs"
  | "activities"
  | "gallery"
  | "news"
  | "faqs"
  | "members"
  | "inbox"
  | "complaints"
  | "media"
  | "settings"
  | "audit";

export default function Admin() {
  const {
    currentUser,
    login,
    logout,
    beranda,
    updateBeranda,
    tentang,
    updateTentang,
    footer,
    updateFooter,
    programs,
    addProgram,
    editProgram,
    deleteProgram,
    activities,
    addActivity,
    editActivity,
    deleteActivity,
    news,
    addNews,
    editNews,
    deleteNews,
    gallery,
    addGalleryItem,
    editGalleryItem,
    deleteGalleryItem,
    faqs,
    addFaq,
    editFaq,
    deleteFaq,
    members,
    addMember,
    editMember,
    deleteMember,
    inbox,
    updateInboxStatus,
    deleteInboxMessage,
    complaints,
    updateComplaint,
    deleteComplaint,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    auditLogs,
    clearAuditLogs,
    settings,
    updateSettings,
    navbar,
    updateNavbar,
    visitorCount,
    resetToDefault,
    isSupabaseConnected,
    isSupabaseTablesReady,
    supabaseError,
    checkSupabaseStatus,
    syncToSupabase,
  } = useCMS();

  // Login Form States
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<
    "Super Admin" | "Admin" | "Editor"
  >("Super Admin");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [syncStatus, setSyncStatus] = useState<{
    loading: boolean;
    success?: boolean;
    message?: string;
  }>({ loading: false });
  const [copiedSql, setCopiedSql] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    message: string;
    confirmText?: string;
    onConfirm: () => void;
  } | null>(null);

  // Bulk Gallery Upload States
  const [isBulkUploading, setIsBulkUploading] = useState(false);
  const [bulkUploadProgress, setBulkUploadProgress] = useState<string | null>(
    null,
  );
  const [bulkUploadError, setBulkUploadError] = useState<string | null>(null);
  const [bulkUploadCategory, setBulkUploadCategory] = useState<
    | "Aksi Sosial"
    | "Teknologi & Inovasi"
    | "Pendidikan"
    | "Lingkungan"
    | "Rapat Kerja"
  >("Aksi Sosial");

  const handleBulkPhotoUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    if (files.length > 10) {
      setBulkUploadError("Maksimal 10 foto sekaligus yang diperbolehkan!");
      return;
    }

    setIsBulkUploading(true);
    setBulkUploadProgress("Mulai memproses foto...");
    setBulkUploadError(null);

    try {
      let processedCount = 0;
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith("image/")) {
          setBulkUploadError(`File "${file.name}" bukan gambar!`);
          setIsBulkUploading(false);
          return;
        }

        // Convert to Base64 with compression
        setBulkUploadProgress(
          `Memproses & mengompres foto ${i + 1} dari ${files.length}: ${file.name}`,
        );
        const base64Data = await compressImage(file);

        // Create clean title from file name
        const cleanTitle = file.name
          .replace(/\.[^/.]+$/, "")
          .replace(/[_-]/g, " ");

        // Add item
        addGalleryItem({
          title: cleanTitle || "Foto Galeri",
          description: `Foto dokumentasi "${cleanTitle}" yang diunggah langsung ke database publik.`,
          category: bulkUploadCategory,
          type: "photo",
          url: base64Data,
          image: base64Data,
          thumbnail: base64Data,
        });

        processedCount++;
      }
      setSuccessMessage(
        `${processedCount} Foto berhasil diunggah langsung ke database & dipublikasikan!`,
      );
    } catch (err: any) {
      setBulkUploadError(`Gagal mengunggah foto: ${err.message || err}`);
    } finally {
      setIsBulkUploading(false);
      setBulkUploadProgress(null);
    }
  };

  // Active Tab
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  // Notifications dropdown
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  // Search and Filter states for various lists
  const [listSearch, setListSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");

  // CRUD Modal states
  const [isCrudModalOpen, setIsCrudModalOpen] = useState(false);
  const [crudAction, setCrudAction] = useState<"create" | "edit">("create");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Dynamic CRUD Form State holder
  const [formState, setFormState] = useState<any>({});

  // Media picker modal state for fields
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [mediaPickerTarget, setMediaPickerTarget] = useState<string>("");

  // Navbar item editing state
  const [newNavItemLabel, setNewNavItemLabel] = useState("");
  const [newNavItemPath, setNewNavItemPath] = useState("");
  const [editingNavId, setEditingNavId] = useState<string | null>(null);
  const [editingNavLabel, setEditingNavLabel] = useState("");
  const [editingNavPath, setEditingNavPath] = useState("");

  const handleAddNavItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNavItemLabel.trim() || !newNavItemPath.trim()) return;
    const newItem = {
      id: Date.now().toString(),
      label: newNavItemLabel,
      path: newNavItemPath,
    };
    updateNavbar({
      navItems: [...navbar.navItems, newItem],
    });
    setNewNavItemLabel("");
    setNewNavItemPath("");
  };

  const handleUpdateNavItem = (id: string, label: string, path: string) => {
    const updated = navbar.navItems.map((item) =>
      item.id === id ? { ...item, label, path } : item,
    );
    updateNavbar({ navItems: updated });
    setEditingNavId(null);
  };

  const handleDeleteNavItem = (id: string) => {
    const updated = navbar.navItems.filter((item) => item.id !== id);
    updateNavbar({ navItems: updated });
  };

  const handleMoveNavItem = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === navbar.navItems.length - 1) return;

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    const updated = [...navbar.navItems];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    updateNavbar({ navItems: updated });
  };

  const handleResetNavbarDefault = () => {
    setConfirmModal({
      message:
        "Apakah Anda yakin ingin mengembalikan struktur navbar ke default?",
      confirmText: "Ya, Reset",
      onConfirm: () => {
        updateNavbar({
          navItems: [
            { id: "1", label: "Beranda", path: "/" },
            { id: "2", label: "Tentang", path: "/tentang" },
            { id: "3", label: "Program", path: "/program" },
            { id: "4", label: "Kegiatan", path: "/kegiatan" },
            { id: "5", label: "Galeri", path: "/galeri" },
            { id: "6", label: "Berita", path: "/berita" },
            { id: "7", label: "Kontak", path: "/kontak" },
          ],
        });
        setSuccessMessage("Struktur navbar berhasil dikembalikan ke default!");
      },
    });
  };

  const handleSyncToSupabase = async () => {
    setSyncStatus({ loading: true });
    try {
      const result = await syncToSupabase();
      setSyncStatus({
        loading: false,
        success: result.success,
        message: result.message,
      });
      // Refresh status from Supabase
      await checkSupabaseStatus();
    } catch (err: any) {
      setSyncStatus({
        loading: false,
        success: false,
        message: err?.message || "Terjadi kesalahan saat sinkronisasi",
      });
    }
  };

  // Auto-close notifications dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = () => setShowNotifDropdown(false);
    if (showNotifDropdown) {
      window.addEventListener("click", handleOutsideClick);
    }
    return () => window.removeEventListener("click", handleOutsideClick);
  }, [showNotifDropdown]);

  // Authenticate Admin handler
  const handleGoogleLogin = async () => {
    try {
      setLoginError("");
      await login();
    } catch (err: any) {
      setLoginError(err?.message || "Gagal masuk menggunakan Google");
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md relative z-10"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-black tracking-tight text-white mb-2">
              Karang Taruna<span className="text-emerald-500">Kesenden</span>{" "}
              <span className="text-xs font-mono px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-full">
                CMS v2.0
              </span>
            </h2>
            <p className="text-sm text-slate-400">
              Portal Dasbor Administrasi Organisasi
            </p>
          </div>

          <SpotlightCard
            glowColor="rgba(16, 185, 129, 0.08)"
            borderColor="rgba(255, 255, 255, 0.08)"
            className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-800 shadow-2xl space-y-6"
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  Masuk Dasbor
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Gunakan akun Google terdaftar untuk mengakses dasbor admin.
                </p>
              </div>

              {/* Supabase Status Indicator */}
              <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-950/60 border border-slate-850 rounded-full shrink-0">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${isSupabaseConnected ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`}
                />
                <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                  {isSupabaseConnected ? "Online" : "Offline"}
                </span>
              </div>
            </div>

            {loginError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl font-mono leading-relaxed">
                {loginError}
              </div>
            )}

            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-3.5 bg-white hover:bg-slate-100 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-lg shadow-white/5 flex items-center justify-center gap-3 cursor-pointer group"
              >
                <svg
                  className="w-5 h-5 shrink-0 transition-transform group-hover:scale-110"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Masuk dengan Google</span>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-800/80 text-center">
              <span className="text-[10px] font-mono text-slate-500">
                Didukung oleh Supabase Auth & Google OAuth
              </span>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    );
  }

  // --- Role Guard Helper ---
  const isAllowed = (tab: AdminTab) => {
    const role = currentUser.role;
    if (role === "Super Admin") return true;
    if (role === "Admin") {
      // Admin cannot change settings or view audit logs
      return tab !== "settings" && tab !== "audit";
    }
    if (role === "Editor") {
      // Editor can only edit pages, list contents, and media
      return [
        "pages_beranda",
        "pages_tentang",
        "pages_navbar",
        "pages_footer",
        "programs",
        "activities",
        "gallery",
        "news",
        "faqs",
        "media",
      ].includes(tab);
    }
    return false;
  };

  // Safe navigation that respects role limits
  const navigateToTab = (tab: AdminTab) => {
    if (isAllowed(tab)) {
      setActiveTab(tab);
      setListSearch("");
      setStatusFilter("Semua");
    }
  };

  // Helper: Open CRUD modal for specific entity
  const openCrud = (
    action: "create" | "edit",
    id: string | null = null,
    defaultValues: any = {},
  ) => {
    setCrudAction(action);
    setEditingId(id);
    setFormState(defaultValues);
    setIsCrudModalOpen(true);
  };

  // Truncate text for UI tables
  const truncate = (text: string, len: number = 50) => {
    if (!text) return "";
    return text.length > len ? text.substring(0, len) + "..." : text;
  };

  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex font-sans antialiased overflow-hidden">
      {/* 1. LEFT SIDEBAR */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800/80 flex flex-col justify-between shrink-0 h-full overflow-y-auto">
        <div>
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="font-display font-bold text-sm text-white tracking-wider">
                {settings.websiteName.toUpperCase()}
              </h1>
            </div>
            <span className="text-[9px] font-mono bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
              CMS v2
            </span>
          </div>

          {/* User Info & Role */}
          <div className="px-6 py-4 border-b border-slate-800/50 bg-slate-950/20 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm uppercase border border-emerald-500/20">
              {currentUser.username[0]}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200 truncate">
                {currentUser.username}
              </p>
              <p className="text-[10px] font-mono text-emerald-500 font-bold mt-0.5">
                {currentUser.role}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-6">
            {/* Dasbor Ringkasan (Only for Super Admin and Admin) */}
            {currentUser.role !== "Editor" && (
              <div>
                <p className="px-3 text-[9px] font-mono font-black text-slate-600 uppercase tracking-widest mb-2">
                  Ringkasan
                </p>
                <div className="space-y-0.5">
                  <button
                    onClick={() => navigateToTab("overview")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === "overview"
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Dasbor Ringkasan</span>
                  </button>
                </div>
              </div>
            )}

            {/* Content Section */}
            <div>
              <p className="px-3 text-[9px] font-mono font-black text-slate-600 uppercase tracking-widest mb-2">
                Konten Halaman
              </p>
              <div className="space-y-0.5">
                <button
                  onClick={() => navigateToTab("pages_beranda")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "pages_beranda"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>Edit Beranda (Home)</span>
                </button>

                <button
                  onClick={() => navigateToTab("pages_tentang")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "pages_tentang"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>Edit Tentang Kami</span>
                </button>

                <button
                  onClick={() => navigateToTab("pages_navbar")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "pages_navbar"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>Edit Navbar & Logo</span>
                </button>

                <button
                  onClick={() => navigateToTab("pages_footer")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "pages_footer"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>Edit Footer & Aturan</span>
                </button>
              </div>
            </div>

            {/* List Data Section */}
            <div>
              <p className="px-3 text-[9px] font-mono font-black text-slate-600 uppercase tracking-widest mb-2">
                Manajemen Data
              </p>
              <div className="space-y-0.5">
                <button
                  onClick={() => navigateToTab("programs")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "programs"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Program Kerja</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {programs.length}
                  </span>
                </button>

                <button
                  onClick={() => navigateToTab("activities")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "activities"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Compass className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Kegiatan Lapangan</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {activities.length}
                  </span>
                </button>

                <button
                  onClick={() => navigateToTab("gallery")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "gallery"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ImageIcon className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Dokumentasi Galeri</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {gallery.length}
                  </span>
                </button>

                <button
                  onClick={() => navigateToTab("news")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "news"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Newspaper className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Berita & Publikasi</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {news.length}
                  </span>
                </button>

                <button
                  onClick={() => navigateToTab("faqs")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "faqs"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>FAQ & Pusat Bantuan</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {faqs.length}
                  </span>
                </button>

                <button
                  onClick={() => navigateToTab("members")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "members"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Struktur Pengurus</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {members.length}
                  </span>
                </button>
              </div>
            </div>

            {/* CRM (Only for non-Editors) */}
            {currentUser.role !== "Editor" && (
              <div>
                <p className="px-3 text-[9px] font-mono font-black text-slate-600 uppercase tracking-widest mb-2">
                  Komunitas CRM
                </p>
                <div className="space-y-0.5">
                  <button
                    onClick={() => navigateToTab("inbox")}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === "inbox"
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Inbox className="w-4 h-4 shrink-0 text-slate-500" />
                      <span>Pesan Masuk (Inbox)</span>
                    </div>
                    {inbox.filter((m) => m.status === "Baru").length > 0 && (
                      <span className="px-1.5 py-0.5 bg-sky-500 text-slate-950 text-[9px] font-bold rounded-full">
                        {inbox.filter((m) => m.status === "Baru").length}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => navigateToTab("complaints")}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === "complaints"
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <ShieldAlert className="w-4 h-4 shrink-0 text-slate-500" />
                      <span>Aduan Pelayanan</span>
                    </div>
                    {complaints.filter((c) => c.status === "Baru").length >
                      0 && (
                      <span className="px-1.5 py-0.5 bg-red-500 text-white text-[9px] font-bold rounded-full">
                        {complaints.filter((c) => c.status === "Baru").length}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* System settings & media */}
            <div>
              <p className="px-3 text-[9px] font-mono font-black text-slate-600 uppercase tracking-widest mb-2">
                Sistem & Media
              </p>
              <div className="space-y-0.5">
                <button
                  onClick={() => navigateToTab("media")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "media"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <HardDrive className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>Media Manager</span>
                </button>

                {isAllowed("settings") && (
                  <button
                    onClick={() => navigateToTab("settings")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === "settings"
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`}
                  >
                    <Settings className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Pengaturan Sistem</span>
                  </button>
                )}

                {isAllowed("audit") && (
                  <button
                    onClick={() => navigateToTab("audit")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === "audit"
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`}
                  >
                    <Activity className="w-4 h-4 shrink-0 text-slate-500" />
                    <span>Log Audit Sistem</span>
                  </button>
                )}
              </div>
            </div>
          </nav>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 space-y-2">
          <button
            onClick={() => {
              setConfirmModal({
                message:
                  "Apakah Anda yakin ingin memulihkan seluruh konten website ke data bawaan pabrik?",
                confirmText: "Ya, Reset Semua",
                onConfirm: () => {
                  resetToDefault();
                  setSuccessMessage(
                    "Seluruh konten website berhasil direset ke data awal!",
                  );
                },
              });
            }}
            className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[10px] font-mono font-bold rounded-lg border border-red-500/20 flex items-center justify-center gap-1 cursor-pointer transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            <span>Reset Semua Konten (CMS)</span>
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 text-xs font-bold rounded-xl border border-slate-700 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-slate-400" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-950 overflow-y-auto">
        {/* Top Header Workspace */}
        <header className="h-16 border-b border-slate-800/70 bg-slate-900/40 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-500">Path:</span>
            <div className="flex items-center gap-1 text-xs font-mono bg-slate-900/80 border border-slate-800 px-3 py-1 rounded-lg">
              <span className="text-slate-400">/admin</span>
              <ChevronRight className="w-3 h-3 text-slate-600" />
              <span className="text-emerald-400 font-bold">{activeTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications Menu Trigger */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNotifDropdown(!showNotifDropdown);
                }}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800/80 hover:border-slate-700 text-slate-400 hover:text-white flex items-center justify-center relative cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {notifications.filter((n) => !n.isRead).length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-emerald-500 text-slate-950 text-[9px] font-black rounded-full flex items-center justify-center animate-bounce">
                    {notifications.filter((n) => !n.isRead).length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotifDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 space-y-3 z-50 text-left"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <h4 className="font-display font-bold text-xs text-white">
                        Notifikasi Masuk
                      </h4>
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-[10px] text-emerald-500 font-bold hover:underline"
                      >
                        Tandai Semua Dibaca
                      </button>
                    </div>

                    <div className="max-h-60 overflow-y-auto space-y-2 divider-y divider-slate-800">
                      {notifications.length === 0 ? (
                        <p className="text-center text-xs text-slate-500 py-6 font-mono">
                          Tidak ada notifikasi baru
                        </p>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => markNotificationRead(notif.id)}
                            className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                              notif.isRead
                                ? "bg-slate-900/40 border-slate-850 text-slate-400"
                                : "bg-emerald-500/5 border-emerald-500/20 text-slate-200"
                            }`}
                          >
                            <p className="font-bold mb-0.5">{notif.title}</p>
                            <p className="text-[10px] text-slate-400 leading-relaxed">
                              {notif.description}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Public Link */}
            <a
              href="/"
              className="text-xs font-bold text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-4.5 py-2.5 rounded-xl transition-all"
            >
              Lihat Web Publik
            </a>
          </div>
        </header>

        {/* 3. CANVAS AREA */}
        <main className="flex-grow p-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-display font-black tracking-tight text-white">
                  Selamat Datang di Dasbor {settings.websiteName}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Pantau statistik, pesan masuk, laporan pengaduan, dan kelola
                  seluruh konten publik dalam satu tempat.
                </p>
              </div>

              {/* Supabase Status Dashboard Block */}
              <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />
                <div className="flex items-start gap-4 z-10">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                      isSupabaseConnected
                        ? isSupabaseTablesReady
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 animate-pulse"
                          : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                        : "bg-red-500/10 border-red-500/30 text-red-400"
                    }`}
                  >
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-sm text-white">
                        Integrasi Supabase Cloud
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border ${
                          isSupabaseConnected
                            ? isSupabaseTablesReady
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                              : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                            : "bg-red-500/10 border-red-500/20 text-red-400"
                        }`}
                      >
                        {isSupabaseConnected
                          ? isSupabaseTablesReady
                            ? "Aktif & Sinkron"
                            : "Perlu Inisialisasi SQL"
                          : "Terputus"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-xl font-sans">
                      {isSupabaseConnected
                        ? isSupabaseTablesReady
                          ? "Database Supabase terhubung dengan sukses! Setiap perubahan data di CMS ini akan otomatis tersimpan langsung ke cloud database secara real-time."
                          : "Supabase terhubung dengan kredensial yang valid, namun beberapa tabel database belum terdeteksi. Silakan jalankan script SQL Supabase di panel SQL Editor untuk mengaktifkan sinkronisasi otomatis sepenuhnya."
                        : `Supabase gagal terhubung: ${supabaseError || "Koneksi jaringan gagal atau konfigurasi kredensial salah."}`}
                    </p>

                    {isSupabaseConnected && !isSupabaseTablesReady && (
                      <div className="mt-3 p-3 bg-slate-950/80 rounded-xl border border-slate-850 max-w-xl">
                        <p className="text-[10px] font-mono text-slate-400 leading-relaxed font-semibold">
                          💡{" "}
                          <span className="text-amber-400">Instruksi SQL:</span>{" "}
                          Silakan salin script SQL Supabase di bagian Pengaturan
                          Sistem, lalu jalankan di dashboard proyek Supabase
                          Anda.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0 z-10 w-full md:w-auto">
                  <button
                    disabled={
                      syncStatus.loading ||
                      !isSupabaseConnected ||
                      !isSupabaseTablesReady
                    }
                    onClick={handleSyncToSupabase}
                    className={`px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                      syncStatus.loading
                        ? "bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed"
                        : !isSupabaseConnected || !isSupabaseTablesReady
                          ? "bg-slate-950/40 border-slate-800 text-slate-600 cursor-not-allowed"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-emerald-400 font-bold shadow-lg shadow-emerald-500/10"
                    }`}
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${syncStatus.loading ? "animate-spin" : ""}`}
                    />
                    <span>
                      {syncStatus.loading
                        ? "Menyinkronkan..."
                        : "Cadangkan & Sync Semua Data"}
                    </span>
                  </button>

                  {syncStatus.message && (
                    <p
                      className={`text-[10px] font-mono text-center font-semibold ${
                        syncStatus.success ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {syncStatus.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <SpotlightCard className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl relative overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-500 uppercase font-black block tracking-widest">
                    PENGUNJUNG UNIK
                  </span>
                  <p className="text-3xl font-display font-extrabold text-white mt-2 font-mono">
                    {visitorCount.toLocaleString()}
                  </p>
                  <span className="text-[10px] text-emerald-500 font-mono font-bold mt-1 inline-block">
                    +15% dari minggu lalu
                  </span>
                </SpotlightCard>

                <SpotlightCard className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl relative overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-500 uppercase font-black block tracking-widest">
                    PESAN MASUK (CRM)
                  </span>
                  <p className="text-3xl font-display font-extrabold text-sky-400 mt-2 font-mono">
                    {inbox.length}
                  </p>
                  <span className="text-[10px] text-slate-400 font-mono font-bold mt-1 inline-block">
                    {inbox.filter((m) => m.status === "Baru").length} pesan baru
                    (Baru)
                  </span>
                </SpotlightCard>

                <SpotlightCard className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl relative overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-500 uppercase font-black block tracking-widest">
                    ADUAN PELAYANAN
                  </span>
                  <p className="text-3xl font-display font-extrabold text-red-400 mt-2 font-mono">
                    {complaints.length}
                  </p>
                  <span className="text-[10px] text-red-500 font-mono font-bold mt-1 inline-block animate-pulse">
                    {complaints.filter((c) => c.status === "Baru").length} perlu
                    respon cepat
                  </span>
                </SpotlightCard>

                <SpotlightCard className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl relative overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-500 uppercase font-black block tracking-widest">
                    PROGRAM KERJA AKTIF
                  </span>
                  <p className="text-3xl font-display font-extrabold text-amber-400 mt-2 font-mono">
                    {programs.length}
                  </p>
                  <span className="text-[10px] text-slate-400 font-mono font-bold mt-1 inline-block">
                    Dipublikasi ke website utama
                  </span>
                </SpotlightCard>
              </div>

              {/* Action grid (Bento) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* CRM Recent Messages Inbox */}
                <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-extrabold text-sm text-white flex items-center gap-2">
                      <Inbox className="w-4 h-4 text-sky-500" />
                      <span>Hubungan Kemitraan (CRM Inbox)</span>
                    </h3>
                    <button
                      onClick={() => navigateToTab("inbox")}
                      className="text-[11px] text-sky-500 font-bold hover:underline"
                    >
                      Lihat Semua
                    </button>
                  </div>

                  <div className="space-y-3">
                    {inbox.slice(0, 3).map((msg) => (
                      <div
                        key={msg.id}
                        className="p-4 rounded-2xl bg-slate-900/80 border border-slate-850 flex items-start justify-between gap-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-slate-200">{msg.name}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {msg.subject}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono ${
                            msg.status === "Baru"
                              ? "bg-sky-500/10 text-sky-400"
                              : "bg-slate-800 text-slate-500"
                          }`}
                        >
                          {msg.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Audit log overview timeline */}
                <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-extrabold text-sm text-white flex items-center gap-2">
                      <Activity className="w-4 h-4 text-emerald-500" />
                      <span>Log Aktivitas Admin Terbaru</span>
                    </h3>
                    {isAllowed("audit") && (
                      <button
                        onClick={() => navigateToTab("audit")}
                        className="text-[11px] text-emerald-500 font-bold hover:underline"
                      >
                        Detail Audit
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {auditLogs.slice(0, 3).map((log) => (
                      <div
                        key={log.id}
                        className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-850 flex items-center justify-between gap-3 text-xs font-mono"
                      >
                        <div>
                          <p className="text-slate-300">{log.action}</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            {log.admin} ({log.role})
                          </p>
                        </div>
                        <span className="text-[9px] text-slate-600 shrink-0">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EDIT BERANDA (HOME) */}
          {activeTab === "pages_beranda" && (
            <AdminBeranda
              beranda={beranda}
              updateBeranda={updateBeranda}
              setSuccessMessage={setSuccessMessage}
              setMediaPickerTarget={setMediaPickerTarget}
              setIsMediaPickerOpen={setIsMediaPickerOpen}
            />
          )}

          {/* TAB 3: EDIT TENTANG KAMI */}
          {activeTab === "pages_tentang" && (
            <AdminTentang
              setSuccessMessage={setSuccessMessage}
              setMediaPickerTarget={setMediaPickerTarget}
              setIsMediaPickerOpen={setIsMediaPickerOpen}
            />
          )}

          {/* TAB 4: EDIT FOOTER */}
          {activeTab === "pages_footer" && (
            <AdminFooter
              footer={footer}
              updateFooter={updateFooter}
              setSuccessMessage={setSuccessMessage}
            />
          )}

          {/* TAB: EDIT NAVBAR & LOGO */}
          {activeTab === "pages_navbar" && (
            <div className="space-y-8 w-full">
              <div>
                <h2 className="text-xl font-display font-extrabold text-white">
                  Pengelola Konten: Navbar & Logo Website
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Ubah logo website, nama website, dan susun menu navigasi yang
                  muncul di bagian atas website.
                </p>
              </div>

              {/* CARD 1: LOGO DAN NAMA WEBSITE */}
              <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-6">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Compass className="w-4 h-4 text-sky-400" />
                  Identitas Brand & Logo Website
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                      Nama Website / Organisasi
                    </label>
                    <input
                      type="text"
                      value={navbar.websiteName}
                      onChange={(e) =>
                        updateNavbar({ websiteName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                      placeholder="Contoh: Kesenden"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <ImageUploadField
                      label="Logo Website (Teks atau URL Gambar)"
                      value={navbar.logo}
                      onChange={(val) => updateNavbar({ logo: val })}
                      onSelectFromLibrary={() => {
                        setMediaPickerTarget("navbar_logo");
                        setIsMediaPickerOpen(true);
                      }}
                      id="navbar-logo"
                      placeholder="Masukkan nama teks atau URL gambar logo..."
                    />
                  </div>
                </div>

                {/* LOGO PREVIEW */}
                <div className="pt-4 border-t border-slate-800">
                  <span className="block text-[10px] font-mono font-bold text-slate-400 mb-3">
                    Pratinjau Logo Saat Ini:
                  </span>
                  <div className="p-4 bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800/60">
                    {navbar.logo &&
                    (navbar.logo.startsWith("http://") ||
                      navbar.logo.startsWith("https://") ||
                      navbar.logo.startsWith("/") ||
                      navbar.logo.startsWith("data:")) ? (
                      <img
                        src={navbar.logo}
                        alt="Logo Preview"
                        className="h-10 w-auto object-contain max-h-12"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                          <Compass className="w-4 h-4" />
                        </div>
                        <span className="font-display font-extrabold text-lg text-white">
                          {navbar.logo || navbar.websiteName}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* CARD 2: PENGATURAN ITEM NAVIGASI */}
              <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-indigo-400" />
                    Menu Navigasi (Navbar Items)
                  </h3>
                  <button
                    onClick={handleResetNavbarDefault}
                    className="flex items-center gap-1 px-3 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl text-[10px] font-mono font-bold transition-all cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Reset Default
                  </button>
                </div>

                {/* CURRENT NAVITEMS LIST */}
                <div className="space-y-3">
                  {navbar.navItems.map((item, index) => {
                    const isEditing = editingNavId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-slate-950/60 border border-slate-800 rounded-2xl gap-4 transition-all hover:border-slate-700"
                      >
                        {isEditing ? (
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] font-mono font-bold text-slate-500 mb-1">
                                Nama Label
                              </label>
                              <input
                                type="text"
                                value={editingNavLabel}
                                onChange={(e) =>
                                  setEditingNavLabel(e.target.value)
                                }
                                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-mono font-bold text-slate-500 mb-1">
                                Path / URL
                              </label>
                              <input
                                type="text"
                                value={editingNavPath}
                                onChange={(e) =>
                                  setEditingNavPath(e.target.value)
                                }
                                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="flex-1 flex items-center gap-3">
                            <span className="w-5 h-5 flex items-center justify-center rounded bg-slate-800 text-[10px] text-slate-400 font-mono">
                              {index + 1}
                            </span>
                            <div>
                              <h4 className="text-xs font-bold text-white">
                                {item.label}
                              </h4>
                              <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                                {item.path}
                              </p>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center gap-2 self-end md:self-auto">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateNavItem(
                                    item.id,
                                    editingNavLabel,
                                    editingNavPath,
                                  )
                                }
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingNavId(null)}
                                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <>
                              {/* Reorder Buttons */}
                              <button
                                type="button"
                                onClick={() => handleMoveNavItem(index, "up")}
                                disabled={index === 0}
                                className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 text-slate-400 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                                title="Pindah Atas"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveNavItem(index, "down")}
                                disabled={index === navbar.navItems.length - 1}
                                className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 text-slate-400 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                                title="Pindah Bawah"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>

                              {/* Action Buttons */}
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNavId(item.id);
                                  setEditingNavLabel(item.label);
                                  setEditingNavPath(item.path);
                                }}
                                className="p-1.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 rounded-lg transition-all cursor-pointer"
                                title="Edit Item"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteNavItem(item.id)}
                                className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg transition-all cursor-pointer"
                                title="Hapus Item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ADD NEW NAV ITEM FORM */}
                <div className="pt-4 border-t border-slate-800 space-y-4">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Tambah Link Navigasi Baru
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5">
                        Label Menu
                      </label>
                      <input
                        type="text"
                        value={newNavItemLabel}
                        onChange={(e) => setNewNavItemLabel(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
                        placeholder="Contoh: Layanan Baru"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5">
                        Path / Rute Tujuan
                      </label>
                      <input
                        type="text"
                        value={newNavItemPath}
                        onChange={(e) => setNewNavItemPath(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
                        placeholder="Contoh: /layanan-baru atau https://..."
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleAddNavItem(e)}
                    className="flex items-center gap-1 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Link Menu
                  </button>
                </div>
                <div className="pt-6 border-t border-slate-800 flex justify-end gap-3 items-center">
                  <span className="text-[10px] text-slate-500 font-mono">
                    Perubahan tersimpan otomatis secara lokal
                  </span>
                  <button
                    onClick={() => {
                      setSuccessMessage(
                        "Perubahan susunan menu Navbar berhasil disimpan ke database!",
                      );
                    }}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl cursor-pointer transition-all"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PROGRAM KERJA CRUD */}
          {activeTab === "programs" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-extrabold text-white">
                    Program Kerja Unggulan
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Tambah, edit, atau hapus program kerja strategis yang
                    dipublikasikan di website utama.
                  </p>
                </div>
                <button
                  onClick={() =>
                    openCrud("create", null, {
                      title: "",
                      tagline: "",
                      description: "",
                      longDescription: "",
                      icon: "Sparkles",
                      image: "",
                      category: "Lingkungan",
                      status: "Aktif",
                      metrics: {
                        target: "10,000 Relawan",
                        achieved: "4,500 Relawan",
                        ratio: 45,
                      },
                    })
                  }
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Program Baru</span>
                </button>
              </div>

              {/* Table list */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-3xl overflow-hidden">
                <table className="w-full border-collapse text-left text-xs text-slate-300">
                  <thead className="bg-slate-900/80 border-b border-slate-800 font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <tr>
                      <th className="p-4">Program</th>
                      <th className="p-4">Kategori</th>
                      <th className="p-4">Target Capaian</th>
                      <th className="p-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {programs.map((prog) => (
                      <tr key={prog.id} className="hover:bg-slate-900/20">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={prog.image}
                              alt={prog.title}
                              referrerPolicy="no-referrer"
                              className="w-12 h-10 object-cover rounded-lg border border-slate-800 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-white text-sm">
                                {prog.title}
                              </p>
                              <p className="text-[10px] text-slate-500 mt-0.5">
                                {prog.tagline}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono font-bold text-[10px]">
                          <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded">
                            {prog.category}
                          </span>
                        </td>
                        <td className="p-4 text-slate-400">
                          {prog.metrics?.target || "N/A"} (
                          {prog.metrics?.ratio || 0}% rasio)
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => openCrud("edit", prog.id, prog)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setConfirmModal({
                                message: `Yakin ingin menghapus program "${prog.title}"? Tindakan ini tidak dapat dibatalkan.`,
                                confirmText: "Hapus Program",
                                onConfirm: () => {
                                  deleteProgram(prog.id);
                                  setSuccessMessage(
                                    `Program "${prog.title}" berhasil dihapus.`,
                                  );
                                },
                              });
                            }}
                            className="p-1.5 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: KEGIATAN LAPANGAN CRUD */}
          {activeTab === "activities" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-extrabold text-white">
                    Kegiatan Lapangan Terkini
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Atur dokumentasi, lokasi, dan tanggal aksi kerelawanan
                    yayasan secara realtime.
                  </p>
                </div>
                <button
                  onClick={() =>
                    openCrud("create", null, {
                      title: "",
                      description: "",
                      longDescription: "",
                      image: "",
                      date: new Date().toISOString().split("T")[0],
                      location: "Jakarta Selatan",
                      participants: "15 Relawan",
                      category: "Sosial",
                    })
                  }
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Kegiatan Baru</span>
                </button>
              </div>

              {/* Grid list */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activities.map((act) => (
                  <SpotlightCard
                    key={act.id}
                    className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between h-full"
                  >
                    <div>
                      <img
                        src={act.image}
                        alt={act.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-36 object-cover rounded-xl border border-slate-800 mb-4"
                      />
                      <span className="text-[9px] font-mono font-bold bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded uppercase">
                        {act.category}
                      </span>
                      <h4 className="font-display font-bold text-sm text-white mt-2">
                        {act.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        {truncate(act.description, 90)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-850 mt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>{act.location}</span>
                      <div className="space-x-2">
                        <button
                          onClick={() => openCrud("edit", act.id, act)}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-200 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setConfirmModal({
                              message: `Yakin ingin menghapus kegiatan "${act.title}"?`,
                              confirmText: "Hapus Kegiatan",
                              onConfirm: () => {
                                deleteActivity(act.id);
                                setSuccessMessage(
                                  `Kegiatan "${act.title}" berhasil dihapus.`,
                                );
                              },
                            });
                          }}
                          className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 rounded text-red-400 cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: BERITA & PUBLIKASI CRUD */}
          {activeTab === "news" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-extrabold text-white">
                    Berita & Publikasi Pers
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Kelola liputan berita, pengumuman yayasan, atau artikel
                    edukasi menggunakan Rich Text Editor.
                  </p>
                </div>
                <button
                  onClick={() =>
                    openCrud("create", null, {
                      title: "",
                      excerpt: "",
                      content: "",
                      category: "Umum",
                      author: currentUser.username,
                      date: new Date().toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }),
                      readTime: "3 mnt baca",
                      image: "",
                    })
                  }
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tulis Berita Baru</span>
                </button>
              </div>

              {/* List news */}
              <div className="space-y-4">
                {news.map((post) => (
                  <div
                    key={post.id}
                    className="p-5 bg-slate-900/30 border border-slate-850 rounded-2xl flex flex-col sm:flex-row gap-5 items-stretch"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full sm:w-44 h-28 object-cover rounded-xl border border-slate-800 shrink-0"
                    />
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                          <span className="px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded uppercase font-bold text-[9px]">
                            {post.category}
                          </span>
                          <span>•</span>
                          <span>{post.date}</span>
                          <span>•</span>
                          <span>Oleh {post.author}</span>
                        </div>
                        <h4 className="font-display font-bold text-base text-white mt-1.5">
                          {post.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-3 flex justify-end gap-2 border-t border-slate-850 mt-3">
                        <button
                          onClick={() => openCrud("edit", post.id, post)}
                          className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold text-slate-300 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setConfirmModal({
                              message: `Yakin ingin menghapus berita "${post.title}"?`,
                              confirmText: "Hapus Berita",
                              onConfirm: () => {
                                deleteNews(post.id);
                                setSuccessMessage(
                                  `Berita "${post.title}" berhasil dihapus.`,
                                );
                              },
                            });
                          }}
                          className="px-3 py-1 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-xs font-bold text-red-400 cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: DOKUMENTASI GALERI */}
          {activeTab === "gallery" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-extrabold text-white">
                    Galeri & Dokumentasi
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload visual momentum kegiatan kerelawanan lapangan ke feed
                    dokumentasi publik.
                  </p>
                </div>
                <button
                  onClick={() =>
                    openCrud("create", null, {
                      title: "",
                      description: "",
                      image: "",
                      category: "Aksi Lapangan",
                      date: new Date().toLocaleDateString("id-ID", {
                        month: "long",
                        year: "numeric",
                      }),
                    })
                  }
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Foto Galeri</span>
                </button>
              </div>

              {/* BATCH UPLOAD ZONE (DIRECT TO DB) */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-emerald-400" />
                      Unggah Cepat (Maksimal 10 Foto)
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Drag & drop atau klik untuk mengunggah hingga 10 foto
                      sekaligus langsung ke database publik tanpa media picker.
                    </p>
                  </div>

                  {/* Category selector for batch */}
                  <div className="flex items-center gap-2">
                    <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      Kategori Batch:
                    </label>
                    <select
                      value={bulkUploadCategory}
                      onChange={(e: any) =>
                        setBulkUploadCategory(e.target.value)
                      }
                      className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                    >
                      <option value="Aksi Sosial">Aksi Sosial</option>
                      <option value="Teknologi & Inovasi">
                        Teknologi & Inovasi
                      </option>
                      <option value="Pendidikan">Pendidikan</option>
                      <option value="Lingkungan">Lingkungan</option>
                      <option value="Rapat Kerja">Rapat Kerja</option>
                    </select>
                  </div>
                </div>

                {/* Drag and Drop Zone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!isBulkUploading) {
                      handleBulkPhotoUpload(e.dataTransfer.files);
                    }
                  }}
                  onClick={() => {
                    if (!isBulkUploading) {
                      const fileInput =
                        document.getElementById("bulk-file-input");
                      fileInput?.click();
                    }
                  }}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 group relative overflow-hidden ${
                    isBulkUploading
                      ? "border-emerald-500/30 bg-emerald-500/5 cursor-not-allowed"
                      : "border-slate-800 hover:border-emerald-500/40 bg-slate-950/40 hover:bg-slate-950/80"
                  }`}
                >
                  <input
                    id="bulk-file-input"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleBulkPhotoUpload(e.target.files)}
                    className="hidden"
                    disabled={isBulkUploading}
                  />

                  {isBulkUploading ? (
                    <div className="space-y-2 py-4">
                      <div className="mx-auto w-10 h-10 rounded-full border-2 border-emerald-500/30 border-t-emerald-500 animate-spin flex items-center justify-center">
                        <ImageIcon className="w-5 h-5 text-emerald-400 animate-pulse" />
                      </div>
                      <p className="text-xs font-mono font-medium text-emerald-400">
                        {bulkUploadProgress}
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-full bg-slate-950/80 border border-slate-800 flex items-center justify-center group-hover:scale-105 group-hover:border-emerald-500/30 transition-all">
                        <Plus className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">
                          Seret foto ke sini atau{" "}
                          <span className="text-emerald-400 hover:underline">
                            Telusuri File
                          </span>
                        </p>
                        <p className="text-[10px] text-slate-500 mt-1">
                          Mendukung file JPG, PNG, WEBP hingga maksimal 10 file
                          sekaligus
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Error Banner */}
                {bulkUploadError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center flex items-center justify-center gap-2">
                    <ShieldAlert className="w-4 h-4 animate-bounce" />
                    <span>{bulkUploadError}</span>
                  </div>
                )}
              </div>

              {/* Grid of gallery */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {gallery.map((g) => (
                  <div
                    key={g.id}
                    className="group relative h-48 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900"
                  >
                    <img
                      src={g.image || g.url}
                      alt={g.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-950/80 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-mono bg-emerald-500 text-slate-950 px-1.5 py-0.5 rounded font-bold uppercase">
                          {g.category}
                        </span>
                        <h5 className="font-bold text-xs text-white mt-1">
                          {g.title}
                        </h5>
                        <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                          {g.description}
                        </p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() =>
                            openCrud("edit", g.id, {
                              ...g,
                              image: g.image || g.url,
                            })
                          }
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer transition-colors border border-slate-700"
                          title="Edit Foto"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setConfirmModal({
                              message: `Yakin ingin menghapus foto "${g.title}" dari galeri?`,
                              confirmText: "Hapus Foto",
                              onConfirm: () => {
                                deleteGalleryItem(g.id);
                                setSuccessMessage(
                                  `Foto "${g.title}" berhasil dihapus dari galeri.`,
                                );
                              },
                            });
                          }}
                          className="p-1.5 bg-red-500/15 hover:bg-red-500/35 text-red-400 rounded-lg cursor-pointer transition-colors border border-red-500/30"
                          title="Hapus Foto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: FAQ */}
          {activeTab === "faqs" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-extrabold text-white">
                    FAQ / Pusat Bantuan
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Ubah daftar tanya-jawab umum di halaman Kontak demi
                    menghemat waktu operasional adminkom.
                  </p>
                </div>
                <button
                  onClick={() =>
                    openCrud("create", null, { question: "", answer: "" })
                  }
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah FAQ Baru</span>
                </button>
              </div>

              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.id}
                    className="p-5 bg-slate-900/40 border border-slate-850 rounded-2xl flex justify-between items-start gap-4"
                  >
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-sm text-white">
                        Q: {faq.question}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        A: {faq.answer}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => openCrud("edit", faq.id, faq)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setConfirmModal({
                            message:
                              "Apakah Anda yakin ingin menghapus FAQ ini?",
                            confirmText: "Hapus FAQ",
                            onConfirm: () => {
                              deleteFaq(faq.id);
                              setSuccessMessage("FAQ berhasil dihapus.");
                            },
                          });
                        }}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 10: TIM PENGURUS MEMBERS */}
          {activeTab === "members" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-extrabold text-white">
                    Struktur Pengurus Organisasi
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Kelola nama, jabatan, foto, biodata, keahlian, tugas, dan
                    media sosial para pengurus teras Karang Taruna.
                  </p>
                </div>
                <button
                  onClick={() =>
                    openCrud("create", null, {
                      id: "seksi_" + Date.now(),
                      name: "",
                      role: "",
                      image: "",
                      bio: "",
                      birthInfo: "",
                      education: "",
                      job: "",
                      address: "",
                      email: "",
                      socials: {
                        whatsapp: "",
                        instagram: "",
                        email: "",
                        website: "",
                      },
                      skills: [],
                      tasks: [],
                      motto: "",
                      hope: "",
                      accentColor: "sky",
                    })
                  }
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Pengurus</span>
                </button>
              </div>

              {/* Grid lists */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {members.map((m) => (
                  <SpotlightCard
                    key={m.id}
                    className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 text-center flex flex-col items-center justify-between"
                  >
                    <div className="space-y-3">
                      <img
                        src={m.image}
                        alt={m.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-full object-cover border-2 border-slate-800"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-white">
                          {m.name}
                        </h4>
                        <p className="text-[10px] font-mono text-emerald-500 font-bold mt-0.5">
                          {m.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4 pt-3 border-t border-slate-850 w-full justify-center">
                      <button
                        onClick={() => openCrud("edit", m.id, m)}
                        className="text-[10px] font-bold text-slate-300 hover:text-white"
                      >
                        Edit
                      </button>
                      <span className="text-slate-700">|</span>
                      <button
                        onClick={() => {
                          setConfirmModal({
                            message: `Hapus pengurus "${m.name}"?`,
                            confirmText: "Hapus Pengurus",
                            onConfirm: () => {
                              deleteMember(m.id);
                              setSuccessMessage(
                                `Pengurus "${m.name}" berhasil dihapus.`,
                              );
                            },
                          });
                        }}
                        className="text-[10px] font-bold text-red-500 hover:text-red-400"
                      >
                        Hapus
                      </button>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 11: CRM INBOX MESSAGES */}
          {activeTab === "inbox" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-extrabold text-white">
                  Hubungan Kemitraan (CRM Inbox)
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Respon pesan, ubah status pembacaan, dan lacak seluruh
                  penawaran CSR komunitas secara aman.
                </p>
              </div>

              <div className="space-y-4">
                {inbox.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-5 rounded-2xl border flex flex-col sm:flex-row gap-5 justify-between items-start transition-colors ${
                      msg.status === "Baru"
                        ? "bg-emerald-500/5 border-emerald-500/20"
                        : "bg-slate-900/30 border-slate-850"
                    }`}
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono ${
                            msg.status === "Baru"
                              ? "bg-sky-500/10 text-sky-400"
                              : "bg-slate-800 text-slate-500"
                          }`}
                        >
                          {msg.status}
                        </span>
                        <h4 className="font-display font-bold text-sm text-white">
                          {msg.subject}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {msg.message}
                      </p>

                      <div className="pt-2 flex flex-wrap gap-4 text-[10px] font-mono text-slate-500">
                        <span>Nama: {msg.name}</span>
                        <span>Email: {msg.email}</span>
                        <span>WhatsApp: {msg.phone}</span>
                        <span>
                          Diterima:{" "}
                          {new Date(msg.timestamp).toLocaleString("id-ID")}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 shrink-0 self-end sm:self-start">
                      {msg.status === "Baru" && (
                        <button
                          onClick={() => updateInboxStatus(msg.id, "Dibaca")}
                          className="px-2.5 py-1.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/25 text-[10px] font-bold rounded-lg cursor-pointer"
                        >
                          Tandai Dibaca
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setConfirmModal({
                            message:
                              "Hapus pesan ini secara permanen dari Inbox?",
                            confirmText: "Hapus Pesan",
                            onConfirm: () => {
                              deleteInboxMessage(msg.id);
                              setSuccessMessage(
                                "Pesan berhasil dihapus dari inbox.",
                              );
                            },
                          });
                        }}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 12: CRM COMPLAINTS ADUAN */}
          {activeTab === "complaints" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-extrabold text-white">
                  Kotak Pengaduan Masyarakat (Aduan)
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Selesaikan ketidaksesuaian logistik lapangan, tandai progres
                  aduan, atau input catatan tim investigasi internal.
                </p>
              </div>

              <div className="space-y-4">
                {complaints.length === 0 ? (
                  <p className="text-center py-12 text-xs text-slate-500 font-mono">
                    Belum ada pengaduan masyarakat yang terdaftar.
                  </p>
                ) : (
                  complaints.map((comp) => (
                    <div
                      key={comp.id}
                      className={`p-5 rounded-2xl border flex flex-col gap-4 transition-colors ${
                        comp.status === "Baru"
                          ? "bg-red-500/5 border-red-500/20"
                          : "bg-slate-900/30 border-slate-850"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span
                              className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono ${
                                comp.status === "Baru"
                                  ? "bg-red-500 text-white"
                                  : comp.status === "Selesai"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : "bg-amber-500/10 text-amber-400"
                              }`}
                            >
                              Status: {comp.status}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              Kat: {comp.category}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              ID: NK-{comp.id.slice(-6)}
                            </span>
                          </div>
                          <h4 className="font-display font-bold text-sm text-white">
                            {comp.title}
                          </h4>
                        </div>

                        {/* Status Change actions */}
                        <div className="flex items-center gap-2">
                          <select
                            value={comp.status}
                            onChange={(e) =>
                              updateComplaint(comp.id, {
                                status: e.target.value as any,
                              })
                            }
                            className="bg-slate-950 border border-slate-800 text-[10px] font-mono px-2 py-1 rounded cursor-pointer text-slate-300"
                          >
                            <option value="Baru">Baru</option>
                            <option value="Diproses">Diproses</option>
                            <option value="Menunggu">Menunggu</option>
                            <option value="Selesai">Selesai</option>
                            <option value="Ditolak">Ditolak</option>
                          </select>

                          <button
                            onClick={() => {
                              setConfirmModal({
                                message:
                                  "Hapus aduan ini secara permanen dari sistem?",
                                confirmText: "Hapus Aduan",
                                onConfirm: () => {
                                  deleteComplaint(comp.id);
                                  setSuccessMessage(
                                    "Pengaduan berhasil dihapus.",
                                  );
                                },
                              });
                            }}
                            className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg cursor-pointer border border-red-500/20"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {comp.content}
                      </p>

                      {/* Display attachment if uploaded */}
                      {comp.attachment && (
                        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 self-start flex items-center gap-3">
                          <img
                            src={comp.attachment}
                            alt="Bukti Lampiran"
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 object-cover rounded-lg"
                          />
                          <div>
                            <span className="text-[9px] font-mono text-slate-500 block">
                              LAMPIRAN FOTO BUKTI
                            </span>
                            <a
                              href={comp.attachment}
                              download={`bukti_aduan_${comp.id}.png`}
                              className="text-[10px] text-sky-400 hover:underline flex items-center gap-1 mt-1 font-bold"
                            >
                              <FileDown className="w-3.5 h-3.5" />
                              <span>Unduh Lampiran</span>
                            </a>
                          </div>
                        </div>
                      )}

                      {/* Internal investigator logs notes */}
                      <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-850/60 space-y-2">
                        <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase">
                          Catatan Internal Investigasi Lapangan (Internal Notes)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Ketik catatan investigasi internal atau tindak lanjut tim..."
                            defaultValue={comp.internalNotes || ""}
                            onBlur={(e) =>
                              updateComplaint(comp.id, {
                                internalNotes: e.target.value,
                              })
                            }
                            className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                          />
                          <div className="px-3 bg-slate-900 border border-slate-800 text-emerald-400 rounded-lg text-[10px] font-mono flex items-center justify-center font-bold">
                            Auto-Save on blur
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 text-[10px] font-mono text-slate-500">
                        <span>Pelapor: {comp.name}</span>
                        <span>Email: {comp.email}</span>
                        <span>WhatsApp HP: {comp.phone}</span>
                        <span>
                          Dilaporkan:{" "}
                          {new Date(comp.timestamp).toLocaleString("id-ID")}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 13: MEDIA MANAGER */}
          {activeTab === "media" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-extrabold text-white">
                  Media Manager
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Media Hub utama yayasan. Upload gambar, video pendek, atau
                  dokumen proposal di folder terpisah demi keteraturan aset.
                </p>
              </div>

              <div className="border border-slate-800 rounded-3xl overflow-hidden h-[75vh]">
                <MediaManager inline />
              </div>
            </div>
          )}

          {/* TAB 14: PENGATURAN SISTEM SYSTEM SETTINGS */}
          {activeTab === "settings" && isAllowed("settings") && (
            <div className="space-y-8 w-full">
              <div>
                <h2 className="text-xl font-display font-extrabold text-white">
                  Pengaturan Sistem Umum
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Sesuaikan nama brand, nomor darurat WhatsApp, metadata SEO,
                  dan setelan SMTP server email.
                </p>
              </div>

              <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-6">
                <h3 className="text-sm font-bold text-emerald-500 uppercase tracking-wider font-mono">
                  1. Identitas Brand Dasar
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                      Nama Yayasan (Website Name)
                    </label>
                    <input
                      type="text"
                      value={settings.websiteName}
                      onChange={(e) =>
                        updateSettings({ websiteName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                      No. WhatsApp Pengaduan Call Center
                    </label>
                    <input
                      type="text"
                      value={settings.whatsappNumber}
                      onChange={(e) =>
                        updateSettings({ whatsappNumber: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <ImageUploadField
                      label="Logo Website (Teks atau URL Gambar)"
                      value={settings.logo}
                      onChange={(val) => updateSettings({ logo: val })}
                      onSelectFromLibrary={() => {
                        setMediaPickerTarget("settings.logo");
                        setIsMediaPickerOpen(true);
                      }}
                      id="settings-logo"
                      placeholder="Kesenden atau URL Gambar"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <ImageUploadField
                      label="Favicon Website"
                      value={settings.favicon}
                      onChange={(val) => updateSettings({ favicon: val })}
                      onSelectFromLibrary={() => {
                        setMediaPickerTarget("settings.favicon");
                        setIsMediaPickerOpen(true);
                      }}
                      id="settings-favicon"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 space-y-6">
                  <h3 className="text-sm font-bold text-sky-500 uppercase tracking-wider font-mono">
                    2. Pengaturan Server SMTP Email & Sistem
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                        SMTP Mail Host
                      </label>
                      <input
                        type="text"
                        value={settings.smtpHost}
                        onChange={(e) =>
                          updateSettings({ smtpHost: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-2">
                        SMTP Sender Email (No-Reply)
                      </label>
                      <input
                        type="email"
                        value={settings.smtpEmail}
                        onChange={(e) =>
                          updateSettings({ smtpEmail: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 flex justify-end gap-3 items-center">
                  <span className="text-[10px] text-slate-500 font-mono">
                    Perubahan tersimpan otomatis secara lokal
                  </span>
                  <button
                    onClick={() => {
                      setSuccessMessage(
                        "Perubahan pengaturan sistem berhasil disimpan ke database!",
                      );
                    }}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl cursor-pointer transition-all"
                  >
                    Simpan Perubahan
                  </button>
                </div>

                <div className="pt-6 border-t border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wider font-mono">
                        3. Integrasi Skema SQL Supabase
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-1 font-sans">
                        Salin dan jalankan perintah DDL SQL berikut di SQL
                        Editor panel Supabase Anda untuk mempersiapkan tabel.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const sql = `-- KODE SQL UNTUK SUPABASE DATABASE --
-- Jalankan kode berikut di SQL Editor Supabase Anda --

-- 1. Singleton Settings
create table if not exists nk_settings (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. Singleton Beranda
create table if not exists nk_beranda (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. Singleton Tentang
create table if not exists nk_tentang (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 4. Singleton Navbar
create table if not exists nk_navbar (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 5. Singleton Footer
create table if not exists nk_footer (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 6. Tabel List Items (General Table list)
create table if not exists nk_table_items (
  table_name varchar(255) not null,
  id varchar(255) not null,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()),
  primary key (table_name, id)
);

-- Tambahkan index untuk optimasi pencarian
create index if not exists idx_nk_table_items_table_name on nk_table_items(table_name);`;
                        navigator.clipboard.writeText(sql);
                        setCopiedSql(true);
                        setTimeout(() => setCopiedSql(false), 3000);
                      }}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-2"
                    >
                      {copiedSql ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <HardDrive className="w-4 h-4 text-amber-500" />
                      )}
                      <span>{copiedSql ? "Disalin!" : "Salin Script SQL"}</span>
                    </button>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 max-h-60 overflow-y-auto font-mono text-[10px] text-slate-400 leading-relaxed space-y-1 text-left">
                    <pre className="whitespace-pre-wrap">
                      {`-- 1. Singleton Settings
create table if not exists nk_settings (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. Singleton Beranda
create table if not exists nk_beranda (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. Singleton Tentang
create table if not exists nk_tentang (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 4. Singleton Navbar
create table if not exists nk_navbar (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 5. Singleton Footer
create table if not exists nk_footer (
  id varchar(255) primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 6. Tabel List Items (General Table list)
create table if not exists nk_table_items (
  table_name varchar(255) not null,
  id varchar(255) not null,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()),
  primary key (table_name, id)
);

-- Tambahkan index untuk optimasi pencarian
create index if not exists idx_nk_table_items_table_name on nk_table_items(table_name);`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 15: LOG AUDIT SISTEM */}
          {activeTab === "audit" && isAllowed("audit") && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-extrabold text-white">
                    Log Audit Sistem Keamanan
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Garis waktu mutasi audit penelusuran aksi seluruh admin
                    yayasan demi transparansi tata kelola data.
                  </p>
                </div>
                <button
                  onClick={clearAuditLogs}
                  className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors"
                >
                  Bersihkan Log
                </button>
              </div>

              <div className="bg-slate-900/30 border border-slate-800 rounded-3xl overflow-hidden max-h-[500px] overflow-y-auto">
                <table className="w-full border-collapse text-left text-xs text-slate-300">
                  <thead className="bg-slate-900/80 border-b border-slate-800 font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <tr>
                      <th className="p-4">Waktu</th>
                      <th className="p-4">Administrator</th>
                      <th className="p-4">Tindakan / Aktivitas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-900/10">
                        <td className="p-4 text-slate-500 shrink-0">
                          {new Date(log.timestamp).toLocaleString("id-ID")}
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-slate-200">
                            {log.admin}
                          </span>
                          <span className="ml-2 text-[9px] bg-emerald-500/10 text-emerald-400 px-1 py-0.2 rounded">
                            {log.role}
                          </span>
                        </td>
                        <td className="p-4 text-slate-300">{log.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* 4. CRUD DIALOG MODAL LAYOVER */}
      <AnimatePresence>
        {isCrudModalOpen && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto font-sans">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsCrudModalOpen(false)}
                className="absolute right-4 top-4 p-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-xl cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider">
                  {crudAction === "create"
                    ? "Tambah Data Baru"
                    : "Edit Form Detail"}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Isi seluruh parameter detail di bawah ini.
                </p>
              </div>

              {/* Dynamic CRUD form rendering based on activeTab */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (activeTab === "programs") {
                    if (crudAction === "create") {
                      addProgram(formState);
                      setSuccessMessage(
                        "Program Kerja Baru Berhasil Ditambahkan!",
                      );
                    } else {
                      editProgram(editingId!, formState);
                      setSuccessMessage(
                        "Perubahan Program Kerja Berhasil Disimpan!",
                      );
                    }
                  } else if (activeTab === "activities") {
                    if (crudAction === "create") {
                      addActivity(formState);
                      setSuccessMessage(
                        "Kegiatan/Agenda Baru Berhasil Ditambahkan!",
                      );
                    } else {
                      editActivity(editingId!, formState);
                      setSuccessMessage(
                        "Perubahan Kegiatan/Agenda Berhasil Disimpan!",
                      );
                    }
                  } else if (activeTab === "news") {
                    if (crudAction === "create") {
                      addNews(formState);
                      setSuccessMessage("Berita Baru Berhasil Ditambahkan!");
                    } else {
                      editNews(editingId!, formState);
                      setSuccessMessage("Perubahan Berita Berhasil Disimpan!");
                    }
                  } else if (activeTab === "gallery") {
                    if (crudAction === "create") {
                      addGalleryItem(formState);
                      setSuccessMessage(
                        "Media Baru Berhasil Ditambahkan ke Galeri!",
                      );
                    } else {
                      editGalleryItem(editingId!, formState);
                      setSuccessMessage(
                        "Perubahan Media Galeri Berhasil Disimpan!",
                      );
                    }
                  } else if (activeTab === "faqs") {
                    if (crudAction === "create") {
                      addFaq(formState);
                      setSuccessMessage("FAQ Baru Berhasil Ditambahkan!");
                    } else {
                      editFaq(editingId!, formState);
                      setSuccessMessage("Perubahan FAQ Berhasil Disimpan!");
                    }
                  } else if (activeTab === "members") {
                    if (crudAction === "create") {
                      addMember(formState);
                      setSuccessMessage(
                        "Anggota Pengurus Baru Berhasil Ditambahkan!",
                      );
                    } else {
                      editMember(editingId!, formState);
                      setSuccessMessage(
                        "Perubahan Anggota Pengurus Berhasil Disimpan!",
                      );
                    }
                  }

                  setIsCrudModalOpen(false);
                }}
                className="space-y-4 text-xs"
              >
                {/* FAQ Form Fields */}
                {activeTab === "faqs" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Pertanyaan (Question)
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.question || ""}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            question: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        placeholder="Misal: Apakah Kesenden menerima donasi barang?"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Jawaban Resmi (Official Answer)
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formState.answer || ""}
                        onChange={(e) =>
                          setFormState({ ...formState, answer: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-sans text-xs"
                        placeholder="Ketik rincian jawaban di sini..."
                      />
                    </div>
                  </div>
                )}

                {/* Member Form Fields */}
                {activeTab === "members" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Nama Pengurus *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name || ""}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Jabatan / Peran Pengurus *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.role || ""}
                          onChange={(e) =>
                            setFormState({ ...formState, role: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="Misal: Ketua, Seksi Humas"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Tempat & Tanggal Lahir
                        </label>
                        <input
                          type="text"
                          value={formState.birthInfo || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              birthInfo: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="Bandung, 14 Agustus 2001"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Pendidikan Terakhir
                        </label>
                        <input
                          type="text"
                          value={formState.education || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              education: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="S1 Ilmu Pemerintahan, UNPAD"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Pekerjaan / Profesi
                        </label>
                        <input
                          type="text"
                          value={formState.job || ""}
                          onChange={(e) =>
                            setFormState({ ...formState, job: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="Public Policy Consultant"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Email Kontak
                        </label>
                        <input
                          type="email"
                          value={formState.email || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              email: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="nama@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Warna Aksen Tampilan *
                        </label>
                        <select
                          value={formState.accentColor || "sky"}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              accentColor: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        >
                          <option value="sky">Biru Muda (Sky)</option>
                          <option value="indigo">Nila (Indigo)</option>
                          <option value="rose">Merah Jambu (Rose)</option>
                          <option value="emerald">Hijau (Emerald)</option>
                          <option value="amber">Kuning (Amber)</option>
                          <option value="violet">Ungu (Violet)</option>
                        </select>
                      </div>

                      <div>
                        <ImageUploadField
                          label="Foto Profil"
                          value={formState.image || ""}
                          onChange={(val) =>
                            setFormState({ ...formState, image: val })
                          }
                          onSelectFromLibrary={() => {
                            setMediaPickerTarget("formState.image");
                            setIsMediaPickerOpen(true);
                          }}
                          id="member-photo"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Alamat Tinggal
                      </label>
                      <input
                        type="text"
                        value={formState.address || ""}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            address: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        placeholder="Jl. Merdeka No. 45, Bandung"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Profil Singkat / Bio *
                      </label>
                      <textarea
                        rows={2}
                        value={formState.bio || ""}
                        onChange={(e) =>
                          setFormState({ ...formState, bio: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        placeholder="Tulis ringkasan biodata diri..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Motto Hidup
                        </label>
                        <input
                          type="text"
                          value={formState.motto || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              motto: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="Motto hidup Anda..."
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Harapan untuk Karang Taruna
                        </label>
                        <input
                          type="text"
                          value={formState.hope || ""}
                          onChange={(e) =>
                            setFormState({ ...formState, hope: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="Apa harapan Anda..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Keahlian (Pisahkan dengan koma)
                        </label>
                        <input
                          type="text"
                          value={
                            formState.skillsStr !== undefined
                              ? formState.skillsStr
                              : (formState.skills || []).join(", ")
                          }
                          onChange={(e) => {
                            const val = e.target.value;
                            setFormState({
                              ...formState,
                              skillsStr: val,
                              skills: val
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            });
                          }}
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="Kepemimpinan, Manajemen Konflik, Negosiasi"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Tanggung Jawab / Tugas (Satu per baris)
                        </label>
                        <textarea
                          rows={2}
                          value={
                            formState.tasksStr !== undefined
                              ? formState.tasksStr
                              : (formState.tasks || []).join("\n")
                          }
                          onChange={(e) => {
                            const val = e.target.value;
                            setFormState({
                              ...formState,
                              tasksStr: val,
                              tasks: val
                                .split("\n")
                                .map((t) => t.trim())
                                .filter(Boolean),
                            });
                          }}
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                          placeholder="Memimpin seluruh kegiatan&#10;Mengoordinasikan divisi"
                        />
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 space-y-3">
                      <span className="text-[10px] font-bold text-emerald-400 font-mono block uppercase tracking-wider">
                        Tautan Media Sosial & Kontak
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-slate-400 mb-1 uppercase tracking-wider font-mono text-[8px]">
                            WhatsApp (e.g. https://wa.me/...)
                          </label>
                          <input
                            type="text"
                            value={formState.socials?.whatsapp || ""}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                socials: {
                                  ...(formState.socials || {}),
                                  whatsapp: e.target.value,
                                },
                              })
                            }
                            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white"
                            placeholder="https://wa.me/..."
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-400 mb-1 uppercase tracking-wider font-mono text-[8px]">
                            Instagram (e.g. https://instagram.com/...)
                          </label>
                          <input
                            type="text"
                            value={formState.socials?.instagram || ""}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                socials: {
                                  ...(formState.socials || {}),
                                  instagram: e.target.value,
                                },
                              })
                            }
                            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white"
                            placeholder="https://instagram.com/..."
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-slate-400 mb-1 uppercase tracking-wider font-mono text-[8px]">
                            Email Link (e.g. mailto:...)
                          </label>
                          <input
                            type="text"
                            value={formState.socials?.email || ""}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                socials: {
                                  ...(formState.socials || {}),
                                  email: e.target.value,
                                },
                              })
                            }
                            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white"
                            placeholder="mailto:..."
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-400 mb-1 uppercase tracking-wider font-mono text-[8px]">
                            Website Portofolio
                          </label>
                          <input
                            type="text"
                            value={formState.socials?.website || ""}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                socials: {
                                  ...(formState.socials || {}),
                                  website: e.target.value,
                                },
                              })
                            }
                            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white"
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Gallery Form Fields */}
                {activeTab === "gallery" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Judul Dokumentasi Galeri *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.title || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              title: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Kategori Foto Galeri
                        </label>
                        <input
                          type="text"
                          value={formState.category || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              category: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Keterangan Singkat Galeri
                      </label>
                      <input
                        type="text"
                        value={formState.description || ""}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                      />
                    </div>

                    <div>
                      <ImageUploadField
                        label="Gambar Galeri"
                        value={formState.image || ""}
                        onChange={(val) =>
                          setFormState({ ...formState, image: val })
                        }
                        onSelectFromLibrary={() => {
                          setMediaPickerTarget("formState.image");
                          setIsMediaPickerOpen(true);
                        }}
                        id="gallery-image"
                      />
                    </div>
                  </div>
                )}

                {/* News & Berita Fields */}
                {activeTab === "news" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Judul Berita Utama *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.title || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              title: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-sans text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Kategori Berita
                        </label>
                        <select
                          value={formState.category || "Umum"}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              category: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white cursor-pointer"
                        >
                          <option value="Kemitraan">Kemitraan CSR</option>
                          <option value="Lingkungan">Lingkungan Hidup</option>
                          <option value="Edukasi">Edukasi Kepemudaan</option>
                          <option value="Umum">Umum / Pers</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Ringkasan Pendek Berita (Excerpt) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.excerpt || ""}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            excerpt: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-sans text-xs"
                      />
                    </div>

                    <div>
                      <ImageUploadField
                        label="Foto Utama Berita"
                        value={formState.image || ""}
                        onChange={(val) =>
                          setFormState({ ...formState, image: val })
                        }
                        onSelectFromLibrary={() => {
                          setMediaPickerTarget("formState.image");
                          setIsMediaPickerOpen(true);
                        }}
                        id="news-image"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Isi Berita Lengkap (Markdown Rich Text)
                      </label>
                      <div className="border border-slate-800 rounded-2xl bg-slate-950">
                        <RichTextEditor
                          initialValue={formState.content || ""}
                          onChange={(val) =>
                            setFormState({ ...formState, content: val })
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Program Form Fields */}
                {activeTab === "programs" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Judul Program Kerja *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.title || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              title: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Kategori Program
                        </label>
                        <input
                          type="text"
                          value={formState.category || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              category: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Slogan Pendek Program (Tagline) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.tagline || ""}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            tagline: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Keterangan Rinci Deskripsi Singkat
                      </label>
                      <textarea
                        rows={2}
                        value={formState.description || ""}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-sans text-xs"
                      />
                    </div>

                    <div>
                      <ImageUploadField
                        label="Foto Cover Program"
                        value={formState.image || ""}
                        onChange={(val) =>
                          setFormState({ ...formState, image: val })
                        }
                        onSelectFromLibrary={() => {
                          setMediaPickerTarget("formState.image");
                          setIsMediaPickerOpen(true);
                        }}
                        id="program-image"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Materi Program Lengkap (Markdown Rich Text)
                      </label>
                      <div className="border border-slate-800 rounded-2xl bg-slate-950">
                        <RichTextEditor
                          initialValue={formState.longDescription || ""}
                          onChange={(val) =>
                            setFormState({ ...formState, longDescription: val })
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Activity Form Fields */}
                {activeTab === "activities" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Nama Kegiatan Lapangan *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.title || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              title: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                          Lokasi Lapangan (Location) *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.location || ""}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              location: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Deskripsi Singkat Kegiatan
                      </label>
                      <input
                        type="text"
                        value={formState.description || ""}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                      />
                    </div>

                    <div>
                      <ImageUploadField
                        label="Foto Banner Kegiatan"
                        value={formState.image || ""}
                        onChange={(val) =>
                          setFormState({ ...formState, image: val })
                        }
                        onSelectFromLibrary={() => {
                          setMediaPickerTarget("formState.image");
                          setIsMediaPickerOpen(true);
                        }}
                        id="activity-image"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-mono text-[9px]">
                        Isi Kegiatan Lengkap (Markdown Rich Text)
                      </label>
                      <div className="border border-slate-800 rounded-2xl bg-slate-950">
                        <RichTextEditor
                          initialValue={formState.longDescription || ""}
                          onChange={(val) =>
                            setFormState({ ...formState, longDescription: val })
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer Modal actions */}
                <div className="pt-6 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsCrudModalOpen(false)}
                    className="px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white text-xs font-bold rounded-xl border border-slate-800 cursor-pointer transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4.5 SUCCESS NOTIFICATION DIALOG */}
      <AnimatePresence>
        {successMessage && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6 z-[100]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl"
              id="success-message-modal"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  BERHASIL DISIMPAN
                </h3>
                <p className="text-xs text-slate-400 mt-2">{successMessage}</p>
              </div>
              <button
                type="button"
                onClick={() => setSuccessMessage(null)}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                OK
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CUSTOM CONFIRMATION DIALOG */}
      <AnimatePresence>
        {confirmModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6 z-[110]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl"
              id="confirm-modal"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/20">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  KONFIRMASI TINDAKAN
                </h3>
                <p className="text-xs text-slate-400 mt-2 whitespace-pre-line leading-relaxed">
                  {confirmModal.message}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmModal(null)}
                  className="py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    confirmModal.onConfirm();
                    setConfirmModal(null);
                  }}
                  className="py-2 bg-red-500 hover:bg-red-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  {confirmModal.confirmText || "Ya, Hapus"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. FLOATING MEDIA MANAGER PICKER OVERLAY */}
      <AnimatePresence>
        {isMediaPickerOpen && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-6 z-[60] overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl p-6 relative max-h-[85vh] overflow-y-auto flex flex-col justify-between"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsMediaPickerOpen(false)}
                className="absolute right-4 top-4 p-1.5 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white rounded-xl cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="mb-4">
                <h4 className="text-sm font-display font-black text-white uppercase tracking-widest">
                  PILIH MEDIA DARI PERPUSTAKAAN (MEDIA PICKER)
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Klik file media apa saja di bawah ini untuk memilih dan
                  mengisi tautan secara otomatis.
                </p>
              </div>

              {/* Renders visual media manager in selection mode */}
              <div className="flex-grow overflow-hidden h-[60vh]">
                <MediaManager
                  inline
                  selectMode
                  onClose={() => setIsMediaPickerOpen(false)}
                  onSelect={(url) => {
                    if (mediaPickerTarget === "beranda.hero.bgImage") {
                      updateBeranda({
                        hero: { ...beranda.hero, bgImage: url },
                      });
                    } else if (
                      mediaPickerTarget === "beranda.tentangSingkat.image"
                    ) {
                      updateBeranda({
                        tentangSingkat: {
                          ...beranda.tentangSingkat,
                          image: url,
                        },
                      });
                    } else if (
                      mediaPickerTarget === "tentang.organisasi.image"
                    ) {
                      updateTentang({
                        organisasi: { ...tentang.organisasi, image: url },
                      });
                    } else if (mediaPickerTarget === "formState.image") {
                      setFormState({ ...formState, image: url });
                    } else if (
                      mediaPickerTarget === "settings.logo" ||
                      mediaPickerTarget === "navbar_logo"
                    ) {
                      updateSettings({ logo: url });
                      updateNavbar({ logo: url });
                    } else if (mediaPickerTarget === "settings.favicon") {
                      updateSettings({ favicon: url });
                    }
                    setIsMediaPickerOpen(false);
                  }}
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsMediaPickerOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg cursor-pointer"
                >
                  Tutup Media Picker
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
