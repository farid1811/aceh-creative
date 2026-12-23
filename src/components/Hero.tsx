import Image from "next/image";
import { OrderButton } from "@/components/OrderButton";
import { site } from "@/config/site";
import { hasImage } from "@/lib/public-file";

const ARCH =
  "M0 480V198c20 0 36-18 36-43h21C72 90 115 65 150 45c20-12 40-27 54-45 14 18 34 33 54 45 35 20 78 45 93 110h21c0 25 16 43 36 43v282";
const PETAL = "M0-13C15-25 15-43 0-62-15-43-15-25 0-13Z";

/** Gerbang Pinto Aceh dan Bungong Jeumpa dari logo, digambar saat halaman dibuka. */
function EditorialFallback() {
  return (
    <div className="relative flex h-full items-end overflow-hidden bg-emerald p-5 sm:p-7">
      <svg
        viewBox="0 0 408 480"
        aria-hidden="true"
        className="absolute -bottom-px right-[5%] h-[90%] w-auto overflow-visible text-gold"
        fill="none"
        stroke="currentColor"
      >
        {[1, 0.8, 0.6].map((scale, i) => (
          <g
            key={scale}
            className="gate"
            style={{ "--i": i } as React.CSSProperties}
          >
            <path
              d={ARCH}
              pathLength={1}
              strokeWidth={(i === 0 ? 7 : 2.5) / scale}
              transform={`translate(204 480) scale(${scale}) translate(-204 -480)`}
            />
          </g>
        ))}
        <g transform="translate(204 352)" strokeWidth="3.5">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45})`}>
              <path
                d={PETAL}
                className="petal"
                style={{ "--i": i } as React.CSSProperties}
              />
            </g>
          ))}
        </g>
      </svg>
      <p className="relative font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
        Web.
        <br />
        Desain.
        <br />
        Riset.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="beranda" className="container-page py-12 sm:py-16 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16">
        <div className="hero-copy">
          <h1 className="font-display text-[2.125rem] font-bold leading-[1.12] tracking-tight sm:text-5xl sm:leading-[1.1]">
            Website murah, desain rapi, dan pendampingan akademik dalam satu
            studio.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Kami bantu UMKM dan brand lokal punya website dan konten yang siap
            dipakai jualan, serta bantu mahasiswa dan dosen merapikan data,
            naskah, dan jurnal. Khusus wilayah Aceh, bisa online atau ketemu
            langsung.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <OrderButton className="btn btn-primary">
              Konsultasi Dulu via WhatsApp
            </OrderButton>
            <a href="#pricelist" className="btn btn-outline">
              Lihat Daftar Harga
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 tabular-nums">
            {site.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-muted sm:text-sm">
                  {metric.label}
                </dt>
                <dd className="mt-1 whitespace-nowrap font-display text-lg font-bold sm:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="relative aspect-video">
            {hasImage("hero-studio.jpg") ? (
              <Image
                src="/images/hero-studio.jpg"
                alt={`Suasana kerja studio ${site.businessName}`}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                preload
                fetchPriority="high"
                className="object-cover"
              />
            ) : (
              <EditorialFallback />
            )}
          </div>
          <figcaption className="border-t-2 border-gold px-4 py-3.5 text-sm leading-relaxed text-muted sm:px-5">
            {site.coverageAreas.join(" · ")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
