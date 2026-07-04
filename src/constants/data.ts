import {
  NewsPost,
  ProgramItem,
  ActivityItem,
  GalleryItem,
  FAQItem,
  AchievementItem,
  TimelineItem,
  MemberItem,
} from "../types";

export const BRAND_NAME = "Kesenden";
export const BRAND_TAGLINE = "Inovasi Sosial, Kolaborasi Nyata, Indonesia Berdaya";

export const VISION = "Menjadi pusat inkubasi inovasi sosial kemasyarakatan terdepan di Indonesia yang mengintegrasikan teknologi, kepedulian lingkungan, dan pemberdayaan generasi muda untuk menciptakan dampak nyata yang berkelanjutan.";

export const MISSION = [
  "Membangun ekosistem kolaboratif antar pemuda, profesional, dan masyarakat dalam memecahkan isu sosial.",
  "Mengakselerasi pemanfaatan teknologi tepat guna untuk efisiensi program kemanusiaan dan lingkungan.",
  "Menyelenggarakan program edukasi non-formal yang adaptif terhadap perkembangan zaman bagi masyarakat prasejahtera.",
  "Mendorong gaya hidup berkelanjutan dan aksi nyata konservasi lingkungan berbasis komunitas."
];

export const CORE_VALUES = [
  {
    title: "Inovasi Terbuka",
    description: "Kami percaya solusi terbaik lahir dari pemikiran kreatif yang adaptif terhadap perubahan teknologi dan dinamika sosial.",
    icon: "Lightbulb"
  },
  {
    title: "Kolaborasi Radikal",
    description: "Menjembatani berbagai sektor—pemerintah, swasta, akademisi, dan komunitas—untuk melipatgandakan dampak sosial.",
    icon: "Users"
  },
  {
    title: "Dampak Terukur",
    description: "Setiap inisiatif dirancang, dieksekusi, dan dievaluasi dengan indikator keberhasilan yang transparan dan akuntabel.",
    icon: "BarChart"
  },
  {
    title: "Inklusivitas",
    description: "Menyediakan ruang bertumbuh bagi setiap individu tanpa memandang latar belakang sosial, ekonomi, dan budaya.",
    icon: "Heart"
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2021",
    title: "Awal Terbentuk",
    description: "Kesenden berdiri sebagai komunitas kecil beranggotakan 12 mahasiswa teknologi dan sosial yang fokus pada distribusi bantuan pangan pintar selama pandemi."
  },
  {
    year: "2022",
    title: "Inkorporasi & Pendanaan Pertama",
    description: "Resmi terdaftar sebagai yayasan sosial nasional dan mendapatkan hibah kompetitif untuk program literasi digital di pelosok Jawa Barat."
  },
  {
    year: "2023",
    title: "Ekspansi Nasional",
    description: "Meluncurkan program 'NusaHijau' dan 'NusaPintar', menjangkau lebih dari 10.000 penerima manfaat aktif di 5 provinsi utama."
  },
  {
    year: "2024",
    title: "Sentra Inovasi Digital",
    description: "Membuka coworking space sosial pertama di Jakarta Selatan dan meluncurkan aplikasi manajemen relawan Kesenden Hub."
  },
  {
    year: "2026",
    title: "Visi Masa Depan",
    description: "Menargetkan transformasi digital komunitas di seluruh pulau besar Indonesia dengan fokus pada integrasi AI untuk mitigasi bencana mikro."
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: "2022",
    title: "Penghargaan Komunitas Inovatif",
    description: "Dianugerahi oleh Kementerian Pemuda dan Olahraga RI atas program Literasi Digital Pedesaan."
  },
  {
    year: "2023",
    title: "Best Social Enterprise Catalyst",
    description: "Meraih penghargaan perunggu di ASEAN Social Impact Awards atas integrasi teknologi sirkular sampah plastik."
  },
  {
    year: "2024",
    title: "15.000+ Pohon Ditanam & Terpantau",
    description: "Sertifikasi reboisasi presisi menggunakan drone multispektoral di lahan kritis lereng Gunung Merapi."
  }
];

