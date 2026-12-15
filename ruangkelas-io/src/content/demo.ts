/**
 * Data contoh untuk tiga demo interaktif. Semua nama dan angka fiktif.
 */
import type { Mode } from './site';

/* ---------- Demo 1: silabus dan modul ---------- */

export type Berkas = { nama: string; jenis: 'pdf' | 'slide' | 'video' | 'data' };

export type Pertemuan = {
  no: number;
  judul: string;
  ringkas: string;
  berkas: Berkas[];
  /** Jumlah peserta lain (di luar pengguna demo) yang sudah menyelesaikan materi ini. */
  selesaiLain: number;
};

export const silabus: Record<Mode, { judul: string; items: Pertemuan[] }> = {
  sekolah: {
    judul: 'Silabus Matematika Kelas VIII-B',
    items: [
      {
        no: 1,
        judul: 'Pola bilangan',
        ringkas: 'Mengenali pola pada barisan bilangan dan menyusun aturannya.',
        berkas: [
          { nama: 'Modul 1 Pola bilangan.pdf', jenis: 'pdf' },
          { nama: 'Latihan 1.pdf', jenis: 'pdf' },
        ],
        selesaiLain: 31,
      },
      {
        no: 2,
        judul: 'Relasi dan fungsi',
        ringkas: 'Membedakan relasi dan fungsi, lalu menyajikannya dalam diagram panah.',
        berkas: [
          { nama: 'Modul 2 Relasi dan fungsi.pdf', jenis: 'pdf' },
          { nama: 'Slide pertemuan 2.pptx', jenis: 'slide' },
        ],
        selesaiLain: 30,
      },
      {
        no: 3,
        judul: 'Persamaan garis lurus',
        ringkas: 'Menentukan persamaan garis dari dua titik dan dari gradien.',
        berkas: [
          { nama: 'Modul 3 Persamaan garis.pdf', jenis: 'pdf' },
          { nama: 'Video penjelasan 8 menit', jenis: 'video' },
        ],
        selesaiLain: 28,
      },
      {
        no: 4,
        judul: 'Gradien dan grafik garis',
        ringkas: 'Menghitung gradien dan menggambar grafik garis pada bidang koordinat.',
        berkas: [
          { nama: 'Modul 4 Gradien.pdf', jenis: 'pdf' },
          { nama: 'Slide pertemuan 4.pptx', jenis: 'slide' },
          { nama: 'Video grafik garis 6 menit', jenis: 'video' },
        ],
        selesaiLain: 18,
      },
      {
        no: 5,
        judul: 'Sistem persamaan linear dua variabel',
        ringkas: 'Menyelesaikan SPLDV dengan cara substitusi dan eliminasi.',
        berkas: [
          { nama: 'Modul 5 SPLDV.pdf', jenis: 'pdf' },
          { nama: 'Video substitusi dan eliminasi 9 menit', jenis: 'video' },
        ],
        selesaiLain: 0,
      },
      {
        no: 6,
        judul: 'Teorema Pythagoras',
        ringkas: 'Membuktikan dan memakai teorema pada segitiga siku-siku.',
        berkas: [
          { nama: 'Modul 6 Pythagoras.pdf', jenis: 'pdf' },
          { nama: 'Slide pertemuan 6.pptx', jenis: 'slide' },
        ],
        selesaiLain: 0,
      },
      {
        no: 7,
        judul: 'Penerapan Pythagoras',
        ringkas: 'Menyelesaikan soal cerita tentang jarak dan tinggi.',
        berkas: [
          { nama: 'Modul 7 Penerapan.pdf', jenis: 'pdf' },
          { nama: 'Latihan soal cerita.pdf', jenis: 'pdf' },
        ],
        selesaiLain: 0,
      },
      {
        no: 8,
        judul: 'Ulangan tengah semester',
        ringkas: 'Kisi-kisi dan latihan soal untuk persiapan.',
        berkas: [
          { nama: 'Kisi-kisi UTS.pdf', jenis: 'pdf' },
          { nama: 'Latihan soal UTS.pdf', jenis: 'pdf' },
        ],
        selesaiLain: 0,
      },
    ],
  },
  kampus: {
    judul: 'Silabus Pengantar Statistika TI-3B',
    items: [
      {
        no: 1,
        judul: 'Pengantar data dan skala pengukuran',
        ringkas: 'Jenis data, populasi, sampel, dan skala nominal sampai rasio.',
        berkas: [
          { nama: 'Bab 1 Pengantar data.pdf', jenis: 'pdf' },
          { nama: 'Slide kuliah 1.pptx', jenis: 'slide' },
        ],
        selesaiLain: 35,
      },
      {
        no: 2,
        judul: 'Statistika deskriptif',
        ringkas: 'Ukuran pemusatan dan penyebaran, serta penyajian data.',
        berkas: [
          { nama: 'Bab 2 Statistika deskriptif.pdf', jenis: 'pdf' },
          { nama: 'Dataset latihan.csv', jenis: 'data' },
        ],
        selesaiLain: 33,
      },
      {
        no: 3,
        judul: 'Peluang dasar',
        ringkas: 'Ruang sampel, kejadian, serta aturan penjumlahan dan perkalian.',
        berkas: [
          { nama: 'Bab 3 Peluang dasar.pdf', jenis: 'pdf' },
          { nama: 'Rekaman kuliah 52 menit', jenis: 'video' },
        ],
        selesaiLain: 31,
      },
      {
        no: 4,
        judul: 'Distribusi peluang diskret',
        ringkas: 'Distribusi binomial dan Poisson beserta penerapannya.',
        berkas: [
          { nama: 'Bab 4 Distribusi diskret.pdf', jenis: 'pdf' },
          { nama: 'Slide kuliah 4.pptx', jenis: 'slide' },
          { nama: 'Dataset latihan.csv', jenis: 'data' },
        ],
        selesaiLain: 21,
      },
      {
        no: 5,
        judul: 'Distribusi normal',
        ringkas: 'Kurva normal, nilai Z, dan menghitung peluang dari tabel.',
        berkas: [
          { nama: 'Bab 5 Distribusi normal.pdf', jenis: 'pdf' },
          { nama: 'Tabel Z.pdf', jenis: 'pdf' },
        ],
        selesaiLain: 0,
      },
      {
        no: 6,
        judul: 'Distribusi sampling',
        ringkas: 'Teorema limit pusat dan sebaran rata-rata sampel.',
        berkas: [
          { nama: 'Bab 6 Distribusi sampling.pdf', jenis: 'pdf' },
          { nama: 'Slide kuliah 6.pptx', jenis: 'slide' },
        ],
        selesaiLain: 0,
      },
      {
        no: 7,
        judul: 'Estimasi interval',
        ringkas: 'Selang kepercayaan untuk rata-rata dan proporsi.',
        berkas: [
          { nama: 'Bab 7 Estimasi interval.pdf', jenis: 'pdf' },
          { nama: 'Dataset latihan.csv', jenis: 'data' },
        ],
        selesaiLain: 0,
      },
      {
        no: 8,
        judul: 'Ujian tengah semester',
        ringkas: 'Kisi-kisi, contoh soal, dan aturan pelaksanaan.',
        berkas: [
          { nama: 'Kisi-kisi UTS.pdf', jenis: 'pdf' },
          { nama: 'Contoh soal UTS.pdf', jenis: 'pdf' },
        ],
        selesaiLain: 0,
      },
    ],
  },
};

