"use client";

import { ArrowRight } from "lucide-react";
import { useOrder } from "@/components/OrderProvider";
import type { Category } from "@/data/packages";

const services: {
  category: Category;
  title: string;
  items: string[];
  ethics?: string;
}[] = [
  {
    category: "web",
    title: "Web Murah Aceh",
    items: [
      "Landing page promosi dengan tombol order WhatsApp",
      "Company profile dan katalog menu atau produk",
      "Setup domain, tampilan responsif di HP, dan integrasi Google Maps",
    ],
  },
  {
    category: "creative",
    title: "Creative & Desain",
    items: [
      "Desain feed, carousel, dan story Instagram",
      "Logo UMKM, daftar menu kafe, dan poster event",
      "Editing video pendek untuk Reels dan TikTok",
    ],
  },
  {
    category: "akademik",
    title: "Pendampingan Akademik & Jurnal",
    items: [
      "Olah data statistik (SPSS, Python, R) dan konsultasi hasil",
      "Layout sesuai pedoman kampus dan desain PPT sidang",
      "Proofreading dan pendampingan teknis submit OJS/SINTA",
    ],
    ethics:
      "Kami melayani bimbingan & dukungan teknis yang legal dan transparan, bukan jasa joki penulisan karya ilmiah.",
  },
];

export function Services() {
  const { setCategory } = useOrder();

  return (
    <section id="layanan" className="container-page py-16 lg:py-24">
      <h2 data-reveal="wipe" className="section-title">
        Tiga bidang yang kami kerjakan
      </h2>
      <div className="mt-10 border-b border-line lg:mt-14">
        {services.map((service) => (
          <article
            key={service.category}
            className="service grid gap-x-16 gap-y-5 border-t border-line py-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-12"
          >
            <h3
              data-reveal="left"
              className="font-display text-3xl font-bold leading-[1.1] tracking-tight lg:text-[2.75rem]"
            >
              <span className="service-title">{service.title}</span>
            </h3>
            <div data-reveal>
              <ul className="space-y-2 text-lg leading-relaxed">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {service.ethics && (
                <p className="mt-5 rounded-md bg-emerald-tint p-4 text-[0.9375rem] leading-relaxed text-emerald">
                  {service.ethics}
                </p>
              )}
              <a
                href="#pricelist"
                aria-label={`Lihat paket ${service.title}`}
                className="text-link mt-4"
                onClick={() => setCategory(service.category)}
              >
                <span>Lihat paket</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
