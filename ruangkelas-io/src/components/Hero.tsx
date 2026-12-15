'use client';

import { Gift, KeyRound, Smartphone } from 'lucide-react';
import { useMode } from './ModeProvider';
import { ButtonLink, Container } from './ui';

const bobot = [
  { k: 'Tugas', w: 40, warna: 'bg-navy-800' },
  { k: 'Keaktifan', w: 20, warna: 'bg-sun-400' },
  { k: 'UTS', w: 15, warna: 'bg-navy-500' },
  { k: 'UAS', w: 25, warna: 'bg-navy-200' },
];

function PapanKelas() {
  const { v } = useMode();
  const n = v.jumlah;
  const masuk = Math.round(n * 0.84);
  const hadir = n - 1;
  const metrik = [
    { label: 'Tugas masuk', nilai: `${masuk} dari ${n}`, persen: (masuk / n) * 100 },
    { label: 'Hadir hari ini', nilai: `${hadir} dari ${n}`, persen: (hadir / n) * 100 },
  ];

  return (
    <div className="relative mx-auto mb-10 w-full max-w-[520px] lg:mb-0 lg:ml-auto" aria-hidden="true">
      <div className="rounded-2xl bg-white p-5 text-navy-950 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.6)] ring-1 ring-white/10 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-navy-500">Kelas hari ini</p>
            <p className="font-display text-xl font-semibold leading-snug">{v.kelasContoh}</p>
            <p className="mt-1 text-sm text-navy-500">
              Kode kelas{' '}
              <span className="ml-1 rounded border border-dashed border-navy-300 px-2 py-0.5 font-semibold tracking-[0.18em] text-navy-900">
                k7x2mq
              </span>
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold text-sun-700">
            Berlangsung
          </span>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold">Silabus</span>
            <span className="text-navy-500">Pertemuan 9 dari 16</span>
          </div>
          <div className="mt-2.5 grid grid-cols-8 gap-1.5">
            {Array.from({ length: 16 }).map((_, i) => {
              if (i < 8) {
                return (
                  <span
                    key={i}
                    className="h-8 animate-pop rounded-[5px] bg-navy-800"
                    style={{ animationDelay: `${300 + i * 90}ms` }}
                  />
                );
              }
              if (i === 8) {
                return (
                  <span
                    key={i}
                    className="h-8 animate-pop rounded-[5px] bg-sun-400"
                    style={{ animationDelay: `${300 + i * 90}ms` }}
                  />
                );
              }
              return <span key={i} className="h-8 rounded-[5px] border border-dashed border-navy-200" />;
            })}
          </div>
          <div className="mt-2.5 flex gap-4 text-xs text-navy-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-navy-800" /> Selesai
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-sun-400" /> Hari ini
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm border border-dashed border-navy-300" /> Terjadwal
            </span>
          </div>
        </div>

        <dl className="mt-6 space-y-4 border-t border-navy-100 pt-5">
          {metrik.map((m) => (
            <div key={m.label}>
              <div className="flex items-baseline justify-between text-sm">
                <dt className="text-navy-700">{m.label}</dt>
                <dd className="font-semibold">{m.nilai}</dd>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-navy-100">
                <div className="h-2 rounded-full bg-navy-800" style={{ width: `${m.persen}%` }} />
              </div>
            </div>
          ))}
          <div className="flex items-baseline justify-between text-sm">
            <dt className="text-navy-700">Rata-rata nilai tugas</dt>
            <dd className="font-display text-xl font-semibold">82</dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-navy-100 pt-5">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold">Laporan nilai akhir</span>
            <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-700">
              Otomatis
            </span>
          </div>
          <div className="mt-2.5 flex h-3 overflow-hidden rounded-full">
            {bobot.map((b) => (
              <span key={b.k} className={`${b.warna} border-r-2 border-white last:border-r-0`} style={{ width: `${b.w}%` }} />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy-500">
            {bobot.map((b) => (
              <span key={b.k} className="inline-flex items-center gap-1.5">
                <span className={`size-2.5 rounded-sm ${b.warna}`} />
                {b.k} {b.w}%
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-14 left-4 max-w-[200px] -rotate-3 bg-sun-300 px-4 py-3 font-hand text-[1.4rem] leading-6 text-navy-950 shadow-lg sm:-left-9">
        Nilai akhir terhitung sendiri.
      </div>
    </div>
  );
}

export function Hero() {
  const { v } = useMode();

  return (
    <section id="top" className="on-dark relative overflow-hidden bg-navy-950 text-white ruled-dark">
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-10 hidden w-px bg-sun-400/30 xl:block" />

      <Container className="grid grid-cols-1 gap-16 pb-20 pt-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-6">
          <h1 className="text-[length:clamp(2.6rem,5.6vw,4.5rem)] font-semibold leading-[1.04] tracking-tight">
            Semua urusan kelas, selesai di satu tempat.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-navy-100">
            RuangKelas.io adalah ruang kelas digital untuk sekolah dan kampus. {v.pengajar} menyusun silabus, menilai
            tugas, dan mencatat presensi. {v.peserta} belajar dan mengumpulkan tugas. Nilai akhir terhitung dari data
            yang sudah ada.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#kontak">Minta demo untuk {v.institusi} Anda</ButtonLink>
            <ButtonLink href="#fitur" variant="ghost-dark">
              Coba demo interaktif
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <PapanKelas />
        </div>
      </Container>

      <Container>
        <ul className="grid gap-4 border-t border-white/10 py-7 text-[15px] text-navy-100 sm:grid-cols-3">
          <li className="flex items-center gap-3">
            <Gift className="size-5 shrink-0 text-sun-400" aria-hidden />
            Gratis untuk guru dan dosen perorangan
          </li>
          <li className="flex items-center gap-3">
            <KeyRound className="size-5 shrink-0 text-sun-400" aria-hidden />
            Peserta bergabung dengan kode kelas
          </li>
          <li className="flex items-center gap-3">
            <Smartphone className="size-5 shrink-0 text-sun-400" aria-hidden />
            Berjalan di HP dan laptop
          </li>
        </ul>
      </Container>
    </section>
  );
}
