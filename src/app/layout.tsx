import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const title = `${site.businessName} | Jasa Website Murah, Desain & Olah Data di Aceh`;
const description =
  "Studio di Aceh untuk website murah UMKM, desain konten dan logo, serta olah data dan pendampingan jurnal yang legal. Melayani Banda Aceh, Langsa, Lhokseumawe, dan seluruh Aceh.";

// Diisi otomatis oleh Vercel dengan domain produksi, termasuk custom domain.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: productionHost ? new URL(`https://${productionHost}`) : null,
  title,
  description,
  keywords: [
    "jasa buat website murah Aceh",
    "agensi kreatif Banda Aceh",
    "jasa desain UMKM Aceh",
    "olah data skripsi & pendampingan jurnal Aceh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.businessName,
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#F8F6F0" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} antialiased`}
    >
      <body className="bg-ivory font-sans text-ink">{children}</body>
    </html>
  );
}
