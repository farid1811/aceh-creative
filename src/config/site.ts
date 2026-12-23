import { cheapestPrice, formatPrice } from "@/data/packages";

export const site = {
  businessName: "Aceh Creative",
  tagline: "Studio Web Murah, Desain & Pendampingan Akademik Khusus Aceh",
  // Format internasional tanpa "+", contoh "6281234567890".
  whatsappNumber: "6283817959112",
  // Tanpa "@", contoh "acehcreative".
  instagramHandle: "[USERNAME_IG]",
  coverageAreas: [
    "Banda Aceh",
    "Aceh Besar",
    "Kota Langsa",
    "Lhokseumawe",
    "Bireuen",
    "Pidie / Sigli",
    "Meulaboh",
    "Takengon",
  ],
  metrics: [
    { label: "Mulai dari", value: formatPrice(cheapestPrice) },
    { label: "Estimasi web", value: "2–6 hari" },
    { label: "Cakupan", value: "Se-Aceh" },
  ],
};

export const navLinks = [
  { href: "#layanan", label: "Layanan" },
  { href: "#pricelist", label: "Pricelist" },
  { href: "#alur-kerja", label: "Alur Kerja" },
  { href: "#faq", label: "FAQ" },
];
