import { Calculator, KeyRound, Smartphone } from 'lucide-react';
import { ButtonLink, Container } from './ui';

const fakta = [
  { Ikon: Smartphone, teks: 'Berjalan di HP dan laptop' },
  { Ikon: KeyRound, teks: 'Mahasiswa bergabung dengan kode kelas' },
  { Ikon: Calculator, teks: 'Buku nilai terhitung otomatis' },
];

/** Tanda nilai dari pena merah dosen, seperti pada tugas yang dikembalikan. */
function TandaNilai({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none select-none text-[#F26B6B] ${className}`}>
      <div className="relative h-[112px] w-[180px] -rotate-6">
        <svg viewBox="0 0 180 112" className="absolute inset-0" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
          <path d="M30 20 C 70 2, 150 10, 168 48 C 182 84, 120 108, 70 100 C 20 92, -2 52, 26 26 C 40 12, 80 6, 120 12" />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-hand text-[4.6rem] font-bold leading-none">95</span>
      </div>
      <p className="mt-2 -rotate-3 font-hand text-[1.6rem] leading-tight">Jelas dan tepat sasaran.</p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="on-dark relative overflow-hidden bg-navy-950 text-white ruled-dark">
      {/* Garis tepi buku tulis */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-[max(0.75rem,calc(50%-600px+0.5rem))] w-px bg-[#F26B6B]/40"
      />

      <Container className="relative pb-40 pt-16 sm:pb-44 sm:pt-20 lg:pt-24">
        <div className="relative max-w-3xl">
          <h1 className="text-[length:clamp(2.5rem,6.2vw,4.7rem)] font-semibold leading-[1.04] tracking-tight">
            Semua urusan kelas, selesai di satu tempat.
          </h1>
          <TandaNilai className="mt-6 origin-left scale-[.8] sm:scale-100 lg:absolute lg:-right-60 lg:top-2 lg:mt-0 xl:-right-72" />
        </div>

        <p className="mt-6 max-w-2xl text-lg text-navy-100 sm:text-xl">
          RuangKelas.io adalah ruang kelas digital untuk dosen dan mahasiswa. Mahasiswa mengumpulkan tugas dan melihat
          nilainya. Dosen menilai dengan rubrik dan menulis catatan langsung di dokumen.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#kelas" className="!px-6 !py-3.5 text-base">
            Masuk ke kelas contoh
          </ButtonLink>
          <ButtonLink href="#kontak" variant="ghost-dark" className="!px-6 !py-3.5 text-base">
            Minta demo
          </ButtonLink>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-navy-100">
          {fakta.map(({ Ikon, teks }) => (
            <li key={teks} className="inline-flex items-center gap-2.5">
              <Ikon className="size-5 text-sun-400" aria-hidden />
              {teks}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