/* ---------- Demo 2: tugas, rubrik, umpan balik ---------- */

export type Potongan = { t: string; id?: string };

export type Tanda = {
  id: string;
  jenis: 'catatan' | 'mirip';
  komentar: string;
  mirip?: { persen: number; sumber: string };
};

export type TugasData = {
  berkas: string;
  judul: string;
  penulis: string;
  info: string;
  paragraf: Potongan[][];
  tanda: Tanda[];
};

export const tugas: Record<Mode, TugasData> = {
  sekolah: {
    berkas: 'Esai Gawai dan Konsentrasi.docx',
    judul: 'Gawai di Kelas: Teman atau Penghambat Belajar?',
    penulis: 'Nadia Putri',
    info: 'Bahasa Indonesia, Kelas XI IPS 2',
    paragraf: [
      [
        { t: 'Gawai kini hadir di hampir setiap kelas. Banyak siswa memeriksa ponselnya ' },
        { t: 'rata-rata dua puluh kali per hari', id: 'c1' },
        { t: ', sehingga perhatian mereka sering terputus saat guru menjelaskan.' },
      ],
      [
        { t: 'Menurut saya, sekolah perlu membuat aturan penggunaan gawai yang jelas. ' },
        {
          t: 'Aturan itu harus disusun bersama siswa agar mereka merasa ikut memiliki dan tidak sekadar dilarang.',
          id: 'm1',
        },
      ],
      [
        { t: 'Kesimpulannya, ' },
        { t: 'gawai bukan musuh pembelajaran', id: 'c2' },
        { t: '. Yang perlu dikelola adalah waktu dan tujuan pemakaiannya.' },
      ],
    ],
    tanda: [
      { id: 'c1', jenis: 'catatan', komentar: 'Angka ini dari mana? Tambahkan sumbernya.' },
      {
        id: 'm1',
        jenis: 'mirip',
        komentar: '',
        mirip: { persen: 64, sumber: 'tugas Rizky Ananda (Kelas XI IPS 2)' },
      },
      { id: 'c2', jenis: 'catatan', komentar: 'Kesimpulan yang tegas. Bagus!' },
    ],
  },
  kampus: {
    berkas: 'Laporan Korelasi Jam Belajar dan IPK.docx',
    judul: 'Hubungan Jam Belajar Mingguan dan IPK Mahasiswa TI-3B',
    penulis: 'Nadia Putri',
    info: 'Pengantar Statistika, TI-3B',
    paragraf: [
      [
        {
          t: 'Penelitian ini menganalisis hubungan antara jam belajar mingguan dan IPK pada 36 mahasiswa TI-3B. Koefisien korelasi Pearson yang diperoleh sebesar ',
        },
        { t: '0,62', id: 'c1' },
        { t: '.' },
      ],
      [
        { t: 'Hasil ini menunjukkan bahwa ' },
        {
          t: 'mahasiswa yang belajar lebih lama cenderung memiliki IPK lebih tinggi, tetapi korelasi tidak berarti hubungan sebab-akibat.',
          id: 'm1',
        },
      ],
      [
        { t: 'Penelitian lanjutan perlu ' },
        { t: 'mengendalikan variabel lain', id: 'c2' },
        { t: ', seperti beban SKS dan tingkat kehadiran.' },
      ],
    ],
    tanda: [
      { id: 'c1', jenis: 'catatan', komentar: 'Sertakan uji signifikansi (nilai p) dan ukuran sampel.' },
      {
        id: 'm1',
        jenis: 'mirip',
        komentar: '',
        mirip: { persen: 58, sumber: 'laporan Bagas Prakoso (TI-3B)' },
      },
      { id: 'c2', jenis: 'catatan', komentar: 'Usulan lanjutan yang relevan.' },
    ],
  },
};

