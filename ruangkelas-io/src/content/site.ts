/**
 * ISI UTAMA SITUS. Bagian yang paling sering Anda ubah ada di file ini:
 * kontak, harga, dan pertanyaan umum (FAQ).
 */

export type Mode = 'sekolah' | 'kampus';

export const site = {
  name: 'RuangKelas.io',
  domain: 'www.ruangkelas.io',
  tagline: 'Semua urusan kelas, selesai di satu tempat.',
  description:
    'Ruang kelas digital untuk sekolah dan kampus: silabus dan modul, tugas dengan rubrik, serta presensi dan nilai akhir yang terhitung otomatis.',
  contact: {
    // GANTI dengan nomor WhatsApp Anda: awali 62, tanpa tanda + dan tanpa angka 0 di depan.
    whatsapp: '6281234567890',
    whatsappTampil: '+62 812-3456-7890',
    // GANTI dengan email Anda.
    email: 'halo@ruangkelas.io',
  },
};

/** Istilah yang berubah saat pengunjung memilih Sekolah atau Kampus. */
export type Vocab = {
  label: string;
  institusi: string;
  pengajar: string;
  pengajarKecil: string;
  peserta: string;
  pesertaKecil: string;
  kelasContoh: string;
  jumlah: number;
  beban: string;
  laporan: string;
  admin: string;
};

export const vocab: Record<Mode, Vocab> = {
  sekolah: {
    label: 'Sekolah',
    institusi: 'sekolah',
    pengajar: 'Guru',
    pengajarKecil: 'guru',
    peserta: 'Siswa',
    pesertaKecil: 'siswa',
    kelasContoh: 'Matematika Kelas VIII-B',
    jumlah: 32,
    beban: '2 JP',
    laporan: 'rapor',
    admin: 'Kepala sekolah dan tata usaha',
  },
  kampus: {
    label: 'Kampus',
    institusi: 'kampus',
    pengajar: 'Dosen',
    pengajarKecil: 'dosen',
    peserta: 'Mahasiswa',
    pesertaKecil: 'mahasiswa',
    kelasContoh: 'Pengantar Statistika TI-3B',
    jumlah: 36,
    beban: '2 SKS',
    laporan: 'KHS',
    admin: 'Ketua program studi dan BAAK',
  },
};

export type Paket = {
  nama: string;
  harga: string;
  satuan: string;
  ringkas: string;
  fitur: string[];
  cta: string;
  unggulan?: boolean;
};

/** HARGA DI BAWAH HANYA CONTOH. Ganti dengan harga asli Anda sebelum dipublikasikan. */
export const paket: Paket[] = [
  {
    nama: 'Mulai',
    harga: 'Gratis',
    satuan: 'untuk guru atau dosen perorangan',
    ringkas: 'Coba sendiri dengan kelas Anda sebelum institusi ikut.',
    fitur: [
      'Hingga 2 kelas dan 60 peserta',
      'Silabus dan modul bacaan',
      'Tugas dengan rubrik penilaian',
      'Presensi manual dan unduh CSV',
    ],
    cta: 'Minta akses',
  },
  {
    nama: 'Institusi',
    harga: 'Rp 1.500.000',
    satuan: 'per bulan per institusi, hingga 500 peserta',
    ringkas: 'Untuk sekolah dan kampus yang ingin semua kelas rapi di satu sistem.',
    fitur: [
      'Kelas dan peserta tanpa batas',
      'Umpan balik langsung di dokumen',
      'Presensi otomatis saat sesi diskusi',
      'Laporan nilai akhir tiap semester',
      'Impor daftar kelas dari Excel dan CSV',
      'Peran admin, pengajar, dan peserta',
    ],
    cta: 'Minta demo',
    unggulan: true,
  },
  {
    nama: 'Yayasan dan kampus besar',
    harga: 'Hubungi kami',
    satuan: 'harga menyesuaikan jumlah peserta',
    ringkas: 'Untuk banyak unit atau kebutuhan khusus.',
    fitur: [
      'Semua fitur paket Institusi',
      'Beberapa unit atau fakultas dalam satu akun',
      'Pendampingan dan pelatihan pengguna',
      'Perjanjian layanan sesuai kebutuhan',
    ],
    cta: 'Bicara dengan kami',
  },
];

export const faq: { q: string; a: string }[] = [
  {
    q: 'Apakah RuangKelas.io cocok untuk sekolah dan kampus?',
    a: 'Ya. Istilah di dalam aplikasi menyesuaikan: guru, siswa, rapor, dan JP untuk sekolah; dosen, mahasiswa, KHS, dan SKS untuk kampus. Anda memilihnya saat menyiapkan institusi.',
  },
  {
    q: 'Bagaimana pemeriksaan kemiripan teks bekerja?',
    a: 'Sistem membandingkan isi tugas dengan tugas lain di institusi Anda, lalu menandai bagian yang mirip beserta sumbernya. Hasilnya indikator awal. Keputusan akhir tetap di tangan guru atau dosen.',
  },
  {
    q: 'Format file apa yang bisa dikumpulkan sebagai tugas?',
    a: 'PDF, dokumen Word, presentasi, gambar, dan tautan. Batas ukuran file mengikuti paket yang dipilih.',
  },
  {
    q: 'Bagaimana presensi dicatat?',
    a: 'Saat peserta masuk ke sesi diskusi, waktu masuk dan keluarnya tercatat. Komentar, jawaban polling, dan angkat tangan dihitung sebagai keaktifan. Pengajar bisa mengoreksi status kapan saja, misalnya untuk izin atau kendala sinyal.',
  },
  {
    q: 'Bagaimana nilai akhir dihitung?',
    a: 'Pengajar menentukan bobot tiap komponen, misalnya tugas, keaktifan, UTS, dan UAS. Nilai akhir terhitung dari data yang sudah masuk, lalu bisa diunduh untuk dicetak atau dimasukkan ke sistem sekolah dan kampus.',
  },
  {
    q: 'Bisakah data kelas yang sudah ada dimasukkan?',
    a: 'Bisa. Daftar kelas, pengajar, dan peserta diimpor dari file Excel atau CSV, jadi tidak perlu mengetik satu per satu.',
  },
  {
    q: 'Bagaimana dengan keamanan data?',
    a: 'Data tiap institusi dipisah, dan akses diatur per peran: admin, pengajar, atau peserta. Setiap orang hanya melihat data yang menjadi haknya.',
  },
];
