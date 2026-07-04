export interface NewsPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: "Pendidikan" | "Sosial" | "Teknologi" | "Lingkungan";
  status: "Aktif" | "Tahunan" | "Mendatang";
  image: string;
  impactMetric?: string;
  impactLabel?: string;
  startDate?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  date: string;
  time: string;
  location: string;
  status: "Selesai" | "Mendatang" | "Sedang Berjalan";
  image: string;
  agenda: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: "Aksi Sosial" | "Teknologi & Inovasi" | "Pendidikan" | "Lingkungan" | "Rapat Kerja";
  type: "photo" | "video";
  url: string;
  image?: string;
  thumbnail: string;
  date?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface MemberSocials {
  whatsapp?: string;
  instagram?: string;
  email?: string;
  website?: string;
  linkedin?: string;
  twitter?: string;
}

export interface MemberItem {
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