export const rubrik = [
  {
    nama: 'Isi dan analisis',
    bobot: 40,
    deskriptor: [
      'Analisis belum menjawab pertanyaan.',
      'Analisis menjawab sebagian, kurang mendalam.',
      'Analisis menjawab pertanyaan dengan alasan yang jelas.',
      'Analisis mendalam dan menawarkan sudut pandang baru.',
    ],
  },
  {
    nama: 'Struktur dan argumentasi',
    bobot: 25,
    deskriptor: [
      'Alur sulit diikuti.',
      'Alur ada, tetapi transisi lemah.',
      'Alur runtut dan transisi jelas.',
      'Alur sangat runtut dan meyakinkan.',
    ],
  },
  {
    nama: 'Penggunaan sumber',
    bobot: 20,
    deskriptor: [
      'Tanpa rujukan.',
      'Rujukan sedikit atau kurang jelas.',
      'Rujukan cukup dan relevan.',
      'Rujukan beragam dan dikutip dengan tepat.',
    ],
  },
  {
    nama: 'Bahasa dan tata tulis',
    bobot: 15,
    deskriptor: [
      'Banyak kesalahan yang menyulitkan pemahaman.',
      'Beberapa kesalahan.',
      'Sedikit kesalahan.',
      'Hampir tanpa kesalahan.',
    ],
  },
];

