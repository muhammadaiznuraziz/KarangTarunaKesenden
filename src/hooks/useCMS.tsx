import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  supabase,
  testSupabaseConnection,
  saveSingleton,
  loadSingleton,
  loadTableList,
  saveTableItem,
  deleteTableItem,
  syncAllStateToSupabase,
} from "../lib/supabase";
import {
  NewsPost,
  ProgramItem,
  ActivityItem,
  GalleryItem,
  FAQItem,
  MemberItem,
  TimelineItem,
  AchievementItem,
} from "../types";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  VISION,
  MISSION,
  CORE_VALUES,
  TIMELINE,
  ACHIEVEMENTS,
  MEMBERS,
  PROGRAMS,
  ACTIVITIES,
  GALLERY,
  NEWS,
  FAQS,
} from "../constants/data";

// Safe localStorage wrapper to prevent QuotaExceededError crashes
try {
  const originalSetItem = localStorage.setItem;
  localStorage.setItem = function (key, value) {
    try {
      originalSetItem.call(localStorage, key, value);
    } catch (e: any) {
      if (
        e.name === "QuotaExceededError" ||
        e.code === 22 ||
        e.number === -2147024882 ||
        e.message?.toLowerCase().includes("quota") ||
        e.message?.toLowerCase().includes("exceeded")
      ) {
        console.warn(
          `LocalStorage quota exceeded for key: ${key}. Data updated in memory and synced to database but not persisted in local browser storage.`,
        );
      } else {
        throw e;
      }
    }
  };
} catch (e) {
  console.error("Failed to patch localStorage.setItem", e);
}

// Extending custom CMS schemas
export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  timestamp: string;
  status: "Baru" | "Dibaca" | "Diproses" | "Selesai";
  replies?: string[];
}

export interface ServiceComplaint {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  title: string;
  content: string;
  attachment?: string;
  timestamp: string;
  status: "Baru" | "Diproses" | "Menunggu" | "Selesai" | "Ditolak";
  internalNotes?: string;
  replies?: string[];
}

export interface AuditLogEntry {
  id: string;
  admin: string;
  role: string;
  action: string;
  timestamp: string;
}

export interface MediaItem {
  id: string;
  name: string;
  type: "image" | "video" | "pdf";
  url: string;
  folder: string;
  size: string;
  uploadedAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  type: "inbox" | "aduan" | "member" | "system";
  isRead: boolean;
  timestamp: string;
}

export interface SystemSettings {
  websiteName: string;
  logo: string;
  favicon: string;
  colorTheme: "dark" | "light" | "emerald" | "sky";
  globalSeoTitle: string;
  globalSeoDesc: string;
  googleAnalyticsId: string;
  metaTags: string;
  openGraphImage: string;
  smtpHost: string;
  smtpEmail: string;
  whatsappNumber: string;
  socials: {
    linkedin: string;
    instagram: string;
    twitter: string;
    facebook: string;
    youtube: string;
  };
}

export interface PageBeranda {
  hero: {
    title: string;
    subtitle: string;
    bgImage: string;
    bannerImage: string;
    ctaText: string;
    ctaLink: string;
  };
  tentangSingkat: {
    title: string;
    subtitle: string;
    content: string;
    image: string;
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}

export interface PageTentang {
  hero: {
    title: string;
    subtitle: string;
    bgImage: string;
  };
  organisasi: {
    title: string;
    content: string;
    image: string;
  };
  sejarah: {
    title: string;
    content: string;
    image: string;
  };
  visi: string;
  misi: string[];
  nilai: typeof CORE_VALUES;
  prestasi: AchievementItem[];
  timeline: TimelineItem[];
}

export interface PageFooter {
  logo: string;
  copyright: string;
  privacyPolicy: string;
  terms: string;
}

export interface NavbarItem {
  id: string;
  label: string;
  path: string;
}

export interface PageNavbar {
  logo: string;
  websiteName: string;
  navItems: NavbarItem[];
}

interface UserRole {
  username: string;
  role: "Super Admin" | "Admin" | "Editor";
}

interface CMSContextType {
  // Authentication
  currentUser: UserRole | null;
  login: () => Promise<void>;
  logout: () => void | Promise<void>;

  // Pages Data
  beranda: PageBeranda;
  updateBeranda: (data: Partial<PageBeranda>) => void;

  tentang: PageTentang;
  updateTentang: (data: Partial<PageTentang>) => void;

  footer: PageFooter;
  updateFooter: (data: Partial<PageFooter>) => void;

  navbar: PageNavbar;
  updateNavbar: (data: Partial<PageNavbar>) => void;

  // Lists CRUD
  programs: ProgramItem[];
  setPrograms: (items: ProgramItem[]) => void;
  addProgram: (item: Omit<ProgramItem, "id">) => void;
  editProgram: (id: string, item: Partial<ProgramItem>) => void;
  deleteProgram: (id: string) => void;

  activities: ActivityItem[];
  setActivities: (items: ActivityItem[]) => void;
  addActivity: (item: Omit<ActivityItem, "id">) => void;
  editActivity: (id: string, item: Partial<ActivityItem>) => void;
  deleteActivity: (id: string) => void;

  news: NewsPost[];
  setNews: (items: NewsPost[]) => void;
  addNews: (item: Omit<NewsPost, "id">) => void;
  editNews: (id: string, item: Partial<NewsPost>) => void;
  deleteNews: (id: string) => void;

