const steps = [
  {
    title: "Brief via WhatsApp",
    text: "Konsultasi dulu sebelum bayar. Ceritakan kebutuhan, tenggat, dan contoh yang Anda suka. Kami konfirmasi paket dan harganya.",
  },
  {
    title: "DP 50% & Produksi",
    text: "Pengerjaan dimulai setelah DP masuk dan bahan seperti foto, teks, atau data lengkap.",
  },
  {
    title: "Preview & Revisi",
    text: "Anda cek hasilnya dulu, lalu kirim revisi sesuai jatah di paket.",
  },
  {
    title: "Pelunasan & Serah Terima",
    text: "Setelah hasil disetujui dan dilunasi, file akhir atau akses website kami serahkan.",
  },
];

export function Workflow() {
  return (
    <section id="alur-kerja" className="container-page py-16 lg:py-24">
      <h2 data-reveal="wipe" className="section-title">Alur kerja, dari chat sampai serah terima</h2>
      <ol
        data-reveal="group"
        className="step-list mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        {steps.map((step, index) => (
          <li key={step.title} className="step pt-5">
            <span
              aria-hidden="true"
              className="font-display text-3xl font-bold tabular-nums text-emerald"
            >
              0{index + 1}
            </span>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
