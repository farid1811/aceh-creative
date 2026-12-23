"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { orderOptions } from "@/data/packages";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

export function OrderModal({
  ref,
  packageId,
  onPackageChange,
}: {
  ref: React.RefObject<HTMLDialogElement | null>;
  packageId: string;
  onPackageChange: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [toast, setToast] = useState("");
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const packageLabel =
    orderOptions.find((option) => option.id === packageId)?.label ?? "";
  const message = buildOrderMessage(site.businessName, {
    packageLabel,
    name,
    city,
    note,
  });
  const url = whatsappUrl(site.whatsappNumber, message);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setToast("Pesan tersalin. Tinggal tempel di WhatsApp.");
    } catch {
      setToast("Gagal menyalin. Blok teks pratinjau lalu salin manual.");
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="order-title"
      className="modal m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-lg border border-line bg-surface text-ink backdrop:bg-ink/60"
      // Tekan dan lepas harus sama-sama di backdrop, agar blok teks yang meleset keluar tidak menutup form.
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget) {
          e.currentTarget.close();
        }
      }}
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="order-title"
              className="font-display text-2xl font-bold tracking-tight"
            >
              Konsultasi & order lewat WhatsApp
            </h2>
            <p className="mt-1 text-sm text-muted">
              Tanya dulu juga boleh. Isi singkat saja, detailnya kita bahas di chat.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup form order"
            className="spin-icon -mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-md text-muted hover:bg-emerald-tint hover:text-ink active:bg-emerald-line"
            onClick={() => ref.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form
          className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (url) window.open(url, "_blank", "noopener,noreferrer");
          }}
        >
          <div className="space-y-4">
            <label className="block text-sm font-medium">
              Paket Dipilih
              <select
                className="field"
                value={packageId}
                onChange={(e) => onPackageChange(e.target.value)}
              >
                {orderOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Nama / Nama Usaha
              <input
                className="field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={80}
                required
              />
            </label>
            <label className="block text-sm font-medium">
              Kabupaten / Kota di Aceh
              <select
                className="field"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              >
                <option value="">Pilih lokasi</option>
                {site.coverageAreas.map((area) => (
                  <option key={area}>{area}</option>
                ))}
                <option>Kabupaten / kota lain di Aceh</option>
              </select>
            </label>
            <label className="block text-sm font-medium">
              Catatan Singkat (Opsional)
              <textarea
                className="field resize-y"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={500}
                placeholder="Contoh: butuh sebelum tanggal 20"
              />
            </label>
          </div>

          <div className="flex min-w-0 flex-col">
            <h3 className="text-sm font-medium">Pratinjau Pesan WhatsApp</h3>
            <p className="mt-1.5 min-h-44 flex-1 whitespace-pre-wrap break-words rounded-md border border-emerald-line bg-emerald-tint p-4 text-sm leading-relaxed tabular-nums">
              {message}
            </p>
            {!url && (
              <p className="mt-3 text-sm text-terracotta">
                Nomor WhatsApp belum diatur. Isi <code>whatsappNumber</code> di{" "}
                <code>src/config/site.ts</code> agar tombol ini aktif.
              </p>
            )}
            <div className="mt-4 grid gap-3">
              <button type="submit" className="btn btn-primary" disabled={!url}>
                Lanjut ke WhatsApp
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={copyMessage}
              >
                Salin Pesan
              </button>
            </div>
          </div>
        </form>
      </div>

      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-6 z-10 flex justify-center"
      >
        {toast && (
          <span className="rounded-md bg-ink px-4 py-3 text-sm font-medium text-white">
            {toast}
          </span>
        )}
      </div>
    </dialog>
  );
}