export const MEMBERS: MemberItem[] = [
  {
    id: "ketua",
    name: "Rizki Herdiansyah",
    role: "Ketua",
    image: "",
    bio: "Pemuda yang berdedikasi tinggi dalam pemberdayaan masyarakat dan pengembangan kapasitas kepemimpinan pemuda di tingkat lokal maupun nasional.",
    birthInfo: "Bandung, 14 Agustus 2001",
    education: "S1 Ilmu Pemerintahan, Universitas Padjadjaran",
    job: "Public Policy Consultant & Wirausaha",
    address: "Jl. Merdeka No. 45, Bandung, Jawa Barat",
    email: "rizki.herdiansyah@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628123456789",
      instagram: "https://instagram.com/rizki_herdiansyah",
      email: "mailto:rizki.herdiansyah@gmail.com",
      website: "https://rizkiherdiansyah.com"
    },
    skills: ["Kepemimpinan", "Manajemen Konflik", "Negosiasi", "Kebijakan Publik", "Strategic Planning"],
    tasks: [
      "Memimpin dan bertanggung jawab penuh atas seluruh kebijakan dan kegiatan Karang Taruna.",
      "Mengoordinasikan seluruh divisi dan menyelaraskan program dengan visi misi organisasi.",
      "Menjadi representasi resmi organisasi dalam hubungan dengan eksternal dan pemerintah."
    ],
    motto: "Kepemimpinan bukan tentang posisi, melainkan tentang aksi nyata dan dampak yang ditinggalkan.",
    hope: "Menjadikan Karang Taruna sebagai episentrum inovasi sosial dan inkubator kepemimpinan pemuda yang mandiri serta berakhlak mulia.",
    accentColor: "sky"
  },
  {
    id: "wakil_ketua",
    name: "Dimas Putra",
    role: "Wakil Ketua",
    image: "",
    bio: "Sangat antusias dengan pengembangan ekosistem bisnis sosial dan kolaborasi kepemudaan untuk memecahkan isu-isu lokal.",
    birthInfo: "Bandung, 22 September 2002",
    education: "S1 Administrasi Bisnis, Institut Teknologi Bandung",
    job: "Business Development Specialist",
    address: "Jl. Dago No. 102, Bandung, Jawa Barat",
    email: "dimas.putra@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628234567890",
      instagram: "https://instagram.com/dimasputra_",
      email: "mailto:dimas.putra@gmail.com"
    },
    skills: ["Pengembangan Bisnis", "Manajemen Operasional", "Kolaborasi Tim", "Analisis Data"],
    tasks: [
      "Membantu Ketua dalam mengoordinasikan seluruh program kerja divisi internal.",
      "Mewakili Ketua apabila berhalangan hadir dalam rapat penting atau kegiatan resmi.",
      "Membimbing dan mengevaluasi kinerja berkala seluruh ketua seksi."
    ],
    motto: "Kolaborasi melipatgandakan energi, kompetisi hanya melelahkan diri.",
    hope: "Membangun Karang Taruna yang solid secara internal dan memiliki kemandirian ekonomi melalui unit usaha kreatif.",
    accentColor: "indigo"
  },
  {
    id: "sekretaris",
    name: "Siti Nurhaliza",
    role: "Sekretaris",
    image: "",
    bio: "Sangat menyukai keteraturan, manajemen berkas, serta komunikasi tulisan yang rapi dan terstruktur.",
    birthInfo: "Bandung, 5 Februari 2003",
    education: "S1 Sastra Inggris, Universitas Pendidikan Indonesia",
    job: "Professional Administrative Assistant",
    address: "Jl. Cihampelas No. 12, Bandung, Jawa Barat",
    email: "siti.nurhaliza@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628345678901",
      instagram: "https://instagram.com/siti.nhlza",
      email: "mailto:siti.nurhaliza@gmail.com"
    },
    skills: ["Administrasi", "Pengarsipan Digital", "Copywriting", "Komunikasi Organisasi", "Microsoft Office"],
    tasks: [
      "Mengelola administrasi persuratan, notulensi rapat, dan dokumentasi legalitas organisasi.",
      "Menyusun laporan keaktifan berkala dan database anggota Karang Taruna.",
      "Mengoordinasikan jadwal agenda rapat dan kegiatan seluruh pengurus."
    ],
    motto: "Kerapian administrasi adalah cerminan profesionalitas kerja sebuah tim.",
    hope: "Semoga sistem administrasi Karang Taruna kita menjadi yang terbaik dan terdigitalisasi secara penuh di tahun 2026.",
    accentColor: "rose"
  },
  {
    id: "bendahara",
    name: "Bagas Setiawan",
    role: "Bendahara",
    image: "",
    bio: "Memiliki ketertarikan tinggi dalam transparansi finansial and optimalisasi anggaran untuk dampak sosial.",
    birthInfo: "Bandung, 19 November 2002",
    education: "S1 Akuntansi, Universitas Padjadjaran",
    job: "Financial Analyst & Auditor",
    address: "Jl. Buah Batu No. 88, Bandung, Jawa Barat",
    email: "bagas.setiawan@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628456789012",
      instagram: "https://instagram.com/bagas_setia",
      email: "mailto:bagas.setiawan@gmail.com"
    },
    skills: ["Manajemen Keuangan", "Audit Finansial", "Excel Advance", "Analisis Anggaran"],
    tasks: [
      "Mengelola arus kas masuk dan keluar organisasi secara transparan dan akuntabel.",
      "Menyusun Rencana Anggaran Belanja (RAB) tahunan untuk seluruh program kerja.",
      "Menyusun laporan keuangan berkala yang dapat diakses oleh seluruh anggota dan pembina."
    ],
    motto: "Setiap rupiah harus dipertanggungjawabkan untuk kemaslahatan bersama.",
    hope: "Menjamin setiap dana yang masuk dikelola dengan transparansi 100% demi menjaga kepercayaan publik.",
    accentColor: "emerald"
  },
  {
    id: "seksi_organisasi",
    name: "Nur Aini",
    role: "Seksi Organisasi",
    image: "",
    bio: "Saya berkomitmen untuk membangun organisasi yang tertata, solid, dan berkembang melalui sistem administrasi yang baik serta pengembangan potensi anggota.",
    birthInfo: "Bandung, 12 Maret 2003",
    education: "S1 Manajemen, Universitas Indonesia",
    job: "HR Development Associate",
    address: "Jl. Melati No. 10, Bandung, Jawa Barat",
    email: "nuraini@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628567890123",
      instagram: "https://instagram.com/nuraini_ai",
      email: "mailto:nuraini@gmail.com"
    },
    skills: ["Manajemen Organisasi", "Administrasi", "Komunikasi", "Microsoft Office", "Kepemimpinan"],
    tasks: [
      "Mengelola data keanggotaan Karang Taruna secara dinamis.",
      "Menyusun struktur kepemimpinan dan peta kompetensi anggota.",
      "Menyelenggarakan pelatihan kepemimpinan dan pengembangan SDM internal.",
      "Membantu melakukan evaluasi berkala terhadap kinerja organisasi."
    ],
    motto: "Sebaik-baik manusia adalah yang paling bermanfaat bagi orang lain.",
    hope: "Menjadikan Karang Taruna wadah kepemudaan yang progresif, inklusif, dan mampu melahirkan pemimpin-pemimpin masa depan.",
    accentColor: "amber"
  },
  {
    id: "seksi_humas",
    name: "Andre Pratama",
    role: "Seksi Humas",
    image: "",
    bio: "Sangat senang membangun jejaring baru, berkomunikasi dengan berbagai latar belakang masyarakat, dan mengelola media komunikasi publik.",
    birthInfo: "Bandung, 30 Juli 2002",
    education: "S1 Ilmu Komunikasi, Universitas Pasundan",
    job: "Public Relations & Social Media Manager",
    address: "Jl. Setiabudhi No. 56, Bandung, Jawa Barat",
    email: "andre.pratama@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628678901234",
      instagram: "https://instagram.com/andre_pratama",
      email: "mailto:andre.pratama@gmail.com"
    },
    skills: ["Public Relations", "Jurnalisme", "Social Media Management", "Networking", "Negosiasi"],
    tasks: [
      "Menjalin hubungan harmonis dengan masyarakat, tokoh pemuda, dan pemerintah setempat.",
      "Mengelola publikasi media sosial resmi dan rilis berita kegiatan Karang Taruna.",
      "Menyusun materi sosialisasi program kerja ke publik luas."
    ],
    motto: "Komunikasi yang baik menjembatani perbedaan dan melahirkan pengertian.",
    hope: "Menjadikan Karang Taruna lebih dikenal secara luas melalui publikasi digital yang kreatif dan interaktif.",
    accentColor: "sky"
  },
  {
    id: "seksi_acara",
    name: "Fajar Ramadhan",
    role: "Seksi Acara",
    image: "",
    bio: "Kreatif, penuh energi, dan menyukai tantangan dalam merancang konsep acara yang berkesan serta interaktif.",
    birthInfo: "Bandung, 18 Oktober 2003",
    education: "S1 Desain Komunikasi Visual, ITB",
    job: "Event Organizer & Creative Director",
    address: "Jl. Kopo No. 210, Bandung, Jawa Barat",
    email: "fajar.ramadhan@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628789012345",
      instagram: "https://instagram.com/fajar_rmdh",
      email: "mailto:fajar.ramadhan@gmail.com"
    },
    skills: ["Konsep Acara", "Kreativitas Visual", "Manajemen Panggung", "Desain Grafis", "Teamwork"],
    tasks: [
      "Merancang konsep kreatif, rundown, dan teknis pelaksanaan seluruh kegiatan/event Karang Taruna.",
      "Mengoordinasikan panitia pelaksana di lapangan saat acara berlangsung.",
      "Melakukan evaluasi pasca-acara untuk peningkatan kualitas event mendatang."
    ],
    motto: "Setiap detail kecil dalam acara menentukan besarnya kenangan yang tertinggal.",
    hope: "Menghadirkan kegiatan-kegiatan kreatif anak muda yang seru, edukatif, dan tidak membosankan.",
    accentColor: "indigo"
  },
  {
    id: "seksi_sosial",
    name: "Dewi Lestari",
    role: "Seksi Sosial",
    image: "",
    bio: "Memiliki panggilan jiwa di bidang filantropi, pendampingan masyarakat prasejahtera, dan aksi tanggap kemanusiaan.",
    birthInfo: "Bandung, 1 Desember 2002",
    education: "S1 Kesejahteraan Sosial, UIN Sunan Gunung Djati",
    job: "Social Worker & Volunteer Coordinator",
    address: "Jl. Pasir Koja No. 89, Bandung, Jawa Barat",
    email: "dewi.lestari@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628890123456",
      instagram: "https://instagram.com/dewilestari_",
      email: "mailto:dewi.lestari@gmail.com"
    },
    skills: ["Community Development", "Manajemen Relawan", "Pendampingan Sosial", "Penggalangan Dana"],
    tasks: [
      "Merancang dan melaksanakan program kepedulian sosial, santunan, dan bantuan bencana alam.",
      "Menggalang solidaritas sosial masyarakat dan pemuda di lingkungan sekitar.",
      "Mengoordinasikan posko relawan kemanusiaan Karang Taruna."
    ],
    motto: "Kebahagiaan sejati didapatkan saat kita mampu meringankan beban sesama.",
    hope: "Menjadikan Karang Taruna sebagai garda terdepan dalam aksi kemanusiaan dan kepedulian sosial di masyarakat.",
    accentColor: "rose"
  },
  {
    id: "seksi_olahraga",
    name: "Wahyu Setiawan",
    role: "Seksi Olahraga",
    image: "",
    bio: "Seorang olahragawan sejati yang percaya bahwa pemuda yang tangguh dimulai dari fisik dan mental yang sehat.",
    birthInfo: "Bandung, 27 Mei 2002",
    education: "S1 Pendidikan Kepelatihan Olahraga, Universitas Pendidikan Indonesia",
    job: "Fitness Coach & Event Sports Coordinator",
    address: "Jl. Antapani No. 34, Bandung, Jawa Barat",
    email: "wahyu.setiawan@gmail.com",
    socials: {
      whatsapp: "https://wa.me/628901234567",
      instagram: "https://instagram.com/wahyu_setiawan",
      email: "mailto:wahyu.setiawan@gmail.com"
    },
    skills: ["Coaching Olahraga", "Manajemen Turnamen", "Kesehatan Fisik", "Motivasi Tim", "Kesegaran Jasmani"],
    tasks: [
      "Merancang dan menyelenggarakan kompetisi olahraga kepemudaan secara berkala.",
      "Mengoordinasikan latihan fisik bersama dan penyediaan fasilitas olahraga warga.",
      "Membina minat bakat pemuda di bidang keolahragaan berprestasi."
    ],
    motto: "Dalam tubuh yang sehat terdapat jiwa yang kuat (Mens sana in corpore sano).",
    hope: "Menhidupkan kembali semangat olahraga di kalangan pemuda demi mengurangi aktivitas negatif di jalanan.",
    accentColor: "emerald"
  }
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "p1",
    title: "NusaPintar (Akselerasi Edukasi)",
    description: "Pendirian pusat belajar digital gratis dan pelatihan skill masa depan (coding, desain, literasi AI) untuk anak-anak panti asuhan.",
    fullDescription: "Program NusaPintar adalah ujung tombak inisiatif pendidikan kami. Kami percaya kesenjangan digital adalah tantangan terbesar generasi muda prasejahtera. Melalui program ini, kami merancang ruang belajar fisik (Nusa Hub) yang dilengkapi PC, internet berkecepatan tinggi, dan tutor profesional. Siswa diajarkan dasar-dasar computational thinking, kreatif digital, hingga etika menggunakan kecerdasan buatan.",
    category: "Pendidikan",
    status: "Aktif",
    image: "",
    impactMetric: "3,200+",
    impactLabel: "Anak Didik Lulus Sertifikasi Digital",
    startDate: "Januari 2022"
  },
  {
    id: "p2",
    title: "NusaHijau (Reboisasi Drone Presisi)",
    description: "Restorasi lahan kritis hutan Jawa dengan pemetaan drone dan pelemparan seed bomb pintar berbasis riset ekologi lokal.",
    fullDescription: "NusaHijau merevolusi cara pelestarian lingkungan tradisional dengan teknologi drone. Sebelum menanam, kami memetakan topografi tanah dan keasaman lahan menggunakan sensor multi-spektoral. Kemudian, relawan memproduksi seed bomb (bola tanah kaya nutrisi yang berisi benih pohon endemik) yang dilemparkan secara presisi ke zona tersulit. Setiap pertumbuhan pohon dipantau berkala.",
    category: "Lingkungan",
    status: "Aktif",
    image: "",
    impactMetric: "18,400+",
    impactLabel: "Pohon Berhasil Tumbuh & Terlacak",
    startDate: "Maret 2023"
  },
  {
    id: "p3",
    title: "NusaDigital (UMKM Go Online)",
    description: "Pendampingan intensif digitalisasi branding dan ekosistem keuangan nontunai untuk koperasi serta UMKM tradisional.",
    fullDescription: "Inisiatif NusaDigital berfokus pada ketahanan ekonomi mikro lokal. Banyak pedagang pasar dan pengrajin tradisional yang memiliki produk luar biasa namun terhambat pemasaran modern. Kami mengerahkan mentor pemuda untuk memberikan pendampingan 1-on-1 mulai dari fotografi produk, copywriting, pembukaan toko e-commerce, hingga integrasi pembayaran QRIS digital.",
    category: "Teknologi",
    status: "Tahunan",
    image: "",
    impactMetric: "450+",
    impactLabel: "UMKM Lokal Mandiri Digital",
    startDate: "Mei 2022"
  },
  {
    id: "p4",
    title: "NusaBantu (Tanggap Bencana Mikro)",
    description: "Sistem koordinasi relawan berbasis spasial untuk distribusi logistik darurat bencana alam tingkat lokal secara akurat.",
    fullDescription: "Menggunakan teknologi pemetaan GIS, NusaBantu beroperasi saat terjadi bencana hidrometeorologi tingkat lokal. Sistem ini mengumpulkan laporan kebutuhan riil warga terdampak secara real-time untuk mencegah penumpukan bantuan di satu posko dan memastikan wilayah terisolasi mendapatkan logistik secara merata.",
    category: "Sosial",
    status: "Mendatang",
    image: "",
    impactMetric: "3 Menit",
    impactLabel: "Respons Pemetaan Sejak Gempa/Banjir",
    startDate: "Agustus 2026"
  }
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: "act1",
    title: "Workshop Kilat Web Dev Cilik",
    description: "Mengajarkan pembuatan website portofolio pertama menggunakan HTML/CSS interaktif untuk anak panti asuhan Jakarta Timur.",
    fullDescription: "Acara edukasi akhir pekan yang penuh keceriaan. Sebanyak 40 anak asuh belajar logika pemrograman dasar menggunakan Scratch dan dilanjutkan dengan merancang halaman biografi mini bertema pahlawan nasional menggunakan HTML sederhana. Dipandu langsung oleh 15 developer relawan profesional.",
    date: "14 Juni 2026",
    time: "09:00 - 15:00 WIB",
    location: "NusaHub Merdeka, Jakarta Timur",
    status: "Selesai",
    image: "",
    agenda: [
      "Registrasi & Perkenalan Logika Dasar",
      "Sesi Pembuatan Website Sederhana dengan Scratch",
      "Makan Siang & Ice Breaking Interaktif",
      "Praktek Menulis HTML/CSS Pertama",
      "Showcase Karya & Pembagian Sertifikat"
    ]
  },
  {
    id: "act2",
    title: "Aksi Tanam Mangrove & Bersih Pantai",
    description: "Restorasi pesisir utara Jakarta dengan penanaman 1.500 bibit mangrove bersama komunitas nelayan lokal.",
    fullDescription: "Sebagai langkah nyata melawan abrasi dan penurunan permukaan tanah Jakarta, Kesenden berkolaborasi dengan komunitas Nelayan Bahari menanam mangrove jenis Rhizophora mucronata. Kegiatan ini dibarengi dengan aksi pemilahan sampah pantai yang akan langsung didaur ulang.",
    date: "28 Juni 2026",
    time: "06:30 - 11:30 WIB",
    location: "Kawasan Hutan Kota Penjaringan, Jakarta Utara",
    status: "Selesai",
    image: "",
    agenda: [
      "Kumpul di Titik Temu & Pembagian Boots Penanam",
      "Briefing Metode Penanaman Mangrove dari Ahli Biologi",
      "Penanaman Kolaboratif 1.500 Bibit",
      "Pembersihan Sampah Plastik Sekitar Pesisir",
      "Diskusi Interaktif Mitigasi Perubahan Iklim bersama Nelayan"
    ]
  },
  {
    id: "act3",
    title: "NusaHack 2026: Hackathon Solusi Sosial",
    description: "Inkubasi ide 48 jam untuk merancang aplikasi pemantauan ketahanan pangan lokal berbasis komunitas.",
    fullDescription: "NusaHack mengundang talenta developer, UI/UX designer, dan analis sosial muda untuk menciptakan inovasi digital konkret bagi ketahanan pangan pasca krisis global. Finalis akan didanai dan diinkubasi langsung oleh Kesenden Lab.",
    date: "18-20 Juli 2026",
    time: "Jumat 13:00 - Minggu 17:00 WIB",
    location: "Sinergi Coworking Space, Jakarta Selatan",
    status: "Sedang Berjalan",
    image: "",
    agenda: [
      "Sesi Kick-off & Pemaparan Isu Ketahanan Pangan",
      "Pembentukan Tim & Validasi Masalah",
      "Mentoring 1-on-1 bersama Tech Leader & Sosiolog",
      "Penyelesaian MVP (Minimal Viable Product)",
      "Pitching Grand Final di Hadapan Investor Sosial"
    ]
  },
  {
    id: "act4",
    title: "LokaLiterasi Digital Guru Honorer",
    description: "Pelatihan pemanfaatan alat bantu AI generatif secara produktif dan aman untuk menunjang media ajar guru-guru madrasah.",
    fullDescription: "Membantu meningkatkan produktivitas mengajar guru madrasah di pedesaan dengan pelatihan menggunakan tools AI cerdas gratis untuk merancang modul ajar visual, kuis interaktif, dan lembar kerja evaluasi siswa yang modern.",
    date: "12 Agustus 2026",
    time: "08:00 - 13:00 WIB",
    location: "Aula Kantor Desa Sukajaya, Sukabumi",
    status: "Mendatang",
    image: "",
    agenda: [
      "Pembukaan & Tes Pemahaman Awal Literasi IT",
      "Pengenalan Tools Pembelajaran Berbasis AI Gratis",
      "Praktek Menyusun Bahan Ajar Kreatif",
      "Simulasi Mengajar Menggunakan Media Baru",
      "Evaluasi & Pembagian Akun Premium Akses Guru"
    ]
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Wajah Ceria NusaPintar",
    description: "Ekspresi kebahagiaan anak-anak asuh saat mempresentasikan website portofolio pertama buatan mereka.",
    category: "Pendidikan",
    type: "photo",
    url: "",
    thumbnail: ""
  },
  {
    id: "g2",
    title: "Pemetaan Area Reboisasi",
    description: "Tim teknis menyetel koordinat drone multispektoral sebelum memulai pelepasan seed bomb di atas bukit tandus.",
    category: "Lingkungan",
    type: "photo",
    url: "",
    thumbnail: ""
  },
  {
    id: "g3",
    title: "Sinergi Forum Pemuda",
    description: "Rapat kerja triwulan pengurus pusat Kesenden merumuskan program jangka menengah di coworking space.",
    category: "Rapat Kerja",
    type: "photo",
    url: "",
    thumbnail: ""
  },
  {
    id: "g4",
    title: "Kolaborasi Bersama Nelayan",
    description: "Diskusi santai di sela-sela penanaman mangrove membicarakan masa depan ekosistem pesisir Jakarta.",
    category: "Aksi Sosial",
    type: "photo",
    url: "",
    thumbnail: ""
  },
  {
    id: "g5",
    title: "Pelatihan Literasi Digital Guru",
    description: "Antusiasme para pendidik pedesaan saat mempraktikkan navigasi modul e-learning interaktif di laptop.",
    category: "Pendidikan",
    type: "photo",
    url: "",
    thumbnail: ""
  },
  {
    id: "g6",
    title: "Mentoring Kreatif UMKM",
    description: "Sesi foto produk kerajinan anyaman rotan untuk dipajang pada e-commerce nasional.",
    category: "Teknologi & Inovasi",
    type: "photo",
    url: "",
    thumbnail: ""
  }
];

