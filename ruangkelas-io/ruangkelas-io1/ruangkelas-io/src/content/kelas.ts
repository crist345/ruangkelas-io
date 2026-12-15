/**
 * Data kelas contoh yang dipakai di seluruh demo. Semua nama, nilai, dan berkas fiktif.
 * Kelas ini nyata dalam arti satu keadaan dipakai bersama: yang dilakukan mahasiswa
 * langsung terlihat oleh dosen, dan sebaliknya.
 */

export type Peran = 'mahasiswa' | 'dosen';

export const kelas = {
  nama: 'Pengantar Statistika',
  kode: 'TI-3B',
  semester: 'Semester ganjil',
  dosen: 'Dr. Ratna Wulandari, M.Stat.',
  dosenSingkat: 'Bu Ratna',
  kodeGabung: 'k7x2mq',
};

/* ---------- Mahasiswa ---------- */

export type Mhs = { id: string; nama: string; nim: string };

const nama = [
  'Alya Putri', 'Bagas Prakoso', 'Citra Dewi', 'Dimas Saputra', 'Eka Lestari', 'Farhan Hakim',
  'Gita Maharani', 'Hafiz Ramadhan', 'Indah Permata', 'Joko Santoso', 'Kirana Sari', 'Luthfi Mahendra',
  'Maya Anggraini', 'Nadia Putri', 'Okta Firmansyah', 'Putu Ayu Lestari', 'Qori Aulia', 'Rizky Ananda',
  'Salsabila Nur', 'Taufik Hidayat', 'Umi Kalsum', 'Vina Oktaviani', 'Wahyu Nugroho', 'Yoga Pratama',
  'Zahra Amelia', 'Andi Mappaseng', 'Bayu Setiawan', 'Cindy Wijaya', 'Dewi Sartika', 'Erlangga Putra',
  'Fitri Handayani', 'Gilang Ramadhan', 'Hesti Purwanti', 'Irfan Maulana', 'Jessica Tan', 'Kevin Halim',
];

/** Mahasiswa pertama adalah "Anda" di tampilan mahasiswa. */
export const SAYA = 'alya';

export const mahasiswa: Mhs[] = nama.map((n, i) => ({
  id: i === 0 ? SAYA : `m${i + 1}`,
  nama: n,
  nim: `2307110${String(i + 1).padStart(3, '0')}`,
}));

export const namaDari = (id: string) => mahasiswa.find((m) => m.id === id)?.nama ?? '';

/* ---------- Rubrik dan nilai ---------- */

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
    nama: 'Struktur laporan',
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

export const skorDariLevel = (level: number[]) =>
  Math.round(rubrik.reduce((jumlah, r, i) => jumlah + (r.bobot * (level[i] ?? 0)) / 4, 0));

export const predikat = (s: number) =>
  s >= 85 ? 'Sangat baik' : s >= 70 ? 'Baik' : s >= 55 ? 'Cukup' : 'Perlu bimbingan';

export const mutu = (n: number) =>
  n >= 85 ? 'A' : n >= 80 ? 'A-' : n >= 75 ? 'B+' : n >= 70 ? 'B' : n >= 65 ? 'B-' : n >= 60 ? 'C+' : n >= 55 ? 'C' : n >= 40 ? 'D' : 'E';

export type Bobot = { tugas: number; uts: number; uas: number };
export const bobotAwal: Bobot = { tugas: 40, uts: 25, uas: 35 };

/* ---------- Tugas ---------- */

export type Tugas = {
  id: string;
  no: number;
  judul: string;
  ringkas: string;
  poin: number;
  tenggat: string;
  petunjuk: string;
  lampiran: string[];
  /** Pratinjau dokumen dengan catatan tersedia (hanya Tugas 3 di demo). */
  dokumen: boolean;
  /** Dinilai dengan rubrik. Jika tidak, hanya angka. */
  rubrik: boolean;
};

export const tugasAwal: Tugas[] = [
  {
    id: 't1',
    no: 1,
    judul: 'Statistika deskriptif',
    ringkas: 'Hitung ukuran pemusatan dan penyebaran dari data survei kelas.',
    poin: 100,
    tenggat: 'Sudah lewat',
    petunjuk: 'Hitung rata-rata, median, dan simpangan baku dari data survei, lalu sajikan dalam histogram.',
    lampiran: ['data-survei-kelas.csv'],
    dokumen: false,
    rubrik: false,
  },
  {
    id: 't2',
    no: 2,
    judul: 'Peluang dasar',
    ringkas: 'Soal peluang dengan aturan penjumlahan dan perkalian.',
    poin: 100,
    tenggat: 'Sudah lewat',
    petunjuk: 'Kerjakan lima soal peluang pada lampiran dan tuliskan langkah penyelesaiannya.',
    lampiran: ['Soal peluang dasar.pdf'],
    dokumen: false,
    rubrik: false,
  },
  {
    id: 't3',
    no: 3,
    judul: 'Hubungan jam belajar dan IPK',
    ringkas: 'Analisis korelasi dari data survei, ditulis sebagai laporan singkat.',
    poin: 100,
    tenggat: 'Jumat, 23.59',
    petunjuk:
      'Gunakan data survei pada lampiran. Hitung koefisien korelasi Pearson antara jam belajar mingguan dan IPK, lalu tulis laporan 2 sampai 3 halaman: pendahuluan, hasil, dan interpretasi. Cantumkan minimal dua rujukan.',
    lampiran: ['data-jam-belajar-ti3b.csv', 'Templat laporan.docx'],
    dokumen: true,
    rubrik: true,
  },
];