  gallery: GalleryItem[];
  setGallery: (items: GalleryItem[]) => void;
  addGalleryItem: (item: Omit<GalleryItem, "id">) => void;
  editGalleryItem: (id: string, item: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;

  faqs: FAQItem[];
  setFaqs: (items: FAQItem[]) => void;
  addFaq: (item: Omit<FAQItem, "id">) => void;
  editFaq: (id: string, item: Partial<FAQItem>) => void;
  deleteFaq: (id: string) => void;

  members: MemberItem[];
  setMembers: (items: MemberItem[]) => void;
  addMember: (item: MemberItem) => void;
  editMember: (id: string, item: Partial<MemberItem>) => void;
  deleteMember: (id: string) => void;

  // CRM Box & Audit log
  inbox: InboxMessage[];
  addInboxMessage: (
    msg: Omit<InboxMessage, "id" | "timestamp" | "status">,
  ) => void;
  updateInboxStatus: (
    id: string,
    status: InboxMessage["status"],
    replyText?: string,
  ) => void;
  deleteInboxMessage: (id: string) => void;

  complaints: ServiceComplaint[];
  addComplaint: (
    comp: Omit<ServiceComplaint, "id" | "timestamp" | "status">,
  ) => void;
  updateComplaint: (id: string, updates: Partial<ServiceComplaint>) => void;
  deleteComplaint: (id: string) => void;

  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  clearNotification: (id: string) => void;
  markAllNotificationsRead: () => void;

  auditLogs: AuditLogEntry[];
  addAuditLog: (action: string) => void;
  clearAuditLogs: () => void;

  mediaFiles: MediaItem[];
  addMediaFile: (file: Omit<MediaItem, "id" | "uploadedAt">) => void;
  renameMediaFile: (id: string, newName: string) => void;
  deleteMediaFile: (id: string) => void;

  settings: SystemSettings;
  updateSettings: (data: Partial<SystemSettings>) => void;

  // Global visitor stats (simulated)
  visitorCount: number;
  incrementVisitors: () => void;

  // Supabase Integration Status & Helpers
  isSupabaseConnected: boolean;
  isSupabaseTablesReady: boolean;
  supabaseError?: string;
  checkSupabaseStatus: () => Promise<{
    connected: boolean;
    tablesExist: boolean;
    error?: string;
  }>;
  syncToSupabase: () => Promise<{ success: boolean; message: string }>;

  // CMS Reset
  resetToDefault: () => void;
}

function deepMerge<T extends object>(target: T, source: any): T {
  if (!source) return target;
  const result = { ...target } as any;
  for (const key of Object.keys(target)) {
    const targetVal = (target as any)[key];
    const sourceVal = source[key];
    if (sourceVal === undefined) {
      continue;
    }
    if (
      targetVal &&
      typeof targetVal === "object" &&
      !Array.isArray(targetVal)
    ) {
      result[key] = deepMerge(targetVal, sourceVal);
    } else {
      result[key] = sourceVal;
    }
  }
  return result;
}

const DEFAULT_SETTINGS: SystemSettings = {
  websiteName: "Kesenden",
  logo: "Kesenden",
  favicon: "https://kesenden.org/favicon.ico",
  colorTheme: "dark",
  globalSeoTitle: "Kesenden - Kolaborasi Inovasi Pemuda Indonesia",
  globalSeoDesc:
    "Inovasi Sosial, Kolaborasi Nyata, Indonesia Berdaya. Organisasi kepemudaan sosial nasional.",
  googleAnalyticsId: "G-XXXXXXXXXX",
  metaTags: "Kesenden, yayasan sosial, relawan, inovasi sosial",
  openGraphImage: "",
  smtpHost: "smtp.kesenden.org",
  smtpEmail: "no-reply@kesenden.org",
  whatsappNumber: "+62 808-0809-999",
  socials: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
};

const DEFAULT_BERANDA: PageBeranda = {
  hero: {
    title: "Bersama Kesenden, Nyalakan Energi Perubahan",
    subtitle:
      "Platform inklusif penggerak inovasi sosial yang mengintegrasikan rekayasa teknologi and aksi kepedulian lingkungan secara nyata.",
    bgImage: "",
    bannerImage: "",
    ctaText: "Gabung Relawan",
    ctaLink: "/kontak",
  },
  tentangSingkat: {
    title: "Inkubator Gerakan Sosial Terpadu untuk Generasi Baru Indonesia",
    subtitle: "TENTANG ORGANISASI",
    content:
      "Yayasan Kesenden lahir dari kepedulian terhadap kesenjangan akses teknologi dan kerusakan lingkungan di pedesaan. Kami bukan sekadar menyalurkan bantuan sesaat, melainkan merancang solusi modular, mandiri, dan berorientasi teknologi masa depan.",
    image: "",
  },
  cta: {
    title: "Siap Berkolaborasi Bersama Kami?",
    description:
      "Bergabunglah sebagai relawan aktif, mitra strategis CSR, atau kontributor aksi nyata.",
    buttonText: "Hubungi Tim Kami",
    buttonLink: "/kontak",
  },
};

const DEFAULT_TENTANG: PageTentang = {
  hero: {
    title: "Mengenal Perjalanan Kami",
    subtitle: "TENTANG YAYASAN KESENDEN",
    bgImage: "",
  },
  organisasi: {
    title: "Bergerak Bersama, Menghadirkan Dampak Nyata",
    content:
      "Yayasan Kesenden adalah kolektif penggerak yang mendedikasikan waktu, pikiran, dan tenaga untuk menyatukan idealisme kemanusiaan dengan ketajaman ilmu rekayasa modern. Kami beroperasi secara nirlaba, terbuka, dan didukung penuh oleh jaringan relawan di seluruh pelosok Indonesia.",
    image: "",
  },
  sejarah: {
    title: "Garis Waktu & Milestone",
    content:
      "Berdiri pada tahun 2021 di Cirebon, Kesenden didirikan oleh sekelompok profesional teknologi dan penggiat sosial kemasyarakatan yang menyadari pentingnya solusi sirkular yang terukur bagi permasalahan dasar masyarakat.",
    image: "",
  },
  visi: VISION,
  misi: MISSION,
  nilai: CORE_VALUES,
  prestasi: ACHIEVEMENTS,
  timeline: TIMELINE,
};

const DEFAULT_FOOTER: PageFooter = {
  logo: "Kesenden",
  copyright:
    "© 2026 Yayasan Kesenden Nasional. Seluruh Hak Cipta Dilindungi Undang-Undang.",
  privacyPolicy:
    "### Kebijakan Privasi\nKami menjaga kerahasiaan data relawan dan donor kami sesuai hukum yang berlaku di Indonesia.",
  terms:
    "### Syarat & Ketentuan\nDengan mengakses website kami, Anda setuju untuk berkolaborasi dengan cara yang damai dan etis.",
};

const DEFAULT_NAVBAR: PageNavbar = {
  logo: "Kesenden",
  websiteName: "Kesenden",
  navItems: [
    { id: "1", label: "Beranda", path: "/" },
    { id: "2", label: "Tentang", path: "/tentang" },
    { id: "3", label: "Program", path: "/program" },
    { id: "4", label: "Kegiatan", path: "/kegiatan" },
    { id: "5", label: "Galeri", path: "/galeri" },
    { id: "6", label: "Berita", path: "/berita" },
    { id: "7", label: "Kontak", path: "/kontak" },
  ],
};

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export function CMSProvider({ children }: { children: ReactNode }) {
  // Supabase Status State
  const [isSupabaseConnected, setIsSupabaseConnected] = useState(false);
  const [isSupabaseTablesReady, setIsSupabaseTablesReady] = useState(false);
  const [supabaseError, setSupabaseError] = useState<string | undefined>(
    undefined,
  );

  // Visitor counter (Simulated)
  const [visitorCount, setVisitorCount] = useState<number>(() => {
    const saved = localStorage.getItem("nk_visitors");
    return saved ? parseInt(saved) : 12450;
  });

  const incrementVisitors = () => {
    setVisitorCount((prev) => {
      const next = prev + 1;
      localStorage.setItem("nk_visitors", next.toString());
      saveSingleton("visitorCount", next); // Async call to Supabase
      return next;
    });
  };

  useEffect(() => {
    incrementVisitors();
  }, []);

  // 1. Auth state
  const [currentUser, setCurrentUser] = useState<UserRole | null>(() => {
    const saved = localStorage.getItem("nk_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    // Initial check
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const email = session.user.email || "";
        const name =
          session.user.user_metadata?.full_name || email.split("@")[0];
        const role =
          email.toLowerCase() === "karangtarunakesenden26@gmail.com"
            ? "Super Admin"
            : "Editor";
        const user: UserRole = {
          username: name,
          role: role as "Super Admin" | "Editor",
        };
        setCurrentUser(user);
        localStorage.setItem("nk_user", JSON.stringify(user));
      } else {
        setCurrentUser(null);
        localStorage.removeItem("nk_user");
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const email = session.user.email || "";
        const name =
          session.user.user_metadata?.full_name || email.split("@")[0];
        const role =
          email.toLowerCase() === "karangtarunakesenden26@gmail.com"
            ? "Super Admin"
            : "Editor";
        const user: UserRole = {
          username: name,
          role: role as "Super Admin" | "Editor",
        };
        setCurrentUser(user);
        localStorage.setItem("nk_user", JSON.stringify(user));
      } else {
        setCurrentUser(null);
        localStorage.removeItem("nk_user");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = async (): Promise<void> => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/admin",
      },
    });
    if (error) {
      throw error;
    }
  };

