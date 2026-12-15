'use client';

import { useMode } from './ModeProvider';
import { Container, H2 } from './ui';

export function Steps() {
  const { v } = useMode();

  const langkah = [
    {
      judul: 'Buat kelas dan bagikan kodenya',
      isi: `Kelas jadi dalam satu menit. ${v.peserta} bergabung dengan kode kelas, atau daftar namanya diimpor dari Excel.`,
    },
    {
      judul: 'Susun silabus dan tugas',
      isi: `Isi jadwal pertemuan, unggah modul, dan siapkan rubrik. ${v.pengajar} bisa menyalin kelas dari semester lalu.`,
    },
    {
      judul: 'Jalankan kelas',
      isi: `Presensi, penilaian, dan rekap berjalan di dalam kelas, sampai nilai akhir siap masuk ke ${v.laporan}.`,
    },
  ];

  return (
    <section id="mulai" className="on-dark bg-navy-900 py-20 text-white ruled-dark lg:py-28">
      <Container>
        <H2 className="max-w-3xl">Dari kelas kosong ke {v.laporan} dalam tiga langkah.</H2>

        <ol className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {langkah.map((l, i) => (
            <li key={l.judul}>
              <div className="flex items-center gap-4">
                <span className="font-display text-6xl font-semibold leading-none text-sun-400">{i + 1}</span>
                {i < langkah.length - 1 && <span aria-hidden className="hidden h-px flex-1 bg-white/25 md:block" />}
              </div>
              <h3 className="mt-5 text-xl font-semibold">{l.judul}</h3>
              <p className="mt-2 max-w-sm text-navy-100">{l.isi}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
