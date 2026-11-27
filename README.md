# MUSEUM. (Next.js + MySQL)

Panduan lengkap ada di SETUP_GUIDE.md.

## 1. Database MySQL
Lokal: XAMPP/MySQL biasa, buat database kosong `museum`, lalu DATABASE_URL="mysql://root:@localhost:3306/museum".
Online (untuk Vercel): pakai MySQL hosting yang bisa diakses dari internet (mis. TiDB Cloud, Aiven, Railway). Cek paket gratis terbaru masing-masing. Beberapa penyedia butuh parameter SSL di akhir URL.
2. Salin `.env.example` menjadi `.env`, isi DATABASE_URL, AUTH_SECRET (string acak panjang), ADMIN_EMAIL, ADMIN_PASSWORD.

## 2. Jalankan lokal
    npm install
    npm run db:push     # membuat tabel
    npm run db:seed     # isi data awal + akun admin
    npm run dev

Login admin: nilai ADMIN_EMAIL / ADMIN_PASSWORD di .env.

## 3. Deploy ke Vercel
Di Vercel > Project > Settings > Environment Variables, tambahkan DATABASE_URL dan AUTH_SECRET. Lalu deploy.
db:push dan db:seed cukup dijalankan sekali dari komputer Anda ke database yang sama.

## Fitur
- Login, register, logout (cookie sesi httpOnly, password di-hash bcrypt)
- Role USER / CURATOR / ADMIN; /admin dilindungi middleware dan dicek ulang di server
- Admin: moderasi karya (UC-16), kelola arsip (UC-14), kelola pameran (UC-17)
- User: upload (masuk antrean), apresiasi, koleksi, profil

## Belum ada
- File upload sungguhan (saat ini hanya metadata, tampilan memakai gradien; gunakan Vercel Blob / Cloudinary)
- Kelola data seniman, kategori, laporan pelanggaran (UC-15, UC-18, UC-19), komentar, urutan karya di pameran
- Perubahan role disimpan di token sesi (berlaku maksimal 7 hari)
