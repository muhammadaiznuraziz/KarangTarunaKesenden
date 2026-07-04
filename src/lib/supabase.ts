import { createClient } from "@supabase/supabase-js";

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || "https://bjgtathwovkrjalqguku.supabase.co";
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || "sb_publishable_qoviI7h1KuE-Fx0-M6-Vpw_eusHYtSF";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const SUPABASE_SQL_SCHEMA = `-- 1. Buat Tabel nk_singletons (Menyimpan Settings, Beranda, Tentang, Footer, Navbar, Visitors)
CREATE TABLE IF NOT EXISTS nk_singletons (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 2. Buat Tabel nk_programs (Daftar Program Kerja)
CREATE TABLE IF NOT EXISTS nk_programs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  description TEXT,
  status TEXT,
  target TEXT,
  budget TEXT,
  image TEXT,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 3. Buat Tabel nk_activities (Daftar Kegiatan Lapangan)
CREATE TABLE IF NOT EXISTS nk_activities (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  "programId" TEXT,
  date TEXT,
  location TEXT,
  volunteers INTEGER DEFAULT 0,
  status TEXT,
  image TEXT,
  description TEXT,
  documentation JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 4. Buat Tabel nk_news (Daftar Berita & Publikasi)
CREATE TABLE IF NOT EXISTS nk_news (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT,
  category TEXT,
  summary TEXT,
  content TEXT,
  image TEXT,
  date TEXT,
  author TEXT,
  views INTEGER DEFAULT 0,
  tags JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 5. Buat Tabel nk_gallery (Dokumentasi Galeri)
CREATE TABLE IF NOT EXISTS nk_gallery (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  url TEXT NOT NULL,
  type TEXT DEFAULT 'image',
  date TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 6. Buat Tabel nk_faqs (FAQ & Pusat Bantuan)
CREATE TABLE IF NOT EXISTS nk_faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 7. Buat Tabel nk_members (Struktur Pengurus Organisasi)
CREATE TABLE IF NOT EXISTS nk_members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT,
  image TEXT,
  bio TEXT,
  "birthInfo" TEXT,
  education TEXT,
  job TEXT,
  address TEXT,
  email TEXT,
  socials JSONB,
  skills JSONB,
  tasks JSONB,
  motto TEXT,
  hope TEXT,
  "accentColor" TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 8. Buat Tabel nk_inbox (Pesan Masuk CRM)
CREATE TABLE IF NOT EXISTS nk_inbox (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  subject TEXT,
  message TEXT,
  timestamp TEXT,
  status TEXT DEFAULT 'Baru',
  replies JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 9. Buat Tabel nk_complaints (Aduan Pelayanan CRM)
CREATE TABLE IF NOT EXISTS nk_complaints (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  category TEXT,
  title TEXT NOT NULL,
  content TEXT,
  attachment TEXT,
  timestamp TEXT,
  status TEXT DEFAULT 'Baru',
  "internalNotes" TEXT,
  replies JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 10. Buat Tabel nk_notifications (Notifikasi Sistem)
CREATE TABLE IF NOT EXISTS nk_notifications (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT,
  "isRead" BOOLEAN DEFAULT false,
  timestamp TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 11. Buat Tabel nk_audit_logs (Log Audit Keamanan)
CREATE TABLE IF NOT EXISTS nk_audit_logs (
  id TEXT PRIMARY KEY,
  admin TEXT NOT NULL,
  role TEXT,
  action TEXT NOT NULL,
  timestamp TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 12. Buat Tabel nk_media_files (Media Manager)
CREATE TABLE IF NOT EXISTS nk_media_files (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT,
  url TEXT NOT NULL,
  folder TEXT,
  size TEXT,
  "uploadedAt" TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);`;

// Test connection and tables existence
export async function testSupabaseConnection(): Promise<{ connected: boolean; tablesExist: boolean; error?: string }> {
  try {
    const { data, error } = await supabase.from("nk_singletons").select("key").limit(1);
    if (error) {
      if (error.code === "P0001" || error.message.includes("does not exist")) {
        return { connected: true, tablesExist: false };
      }
      return { connected: false, tablesExist: false, error: error.message };
    }
    return { connected: true, tablesExist: true };
  } catch (err: any) {
    return { connected: false, tablesExist: false, error: err.message || String(err) };
  }
}

// Singleton state handlers
export async function saveSingleton(key: string, value: any): Promise<boolean> {
  try {
    const { error } = await supabase
      .from("nk_singletons")
      .upsert({ key, value, updated_at: new Date().toISOString() });
    return !error;
  } catch {
    return false;
  }
}

export async function loadSingleton(key: string): Promise<any | null> {
  try {
    const { data, error } = await supabase.from("nk_singletons").select("value").eq("key", key).single();
    if (error || !data) return null;
    return data.value;
  } catch {
    return null;
  }
}

// List dynamic state handlers
export async function loadTableList(table: string): Promise<any[] | null> {
  try {
    const { data, error } = await supabase.from(table).select("*");
    if (error) return null;
    return data;
  } catch {
    return null;
  }
}

export async function saveTableItem(table: string, item: any): Promise<boolean> {
  try {
    const { error } = await supabase.from(table).upsert(item);
    return !error;
  } catch {
    return false;
  }
}

export async function deleteTableItem(table: string, id: string): Promise<boolean> {
  try {
    const { error } = await supabase.from(table).delete().eq("id", id);
    return !error;
  } catch {
    return false;
  }
}

// Sync whole state to Supabase
export async function syncAllStateToSupabase(state: {
  settings: any;
  beranda: any;
  tentang: any;
  footer: any;
  navbar: any;
  visitorCount: number;
  programs: any[];
  activities: any[];
  news: any[];
  gallery: any[];
  faqs: any[];
  members: any[];
  inbox: any[];
  complaints: any[];
  notifications: any[];
  auditLogs: any[];
  mediaFiles: any[];
}): Promise<{ success: boolean; message: string }> {
  try {
    // 1. Singletons
    await saveSingleton("settings", state.settings);
    await saveSingleton("beranda", state.beranda);
    await saveSingleton("tentang", state.tentang);
    await saveSingleton("footer", state.footer);
    await saveSingleton("navbar", state.navbar);
    await saveSingleton("visitorCount", state.visitorCount);

    // 2. Lists (Batch upsert for each table)
    const tables = [
      { name: "nk_programs", items: state.programs },
      { name: "nk_activities", items: state.activities },
      { name: "nk_news", items: state.news },
      { name: "nk_gallery", items: state.gallery },
      { name: "nk_faqs", items: state.faqs },
      { name: "nk_members", items: state.members },
      { name: "nk_inbox", items: state.inbox },
      { name: "nk_complaints", items: state.complaints },
      { name: "nk_notifications", items: state.notifications },
      { name: "nk_audit_logs", items: state.auditLogs },
      { name: "nk_media_files", items: state.mediaFiles },
    ];

    for (const t of tables) {
      if (t.items && t.items.length > 0) {
        // Clean items for Postgres compatibility
        const cleanedItems = t.items.map((item) => {
          const cleaned = { ...item };
          // Remove client-only temp properties if any
          delete cleaned.skillsStr;
          delete cleaned.tasksStr;
          return cleaned;
        });
        const { error } = await supabase.from(t.name).upsert(cleanedItems);
        if (error) {
          throw new Error(`Gagal mengunggah ke ${t.name}: ${error.message}`);
        }
      }
    }

    return { success: true, message: "Semua data berhasil disinkronisasi ke database Supabase!" };
  } catch (err: any) {
    return { success: false, message: err.message || String(err) };
  }
}