export const NEWS: NewsPost[] = [
  {
    id: "n1",
    title: "Teknologi Seed Bomb Drone Kesenden Disorot Media Internasional",
    excerpt: "Pendekatan inovatif penggabungan AI spasial dan drone tebar benih Kesenden berhasil memulihkan 12 hektar hutan lereng Merapi.",
    content: "Upaya reboisasi presisi yang digagas Kesenden melalui payung program NusaHijau menuai apresiasi luas. Media sains global meliput penggunaan drone multispektoral rakitan tim yang dikawinkan dengan algoritma klasifikasi tanah berbasis machine learning. Lewat integrasi ini, keberhasilan perkecambahan benih di area ekstrem naik dari yang awalnya hanya 15% menggunakan tebar manual menjadi 68% dengan presisi pemetaan nutrisi tanah. Ke depan, tim berniat membagikan kode algoritma ini secara open-source ke lembaga konservasi dunia.",
    category: "Teknologi & Lingkungan",
    date: "25 Juni 2026",
    author: "Nabila Putri",
    readTime: "5 Menit Baca",
    image: "",
    featured: true
  },
  {
    id: "n2",
    title: "Kolaborasi Multipihak Meluncurkan Sentra Belajar NusaHub Terbaru di Jambi",
    excerpt: "Memperluas jangkauan luar Jawa, NusaHub menggandeng dinas pendidikan setempat untuk memberikan ruang pelatihan IT gratis bagi anak pedalaman.",
    content: "Kesenden secara resmi mengumumkan pembukaan Sentra Inovasi dan Literasi Digital 'NusaHub' keempat di Indonesia, yang berlokasi di Sarolangun, Jambi. Langkah ini menandai ekspansi masif program NusaPintar ke luar pulau Jawa. Melalui kemitraan strategis dengan korporasi energi nasional dan dinas perpustakaan daerah, NusaHub ini dilengkapi dengan 20 unit komputer berspesifikasi mumpuni, koneksi serat optik satelit, serta perpustakaan fisik bertema sains terapan. Program mingguan gratis akan segera bergulir mulai bulan depan.",
    category: "Pendidikan & Sosial",
    date: "18 Juni 2026",
    author: "Ahmad Rizky",
    readTime: "4 Menit Baca",
    image: ""
  },
  {
    id: "n3",
    title: "Mencetak 500 Relawan Terampil Melalui Program Bootcamp Sosial Seri-V",
    excerpt: "Selama 3 pekan intensif, para peserta digembleng materi design thinking, sosiologi praktis, dan manajemen projek sosial.",
    content: "Program tahunan Kesenden Leadership Bootcamp sukses merampungkan gelombang kelimanya pekan lalu. Berbeda dengan kerelawanan biasa, bootcamp ini bertujuan membentuk 'Social Project Manager' yang mandiri. Peserta yang berasal dari 28 universitas se-Indonesia diberikan pelatihan intensif mulai dari pemetaan empati (empathy mapping), perumusan anggaran transparan, hingga penyusunan laporan audit dampak sosial. Proyek kelulusan terbaik mendapatkan stimulus pendanaan awal dari yayasan.",
    category: "Internal & Kerelawanan",
    date: "10 Juni 2026",
    author: "Sarah Amanda",
    readTime: "3 Menit Baca",
    image: ""
  },
  {
    id: "n4",
    title: "Inovasi Bank Sampah Sirkular Kesenden di Tingkat Kelurahan",
    excerpt: "Bagaimana integrasi aplikasi seluler Kesenden Hub meningkatkan keterlibatan pemilahan sampah rumah tangga hingga 140%.",
    content: "Di kelurahan binaan Kesenden Jakarta Selatan, program pengelolaan sampah kini sepenuhnya termonitor digital. Warga yang mengumpulkan sampah anorganik terpilah akan memindai kode QR pada kantong sampah mereka. Melalui aplikasi Kesenden Hub, warga mendapatkan poin sosial yang dapat ditukarkan dengan bahan pokok bersubsidi atau voucer listrik pintar. Inovasi sirkular ini sukses menekan volume sampah yang berakhir di TPA sebesar 35 ton per bulan.",
    category: "Teknologi & Lingkungan",
    date: "02 Juni 2026",
    author: "Budi Dewanto",
    readTime: "5 Menit Baca",
    image: ""
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "Apa itu Kesenden dan siapa yang mendirikannya?",
    answer: "Kesenden adalah yayasan organisasi sosial pemuda nirlaba yang berfokus pada kolaborasi inovatif di bidang Pendidikan, Teknologi Tepat Guna, Lingkungan Hidup, dan Pemberdayaan Masyarakat. Didirikan pada tahun 2021 oleh sekelompok mahasiswa dan profesional muda lintas disiplin yang berkomitmen menghasilkan dampak sosial yang nyata dan terukur."
  },
  {
    id: "faq2",
    question: "Bagaimana cara bergabung menjadi relawan Kesenden?",
    answer: "Sangat mudah! Anda dapat mengklik tombol 'Gabung Sekarang' di pojok kanan atas halaman website kami, mengisi formulir pendaftaran relawan sesuai minat bakat Anda (misalnya: Mentor Edukasi, Pengendali Drone, Kreator Konten, atau Koordinator Lapangan), dan tim kami akan menghubungi Anda saat ada gelombang aksi sosial terdekat."
  },
  {
    id: "faq3",
    question: "Apakah Kesenden menerima donasi berbentuk materiil?",
    answer: "Ya, kami menerima donasi yang disalurkan secara transparan untuk mendanai sentra belajar NusaHub dan pembelian bibit mangrove/pohon hutan. Setiap rupiah donasi dilaporkan secara akuntabel dalam laporan tahunan kami yang diaudit secara independen. Informasi detail donasi silakan hubungi tim kami lewat halaman Kontak."
  },
  {
    id: "faq4",
    question: "Di mana saja cakupan wilayah kerja Kesenden saat ini?",
    answer: "Kantor pusat kami berlokasi di Jakarta Selatan, namun cakupan program kami tersebar di beberapa daerah seperti Jabodetabek, lereng Gunung Merapi (Yogyakarta), pelosok desa Sukabumi (Jawa Barat), dan Sarolangun (Jambi). Kami merencanakan perluasan ke wilayah Indonesia Timur pada akhir tahun depan."
  },
  {
    id: "faq5",
    question: "Bagaimana cara mengajukan kemitraan atau kolaborasi korporasi?",
    answer: "Kami sangat terbuka untuk kolaborasi kemitraan Corporate Social Responsibility (CSR) atau penelitian akademis. Silakan isi form di halaman Kontak atau kirimkan email langsung ke kolaborasi@Kesenden.org. Tim kemitraan strategis kami akan membalas proposal Anda dalam kurun waktu maksimal 2 x 24 jam kerja."
  }
];
