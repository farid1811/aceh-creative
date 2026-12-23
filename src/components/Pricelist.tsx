"use client";

import { OrderButton } from "@/components/OrderButton";
import { type CategoryFilter, useOrder } from "@/components/OrderProvider";
import {
  categoryLabels,
  CUSTOM_PACKAGE,
  formatPrice,
  packages,
  type Category,
} from "@/data/packages";

const categories = Object.keys(categoryLabels) as Category[];

const tabs: { id: CategoryFilter; label: string }[] = [
  { id: "semua", label: "Semua Paket" },
  ...categories.map((id) => ({ id, label: categoryLabels[id] })),
];

export function Pricelist() {
  const { category, setCategory } = useOrder();
  const visible = categories.filter(
    (id) => category === "semua" || id === category,
  );

  function onTabKeyDown(e: React.KeyboardEvent, index: number) {
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCategory(tabs[next].id);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  }

  return (
    <section id="pricelist" className="container-page py-16 lg:py-24">
      <h2 data-reveal="wipe" className="section-title">
        Daftar harga
      </h2>
      <p data-reveal className="mt-3 max-w-xl text-lg text-muted">
        Harga awal tiap paket. Angka pastinya kami sebutkan saat konsultasi,
        sebelum Anda bayar DP.
      </p>

      <div
        role="tablist"
        aria-label="Kategori paket"
        className="mt-8 grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-8"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={category === tab.id}
            aria-controls="panel-paket"
            tabIndex={category === tab.id ? 0 : -1}
            onClick={() => setCategory(tab.id)}
            onKeyDown={(e) => onTabKeyDown(e, index)}
            className="tab min-h-11 text-left font-medium text-muted hover:text-ink aria-selected:text-emerald"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Satu lembar seperti daftar menu, dikelompokkan per bidang. */}
      <div
        role="tabpanel"
        id="panel-paket"
        aria-labelledby={`tab-${category}`}
        tabIndex={0}
        data-reveal="group"
        className="mt-6 divide-y divide-line overflow-clip rounded-lg border border-line bg-surface"
      >
        {visible.map((id) => (
          <div
            // Tab aktif ikut di key agar isi masuk ulang saat tab berganti.
            key={`${category}-${id}`}
            className="grid lg:grid-cols-[13rem_1fr]"
          >
            <h3 className="px-6 pt-7 font-display text-lg font-bold leading-snug tracking-tight text-emerald lg:py-8 lg:pl-8">
              {categoryLabels[id]}
            </h3>
            <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0 lg:border-l lg:border-line">
              {packages
                .filter((p) => p.category === id)
                .map((p) => (
                  <article key={p.id} className="package p-6 lg:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h4 className="text-lg font-semibold tracking-tight">
                        {p.name}
                      </h4>
                      {p.badge && (
                        <span className="rounded bg-gold px-2 py-0.5 text-xs font-semibold text-ink">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 tabular-nums">
                      <span className="text-muted">Mulai </span>
                      <span className="font-display text-4xl font-bold tracking-tight">
                        {formatPrice(p.price)}
                      </span>
                      {p.priceNote && (
                        <span className="mt-1 block text-sm text-muted">
                          {p.priceNote}
                        </span>
                      )}
                    </p>
                    <ul className="mt-5 space-y-1.5 text-[0.9375rem] leading-relaxed">
                      {p.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <p className="mt-auto pt-5 text-sm tabular-nums text-muted">
                      {p.duration}, {p.revision}
                    </p>
                    <OrderButton
                      packageId={p.id}
                      className={`btn mt-4 self-start ${p.badge ? "btn-primary" : "btn-outline"}`}
                    >
                      Pesan Paket Ini
                      <span className="sr-only">: {p.name}</span>
                    </OrderButton>
                  </article>
                ))}
            </div>
          </div>
        ))}
      </div>

      {visible.includes("web") && (
        <p className="mt-5 text-sm text-muted">
          * Pilihan ekstensi, masa aktif, dan biaya perpanjangan domain
          dikonfirmasi di chat sebelum DP.
        </p>
      )}

      <div
        data-reveal="right"
        className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight">
            Paket Custom / Bundling UMKM + Konten
          </h3>
          <p className="mt-1.5 max-w-xl text-muted">
            Butuh website sekaligus konten, atau kebutuhannya di luar daftar?
            Ceritakan saja, nanti kami hitung harganya.
          </p>
        </div>
        <OrderButton
          packageId={CUSTOM_PACKAGE}
          className="btn btn-primary shrink-0"
        >
          Susun Paket Custom
        </OrderButton>
      </div>
    </section>
  );
}