  const logout = async () => {
    if (currentUser) {
      addAuditLogEntry(
        `Logout dari dashboard`,
        currentUser.username,
        currentUser.role,
      );
    }
    await supabase.auth.signOut();
    setCurrentUser(null);
    localStorage.removeItem("nk_user");
  };
  // 2. Settings state
  const [settings, setSettings] = useState<SystemSettings>(() => {
    const saved = localStorage.getItem("nk_settings");
    if (saved) return deepMerge(DEFAULT_SETTINGS, JSON.parse(saved));
    return DEFAULT_SETTINGS;
  });

  const updateSettings = (data: Partial<SystemSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...data };
      localStorage.setItem("nk_settings", JSON.stringify(next));
      saveSingleton("settings", next); // Async save to Supabase

      // Sync navbar state if logo or websiteName changes
      if (data.logo !== undefined || data.websiteName !== undefined) {
        setNavbar((prevNavbar) => {
          const nextNavbar = {
            ...prevNavbar,
            ...(data.logo !== undefined ? { logo: data.logo } : {}),
            ...(data.websiteName !== undefined
              ? { websiteName: data.websiteName }
              : {}),
          };
          localStorage.setItem("nk_page_navbar", JSON.stringify(nextNavbar));
          saveSingleton("navbar", nextNavbar); // Async save to Supabase
          return nextNavbar;
        });
      }

