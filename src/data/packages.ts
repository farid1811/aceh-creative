export type Category = "web" | "creative" | "akademik";

export const categoryLabels: Record<Category, string> = {
  web: "Web Murah Aceh",
  creative: "Creative & Desain",
  akademik: "Akademik & Jurnal",
};

export type Package = {
  id: string;
  category: Category;
  name: string;
  price: number;
  priceNote?: string;
  duration: string;
  revision: string;
  features: string[];
  badge?: string;
};

export const packages: Package[] = [
  {
    id: "landing-page-umkm",
    category: "web",
    name: "Landing Page UMKM",
    price: 350_000,
    priceNote: "sekali bayar",
    duration: "2–3 hari kerja",
    revision: "2x revisi minor",
    badge: "Paling Diminati",
    features: [
      "1 halaman responsif di HP dan laptop",
      "Tombol order langsung ke WhatsApp",
      "Embed lokasi Google Maps",
      "Subdomain gratis atau bantu pasang domain sendiri",
    ],
  },
  {
    id: "website-profil-bisnis",
    category: "web",
    name: "Website Profil Bisnis",
    price: 950_000,
    priceNote: "termasuk domain .com/.id*",
    duration: "4–6 hari kerja",
    revision: "3x revisi",
    features: [
      "Hingga 5 bagian atau halaman",
      "Desain mengikuti warna brand",
      "SEO lokal untuk pencarian Google di Aceh",
      "Panduan update dan dukungan 14 hari",
    ],
  },
  {
    id: "paket-konten-umkm",
    category: "creative",
    name: "Paket Konten UMKM",
    price: 250_000,
    priceNote: "per 10 desain",
    duration: "3–4 hari kerja",
    revision: "2x revisi per batch",
    features: [
      "10 desain feed atau story",
      "Caption singkat ikut dirapikan",
      "Format Instagram, TikTok, dan WA Status",
      "File PNG resolusi tinggi",
    ],
  },
  {
    id: "starter-branding-video",
    category: "creative",
    name: "Starter Branding & Video",
    price: 450_000,
    priceNote: "paket awal",
    duration: "3–5 hari kerja",
    revision: "2x revisi",
    features: [
      "Logo dasar dan panduan warna",
      "1 desain menu, brosur, atau banner cetak",
      "Editing 2 video Reels/TikTok, maks. 60 detik",
      "Master file PNG dan PDF siap cetak",
    ],
  },
  {
    id: "olah-data-formatting",
    category: "akademik",
    name: "Olah Data & Formatting",
    price: 200_000,
    duration: "2–3 hari kerja",
    revision: "2x penyesuaian",
    features: [
      "Olah data SPSS, Python, atau Excel beserta interpretasi",
      "Margin, daftar isi otomatis, dan Mendeley dirapikan",
      "Slide PPT sidang",
      "Sesi penjelasan hasil",
    ],
  },
  {
    id: "pendampingan-jurnal-ojs",
    category: "akademik",
    name: "Pendampingan Jurnal OJS",
    price: 500_000,
    priceNote: "pendampingan teknis",
    duration: "3–7 hari kerja",
    revision: "sampai siap submit",
    features: [
      "Penyesuaian template jurnal SINTA atau prosiding",
      "Proofreading naskah Indonesia dan abstrak Inggris",
      "Cek sitasi dan daftar referensi",
      "Pendampingan upload ke OJS",
    ],
  },
];

export const cheapestPrice = Math.min(...packages.map((p) => p.price));

export const CUSTOM_PACKAGE = "paket-custom";
export const CONSULTATION = "konsultasi";

export const formatPrice = (amount: number) => `Rp${amount / 1000}rb`;

export const orderOptions = [
  { id: CONSULTATION, label: "Konsultasi dulu, belum pilih paket" },
  ...packages.map((p) => ({
    id: p.id,
    label: `${p.name} (mulai ${formatPrice(p.price)})`,
  })),
  { id: CUSTOM_PACKAGE, label: "Paket Custom" },
];
