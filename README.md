# Aceh Creative

Landing page Next.js (App Router), TypeScript, Tailwind CSS, Lucide React.

## Sebelum online

1. Isi `instagramHandle` di `src/config/site.ts`. Nomor WhatsApp juga diganti di sana, dengan format `628...`.
2. Opsional: taruh `hero-studio.jpg` (16:9) di `public/images/`. Foto dideteksi saat build, jadi deploy ulang setelah menambahkannya.
3. Paket dan harga ada di `src/data/packages.ts`, estimasi hari di hero ada di `src/config/site.ts`. "Mulai dari" mengikuti paket termurah secara otomatis.

## Perintah

- `npm run dev`: server lokal
- `npm run build`: build produksi
- `npm run lint` dan `npm test`: pemeriksaan kode

## Deploy

Push ke GitHub, lalu impor repositorinya di Vercel. Tidak perlu environment variable.