      return next;
    });
    addAuditLog(`Mengubah Pengaturan Sistem`);
  };

  useEffect(() => {
    if (settings?.globalSeoTitle) {
      document.title = settings.globalSeoTitle;
    } else if (settings?.websiteName) {
      document.title = settings.websiteName;
    }

    if (settings?.favicon) {
      let link: HTMLLinkElement | null =
        document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.getElementsByTagName("head")[0].appendChild(link);
      }
      link.href = settings.favicon;
    }
  }, [settings?.globalSeoTitle, settings?.websiteName, settings?.favicon]);

  // 3. Pages Content state
  const [beranda, setBeranda] = useState<PageBeranda>(() => {
    const saved = localStorage.getItem("nk_page_beranda");
    if (saved) return deepMerge(DEFAULT_BERANDA, JSON.parse(saved));
    return DEFAULT_BERANDA;
  });

  const updateBeranda = (data: Partial<PageBeranda>) => {
    setBeranda((prev) => {
      const next = { ...prev, ...data };
      localStorage.setItem("nk_page_beranda", JSON.stringify(next));
      saveSingleton("beranda", next); // Async save to Supabase
      return next;
    });
    addAuditLog(`Mengubah Konten Beranda`);
  };

  const [tentang, setTentang] = useState<PageTentang>(() => {
    const saved = localStorage.getItem("nk_page_tentang");
    if (saved) return deepMerge(DEFAULT_TENTANG, JSON.parse(saved));
    return DEFAULT_TENTANG;
  });

  const updateTentang = (data: Partial<PageTentang>) => {
    setTentang((prev) => {
      const next = { ...prev, ...data };
      localStorage.setItem("nk_page_tentang", JSON.stringify(next));
      saveSingleton("tentang", next); // Async save to Supabase
      return next;
    });
    addAuditLog(`Mengubah Konten Tentang Kami`);
  };

  const [footer, setFooter] = useState<PageFooter>(() => {
    const saved = localStorage.getItem("nk_page_footer");
    if (saved) return deepMerge(DEFAULT_FOOTER, JSON.parse(saved));
    return DEFAULT_FOOTER;
  });

  const updateFooter = (data: Partial<PageFooter>) => {
    setFooter((prev) => {
      const next = { ...prev, ...data };
      localStorage.setItem("nk_page_footer", JSON.stringify(next));
      saveSingleton("footer", next); // Async save to Supabase
      return next;
    });
    addAuditLog(`Mengubah Konten Footer`);
  };

  const [navbar, setNavbar] = useState<PageNavbar>(() => {
    const saved = localStorage.getItem("nk_page_navbar");
    if (saved) return deepMerge(DEFAULT_NAVBAR, JSON.parse(saved));
    return DEFAULT_NAVBAR;
  });

  const updateNavbar = (data: Partial<PageNavbar>) => {
    setNavbar((prev) => {
      const next = { ...prev, ...data };
      localStorage.setItem("nk_page_navbar", JSON.stringify(next));
      saveSingleton("navbar", next); // Async save to Supabase

      // Sync settings state if logo or websiteName changes
      if (data.logo !== undefined || data.websiteName !== undefined) {
        setSettings((prevSettings) => {
          const nextSettings = {
            ...prevSettings,
            ...(data.logo !== undefined ? { logo: data.logo } : {}),
            ...(data.websiteName !== undefined
              ? { websiteName: data.websiteName }
              : {}),
          };
          localStorage.setItem("nk_settings", JSON.stringify(nextSettings));
          saveSingleton("settings", nextSettings); // Async save to Supabase
          return nextSettings;
        });
      }

      return next;
    });
    addAuditLog(`Mengubah Konten Navbar & Logo`);
  };

  // 4. CRUD Lists states
  const [programs, setProgramsState] = useState<ProgramItem[]>(() => {
    const saved = localStorage.getItem("nk_list_programs");
    return saved ? JSON.parse(saved) : PROGRAMS;
  });
  const setPrograms = (items: ProgramItem[]) => {
    setProgramsState(items);
    localStorage.setItem("nk_list_programs", JSON.stringify(items));
  };
  const addProgram = (item: Omit<ProgramItem, "id">) => {
    const newId = "p_" + Date.now();
    const newItem = { ...item, id: newId };
    setPrograms([...programs, newItem]);
    saveTableItem("nk_programs", newItem); // Async save to Supabase
    addAuditLog(`Menambah Program: ${item.title}`);
  };
  const editProgram = (id: string, updates: Partial<ProgramItem>) => {
    const nextList = programs.map((p) =>
      p.id === id ? { ...p, ...updates } : p,
    );
    setPrograms(nextList);
    const target = nextList.find((p) => p.id === id);
    if (target) saveTableItem("nk_programs", target); // Async save to Supabase
    addAuditLog(`Mengedit Program ID: ${id}`);
  };
  const deleteProgram = (id: string) => {
    const target = programs.find((p) => p.id === id);
    setPrograms(programs.filter((p) => p.id !== id));
    deleteTableItem("nk_programs", id); // Async delete from Supabase
    addAuditLog(`Menghapus Program: ${target?.title || id}`);
  };

  const [activities, setActivitiesState] = useState<ActivityItem[]>(() => {
    const saved = localStorage.getItem("nk_list_activities");
    return saved ? JSON.parse(saved) : ACTIVITIES;
  });
  const setActivities = (items: ActivityItem[]) => {
    setActivitiesState(items);
    localStorage.setItem("nk_list_activities", JSON.stringify(items));
  };
  const addActivity = (item: Omit<ActivityItem, "id">) => {
    const newId = "act_" + Date.now();
    const newItem = { ...item, id: newId };
    setActivities([...activities, newItem]);
    saveTableItem("nk_activities", newItem); // Async save to Supabase
    addAuditLog(`Menambah Kegiatan: ${item.title}`);
  };
  const editActivity = (id: string, updates: Partial<ActivityItem>) => {
    const nextList = activities.map((a) =>
      a.id === id ? { ...a, ...updates } : a,
    );
    setActivities(nextList);
    const target = nextList.find((a) => a.id === id);
    if (target) saveTableItem("nk_activities", target); // Async save to Supabase
    addAuditLog(`Mengedit Kegiatan ID: ${id}`);
  };
  const deleteActivity = (id: string) => {
    const target = activities.find((a) => a.id === id);
    setActivities(activities.filter((a) => a.id !== id));
    deleteTableItem("nk_activities", id); // Async delete from Supabase
    addAuditLog(`Menghapus Kegiatan: ${target?.title || id}`);
  };

  const [news, setNewsState] = useState<NewsPost[]>(() => {
    const saved = localStorage.getItem("nk_list_news");
    return saved ? JSON.parse(saved) : NEWS;
  });
  const setNews = (items: NewsPost[]) => {
    setNewsState(items);
    localStorage.setItem("nk_list_news", JSON.stringify(items));
  };
  const addNews = (item: Omit<NewsPost, "id">) => {
    const newId = "n_" + Date.now();
    const newItem = { ...item, id: newId };
    setNews([newItem, ...news]);
    saveTableItem("nk_news", newItem); // Async save to Supabase
    addAuditLog(`Menambah Berita: ${item.title}`);
  };
  const editNews = (id: string, updates: Partial<NewsPost>) => {
    const nextList = news.map((n) => (n.id === id ? { ...n, ...updates } : n));
    setNews(nextList);
    const target = nextList.find((n) => n.id === id);
    if (target) saveTableItem("nk_news", target); // Async save to Supabase
    addAuditLog(`Mengedit Berita ID: ${id}`);
  };
  const deleteNews = (id: string) => {
    const target = news.find((n) => n.id === id);
    setNews(news.filter((n) => n.id !== id));
    deleteTableItem("nk_news", id); // Async delete from Supabase
    addAuditLog(`Menghapus Berita: ${target?.title || id}`);
  };

  const [gallery, setGalleryState] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem("nk_list_gallery");
    return saved ? JSON.parse(saved) : GALLERY;
  });
  const setGallery = (items: GalleryItem[]) => {
    setGalleryState(items);
    localStorage.setItem("nk_list_gallery", JSON.stringify(items));
  };
  const addGalleryItem = (item: Omit<GalleryItem, "id">) => {
    const newId = "g_" + Date.now();
    const imgVal = item.image || item.url || "";
    const newItem = {
      ...item,
      id: newId,
      image: imgVal,
      url: imgVal,
      thumbnail: imgVal,
    };
    setGallery([...gallery, newItem]);

    // Save to Supabase with compatible columns
    saveTableItem("nk_gallery", {
      id: newId,
      title: item.title,
      category: item.category,
      url: imgVal,
      type: item.type || "photo",
      date:
        item.date ||
        new Date().toLocaleDateString("id-ID", {
          month: "long",
          year: "numeric",
        }),
      description: item.description || "",
    });
    addAuditLog(`Menambah Item Galeri: ${item.title}`);
  };
  const editGalleryItem = (id: string, item: Partial<GalleryItem>) => {
    const imgVal = item.image || item.url;
    const updated = gallery.map((g) => {
      if (g.id === id) {
        const merged = { ...g, ...item };
        if (imgVal !== undefined) {
          merged.image = imgVal;
          merged.url = imgVal;
          merged.thumbnail = imgVal;
        }
        return merged;
      }
      return g;
    });
    setGallery(updated);

    const target = updated.find((g) => g.id === id);
    if (target) {
      // Save to Supabase with compatible columns
      saveTableItem("nk_gallery", {
        id: target.id,
        title: target.title,
        category: target.category,
        url: target.url || target.image || "",
        type: target.type || "photo",
        date: target.date || "",
        description: target.description || "",
      });
    }
    addAuditLog(`Mengedit Item Galeri: ${item.title || id}`);
  };
  const deleteGalleryItem = (id: string) => {
    const target = gallery.find((g) => g.id === id);
    setGallery(gallery.filter((g) => g.id !== id));
    deleteTableItem("nk_gallery", id); // Async delete from Supabase
    addAuditLog(`Menghapus Item Galeri: ${target?.title || id}`);
  };

  const [faqs, setFaqsState] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem("nk_list_faqs");
    return saved ? JSON.parse(saved) : FAQS;
  });
  const setFaqs = (items: FAQItem[]) => {
    setFaqsState(items);
    localStorage.setItem("nk_list_faqs", JSON.stringify(items));
  };
  const addFaq = (item: Omit<FAQItem, "id">) => {
    const newId = "faq_" + Date.now();
    const newItem = { ...item, id: newId };
    setFaqs([...faqs, newItem]);
    saveTableItem("nk_faqs", newItem); // Async save to Supabase
    addAuditLog(`Menambah FAQ: ${item.question}`);
  };
  const editFaq = (id: string, updates: Partial<FAQItem>) => {
    const nextList = faqs.map((f) => (f.id === id ? { ...f, ...updates } : f));
    setFaqs(nextList);
    const target = nextList.find((f) => f.id === id);
    if (target) saveTableItem("nk_faqs", target); // Async save to Supabase
    addAuditLog(`Mengedit FAQ ID: ${id}`);
  };
  const deleteFaq = (id: string) => {
    setFaqs(faqs.filter((f) => f.id !== id));
    deleteTableItem("nk_faqs", id); // Async delete from Supabase
    addAuditLog(`Menghapus FAQ`);
  };

  const [members, setMembersState] = useState<MemberItem[]>(() => {
    const saved = localStorage.getItem("nk_list_members");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          (parsed.length < 9 || !parsed[0]?.id || !parsed[0]?.accentColor)
        ) {
          localStorage.setItem("nk_list_members", JSON.stringify(MEMBERS));
          return MEMBERS;
        }
        return parsed;
      } catch (e) {
        localStorage.setItem("nk_list_members", JSON.stringify(MEMBERS));
        return MEMBERS;
      }
    }
    return MEMBERS;
  });
  const setMembers = (items: MemberItem[]) => {
    setMembersState(items);
    localStorage.setItem("nk_list_members", JSON.stringify(items));
  };
  const addMember = (item: MemberItem) => {
    setMembers([...members, item]);
    saveTableItem("nk_members", item); // Async save to Supabase
    addAuditLog(`Menambah Anggota Tim: ${item.name}`);
  };
  const editMember = (id: string, updates: Partial<MemberItem>) => {
    const nextList = members.map((m) =>
      m.id === id ? { ...m, ...updates } : m,
    );
    setMembers(nextList);
    const target = nextList.find((m) => m.id === id);
    if (target) saveTableItem("nk_members", target); // Async save to Supabase
    addAuditLog(`Mengedit Anggota Tim: ${updates.name || id}`);
  };
  const deleteMember = (id: string) => {
    const target = members.find((m) => m.id === id);
    setMembers(members.filter((m) => m.id !== id));
    deleteTableItem("nk_members", id); // Async delete from Supabase
    addAuditLog(`Menghapus Anggota Tim: ${target?.name || id}`);
  };

  // 5. CRM (Inbox, Complaints, Notifications, Logs, Media)
  const [inbox, setInbox] = useState<InboxMessage[]>(() => {
    const saved = localStorage.getItem("nk_inbox");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "msg_1",
        name: "Rian Hendrawan",
        email: "rian@mitracorporate.com",
        phone: "+62 812-3456-7890",
        subject: "Kerjasama Kemitraan CSR Hijau",
        message:
          "Halo tim Kesenden. Kami dari divisi CSR perusahaan energi ramah lingkungan berencana menyalurkan hibah reboisasi senilai 50 juta rupiah untuk program pelemparan seed bomb drone Anda. Mohon proposal kerjasamanya.",
        timestamp: "2026-06-29T14:23:00Z",
        status: "Baru",
      },
      {
        id: "msg_2",
        name: "Dewi Safitri",
        email: "dewi.safitri@mail.com",
        phone: "+62 878-8888-2211",
        subject: "Pendaftaran Relawan Pengendali Drone",
        message:
          "Saya sudah mendaftar sebagai relawan via formulir di web, tapi belum mendapat email balasan. Kebetulan saya memiliki lisensi pilot drone sipil dan ingin sekali membantu tim lingkungan hidup kesenden.",
        timestamp: "2026-06-30T09:12:00Z",
        status: "Dibaca",
      },
    ];
  });

  const addInboxMessage = (
    msg: Omit<InboxMessage, "id" | "timestamp" | "status">,
  ) => {
    const newMsg: InboxMessage = {
      ...msg,
      id: "msg_" + Date.now(),
      timestamp: new Date().toISOString(),
      status: "Baru",
    };
    const next = [newMsg, ...inbox];
    setInbox(next);
    localStorage.setItem("nk_inbox", JSON.stringify(next));
    saveTableItem("nk_inbox", newMsg); // Async save to Supabase

    // Push notification
    addNotification({
      title: "Pesan Baru Masuk",
      description: `${msg.name} mengirim pesan: "${msg.subject}"`,
      type: "inbox",
    });
  };

  const updateInboxStatus = (
    id: string,
    status: InboxMessage["status"],
    replyText?: string,
  ) => {
    const next = inbox.map((msg) => {
      if (msg.id === id) {
        const replies = msg.replies || [];
        if (replyText) replies.push(replyText);
        const updatedMsg = { ...msg, status, replies };
        saveTableItem("nk_inbox", updatedMsg); // Async save to Supabase
        return updatedMsg;
      }
      return msg;
    });
    setInbox(next);
    localStorage.setItem("nk_inbox", JSON.stringify(next));
    addAuditLog(`Mengubah status Inbox ID: ${id} menjadi ${status}`);
  };

  const deleteInboxMessage = (id: string) => {
    const next = inbox.filter((m) => m.id !== id);
    setInbox(next);
    localStorage.setItem("nk_inbox", JSON.stringify(next));
    deleteTableItem("nk_inbox", id); // Async delete from Supabase
    addAuditLog(`Menghapus Inbox ID: ${id}`);
  };

  // 6. Complaints (Aduan)
  const [complaints, setComplaints] = useState<ServiceComplaint[]>(() => {
    const saved = localStorage.getItem("nk_complaints");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "comp_1",
        name: "Haryono Subekti",
        email: "haryono@gmail.com",
        phone: "+62 855-4422-1100",
        category: "Pelayanan",
        title: "Keterlambatan Logistik Sembako Banjir",
        content:
          "Bantuan logistik sembako di posko kesendenBantu Kelurahan Sukamaju dilaporkan terlambat 3 jam dari jadwal yang dijanjikan. Mohon koordinasi lapangan ditingkatkan.",
        timestamp: "2026-06-28T16:45:00Z",
        status: "Diproses",
        internalNotes:
          "Telah dikoordinasikan dengan tim logistik Kemang untuk penambahan armada motor.",
      },
    ];
  });

  const addComplaint = (
    comp: Omit<ServiceComplaint, "id" | "timestamp" | "status">,
  ) => {
    const newComp: ServiceComplaint = {
      ...comp,
      id: "comp_" + Date.now(),
      timestamp: new Date().toISOString(),
      status: "Baru",
    };
    const next = [newComp, ...complaints];
    setComplaints(next);
    localStorage.setItem("nk_complaints", JSON.stringify(next));
    saveTableItem("nk_complaints", newComp); // Async save to Supabase

    // Push notification
    addNotification({
      title: "Aduan Pelayanan Baru",
      description: `${comp.name} mengajukan aduan: "${comp.title}"`,
      type: "aduan",
    });
  };

  const updateComplaint = (id: string, updates: Partial<ServiceComplaint>) => {
    const next = complaints.map((c) => {
      if (c.id === id) {
        const updatedComp = { ...c, ...updates };
        saveTableItem("nk_complaints", updatedComp); // Async save to Supabase
        return updatedComp;
      }
      return c;
    });
    setComplaints(next);
    localStorage.setItem("nk_complaints", JSON.stringify(next));
    addAuditLog(`Mengupdate Aduan Pelayanan ID: ${id}`);
  };

  const deleteComplaint = (id: string) => {
    const next = complaints.filter((c) => c.id !== id);
    setComplaints(next);
    localStorage.setItem("nk_complaints", JSON.stringify(next));
    deleteTableItem("nk_complaints", id); // Async delete from Supabase
    addAuditLog(`Menghapus Aduan ID: ${id}`);
  };

  // 7. Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem("nk_notifications");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "notif_1",
        title: "Pesan Kemitraan Baru",
        description: "Rian Hendrawan menawarkan proposal dana CSR Hijau.",
        type: "inbox",
        isRead: false,
        timestamp: "2026-06-29T14:23:00Z",
      },
      {
        id: "notif_2",
        title: "Aduan Pelayanan Baru",
        description: "Haryono Subekti melaporkan keterlambatan logistik posko.",
        type: "aduan",
        isRead: false,
        timestamp: "2026-06-28T16:45:00Z",
      },
    ];
  });

  const addNotification = (
    notif: Omit<NotificationItem, "id" | "isRead" | "timestamp">,
  ) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: "notif_" + Date.now(),
      isRead: false,
      timestamp: new Date().toISOString(),
    };
    setNotifications((prev) => {
      const next = [newNotif, ...prev];
      localStorage.setItem("nk_notifications", JSON.stringify(next));
      return next;
    });
    saveTableItem("nk_notifications", newNotif); // Async save to Supabase
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => {
      const next = prev.map((n) => {
        if (n.id === id) {
          const updated = { ...n, isRead: true };
          saveTableItem("nk_notifications", updated); // Async save to Supabase
          return updated;
        }
        return n;
      });
      localStorage.setItem("nk_notifications", JSON.stringify(next));
      return next;
    });
  };

  const clearNotification = (id: string) => {
    setNotifications((prev) => {
      const next = prev.filter((n) => n.id !== id);
      localStorage.setItem("nk_notifications", JSON.stringify(next));
      return next;
    });
    deleteTableItem("nk_notifications", id); // Async delete from Supabase
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => {
      const next = prev.map((n) => {
        const updated = { ...n, isRead: true };
        saveTableItem("nk_notifications", updated); // Async save to Supabase
        return updated;
      });
      localStorage.setItem("nk_notifications", JSON.stringify(next));
      return next;
    });
  };

  // 8. Audit logs
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    const saved = localStorage.getItem("nk_audit_logs");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "log_1",
        admin: "Super Admin",
        role: "Super Admin",
        action: "Inisialisasi sistem CMS kesenden",
        timestamp: "2026-06-27T10:00:00Z",
      },
    ];
  });

  const addAuditLog = (action: string) => {
    const admin = currentUser?.username || "Super Admin";
    const role = currentUser?.role || "Super Admin";
    addAuditLogEntry(action, admin, role);
  };

  const addAuditLogEntry = (
    action: string,
    adminName: string,
    adminRole: string,
  ) => {
    const newEntry: AuditLogEntry = {
      id: "log_" + Date.now() + "_" + Math.floor(Math.random() * 100),
      admin: adminName,
      role: adminRole,
      action,
      timestamp: new Date().toISOString(),
    };
    setAuditLogs((prev) => {
      const next = [newEntry, ...prev].slice(0, 100); // Keep max 100 entries
      localStorage.setItem("nk_audit_logs", JSON.stringify(next));
      return next;
    });
    saveTableItem("nk_audit_logs", newEntry); // Async save to Supabase
  };

  const clearAuditLogs = () => {
    setAuditLogs([]);
    localStorage.removeItem("nk_audit_logs");
  };

  // 9. Media files
  const [mediaFiles, setMediaFiles] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem("nk_media_files");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "med_3",
        name: "proposal_kesenden_2026.pdf",
        type: "pdf",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        folder: "Dokumen",
        size: "1.2 MB",
        uploadedAt: "2026-06-26T10:15:00Z",
      },
    ];
  });

  const addMediaFile = (file: Omit<MediaItem, "id" | "uploadedAt">) => {
    const newFile: MediaItem = {
      ...file,
      id: "med_" + Date.now(),
      uploadedAt: new Date().toISOString(),
    };
    const next = [...mediaFiles, newFile];
    setMediaFiles(next);
    localStorage.setItem("nk_media_files", JSON.stringify(next));
    saveTableItem("nk_media_files", newFile); // Async save to Supabase
    addAuditLog(`Mengupload Media: ${file.name}`);
  };

  const renameMediaFile = (id: string, newName: string) => {
    const next = mediaFiles.map((f) => {
      if (f.id === id) {
        const updated = { ...f, name: newName };
        saveTableItem("nk_media_files", updated); // Async save to Supabase
        return updated;
      }
      return f;
    });
    setMediaFiles(next);
    localStorage.setItem("nk_media_files", JSON.stringify(next));
    addAuditLog(`Mengubah nama Media ID: ${id} menjadi ${newName}`);
  };

  const deleteMediaFile = (id: string) => {
    const target = mediaFiles.find((f) => f.id === id);
    const next = mediaFiles.filter((f) => f.id !== id);
    setMediaFiles(next);
    localStorage.setItem("nk_media_files", JSON.stringify(next));
    deleteTableItem("nk_media_files", id); // Async delete from Supabase
    addAuditLog(`Menghapus Media: ${target?.name || id}`);
  };

  // 10. CMS Reset to default
  const resetToDefault = () => {
    localStorage.removeItem("nk_page_beranda");
    localStorage.removeItem("nk_page_tentang");
    localStorage.removeItem("nk_page_footer");
    localStorage.removeItem("nk_page_navbar");
    localStorage.removeItem("nk_list_programs");
    localStorage.removeItem("nk_list_activities");
    localStorage.removeItem("nk_list_gallery");
    localStorage.removeItem("nk_list_news");
    localStorage.removeItem("nk_list_faqs");
    localStorage.removeItem("nk_list_members");
    localStorage.removeItem("nk_settings");
    localStorage.removeItem("nk_inbox");
    localStorage.removeItem("nk_complaints");
    localStorage.removeItem("nk_notifications");
    localStorage.removeItem("nk_audit_logs");
    localStorage.removeItem("nk_media_files");
    localStorage.removeItem("nk_visitors");

    // Refresh page to reload state
    window.location.reload();
  };

  const checkSupabaseStatus = async () => {
    const status = await testSupabaseConnection();
    setIsSupabaseConnected(status.connected);
    setIsSupabaseTablesReady(status.tablesExist);
    setSupabaseError(status.error);
    return status;
  };

  const syncToSupabase = async () => {
    return await syncAllStateToSupabase({
      settings,
      beranda,
      tentang,
      footer,
      navbar,
      visitorCount,
      programs,
      activities,
      news,
      gallery,
      faqs,
      members,
      inbox,
      complaints,
      notifications,
      auditLogs,
      mediaFiles,
    });
  };

  // Mount effect to check status and load Supabase data
  useEffect(() => {
    const loadSupabaseData = async () => {
      const status = await checkSupabaseStatus();
      if (status.connected && status.tablesExist) {
        try {
          // 1. Singletons
          const dbSettings = await loadSingleton("settings");
          if (dbSettings) {
            const mergedSettings = deepMerge(DEFAULT_SETTINGS, dbSettings);
            setSettings(mergedSettings);
            localStorage.setItem("nk_settings", JSON.stringify(mergedSettings));
          }

          const dbBeranda = await loadSingleton("beranda");
          if (dbBeranda) {
            const mergedBeranda = deepMerge(DEFAULT_BERANDA, dbBeranda);
            setBeranda(mergedBeranda);
            localStorage.setItem(
              "nk_page_beranda",
              JSON.stringify(mergedBeranda),
            );
          }

          const dbTentang = await loadSingleton("tentang");
          if (dbTentang) {
            const mergedTentang = deepMerge(DEFAULT_TENTANG, dbTentang);
            setTentang(mergedTentang);
            localStorage.setItem(
              "nk_page_tentang",
              JSON.stringify(mergedTentang),
            );
          }

          const dbFooter = await loadSingleton("footer");
          if (dbFooter) {
            const mergedFooter = deepMerge(DEFAULT_FOOTER, dbFooter);
            setFooter(mergedFooter);
            localStorage.setItem(
              "nk_page_footer",
              JSON.stringify(mergedFooter),
            );
          }

          const dbNavbar = await loadSingleton("navbar");
          if (dbNavbar) {
            const mergedNavbar = deepMerge(DEFAULT_NAVBAR, dbNavbar);
            setNavbar(mergedNavbar);
            localStorage.setItem(
              "nk_page_navbar",
              JSON.stringify(mergedNavbar),
            );
          }

          const dbVisitorCount = await loadSingleton("visitorCount");
          if (dbVisitorCount !== null && dbVisitorCount !== undefined) {
            setVisitorCount(Number(dbVisitorCount));
            localStorage.setItem("nk_visitors", dbVisitorCount.toString());
          }

          // 2. Lists
          const dbPrograms = await loadTableList("nk_programs");
          if (dbPrograms && dbPrograms.length > 0) {
            setProgramsState(dbPrograms);
            localStorage.setItem(
              "nk_list_programs",
              JSON.stringify(dbPrograms),
            );
          }

          const dbActivities = await loadTableList("nk_activities");
          if (dbActivities && dbActivities.length > 0) {
            setActivitiesState(dbActivities);
            localStorage.setItem(
              "nk_list_activities",
              JSON.stringify(dbActivities),
            );
          }

          const dbNews = await loadTableList("nk_news");
          if (dbNews && dbNews.length > 0) {
            setNewsState(dbNews);
            localStorage.setItem("nk_list_news", JSON.stringify(dbNews));
          }

          const dbGallery = await loadTableList("nk_gallery");
          if (dbGallery && dbGallery.length > 0) {
            const mappedGallery = dbGallery.map((item: any) => ({
              ...item,
              image: item.url || item.image || "",
              thumbnail: item.url || item.thumbnail || "",
              url: item.url || "",
            }));
            setGalleryState(mappedGallery);
            localStorage.setItem(
              "nk_list_gallery",
              JSON.stringify(mappedGallery),
            );
          }

          const dbFaqs = await loadTableList("nk_faqs");
          if (dbFaqs && dbFaqs.length > 0) {
            setFaqsState(dbFaqs);
            localStorage.setItem("nk_list_faqs", JSON.stringify(dbFaqs));
          }

          const dbMembers = await loadTableList("nk_members");
          if (dbMembers && dbMembers.length > 0) {
            setMembersState(dbMembers);
            localStorage.setItem("nk_list_members", JSON.stringify(dbMembers));
          }

          const dbInbox = await loadTableList("nk_inbox");
          if (dbInbox) {
            setInbox(dbInbox);
            localStorage.setItem("nk_inbox", JSON.stringify(dbInbox));
          }

          const dbComplaints = await loadTableList("nk_complaints");
          if (dbComplaints) {
            setComplaints(dbComplaints);
            localStorage.setItem("nk_complaints", JSON.stringify(dbComplaints));
          }

          const dbNotifications = await loadTableList("nk_notifications");
          if (dbNotifications) {
            setNotifications(dbNotifications);
            localStorage.setItem(
              "nk_notifications",
              JSON.stringify(dbNotifications),
            );
          }

          const dbAuditLogs = await loadTableList("nk_audit_logs");
          if (dbAuditLogs) {
            setAuditLogs(dbAuditLogs);
            localStorage.setItem("nk_audit_logs", JSON.stringify(dbAuditLogs));
          }

          const dbMediaFiles = await loadTableList("nk_media_files");
          if (dbMediaFiles) {
            setMediaFiles(dbMediaFiles);
            localStorage.setItem(
              "nk_media_files",
              JSON.stringify(dbMediaFiles),
            );
          }
        } catch (err) {
          console.error(
            "Gagal sinkronisasi otomatis dari Supabase saat startup:",
            err,
          );
        }
      }
    };
    loadSupabaseData();

    // Subscribe to all changes in schema 'public' in real-time
    const channel = supabase.channel("public-db-changes").on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
      },
      (payload: any) => {
        const { table, eventType, new: newRow, old: oldRow } = payload;
        if (table === "nk_singletons") {
          const { key, value } = newRow || oldRow || {};
          if (!key) return;
          if (key === "settings") {
            setSettings(value);
            localStorage.setItem("nk_settings", JSON.stringify(value));
          } else if (key === "beranda") {
            setBeranda(value);
            localStorage.setItem("nk_page_beranda", JSON.stringify(value));
          } else if (key === "tentang") {
            setTentang(value);
            localStorage.setItem("nk_page_tentang", JSON.stringify(value));
          } else if (key === "footer") {
            setFooter(value);
            localStorage.setItem("nk_page_footer", JSON.stringify(value));
          } else if (key === "navbar") {
            setNavbar(value);
            localStorage.setItem("nk_page_navbar", JSON.stringify(value));
          } else if (key === "visitorCount") {
            setVisitorCount(Number(value));
            localStorage.setItem("nk_visitors", String(value));
          }
        } else if (table === "nk_programs") {
          if (eventType === "INSERT") {
            setProgramsState((prev) => {
              const next = [...prev.filter((x) => x.id !== newRow.id), newRow];
              localStorage.setItem("nk_list_programs", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setProgramsState((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_list_programs", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setProgramsState((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_list_programs", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_activities") {
          if (eventType === "INSERT") {
            setActivitiesState((prev) => {
              const next = [...prev.filter((x) => x.id !== newRow.id), newRow];
              localStorage.setItem("nk_list_activities", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setActivitiesState((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_list_activities", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setActivitiesState((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_list_activities", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_news") {
          if (eventType === "INSERT") {
            setNewsState((prev) => {
              const next = [newRow, ...prev.filter((x) => x.id !== newRow.id)];
              localStorage.setItem("nk_list_news", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setNewsState((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_list_news", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setNewsState((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_list_news", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_gallery") {
          const mappedRow = newRow
            ? {
                ...newRow,
                image: newRow.url || newRow.image || "",
                thumbnail: newRow.url || newRow.thumbnail || "",
                url: newRow.url || "",
              }
            : null;
          if (eventType === "INSERT" && mappedRow) {
            setGalleryState((prev) => {
              const next = [
                ...prev.filter((x) => x.id !== mappedRow.id),
                mappedRow,
              ];
              localStorage.setItem("nk_list_gallery", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE" && mappedRow) {
            setGalleryState((prev) => {
              const next = prev.map((x) =>
                x.id === mappedRow.id ? mappedRow : x,
              );
              localStorage.setItem("nk_list_gallery", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setGalleryState((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_list_gallery", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_faqs") {
          if (eventType === "INSERT") {
            setFaqsState((prev) => {
              const next = [...prev.filter((x) => x.id !== newRow.id), newRow];
              localStorage.setItem("nk_list_faqs", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setFaqsState((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_list_faqs", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setFaqsState((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_list_faqs", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_members") {
          if (eventType === "INSERT") {
            setMembersState((prev) => {
              const next = [...prev.filter((x) => x.id !== newRow.id), newRow];
              localStorage.setItem("nk_list_members", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setMembersState((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_list_members", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setMembersState((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_list_members", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_inbox") {
          if (eventType === "INSERT") {
            setInbox((prev) => {
              const next = [newRow, ...prev.filter((x) => x.id !== newRow.id)];
              localStorage.setItem("nk_inbox", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setInbox((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_inbox", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setInbox((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_inbox", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_complaints") {
          if (eventType === "INSERT") {
            setComplaints((prev) => {
              const next = [newRow, ...prev.filter((x) => x.id !== newRow.id)];
              localStorage.setItem("nk_complaints", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setComplaints((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_complaints", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setComplaints((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_complaints", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_notifications") {
          if (eventType === "INSERT") {
            setNotifications((prev) => {
              const next = [newRow, ...prev.filter((x) => x.id !== newRow.id)];
              localStorage.setItem("nk_notifications", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setNotifications((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_notifications", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setNotifications((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_notifications", JSON.stringify(next));
              return next;
            });
          }
        } else if (table === "nk_media_files") {
          if (eventType === "INSERT") {
            setMediaFiles((prev) => {
              const next = [...prev.filter((x) => x.id !== newRow.id), newRow];
              localStorage.setItem("nk_media_files", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "UPDATE") {
            setMediaFiles((prev) => {
              const next = prev.map((x) => (x.id === newRow.id ? newRow : x));
              localStorage.setItem("nk_media_files", JSON.stringify(next));
              return next;
            });
          } else if (eventType === "DELETE") {
            setMediaFiles((prev) => {
              const next = prev.filter((x) => x.id !== oldRow.id);
              localStorage.setItem("nk_media_files", JSON.stringify(next));
              return next;
            });
          }
        }
      },
    );

    channel.subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <CMSContext.Provider
      value={{
        currentUser,
        login,
        logout,
        beranda,
        updateBeranda,
        tentang,
        updateTentang,
        footer,
        updateFooter,
        navbar,
        updateNavbar,
        programs,
        setPrograms,
        addProgram,
        editProgram,
        deleteProgram,
        activities,
        setActivities,
        addActivity,
        editActivity,
        deleteActivity,
        news,
        setNews,
        addNews,
        editNews,
        deleteNews,
        gallery,
        setGallery,
        addGalleryItem,
        editGalleryItem,
        deleteGalleryItem,
        faqs,
        setFaqs,
        addFaq,
        editFaq,
        deleteFaq,
        members,
        setMembers,
        addMember,
        editMember,
        deleteMember,
        inbox,
        addInboxMessage,
        updateInboxStatus,
        deleteInboxMessage,
        complaints,
        addComplaint,
        updateComplaint,
        deleteComplaint,
        notifications,
        markNotificationRead,
        clearNotification,
        markAllNotificationsRead,
        auditLogs,
        addAuditLog,
        clearAuditLogs,
        mediaFiles,
        addMediaFile,
        renameMediaFile,
        deleteMediaFile,
        settings,
        updateSettings,
        visitorCount,
        incrementVisitors,
        resetToDefault,
        isSupabaseConnected,
        isSupabaseTablesReady,
        supabaseError,
        checkSupabaseStatus,
        syncToSupabase,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return context;
}
