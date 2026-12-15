'use client';

import { BookOpen, Building2, Presentation } from 'lucide-react';
import { useMode } from './ModeProvider';
import { Container, H2 } from './ui';

export function Roles() {
  const { v } = useMode();

  const peran = [
    {
      Ikon: Presentation,
      judul: v.pengajar,
      poin: [
        'Membuat kelas dan membagikan kode kelas',
        'Menyusun silabus dan membuka materi tiap minggu',
        'Menilai tugas dengan rubrik dan menulis komentar di dokumen',
        `Melihat presensi dan keaktifan seluruh ${v.pesertaKecil}`,
      ],
    },
    {
      Ikon: BookOpen,
      judul: v.peserta,
      poin: [
        'Bergabung ke kelas dengan kode dari ' + v.pengajarKecil,
        'Melihat jadwal dan materi dari HP',
        'Mengumpulkan tugas sebelum tenggat',
        'Memantau nilai dan kehadiran sendiri',
      ],
    },
    {
      Ikon: Building2,
      judul: v.admin,
      poin: [
        'Mengelola kelas, akun, dan impor data',
        'Memantau ketuntasan silabus di semua kelas',
        `Mengunduh laporan nilai akhir untuk ${v.laporan}`,
        'Mengatur siapa boleh melihat apa',
      ],
    },
  ];

  return (
    <section id="peran" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <H2>Setiap orang hanya melihat bagiannya.</H2>
          <p className="mt-4 text-lg text-navy-700">
            Akses diatur per peran, jadi tampilan dan datanya sesuai dengan tugas masing-masing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-navy-100">
          {peran.map(({ Ikon, judul, poin }) => (
            <div key={judul} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <div className="flex min-h-[3.5rem] items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-navy-900 text-sun-400">
                  <Ikon className="size-5" aria-hidden />
                </span>
                <h3 className="text-xl font-semibold leading-snug">{judul}</h3>
              </div>
              <ul className="mt-5 space-y-3 text-[15px] text-navy-800">
                {poin.map((p) => (
                  <li key={p} className="border-t border-navy-100 pt-3">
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
