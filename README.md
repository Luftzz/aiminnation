# Aiminnation Store

Toko rank Minecraft berbasis Next.js, Node.js (Route Handlers), Tailwind CSS, dan PostgreSQL.

## Menjalankan aplikasi

1. Install dependency: `npm install`
2. Buat database PostgreSQL, lalu jalankan `db/schema.sql`.
3. Salin `.env.example` menjadi `.env.local` dan sesuaikan `DATABASE_URL`.
4. Jalankan `npm run dev` untuk pengembangan lokal atau buka versi publik di `https://luftzz.github.io/aiminnation/`.

Checkout memvalidasi username dan harga produk di server, lalu menyimpan pesanan dengan status `pending_payment` melalui `POST /api/orders`. Kredensial PostgreSQL diperlukan agar pesanan dapat disimpan.
Nama rank, harga, dan benefit di `lib/catalog.ts` adalah konten contoh; sesuaikan sebelum digunakan.
Alamat `play.aiminnation.id` di `app/page.tsx` juga hanya placeholder. Ganti dengan alamat server sebenarnya sebelum dibagikan.

## Integrasi yang belum diaktifkan

Pembayaran belum diproses oleh payment gateway dan rank belum dikirim ke server Minecraft. Pesanan tetap berstatus menunggu pembayaran; rank tidak akan diaktifkan otomatis. Untuk produksi, hubungkan webhook payment gateway untuk memverifikasi pembayaran dan integrasikan server dengan mekanisme aman (misalnya antrean perintah LuckPerms) sebelum mengubah status menjadi `paid` atau `fulfilled`.
