import { Plus } from "lucide-react";

const faqs = [
  {
    question: "Bisa ketemu langsung di Aceh?",
    answer:
      "Bisa. Sebagian besar pekerjaan berjalan online lewat WhatsApp, tapi kalau Anda lebih nyaman bertemu, sebutkan kota Anda saat order. Tempat dan waktunya kita sepakati bersama, menyesuaikan lokasi dan jadwal.",
  },
  {
    question: "Bagaimana sistem DP dan revisinya?",
    answer:
      "DP 50% di awal, sisanya dilunasi setelah hasil Anda setujui dan sebelum file akhir diserahkan. Jatah revisi tertulis di setiap paket. Kalau ada permintaan di luar jatah itu, biayanya kita bicarakan dulu sebelum dikerjakan.",
  },
  {
    question: "Apa batasan layanan akademiknya? Apakah menerima joki?",
    answer:
      "Kami tidak menerima joki skripsi, tesis, atau artikel. Yang kami bantu adalah olah data milik Anda beserta penjelasan hasilnya, format naskah, proofreading, desain slide, dan teknis submit OJS. Isi dan argumen tetap karya Anda, dan keputusan terbit sepenuhnya di tangan redaksi jurnal.",
  },
  {
    question: "Paket website murah sudah termasuk domain?",
    answer:
      "Landing Page UMKM memakai subdomain gratis, atau kami bantu pasang domain yang sudah Anda punya. Website Profil Bisnis sudah termasuk domain .com atau .id. Pilihan ekstensi, masa aktif, dan biaya perpanjangannya kami konfirmasi sebelum DP.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="container-page grid gap-8 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:py-24"
    >
      <h2 data-reveal="wipe" className="section-title">Yang sering perlu dipastikan dulu</h2>
      <div data-reveal="right" className="divide-y divide-line border-y border-line">
        {faqs.map((faq) => (
          <details key={faq.question} name="faq" className="group">
            <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 text-lg font-semibold transition-[color,padding] duration-300 hover:pl-2 hover:text-emerald active:text-emerald-hover">
              {faq.question}
              <Plus
                size={20}
                aria-hidden="true"
                className="shrink-0 text-emerald transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <p className="max-w-2xl pb-6 leading-relaxed text-muted">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