/* ---------- Demo 3: presensi dan keaktifan ---------- */

export const sesiJudul: Record<Mode, string> = {
  sekolah: 'Diskusi pertemuan 4: Gradien dan grafik garis',
  kampus: 'Diskusi pertemuan 4: Distribusi peluang diskret',
};

export type PesertaSesi = {
  nama: string;
  /** Menit ke berapa masuk sesi. null berarti tidak masuk. */
  masuk: number | null;
  /** Kehadiran dari 7 pertemuan sebelumnya. */
  hadirLalu: number;
  /** Rata-rata partisipasi (0 sampai 100) di 7 pertemuan sebelumnya. */
  partLalu: number;
  tugas: number;
  uts: number;
};

export const pesertaSesi: PesertaSesi[] = [
  { nama: 'Nadia Putri', masuk: 0, hadirLalu: 7, partLalu: 88, tugas: 84, uts: 82 },
  { nama: 'Rizky Ananda', masuk: 1, hadirLalu: 7, partLalu: 72, tugas: 78, uts: 75 },
  { nama: 'Salsabila Nur', masuk: 2, hadirLalu: 6, partLalu: 80, tugas: 88, uts: 90 },
  { nama: 'Bima Prakoso', masuk: 5, hadirLalu: 5, partLalu: 55, tugas: 72, uts: 68 },
  { nama: 'Citra Dewi', masuk: 3, hadirLalu: 7, partLalu: 90, tugas: 91, uts: 94 },
  { nama: 'Dimas Saputra', masuk: 22, hadirLalu: 6, partLalu: 60, tugas: 70, uts: 72 },
  { nama: 'Eka Lestari', masuk: 8, hadirLalu: 6, partLalu: 75, tugas: 82, uts: 80 },
  { nama: 'Farhan Hakim', masuk: null, hadirLalu: 4, partLalu: 40, tugas: 65, uts: 60 },
];

/** Aktivitas selama sesi: menit, indeks peserta, jenis aksi. */
export const aksiSesi: { m: number; i: number; aksi: string }[] = [
  { m: 4, i: 0, aksi: 'menjawab polling' },
  { m: 6, i: 2, aksi: 'mengirim komentar' },
  { m: 9, i: 1, aksi: 'mengangkat tangan' },
  { m: 11, i: 0, aksi: 'menjawab pertanyaan' },
  { m: 14, i: 4, aksi: 'mengirim komentar' },
  { m: 17, i: 6, aksi: 'menjawab polling' },
  { m: 19, i: 3, aksi: 'mengirim komentar' },
  { m: 25, i: 2, aksi: 'menjawab pertanyaan' },
  { m: 28, i: 5, aksi: 'mengirim komentar' },
  { m: 33, i: 0, aksi: 'mengangkat tangan' },
  { m: 38, i: 4, aksi: 'menjawab polling' },
  { m: 41, i: 1, aksi: 'mengirim komentar' },
  { m: 47, i: 2, aksi: 'mengirim komentar' },
  { m: 52, i: 6, aksi: 'mengangkat tangan' },
  { m: 58, i: 0, aksi: 'menjawab pertanyaan' },
  { m: 63, i: 3, aksi: 'menjawab polling' },
  { m: 70, i: 4, aksi: 'mengirim komentar' },
  { m: 76, i: 5, aksi: 'menjawab polling' },
  { m: 83, i: 2, aksi: 'mengangkat tangan' },
  { m: 86, i: 0, aksi: 'mengirim komentar' },
];
