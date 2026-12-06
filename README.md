# Sistem Pelaporan Satwa & Konservasi Hutan (RimbiWatch)

Aplikasi web untuk pelaporan temuan satwa liar, perburuan, konflik satwa, dan kerusakan habitat hutan berbasis peran pengguna (*Publik*, *Pelapor*, *Petugas*, dan *Admin*).

Demo langsung (mode statis): https://matkuldesign-informatika.github.io/Sistem-Pelaporan-Satwa-Konservasi-Hutan/

## Arsitektur Informasi

Pembagian halaman dan fitur mengikuti dokumen `pengumpulan-bukti-pendukung-5260411008/1_arsitektur_informasi.jpg`:

- **Publik**
  - Landing Page (`/`)
  - Tentang (`/tentang`)
  - Edukasi Satwa (`/edukasi`) & Detail Artikel (`/edukasi/:id`)
  - Login (`/login`) & Daftar (`/daftar`)
- **Pelapor**
  - Buat Laporan (`/lapor`) — jenis laporan, upload foto, pilih lokasi di peta, deskripsi, dan halaman Cek & Kirim (`/lapor/cek`)
  - Riwayat Laporan (`/riwayat`) & Detail Status (`/riwayat/:id`)
- **Petugas**
  - Dashboard (`/petugas`)
  - Daftar Laporan (`/petugas/laporan`) & Detail Verifikasi / Ubah Status (`/petugas/laporan/:id`)
  - Peta Laporan (`/petugas/peta`)
- **Admin**
  - Kelola Pengguna (`/admin/pengguna`) & Detail / Atur Peran (`/admin/pengguna/:id`)

## Teknologi yang Dipakai

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Leaflet
- **Backend:** Express.js dan SQLite (`node:sqlite`, database tersimpan di `server/rimbiwatch.db`)

## Cara Menjalankan di Lokal

Pastikan Node.js versi 22 ke atas sudah terpasang (karena backend memakai modul bawaan `node:sqlite`).

1. Masuk ke folder proyek dan pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan frontend dan backend sekaligus:
   ```bash
   npm run dev
   ```
3. Buka browser ke `http://localhost:5173`. Backend API berjalan di `http://localhost:4000`.

Untuk build produksi:
```bash
npm run build
```

## Akun Uji Coba

Saat backend pertama kali dijalankan, database otomatis terisi data awal untuk pengujian:

| Peran | Email | Password |
|---|---|---|
| Pelapor | `pelapor@rimbiwatch.id` | `password123` |
| Petugas | `petugas@rimbiwatch.id` | `password123` |
| Admin | `admin@rimbiwatch.id` | `password123` |

## Struktur Folder

- `src/` — kode sumber frontend (halaman per peran, komponen, context, dan tipe data)
- `server/` — server Express (`index.js`) dan skema/seed SQLite (`db.js`)
- `pengumpulan-bukti-pendukung-5260411008/` — arsitektur informasi, user flow, dan wireframe lofi