/* ---------- Pengumpulan dan penilaian ---------- */

export type Berkas = { nama: string; ukuran: string };

export type HasilNilai = {
  skor: number;
  level?: number[];
  umpan: string;
  catatan?: Record<string, string>;
};

export type Pengumpulan = {
  status: 'belum' | 'diserahkan' | 'dinilai';
  berkas?: Berkas;
  waktu?: string;
  /** Kemiripan teks keseluruhan, dalam persen. */
  mirip?: number;
  nilai?: HasilNilai;
};

export type PengumpulanSemua = Record<string, Record<string, Pengumpulan>>;

/** Angka acak yang selalu sama untuk masukan yang sama, supaya tampilan server dan browser identik. */
function acak(i: number, garam: number) {
  let x = Math.imul(i + 1, 374761393) + Math.imul(garam, 668265263);
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

const antara = (i: number, garam: number, min: number, maks: number) =>
  Math.round(min + acak(i, garam) * (maks - min));

const dinilaiT3 = new Set([1, 2, 4, 7, 10, 13, 17, 20]);
const diserahkanT3 = new Set([3, 5, 8, 9, 11, 12, 14, 15, 18, 19, 22, 24, 27, 30]);

const umpanAcak = [
  'Analisis sudah menjawab pertanyaan. Rapikan transisi antarparagraf.',
  'Perhitungan tepat. Interpretasi bisa dibuat lebih tegas.',
  'Laporan runtut. Tambahkan satu rujukan lagi.',
  'Bagus. Sertakan nilai p supaya kesimpulannya lebih kuat.',
];

const jamKumpul = ['Kemarin 19.20', 'Kemarin 21.05', 'Hari ini 07.48', 'Hari ini 09.12', 'Kemarin 16.31', 'Hari ini 10.40'];

export const nilaiUts: Record<string, number> = Object.fromEntries(
  mahasiswa.map((m, i) => [m.id, m.id === SAYA ? 82 : antara(i, 3, 60, 97)]),
);

export function seedPengumpulan(): PengumpulanSemua {
  const hasil: PengumpulanSemua = { t1: {}, t2: {}, t3: {} };

  mahasiswa.forEach((m, i) => {
    const s1 = m.id === SAYA ? 86 : antara(i, 1, 64, 98);
    const s2 = m.id === SAYA ? 90 : antara(i, 2, 62, 98);
    hasil.t1[m.id] = {
      status: 'dinilai',
      berkas: { nama: `Tugas 1 - ${m.nama}.xlsx`, ukuran: '0,4 MB' },
      waktu: 'Tepat waktu',
      mirip: antara(i, 9, 3, 11),
      nilai: {
        skor: s1,
        umpan: m.id === SAYA ? 'Perhitungan benar. Tambahkan interpretasi pada histogram.' : 'Perhitungan sudah benar.',
      },
    };
    hasil.t2[m.id] = {
      status: 'dinilai',
      berkas: { nama: `Tugas 2 - ${m.nama}.pdf`, ukuran: '0,9 MB' },
      waktu: 'Tepat waktu',
      mirip: antara(i, 8, 3, 11),
      nilai: {
        skor: s2,
        umpan: m.id === SAYA ? 'Penggunaan aturan peluang sudah tepat.' : 'Langkah penyelesaian jelas.',
      },
    };

    if (m.id === SAYA) {
      hasil.t3[m.id] = { status: 'belum' };
    } else if (dinilaiT3.has(i)) {
      const level = [0, 1, 2, 3].map((k) => antara(i, 20 + k, 2, 4));
      hasil.t3[m.id] = {
        status: 'dinilai',
        berkas: { nama: `Laporan Tugas 3 - ${m.nama}.pdf`, ukuran: `${(0.8 + acak(i, 4) * 1.6).toFixed(1).replace('.', ',')} MB` },
        waktu: jamKumpul[i % jamKumpul.length],
        mirip: antara(i, 6, 4, 14),
        nilai: { skor: skorDariLevel(level), level, umpan: umpanAcak[i % umpanAcak.length] ?? '', catatan: {} },
      };
    } else if (diserahkanT3.has(i)) {
      hasil.t3[m.id] = {
        status: 'diserahkan',
        berkas: { nama: `Laporan Tugas 3 - ${m.nama}.pdf`, ukuran: `${(0.8 + acak(i, 4) * 1.6).toFixed(1).replace('.', ',')} MB` },
        waktu: jamKumpul[i % jamKumpul.length],
        mirip: m.id === 'm2' ? 9 : antara(i, 6, 4, 14),
      };
    } else {
      hasil.t3[m.id] = { status: 'belum' };
    }
  });

  return hasil;
}

/* ---------- Dokumen Tugas 3 dan catatannya ---------- */

export type Potongan = { t: string; id?: string };

export type Tanda = {
  id: string;
  jenis: 'catatan' | 'mirip';
  komentar: string;
  mirip?: { persen: number; sumber: string };
};

export type DokumenTugas = {
  judul: string;
  paragraf: Potongan[][];
  tanda: Tanda[];
};

const kalimatKedua = [
  'korelasi positif yang sedang antara jam belajar dan IPK, meski tidak berarti hubungan sebab-akibat.',
  'jam belajar yang lebih panjang berjalan beriringan dengan IPK yang lebih tinggi pada sampel ini.',
  'kebiasaan belajar yang teratur tampak berkaitan dengan capaian IPK, dengan catatan sampelnya kecil.',
];

const kalimatSama =
  'mahasiswa yang belajar lebih lama cenderung memiliki IPK lebih tinggi, tetapi korelasi tidak berarti hubungan sebab-akibat.';

export function dokumenDari(m: Mhs): DokumenTugas {
  const i = mahasiswa.findIndex((x) => x.id === m.id);
  const alya = m.id === SAYA;
  const r = alya ? '0,62' : `0,${antara(i, 7, 41, 79)}`;
  const mirip = alya || m.id === 'm2';
  const judul = 'Hubungan Jam Belajar Mingguan dan IPK Mahasiswa TI-3B';

  const p2: Potongan[] = mirip
    ? [{ t: 'Hasil ini menunjukkan bahwa ' }, { t: kalimatSama, id: alya ? 'm1' : undefined }]
    : [{ t: 'Hasil ini menunjukkan ' }, { t: kalimatSecond(i) }];

  const tanda: Tanda[] = [
    { id: 'c1', jenis: 'catatan', komentar: alya ? 'Sertakan uji signifikansi (nilai p) dan ukuran sampel.' : '' },
    { id: 'c2', jenis: 'catatan', komentar: alya ? 'Usulan lanjutan yang relevan.' : '' },
  ];
  if (alya) {
    tanda.splice(1, 0, {
      id: 'm1',
      jenis: 'mirip',
      komentar: '',
      mirip: { persen: 58, sumber: 'laporan Bagas Prakoso (TI-3B)' },
    });
  }

  return {
    judul,
    paragraf: [
      [
        {
          t: 'Penelitian ini menganalisis hubungan antara jam belajar mingguan dan IPK pada 36 mahasiswa TI-3B. Koefisien korelasi Pearson yang diperoleh sebesar ',
        },
        { t: r, id: 'c1' },
        { t: '.' },
      ],
      p2,
      [
        { t: 'Penelitian lanjutan perlu ' },
        { t: 'mengendalikan variabel lain', id: 'c2' },
        { t: ', seperti beban SKS dan tingkat kehadiran.' },
      ],
    ],
    tanda,
  };
}

function kalimatSecond(i: number) {
  return kalimatKedua[i % kalimatKedua.length] ?? kalimatKedua[0] ?? '';
}

/* ---------- Forum ---------- */

export type Komentar = { penulis: string; isi: string };
export type Pos = {
  id: string;
  penulis: string;
  dosen: boolean;
  waktu: string;
  isi: string;
  lampiran?: string;
  komentar: Komentar[];
};

export const posAwal: Pos[] = [
  {
    id: 'p1',
    penulis: kelas.dosen,
    dosen: true,
    waktu: 'Hari ini',
    isi: 'Tugas 3 sudah dibuka. Data survei ada di lampiran tugas. Kumpulkan sebelum Jumat pukul 23.59, dan cek kemiripan teks sebelum menekan Kumpulkan.',
    komentar: [
      { penulis: 'Rizky Ananda', isi: 'Bu, laporan boleh dikumpulkan dalam bentuk PDF?' },
      { penulis: kelas.dosen, isi: 'Boleh. PDF atau DOCX, keduanya diterima.' },
    ],
  },
  {
    id: 'p2',
    penulis: kelas.dosen,
    dosen: true,
    waktu: 'Kemarin',
    isi: 'Nilai UTS sudah masuk. Lihat di tab Nilai. Yang ingin membahas jawabannya, temui saya setelah kuliah hari Kamis.',
    komentar: [],
  },
  {
    id: 'p3',
    penulis: kelas.dosen,
    dosen: true,
    waktu: 'Senin lalu',
    isi: 'Slide distribusi sampling dan contoh soalnya ada di lampiran. Bacalah sebelum kuliah berikutnya.',
    lampiran: 'Slide kuliah 6.pptx',
    komentar: [{ penulis: 'Citra Dewi', isi: 'Terima kasih, Bu.' }],
  },
];
