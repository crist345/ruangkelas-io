import { BookOpenCheck, GraduationCap } from 'lucide-react';
import { Container, H2 } from './ui';

const kolom = [
  {
    Ikon: GraduationCap,
    judul: 'Untuk mahasiswa',
    ringkas: 'Tidak perlu lagi menanyakan tenggat atau nilai di grup chat.',
    poin: [
      'Semua tugas dan tenggatnya dalam satu daftar',
      'Kumpulkan dari HP, status langsung terlihat',
      'Periksa kemiripan teks sebelum mengumpulkan',
      'Nilai, rubrik, dan catatan dosen di tugas yang sama',
      'Nilai sementara mata kuliah selalu bisa dilihat',
    ],
  },
  {
    Ikon: BookOpenCheck,
    judul: 'Untuk dosen',
    ringkas: 'Menilai puluhan laporan tanpa membuka puluhan lampiran email.',
    poin: [
      'Pengumpulan tugas masuk ke satu daftar per kelas',
      'Rubrik dan catatan langsung di dokumen mahasiswa',
      'Pengingat untuk yang belum mengumpulkan',
      'Buku nilai berbobot yang terhitung otomatis',
      'Unduh CSV untuk sistem akademik kampus',
    ],
  },
];

export function Peran() {
  return (
    <section id="peran" className="bg-paper py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <H2>Dua sisi, satu kelas.</H2>
          <p className="mt-4 text-lg text-navy-700">
            Dosen dan mahasiswa melihat hal yang sama dari sisi masing-masing, jadi tidak ada lagi versi berkas yang berbeda.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {kolom.map(({ Ikon, judul, ringkas, poin }) => (
            <div key={judul} className="rounded-2xl border border-navy-100 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-sun-400">
                  <Ikon className="size-6" aria-hidden />
                </span>
                <h3 className="text-[1.45rem] font-semibold">{judul}</h3>
              </div>
              <p className="mt-4 text-navy-700">{ringkas}</p>
              <ul className="mt-5 divide-y divide-navy-100 border-t border-navy-100">
                {poin.map((p) => (
                  <li key={p} className="py-3 text-[15px] text-navy-900">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
