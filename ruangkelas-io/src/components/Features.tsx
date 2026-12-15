'use client';

import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { useMode } from './ModeProvider';
import { ModeToggle } from './ModeToggle';
import { Container, H2 } from './ui';
import { PresensiDemo } from './demos/PresensiDemo';
import { SilabusDemo } from './demos/SilabusDemo';
import { TugasDemo } from './demos/TugasDemo';

function Fitur({
  id,
  judul,
  teks,
  poin,
  balik = false,
  children,
}: {
  id: string;
  judul: string;
  teks: string;
  poin: string[];
  balik?: boolean;
  children: ReactNode;
}) {
  return (
    <div id={id} className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-4 lg:sticky lg:top-28 ${balik ? 'lg:order-2' : ''}`}>
        <h3 className="text-[length:clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-tight">{judul}</h3>
        <p className="mt-3 text-navy-700">{teks}</p>
        <ul className="mt-6 space-y-3">
          {poin.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] text-navy-800">
              <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-navy-900 text-white">
                <Check className="size-3" aria-hidden />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={`lg:col-span-8 ${balik ? 'lg:order-1' : ''}`}>{children}</div>
    </div>
  );
}

export function Features() {
  const { v } = useMode();

  return (
    <section id="fitur" className="bg-paper py-20 lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <H2>Tiga pekerjaan {v.pengajarKecil} yang paling menyita waktu, kini dirapikan.</H2>
          <p className="mt-4 text-lg text-navy-700">
            Semua yang ada di bawah ini bisa diklik. Pilih contoh untuk sekolah atau kampus, lalu coba sendiri.
          </p>
          <div className="mt-6">
            <ModeToggle tone="light" />
          </div>
        </div>

        <div className="mt-16 space-y-24 lg:space-y-32">
          <Fitur
            id="fitur-silabus"
            judul="Silabus dan modul dalam satu jadwal"
            teks={`${v.pengajar} menyusun jadwal pertemuan mingguan, mengunggah modul bacaan, lalu melihat sendiri siapa yang sudah membuka materi.`}
            poin={[
              'Susun jadwal pertemuan mingguan dan buka materi bertahap',
              'Unggah modul bacaan, slide, dan video di setiap pertemuan',
              `Progres materi tiap ${v.pesertaKecil} terlacak otomatis`,
              `Kirim pengingat ke ${v.pesertaKecil} yang belum membuka materi`,
            ]}
          >
            <SilabusDemo />
          </Fitur>

          <Fitur
            id="fitur-tugas"
            judul="Tugas dengan rubrik, nilai di dokumen"
            teks={`${v.peserta} mengumpulkan tugas dalam berbagai format. ${v.pengajar} menilai dengan rubrik dan menulis umpan balik langsung di dokumennya.`}
            poin={[
              'Terima PDF, Word, presentasi, gambar, dan tautan',
              'Pemeriksaan kemiripan teks dasar sebagai indikator awal',
              'Rubrik dengan bobot yang bisa diatur, nilai terhitung otomatis',
              'Komentar muncul tepat di bagian yang dinilai',
            ]}
            balik
          >
            <TugasDemo />
          </Fitur>

          <Fitur
            id="fitur-presensi"
            judul="Presensi tercatat saat sesi berlangsung"
            teks={`Kehadiran dicatat saat sesi diskusi berlangsung, lengkap dengan aktivitas ${v.pesertaKecil}. Semuanya langsung masuk ke laporan nilai akhir semester.`}
            poin={[
              'Waktu masuk tercatat, keterlambatan ditandai otomatis',
              'Komentar, jawaban polling, dan angkat tangan dihitung sebagai keaktifan',
              'Koreksi manual kapan saja untuk izin atau kendala sinyal',
              `Nilai keaktifan masuk ke ${v.laporan} dengan bobot yang Anda tentukan`,
            ]}
          >
            <PresensiDemo />
          </Fitur>
        </div>
      </Container>
    </section>
  );
}
