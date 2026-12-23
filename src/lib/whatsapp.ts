type Order = {
  packageLabel: string;
  name: string;
  city: string;
  note: string;
};

export function buildOrderMessage(businessName: string, order: Order) {
  const name = order.name.trim();
  const note = order.note.trim();
  return [
    `Halo ${businessName}, saya mau order / konsultasi.`,
    "",
    `Paket: ${order.packageLabel}`,
    name && `Nama / usaha: ${name}`,
    order.city && `Lokasi: ${order.city}`,
    note && `Catatan: ${note}`,
  ]
    .filter((line, i) => i === 1 || line)
    .join("\n");
}

/** null selama nomor di site.ts belum berformat internasional (62...). */
export function whatsappUrl(number: string, text: string) {
  return /^[1-9]\d{7,14}$/.test(number)
    ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
    : null;
}
