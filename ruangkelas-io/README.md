# RuangKelas.io

Halaman web ruang kelas digital untuk sekolah dan kampus, seperti Google Classroom. Berisi halaman promosi lengkap dengan tiga demo interaktif: silabus dan modul, tugas dengan rubrik, serta presensi dan nilai akhir.

Dibuat dengan Next.js 16, React 19, TypeScript, dan Tailwind CSS 3. Font dan ikon sudah ikut terpasang, jadi tidak ada layanan luar yang dipanggil saat halaman dibuka.

## Menjalankan di komputer

Butuh Node.js versi 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Setiap perubahan file langsung terlihat.

Untuk mengecek hasil akhir seperti di internet:

```bash
npm run build
npm run start
```

## Memasang ke internet

Ikuti langkah di [PANDUAN-VERCEL.md](./PANDUAN-VERCEL.md).

## Di mana mengubah apa

| Yang ingin diubah | File |
| --- | --- |
| Nomor WhatsApp, email, harga paket, FAQ | `src/content/site.ts` |
| Istilah Sekolah dan Kampus (guru/dosen, rapor/KHS) | `src/content/site.ts`, bagian `vocab` |
| Data contoh di tiga demo (nama, silabus, rubrik) | `src/content/demo.ts` |
| Warna dan font | `tailwind.config.ts` |
| Judul dan deskripsi untuk Google | `src/app/layout.tsx` |
| Teks tiap bagian halaman | `src/components/*.tsx` |
| Tiga demo interaktif | `src/components/demos/*.tsx` |

Harga di `src/content/site.ts` hanya contoh. Ganti sebelum halaman dipublikasikan.

## Struktur

```
src/
  app/            halaman utama, metadata, ikon, robots, sitemap
  components/     bagian halaman (Hero, Features, Pricing, dst.)
    demos/        tiga demo interaktif
  content/        teks dan data yang sering diubah
```
