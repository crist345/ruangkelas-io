# RuangKelas.io

Halaman web ruang kelas digital untuk dosen dan mahasiswa, seperti Google Classroom. Berisi halaman depan dan satu kelas contoh yang bisa dicoba dari sisi mahasiswa maupun dosen: kumpul tugas, penilaian dengan rubrik, dan buku nilai yang terhitung otomatis. Tindakan di satu sisi langsung terlihat di sisi lain.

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
| Nomor WhatsApp, email, FAQ | `src/content/site.ts` |
| Data kelas contoh (nama mata kuliah, dosen, mahasiswa, tugas, rubrik, nilai) | `src/content/kelas.ts` |
| Warna dan font | `tailwind.config.ts` |
| Judul dan deskripsi untuk Google | `src/app/layout.tsx` |
| Teks tiap bagian halaman | `src/components/*.tsx` |
| Kelas contoh interaktif (Forum, Tugas, Nilai) | `src/components/kelas/*.tsx` |

Semua nama, nilai, dan berkas di kelas contoh fiktif. Nomor WhatsApp dan email di `src/content/site.ts` masih contoh, jadi ganti sebelum halaman dipublikasikan.

## Struktur

```
src/
  app/            halaman utama, metadata, ikon, robots, sitemap
  components/     bagian halaman (Hero, Fitur, Peran, Faq, dst.)
    kelas/        kelas contoh interaktif (satu keadaan dipakai bersama)
  content/        teks dan data yang sering diubah
```
