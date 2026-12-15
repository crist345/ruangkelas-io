/**
 * ISI UTAMA SITUS. Bagian yang paling sering Anda ubah ada di file ini:
 * kontak dan pertanyaan umum (FAQ).
 */

export const site = {
  name: 'RuangKelas.io',
  domain: 'www.ruangkelas.io',
  tagline: 'Semua urusan kelas, selesai di satu tempat.',
  description:
    'Ruang kelas digital untuk dosen dan mahasiswa: kumpul tugas, penilaian dengan rubrik, dan buku nilai yang terhitung otomatis.',
  contact: {
    // GANTI dengan nomor WhatsApp Anda: awali 62, tanpa tanda + dan tanpa angka 0 di depan.
    whatsapp: '6281234567890',
    whatsappTampil: '+62 812-3456-7890',
    // GANTI dengan email Anda.
    email: 'halo@ruangkelas.io',
  },
};

export const faq: { q: string; a: string }[] = [
  {
    q: 'Untuk siapa RuangKelas.io?',
    a: 'Untuk dosen dan mahasiswa. Dosen membuat kelas lalu membagikan kode kelas, mahasiswa bergabung dengan kode itu. Setelah itu tugas, nilai, dan umpan balik berjalan di satu tempat.',
  },
  {
    q: 'Apa bedanya dengan aplikasi kelas yang sudah ada?',
    a: 'Konsep dasarnya sama: kelas, tugas, dan nilai di satu tempat. RuangKelas.io dibuat untuk perkuliahan, jadi penilaian memakai rubrik, catatan ditulis langsung di dokumen mahasiswa, dan buku nilai berbobot bisa diunduh sebagai CSV.',
  },
  {
    q: 'Format berkas apa yang bisa dikumpulkan?',
    a: 'PDF, dokumen Word, presentasi, lembar kerja Excel, CSV, gambar, dan tautan. Batas ukuran berkas ditentukan saat layanan disiapkan untuk kampus Anda.',
  },
  {
    q: 'Bagaimana pemeriksaan kemiripan teks bekerja?',
    a: 'Mahasiswa bisa memeriksa laporannya sebelum mengumpulkan. Sistem membandingkan isinya dengan pengumpulan lain di kelas, lalu menandai bagian yang mirip beserta sumbernya. Hasilnya indikator awal. Keputusan akhir tetap di tangan dosen.',
  },
  {
    q: 'Bisakah mahasiswa mengubah tugas setelah dikumpulkan?',
    a: 'Bisa, selama belum dinilai. Mahasiswa membatalkan pengumpulan, memperbaiki berkas, lalu mengumpulkan lagi. Setelah nilai dikembalikan, hanya dosen yang bisa menariknya untuk diubah.',
  },
  {
    q: 'Bagaimana nilai akhir dihitung?',
    a: 'Dosen menentukan bobot tiap komponen, misalnya tugas, UTS, dan UAS. Buku nilai menghitung nilai sementara dari data yang sudah masuk dan memperbaruinya setiap ada nilai baru. Hasilnya bisa diunduh sebagai CSV untuk dimasukkan ke sistem akademik kampus.',
  },
  {
    q: 'Bisakah daftar mahasiswa dimasukkan sekaligus?',
    a: 'Bisa. Daftar mahasiswa diimpor dari file Excel atau CSV, jadi tidak perlu mengetik satu per satu.',
  },
  {
    q: 'Apakah kelas contoh di halaman ini menyimpan data?',
    a: 'Tidak. Semuanya berjalan di browser Anda dengan nama dan nilai fiktif. Berkas yang Anda pilih tidak diunggah ke mana pun, dan semuanya kembali ke awal saat halaman dimuat ulang.',
  },
  {
    q: 'Bagaimana dengan keamanan data?',
    a: 'Data tiap kampus dipisah, dan akses diatur per peran. Mahasiswa hanya melihat tugas dan nilainya sendiri, sedangkan dosen melihat seluruh kelas yang diampunya.',
  },
];
