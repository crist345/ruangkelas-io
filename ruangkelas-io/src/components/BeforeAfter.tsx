'use client';

import { useMode } from './ModeProvider';
import { Container, H2 } from './ui';

export function BeforeAfter() {
  const { v } = useMode();

  const baris = [
    {
      aspek: 'Menyusun silabus',
      sebelum: 'File Word atau PDF dibagikan satu per satu lewat grup.',
      sesudah: `Satu jadwal pertemuan. Pembaruan langsung terlihat oleh semua ${v.pesertaKecil}.`,
    },
    {
      aspek: 'Mengumpulkan tugas',
      sebelum: 'Dikirim lewat WhatsApp dan email, mudah terlewat.',
      sesudah: 'Dikumpulkan di satu tempat, dengan tenggat dan status yang jelas.',
    },
    {
      aspek: 'Memeriksa tugas',
      sebelum: 'Komentar ditulis di kertas atau di chat yang terpisah.',
      sesudah: `Nilai dan komentar langsung di dokumen ${v.pesertaKecil}.`,
    },
    {
      aspek: 'Mencatat presensi',
      sebelum: 'Buku absen, direkap manual di akhir semester.',
      sesudah: 'Tercatat otomatis saat sesi diskusi berlangsung.',
    },
    {
      aspek: 'Menyusun nilai akhir',
      sebelum: 'Menyalin angka dari beberapa file ke satu spreadsheet.',
      sesudah: `Dihitung dari bobot yang ${v.pengajarKecil} tentukan, siap dicetak sebagai ${v.laporan}.`,
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <H2>Urusan kelas biasanya tersebar di lima tempat.</H2>
          <p className="mt-4 text-lg text-navy-700">
            Silabus di satu file, tugas di chat, absen di buku, nilai di spreadsheet. RuangKelas.io mengumpulkan semuanya
            agar waktu {v.pengajarKecil} kembali ke mengajar.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-navy-100">
          <div className="hidden border-b border-navy-100 text-sm font-semibold md:grid md:grid-cols-[200px_1fr_1fr]">
            <div className="bg-navy-50 px-6 py-3" />
            <div className="bg-navy-50 px-6 py-3 text-navy-600">Biasanya</div>
            <div className="bg-sun-100 px-6 py-3 text-navy-950">Dengan RuangKelas.io</div>
          </div>

          {baris.map((b) => (
            <div
              key={b.aspek}
              className="grid grid-cols-1 border-b border-navy-100 last:border-b-0 md:grid-cols-[200px_1fr_1fr]"
            >
              <h3 className="px-6 pt-5 font-display text-lg font-semibold md:py-5">{b.aspek}</h3>
              <p className="px-6 pt-1 text-navy-600 md:py-5 md:pt-5">
                <span className="mb-0.5 block text-xs font-semibold text-navy-500 md:hidden">Biasanya</span>
                {b.sebelum}
              </p>
              <p className="px-6 pb-5 pt-3 md:bg-sun-50 md:py-5">
                <span className="mb-0.5 block text-xs font-semibold text-sun-700 md:hidden">Dengan RuangKelas.io</span>
                {b.sesudah}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
