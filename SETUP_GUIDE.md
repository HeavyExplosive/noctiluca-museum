# MUSEUM. Panduan Setup Lengkap (Next.js + MySQL)

Dari nol sampai website online. Waktu sekitar 30 sampai 45 menit.

## 0. Yang perlu disiapkan
- Node.js versi LTS (nodejs.org). Cek: `node -v` (minimal 18.17)
- Editor: VS Code
- Akun gratis: GitHub, Vercel (vercel.com), dan TiDB Cloud (tidbcloud.com) untuk MySQL online
- (Opsional untuk uji coba lokal) XAMPP atau MySQL biasa

## 1. Pasang proyek
1. Ekstrak `museum-final.zip` ke folder, misalnya `Documents/museum`.
2. Buka folder itu di VS Code, lalu buka terminal (Terminal > New Terminal).
3. Jalankan: `npm install`

## 2. Siapkan database MySQL
Pilih salah satu.

### Opsi A: MySQL lokal (XAMPP), untuk belajar atau tes
1. Buka XAMPP, klik Start pada MySQL.
2. Buka http://localhost/phpmyadmin, klik New, beri nama `museum`, collation `utf8mb4_general_ci`, klik Create.
3. DATABASE_URL Anda: `mysql://root:@localhost:3306/museum`
   (kalau root punya password: `mysql://root:PASSWORD@localhost:3306/museum`)

### Opsi B: MySQL online (TiDB Cloud Starter), wajib untuk hosting di Vercel
1. Daftar di tidbcloud.com, lalu buat cluster tipe Starter (tersedia paket gratis; cek batasan terbarunya di situs mereka).
2. Buka cluster, klik **Connect**. Pilih koneksi "General", lalu klik **Generate Password** dan simpan password-nya.
3. Catat Host, Port (biasanya 4000), User, dan nama database.
4. Susun URL: `mysql://USER:PASSWORD@HOST:4000/NAMA_DB?sslaccept=strict`
   - Jika password mengandung simbol seperti `@ : / # ?`, ubah jadi kode URL (contoh `@` menjadi `%40`).
   - Nama database bisa memakai bawaan atau buat sendiri lewat SQL Editor: `CREATE DATABASE museum;`

## 3. Isi file .env
1. Salin `.env.example` menjadi `.env` (nama file persis `.env`).
2. Isi:
   - `DATABASE_URL`: dari langkah 2.
   - `AUTH_SECRET`: buat dengan perintah ini lalu tempel hasilnya:
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - `ADMIN_EMAIL` dan `ADMIN_PASSWORD`: akun admin pertama. Pakai password kuat, karena belum ada fitur ganti password.
3. Jangan pernah mengunggah `.env` ke GitHub (sudah diabaikan lewat `.gitignore`).

## 4. Buat tabel dan data awal
    npm run db:push
    npm run db:seed
    npm run dev
Buka http://localhost:3000.

### Cek bahwa semuanya jalan
1. Klik Sign in > Register, buat akun biasa. Coba buka http://localhost:3000/admin: Anda harus dialihkan ke Home (member biasa tidak bisa masuk).
2. Upload sebuah gambar (JPG/PNG). Karya muncul dengan label "Awaiting review" di Gallery.
3. Sign out, login dengan akun admin (ADMIN_EMAIL). Menu Admin muncul. Buka Moderation, lalu Approve karyanya.
4. Buka Admin > Users untuk mengangkat seseorang menjadi Curator. Kurator bisa moderasi, kelola arsip, dan pameran, tapi tidak bisa mengubah role.

## 5. Unggah ke GitHub
1. Buat repository baru di github.com (misalnya `museum`), Private tidak masalah.
2. Cara termudah: pasang GitHub Desktop, pilih File > Add local repository (folder proyek), lalu Commit dan Publish repository.
   Cara lain: di halaman repository klik "uploading an existing file" lalu seret semua file kecuali folder `node_modules`, `.next`, dan file `.env`.
3. Pastikan `package.json` ada di level paling atas repository.

## 6. Deploy ke Vercel
1. Login ke vercel.com dengan GitHub, klik **Add New > Project**, pilih repository `museum`.
2. Buka **Environment Variables**, tambahkan:
   - `DATABASE_URL` (URL TiDB dari langkah 2B)
   - `AUTH_SECRET` (boleh sama dengan di .env lokal)
   Variabel ADMIN_EMAIL dan ADMIN_PASSWORD tidak perlu di Vercel.
3. Klik **Deploy**. Tunggu sekitar 1 sampai 2 menit.
4. Pastikan tabel dan akun admin sudah ada di database online: jalankan sekali dari komputer Anda dengan `.env` yang berisi URL TiDB: `npm run db:push` lalu `npm run db:seed`.
5. Buka alamat `xxx.vercel.app` dari Vercel, lalu login sebagai admin.
Setiap perubahan yang Anda push ke GitHub akan otomatis ter-deploy.

Domain sendiri: Vercel > Project > Settings > Domains.

## 7. Jika ada masalah
- `Can't reach database server` / P1001: URL salah, MySQL belum menyala (lokal), atau parameter `?sslaccept=strict` belum ada (TiDB).
- `Access denied`: user atau password salah; password simbol perlu di-encode.
- Error soal foreign key saat `db:push` di TiDB: kirim pesan errornya, pengaturannya bisa disesuaikan.
- `AUTH_SECRET belum diatur` di Vercel: tambahkan variabel itu lalu Redeploy.
- Build gagal di Vercel soal Prisma: pastikan `package.json` ada di root repository.
- Gambar tidak muncul setelah upload: pastikan ukuran gambar wajar dan kolom `ArtworkImage` ada (jalankan `npm run db:push` lagi).

## 8. Keamanan
- Admin area dijaga tiga lapis: middleware, pengecekan di halaman, dan pengecekan role langsung ke database pada setiap aksi admin.
- Password disimpan dalam bentuk hash (bcrypt); sesi memakai cookie httpOnly.
- Simpan `.env` dan `AUTH_SECRET` dengan rahasia.

## 9. Batasan saat ini
- Hanya gambar JPG/PNG (disusutkan otomatis ke maksimal 1200px dan disimpan di database); video MP4 belum didukung.
- Belum ada ganti password, lupa password, komentar, laporan pelanggaran, dan kelola data seniman.
- Gambar di database cocok untuk skala kecil sampai menengah; untuk traffic besar, pindahkan ke Vercel Blob atau Cloudinary.
